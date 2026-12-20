import threading
import uuid
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from ai_service import (
    ENABLE_LOCAL_MODEL,
    InvalidImageError,
    ModelUnavailableError,
    classifier,
    get_gemini_api_key,
)
from database import (
    UPLOADS_DIR,
    clear_all_scans,
    delete_scan,
    get_scan_by_id,
    get_scans,
    get_stats,
    init_db,
    save_scan,
)
from disease_knowledge import get_disclaimer, get_disease_details, list_all_diseases
from external_apis import fetch_weather, search_nearby_agri_shops

MAX_IMAGE_BYTES = 10 * 1024 * 1024  # 10 MB


def _preload_model() -> None:
    classifier.load_model()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    if ENABLE_LOCAL_MODEL:
        loader_thread = threading.Thread(target=_preload_model, daemon=True)
        loader_thread.start()
    yield


app = FastAPI(
    title="AgriCare AI – Smart Farming Assistant API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")


@app.get("/api/health")
def health_check():
    gemini_ready = bool(get_gemini_api_key())
    local_ready = classifier.status == "ready"
    return {
        "status": "ok",
        "model_available": gemini_ready or local_ready,
        "local_model_enabled": ENABLE_LOCAL_MODEL,
        "local_model_available": local_ready,
        "gemini_configured": gemini_ready,
        "active_engine": "gemini" if gemini_ready else "local",
        "model_status": "ready" if gemini_ready else classifier.status,
        "model_id": classifier.model_id,
        "model_error": classifier.error,
    }


@app.get("/api/model-info")
def model_info(lang: str = Query(default="en", pattern="^(en|ta)$")):
    if classifier.status == "not_loaded":
        classifier.load_model()
    return classifier.get_model_info(lang=lang)


@app.post("/api/predict")
async def predict_disease(
    file: UploadFile = File(...),
    engine: str = Query(default="auto", pattern="^(auto|gemini|local)$"),
    lang: str = Query(default="en", pattern="^(en|ta)$"),
):
    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty file uploaded.")
    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Uploaded image exceeds the 10 MB size limit.",
        )

    try:
        result = classifier.predict(image_bytes, engine=engine, lang=lang)
    except InvalidImageError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except ModelUnavailableError as exc:
        raise HTTPException(
            status_code=503,
            detail={
                "message": str(exc),
                "model_available": False,
                "model_status": classifier.status,
            },
        )

    ext = Path(file.filename or "leaf.jpg").suffix.lower()
    if ext not in {".jpg", ".jpeg", ".png", ".webp", ".bmp"}:
        ext = ".jpg"
    unique_filename = f"{uuid.uuid4().hex}{ext}"
    (UPLOADS_DIR / unique_filename).write_bytes(image_bytes)

    saved = save_scan(
        image_filename=unique_filename,
        crop=result["crop"],
        disease_name=result["disease_name"],
        status=result["status"],
        confidence=result["confidence"],
        low_confidence=result["low_confidence"],
        raw_label=result["raw_label"],
        model_id=result["model_id"],
        alternatives=result["alternatives"],
        details=result["details"],
    )

    return {
        **saved,
        "engine": result["engine"],
        "confidence_pct": result["confidence_pct"],
        "low_confidence_threshold_pct": result["low_confidence_threshold_pct"],
        "details": result["details"],
        "model_available": True,
    }


@app.get("/api/stats")
def dashboard_stats():
    return get_stats()


@app.get("/api/history")
def list_history(limit: int = Query(default=100, ge=1, le=500)):
    scans = get_scans(limit=limit)
    return {"scans": scans, "total": len(scans)}


@app.get("/api/history/{scan_id}")
def get_history_detail(
    scan_id: int,
    lang: str = Query(default="en", pattern="^(en|ta)$"),
):
    scan = get_scan_by_id(scan_id)
    if not scan:
        raise HTTPException(status_code=404, detail="Scan record not found.")
    if scan["raw_label"].startswith("gemini:"):
        details = scan.get("details") or get_disease_details(scan["raw_label"], lang=lang)
    else:
        details = get_disease_details(scan["raw_label"], lang=lang)
    return {
        **scan,
        "crop": details.get("crop", scan["crop"]),
        "disease_name": details.get("disease_name", scan["disease_name"]),
        "confidence_pct": round(scan["confidence"] * 100, 2),
        "details": details,
    }


@app.delete("/api/history/{scan_id}")
def remove_history_item(scan_id: int):
    deleted = delete_scan(scan_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Scan record not found.")
    return {"deleted": True, "id": scan_id}


@app.delete("/api/history")
def remove_all_history():
    count = clear_all_scans()
    return {"deleted_count": count}


@app.get("/api/diseases")
def get_diseases(lang: str = Query(default="en", pattern="^(en|ta)$")):
    items = list_all_diseases(lang=lang)
    return {
        "diseases": items,
        "count": len(items),
        "disclaimer": get_disclaimer(lang),
    }


@app.get("/api/weather")
async def get_weather(
    lat: Optional[float] = Query(default=None, ge=-90, le=90),
    lon: Optional[float] = Query(default=None, ge=-180, le=180),
    location: Optional[str] = Query(default=None, min_length=2, max_length=120),
):
    try:
        return await fetch_weather(lat=lat, lon=lon, location_query=location)
    except Exception as exc:
        return {
            "available": False,
            "error": f"Unable to fetch live weather right now: {exc}",
        }


@app.get("/api/shops")
async def get_nearby_shops(
    lat: Optional[float] = Query(default=None, ge=-90, le=90),
    lon: Optional[float] = Query(default=None, ge=-180, le=180),
    location: Optional[str] = Query(default=None, min_length=2, max_length=120),
    radius_m: int = Query(default=10000, ge=1000, le=35000),
):
    try:
        return await search_nearby_agri_shops(
            lat=lat, lon=lon, location_query=location, radius_m=radius_m
        )
    except Exception as exc:
        from urllib.parse import quote_plus
        gmaps_url = (
            f"https://www.google.com/maps/search/{quote_plus('fertilizer pesticide agriculture shop ' + location)}"
            if location
            else (
                f"https://www.google.com/maps/search/fertilizer+pesticide+agriculture+shop/@{lat},{lon},13z"
                if lat is not None and lon is not None
                else "https://www.google.com/maps/search/fertilizer+pesticide+agriculture+shop"
            )
        )
        return {
            "available": False,
            "location_found": False,
            "error": f"Unable to search nearby agriculture shops right now: {exc}. Use the Google Maps button below.",
            "google_maps_search_url": gmaps_url,
            "shops": [],
        }


FRONTEND_DIST_DIR = Path(__file__).resolve().parent.parent / "frontend" / "dist"
FRONTEND_ASSETS_DIR = FRONTEND_DIST_DIR / "assets"
FRONTEND_ICONS_DIR = FRONTEND_DIST_DIR / "icons"
FRONTEND_HUB_IMAGES_DIR = FRONTEND_DIST_DIR / "images" / "hub"

if FRONTEND_ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_ASSETS_DIR)), name="assets")


@app.get("/images/hub/{image_name}")
def serve_hub_image(image_name: str):
    safe_name = Path(image_name).name
    image_file = FRONTEND_HUB_IMAGES_DIR / safe_name
    if image_file.exists() and image_file.is_file():
        return FileResponse(str(image_file), media_type="image/jpeg")
    raise HTTPException(status_code=404, detail="Image not found.")


@app.get("/icons/{icon_name}")
def serve_pwa_icon(icon_name: str):
    safe_name = Path(icon_name).name
    icon_file = FRONTEND_ICONS_DIR / safe_name
    if icon_file.exists() and icon_file.is_file():
        return FileResponse(str(icon_file), media_type="image/png")
    raise HTTPException(status_code=404, detail="Icon not found.")


@app.get("/manifest.webmanifest")
def serve_manifest():
    manifest_file = FRONTEND_DIST_DIR / "manifest.webmanifest"
    if manifest_file.exists():
        return FileResponse(str(manifest_file), media_type="application/manifest+json")
    raise HTTPException(status_code=404, detail="Manifest not found.")


@app.get("/sw.js")
def serve_service_worker():
    sw_file = FRONTEND_DIST_DIR / "sw.js"
    if sw_file.exists():
        return FileResponse(str(sw_file), media_type="application/javascript")
    raise HTTPException(status_code=404, detail="Service worker not found.")


@app.get("/favicon.svg")
def serve_favicon():
    icon_file = FRONTEND_DIST_DIR / "favicon.svg"
    if icon_file.exists():
        return FileResponse(str(icon_file), media_type="image/svg+xml")
    raise HTTPException(status_code=404, detail="Favicon not found.")


@app.get("/")
def serve_frontend_root():
    index_file = FRONTEND_DIST_DIR / "index.html"
    if index_file.exists():
        return FileResponse(str(index_file))
    return {
        "message": "AgriCare AI backend is running. Start the frontend dev server with 'npm run dev' in frontend/ or run 'npm run build'."
    }

