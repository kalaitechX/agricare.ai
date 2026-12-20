import io
import json
import os
import threading
from pathlib import Path
from typing import Any, Dict, List, Optional

from dotenv import load_dotenv
from PIL import Image, UnidentifiedImageError
from pydantic import BaseModel, Field

from disease_knowledge import (
    TREATMENT_DISCLAIMER,
    get_disclaimer,
    get_disease_details,
    parse_raw_label,
)

ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)

DEFAULT_MODEL_ID = os.getenv(
    "AGRICARE_MODEL_ID",
    "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
)
DEFAULT_GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
_default_local_model = "false" if os.getenv("RENDER", "").lower() == "true" else "true"
ENABLE_LOCAL_MODEL = os.getenv("ENABLE_LOCAL_MODEL", _default_local_model).strip().lower() in {
    "1",
    "true",
    "yes",
    "on",
}
LOW_CONFIDENCE_THRESHOLD = 0.65

MODEL_LIMITATIONS = [
    "Local model is trained on the PlantVillage dataset (38 classes across 14 crops: Apple, Blueberry, Cherry, Corn/Maize, Grape, Citrus/Orange, Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato).",
    "Crops outside these 14 species (such as Rice, Banana, Coconut, or Sugarcane) require configuring GEMINI_API_KEY (Gemini Vision API) for real field diagnosis.",
    "Heavy shadows, blurry leaves, or overlapping foliage reduce accuracy; capture a clear close-up in bright natural light.",
    "Visual symptoms of nutrient deficiencies, drought stress, or pesticide burn can resemble pathogen spots; verify with a local agricultural specialist (KVK) before applying chemicals.",
    "Predictions below 65% confidence are flagged as low-confidence and display alternative possibilities.",
]

MODEL_LIMITATIONS_TA = [
    "உள்ளூர் மாடல் PlantVillage தரவுத்தளத்தில் (14 பயிர்களில் 38 வகைகள்: ஆப்பிள், தக்காளி, உருளைக்கிழங்கு, மக்காச்சோளம், திராட்சை, குடைமிளகாய், ஆரஞ்சு போன்றவை) பயிற்சி அளிக்கப்பட்டது.",
    "நெல், வாழை, தென்னை, கரும்பு போன்ற பயிர்களைத் துல்லியமாகக் கண்டறிய ஜெமினி AI (GEMINI_API_KEY) தேவை.",
    "அதிக நிழல், மங்கலான படம் அல்லது பல இலைகள் ஒன்றோடொன்று மறைந்திருந்தால் துல்லியம் குறையலாம்—நல்ல பகல் வெளிச்சத்தில் தெளிவான படம் எடுக்கவும்.",
    "சத்துக் குறைபாடு அல்லது வறட்சி அறிகுறிகள் நோய் புள்ளிகள் போலத் தோன்றலாம்—மருந்து அடிக்கும் முன் உள்ளூர் வேளாண் அலுவலரிடம் (KVK) உறுதிப்படுத்தவும்.",
    "65%-க்கும் குறைவான நம்பகத்தன்மை உள்ள முடிவுகள் மாற்று வாய்ப்புகளுடன் எச்சரிக்கையாகக் காட்டப்படும்.",
]


class ModelUnavailableError(RuntimeError):
    pass


class InvalidImageError(ValueError):
    pass


class GeminiAlternative(BaseModel):
    crop: str
    disease_name: str
    status: str = Field(description="'healthy' or 'diseased'")
    confidence: float = Field(ge=0.0, le=1.0)


class GeminiDiagnosisSchema(BaseModel):
    is_plant_leaf: bool
    crop: str
    disease_name: str
    status: str = Field(description="'healthy' or 'diseased'")
    confidence: float = Field(ge=0.0, le=1.0)
    cause: str
    symptoms: List[str]
    organic_treatment: List[str]
    recommended_treatment: List[str]
    active_ingredients: List[str]
    prevention: List[str]
    safety_precautions: List[str]
    alternatives: List[GeminiAlternative] = []


def get_gemini_api_key() -> str:
    if ENV_PATH.exists():
        load_dotenv(dotenv_path=ENV_PATH, override=False)
    return os.getenv("GEMINI_API_KEY", "").strip()


class PlantDiseaseClassifier:
    def __init__(self, model_id: str = DEFAULT_MODEL_ID) -> None:
        self.model_id = model_id
        self.status = "not_loaded"  # not_loaded | loading | ready | unavailable
        self.error: Optional[str] = None
        self._lock = threading.Lock()
        self._processor = None
        self._model = None
        self._torch = None
        self._id2label: Dict[int, str] = {}

    def load_model(self) -> bool:
        if not ENABLE_LOCAL_MODEL:
            self.status = "disabled"
            self.error = "Local PyTorch model disabled (ENABLE_LOCAL_MODEL=false); using Gemini Vision API."
            return False

        with self._lock:
            if self.status == "ready" and self._model is not None:
                return True

            self.status = "loading"
            self.error = None
            try:
                import torch
                from transformers import (
                    AutoImageProcessor,
                    AutoModelForImageClassification,
                    MobileNetV2ImageProcessor,
                )

                try:
                    processor = AutoImageProcessor.from_pretrained(self.model_id)
                except Exception:
                    processor = MobileNetV2ImageProcessor.from_pretrained(self.model_id)
                model = AutoModelForImageClassification.from_pretrained(self.model_id)
                model.eval()

                raw_id2label = getattr(model.config, "id2label", {}) or {}
                id2label = {int(k): str(v) for k, v in raw_id2label.items()}

                self._torch = torch
                self._processor = processor
                self._model = model
                self._id2label = id2label
                self.status = "ready"
                self.error = None
                return True
            except Exception as exc:
                self.status = "unavailable"
                self.error = f"Failed to load local model '{self.model_id}': {exc}."
                return False

    def get_model_info(self, lang: str = "en") -> Dict[str, Any]:
        gemini_ready = bool(get_gemini_api_key())
        supported_classes: List[Dict[str, str]] = []
        crops = set()
        for idx in sorted(self._id2label.keys()):
            raw_label = self._id2label[idx]
            details = get_disease_details(raw_label, lang=lang)
            crops.add(details["crop"])
            supported_classes.append(
                {
                    "raw_label": raw_label,
                    "crop": details["crop"],
                    "disease_name": details["disease_name"],
                    "status": details["status"],
                }
            )

        return {
            "model_id": self.model_id,
            "gemini_configured": gemini_ready,
            "gemini_model": DEFAULT_GEMINI_MODEL,
            "active_engine": "gemini" if gemini_ready else "local",
            "model_available": gemini_ready or (self.status == "ready"),
            "local_model_available": self.status == "ready",
            "status": self.status,
            "error": self.error,
            "low_confidence_threshold": LOW_CONFIDENCE_THRESHOLD,
            "supported_crops": sorted(crops),
            "supported_classes": supported_classes,
            "supported_class_count": len(supported_classes),
            "limitations": MODEL_LIMITATIONS_TA if lang == "ta" else MODEL_LIMITATIONS,
        }

    def _validate_image(self, image_bytes: bytes) -> Image.Image:
        try:
            image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        except (UnidentifiedImageError, OSError, ValueError) as exc:
            raise InvalidImageError(f"Uploaded file is not a valid readable image: {exc}")

        if image.width < 32 or image.height < 32:
            raise InvalidImageError("Image resolution is too small (minimum 32x32 pixels).")
        return image

    def predict_with_gemini(self, image_bytes: bytes, lang: str = "en") -> Dict[str, Any]:
        api_key = get_gemini_api_key()
        if not api_key:
            raise ModelUnavailableError(
                "GEMINI_API_KEY is not configured. Create a free key at https://aistudio.google.com/apikey and add GEMINI_API_KEY=... to backend/.env."
            )

        image = self._validate_image(image_bytes)

        try:
            from google import genai
            from google.genai import types
        except ImportError as exc:
            raise ModelUnavailableError(
                f"google-genai package is not installed in this environment: {exc}"
            )

        language_instruction = (
            "7. IMPORTANT LANGUAGE REQUIREMENT: Write crop, disease_name, cause, symptoms, "
            "organic_treatment, recommended_treatment, prevention, safety_precautions, and "
            "alternative crop/disease_name fields in simple, farmer-friendly TAMIL (தமிழ்). "
            "For active_ingredients, format each item as 'English Ingredient (தமிழ் பெயர்)' so "
            "agricultural shopkeepers can easily identify the chemical. Keep status strictly 'healthy' or 'diseased'."
            if lang == "ta"
            else "7. Write all text fields in clear, simple farmer-friendly English. Keep status strictly 'healthy' or 'diseased'."
        )

        prompt = (
            "You are an expert agricultural plant pathologist helping a farmer. "
            "Analyze the provided image carefully and honestly.\n"
            "Rules:\n"
            "1. If the image does NOT show a plant, leaf, stem, or crop, set is_plant_leaf=false.\n"
            "2. Identify the crop (including Rice, Banana, Coconut, Sugarcane, Vegetables, Fruits, etc.) "
            "and whether the plant appears 'healthy' or 'diseased'.\n"
            "3. Give an honest confidence score from 0.0 to 1.0 (lower if blurry, distant, or ambiguous).\n"
            "4. Never invent commercial pesticide brand names or chemical dosages. "
            "Only list standard, scientifically documented active ingredients where appropriate.\n"
            "5. Provide practical, farmer-friendly symptoms, organic treatments, IPM recommendations, prevention, and safety precautions.\n"
            "6. Provide up to 3 alternative possibilities in alternatives.\n"
            f"{language_instruction}"
        )

        candidate_models = list(
            dict.fromkeys(
                [
                    DEFAULT_GEMINI_MODEL,
                    "gemini-3.5-flash",
                    "gemini-3.1-flash-lite",
                    "gemini-2.5-flash-lite",
                ]
            )
        )

        parsed = None
        used_model = DEFAULT_GEMINI_MODEL
        last_exc = None
        try:
            client = genai.Client(api_key=api_key)
            for model_name in candidate_models:
                try:
                    response = client.models.generate_content(
                        model=model_name,
                        contents=[image, prompt],
                        config=types.GenerateContentConfig(
                            response_mime_type="application/json",
                            response_schema=GeminiDiagnosisSchema,
                            temperature=0.2,
                        ),
                    )
                    parsed = json.loads(response.text)
                    used_model = model_name
                    break
                except Exception as exc:
                    last_exc = exc
                    continue
        except Exception as exc:
            last_exc = exc

        if parsed is None:
            raise ModelUnavailableError(f"Gemini Vision API call failed: {last_exc}")

        if not parsed.get("is_plant_leaf", True):
            raise InvalidImageError(
                "The uploaded photo does not appear to contain a clear plant or leaf. Please upload a close-up leaf image."
            )

        status_val = (
            "healthy"
            if str(parsed.get("status", "")).lower() == "healthy"
            else "diseased"
        )
        confidence = max(0.0, min(1.0, float(parsed.get("confidence", 0.0))))
        crop = str(parsed.get("crop") or "Unknown Crop").strip()
        disease_name = str(
            parsed.get("disease_name")
            or ("Healthy Leaf" if status_val == "healthy" else "Unidentified Stress")
        ).strip()
        raw_label = f"gemini:{crop}___{disease_name}"

        alternatives = []
        for alt in (parsed.get("alternatives") or [])[:3]:
            alt_conf = max(0.0, min(1.0, float(alt.get("confidence", 0.0))))
            alternatives.append(
                {
                    "raw_label": f"gemini:{alt.get('crop', '')}___{alt.get('disease_name', '')}",
                    "crop": str(alt.get("crop") or crop),
                    "disease_name": str(alt.get("disease_name") or "Alternative"),
                    "status": "healthy"
                    if str(alt.get("status", "")).lower() == "healthy"
                    else "diseased",
                    "confidence": round(alt_conf, 4),
                    "confidence_pct": round(alt_conf * 100, 2),
                }
            )

        details = {
            "id": raw_label,
            "crop": crop,
            "disease_name": disease_name,
            "status": status_val,
            "cause": parsed.get("cause")
            or "See agricultural extension guidance for laboratory confirmation.",
            "symptoms": parsed.get("symptoms") or [],
            "organic_treatment": parsed.get("organic_treatment") or [],
            "recommended_treatment": parsed.get("recommended_treatment") or [],
            "active_ingredients": parsed.get("active_ingredients") or [],
            "prevention": parsed.get("prevention") or [],
            "safety_precautions": parsed.get("safety_precautions") or [],
            "disclaimer": get_disclaimer(lang),
        }

        return {
            "model_available": True,
            "engine": "gemini",
            "model_id": used_model,
            "raw_label": raw_label,
            "crop": crop,
            "disease_name": disease_name,
            "status": status_val,
            "confidence": round(confidence, 4),
            "confidence_pct": round(confidence * 100, 2),
            "low_confidence": confidence < LOW_CONFIDENCE_THRESHOLD,
            "low_confidence_threshold_pct": int(LOW_CONFIDENCE_THRESHOLD * 100),
            "details": details,
            "alternatives": alternatives,
        }

    def predict_local(self, image_bytes: bytes, lang: str = "en") -> Dict[str, Any]:
        if self.status != "ready":
            loaded = self.load_model()
            if not loaded:
                raise ModelUnavailableError(self.error or "AI model is unavailable.")

        image = self._validate_image(image_bytes)

        torch = self._torch
        inputs = self._processor(images=image, return_tensors="pt")
        with torch.no_grad():
            outputs = self._model(**inputs)
            probs = torch.nn.functional.softmax(outputs.logits, dim=-1)[0]

        top_k = min(5, probs.shape[0])
        values, indices = torch.topk(probs, k=top_k)

        predictions = []
        for score_tensor, idx_tensor in zip(values, indices):
            idx = int(idx_tensor.item())
            score = float(score_tensor.item())
            raw_label = self._id2label.get(idx, f"Class_{idx}")
            _, _, is_healthy = parse_raw_label(raw_label)
            details = get_disease_details(raw_label, lang=lang)
            predictions.append(
                {
                    "raw_label": raw_label,
                    "crop": details["crop"],
                    "disease_name": details["disease_name"],
                    "status": "healthy" if is_healthy else "diseased",
                    "confidence": round(score, 4),
                    "confidence_pct": round(score * 100, 2),
                    "details": details,
                }
            )

        primary = predictions[0]
        alternatives = [
            {
                "raw_label": p["raw_label"],
                "crop": p["crop"],
                "disease_name": p["disease_name"],
                "status": p["status"],
                "confidence": p["confidence"],
                "confidence_pct": p["confidence_pct"],
            }
            for p in predictions[1:4]
        ]

        low_confidence = primary["confidence"] < LOW_CONFIDENCE_THRESHOLD

        return {
            "model_available": True,
            "engine": "local",
            "model_id": self.model_id,
            "raw_label": primary["raw_label"],
            "crop": primary["crop"],
            "disease_name": primary["disease_name"],
            "status": primary["status"],
            "confidence": primary["confidence"],
            "confidence_pct": primary["confidence_pct"],
            "low_confidence": low_confidence,
            "low_confidence_threshold_pct": int(LOW_CONFIDENCE_THRESHOLD * 100),
            "details": primary["details"],
            "alternatives": alternatives,
        }

    def predict(
        self, image_bytes: bytes, engine: str = "auto", lang: str = "en"
    ) -> Dict[str, Any]:
        chosen = (engine or "auto").lower()
        if chosen == "gemini":
            return self.predict_with_gemini(image_bytes, lang=lang)
        if chosen == "local":
            return self.predict_local(image_bytes, lang=lang)
        if get_gemini_api_key():
            return self.predict_with_gemini(image_bytes, lang=lang)
        return self.predict_local(image_bytes, lang=lang)


classifier = PlantDiseaseClassifier()
