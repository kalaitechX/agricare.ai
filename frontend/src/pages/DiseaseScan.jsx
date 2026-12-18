import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Upload,
  XCircle,
} from "lucide-react";
import { api } from "../api";
import DiseaseDetailSections from "../components/DiseaseDetailSections";

export default function DiseaseScan({ t, health, onScanSaved, onFindShops }) {
  const [mode, setMode] = useState("upload"); // upload | camera
  const [engine, setEngine] = useState("auto"); // auto | gemini | local
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [modelUnavailableMsg, setModelUnavailableMsg] = useState(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const [modelInfo, setModelInfo] = useState(null);
  const [showClasses, setShowClasses] = useState(false);

  useEffect(() => {
    api
      .getModelInfo()
      .then((info) => setModelInfo(info))
      .catch(() => {});
    return () => stopCameraStream();
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleFileChosen = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }
    setErrorMsg(null);
    setModelUnavailableMsg(null);
    setResult(null);
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleStartCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        "Live camera stream is unavailable in this browser. Use the Upload tab or mobile file picker."
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 50);
    } catch (err) {
      setCameraError(
        `Could not access camera (${err.message}). Please allow camera permission or upload an image file.`
      );
    }
  };

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const captured = new File([blob], `camera-leaf-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        stopCameraStream();
        setMode("upload");
        handleFileChosen(captured);
      },
      "image/jpeg",
      0.92
    );
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setAnalyzing(true);
    setErrorMsg(null);
    setModelUnavailableMsg(null);
    setResult(null);
    try {
      const data = await api.predictLeaf(selectedFile, engine);
      setResult(data);
      if (onScanSaved) onScanSaved();
    } catch (err) {
      if (err.status === 503 || err.payload?.detail?.model_available === false) {
        setModelUnavailableMsg(
          err.message ||
            "The AI plant disease model is currently unavailable. No prediction was generated."
        );
      } else {
        setErrorMsg(err.message || "Prediction failed. Please try another clear leaf image.");
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    setResult(null);
    setErrorMsg(null);
    setModelUnavailableMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isHealthy = result?.status === "healthy";

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="agri-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
            {t.scan.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t.scan.subtitle}</p>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-600">AI Engine:</label>
            <select
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/50 text-xs font-semibold text-forest-900"
            >
              <option value="auto">
                Auto ({health?.gemini_configured ? "Gemini Vision Active" : "Local PlantVillage"})
              </option>
              <option value="gemini">
                Gemini Vision AI (All Crops {health?.gemini_configured ? "✓" : "• Needs Key"})
              </option>
              <option value="local" disabled={health?.local_model_enabled === false}>
                Local PlantVillage (38 Classes
                {health?.local_model_enabled === false ? " • Cloud Disabled" : ""})
              </option>
            </select>
          </div>
          {!health?.gemini_configured && (
            <span className="text-[11px] text-slate-500">
              Add <code className="bg-emerald-50 px-1 rounded">GEMINI_API_KEY</code> in{" "}
              <code className="bg-emerald-50 px-1 rounded">backend/.env</code> for Rice, Banana, Coconut &amp; Sugarcane
            </span>
          )}
        </div>

        {health && !health.model_available && !health.offline && (
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 max-w-sm">
            <span className="font-bold block">
              {health.model_status === "loading"
                ? t.status.modelLoading
                : t.status.modelUnavailable}
            </span>
            <span>
              {health.model_error ||
                "Model weights are loading or not cached. Predictions cannot run until ready."}
            </span>
          </div>
        )}
      </div>

      {/* Upload + Preview & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input Card */}
        <div className="lg:col-span-5 agri-card p-5 sm:p-6 space-y-4 self-start">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-emerald-50 border border-emerald-100">
            <button
              onClick={() => {
                stopCameraStream();
                setMode("upload");
              }}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                mode === "upload"
                  ? "bg-white text-forest-900 shadow-sm"
                  : "text-slate-600 hover:text-forest-800"
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>{t.scan.uploadTab}</span>
            </button>
            <button
              onClick={() => setMode("camera")}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                mode === "camera"
                  ? "bg-white text-forest-900 shadow-sm"
                  : "text-slate-600 hover:text-forest-800"
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{t.scan.cameraTab}</span>
            </button>
          </div>

          {/* Upload Mode */}
          {mode === "upload" && (
            <div>
              {!previewUrl ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files?.[0]) {
                      handleFileChosen(e.dataTransfer.files[0]);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                    isDragging
                      ? "border-forest-600 bg-emerald-50"
                      : "border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50/80 hover:border-emerald-400"
                  }`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-white border border-emerald-100 shadow-sm flex items-center justify-center mx-auto mb-3">
                    <Upload className="w-7 h-7 text-forest-700" />
                  </div>
                  <p className="text-sm font-bold text-forest-950">{t.scan.dropHint}</p>
                  <p className="text-xs text-slate-500 mt-1">{t.scan.dropSubhint}</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => handleFileChosen(e.target.files?.[0])}
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative rounded-2xl overflow-hidden border border-emerald-200 bg-slate-900">
                    <img
                      src={previewUrl}
                      alt="Leaf preview"
                      className="w-full max-h-80 object-contain mx-auto"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="truncate font-medium">{selectedFile?.name}</span>
                    <span>
                      {selectedFile ? `${(selectedFile.size / 1024).toFixed(0)} KB` : ""}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Camera Mode */}
          {mode === "camera" && (
            <div className="space-y-3">
              {cameraError && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                  {cameraError}
                </div>
              )}

              {!cameraActive ? (
                <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200 p-8 text-center space-y-3">
                  <Camera className="w-10 h-10 text-forest-700 mx-auto" />
                  <p className="text-xs text-slate-600">
                    Point your camera closely at a single plant leaf in bright daylight.
                  </p>
                  <button
                    onClick={handleStartCamera}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-sm font-semibold"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{t.scan.openCamera}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-2xl overflow-hidden bg-black border border-emerald-200">
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full max-h-72 object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCaptureFrame}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-sm font-bold"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{t.scan.capturePhoto}</span>
                    </button>
                    <button
                      onClick={stopCameraStream}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold"
                    >
                      {t.scan.stopCamera}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          {previewUrl && mode === "upload" && (
            <div className="flex gap-2.5 pt-1">
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-forest-700 hover:bg-forest-800 disabled:opacity-60 text-white font-bold text-sm shadow-sm transition-all"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.scan.analyzing}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{t.scan.analyzeBtn}</span>
                  </>
                )}
              </button>
              <button
                onClick={handleClear}
                disabled={analyzing}
                className="px-4 py-3 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-forest-800 font-semibold text-sm transition-colors"
              >
                {t.scan.clearBtn}
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800 flex items-start gap-2">
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {modelUnavailableMsg && (
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 text-xs text-amber-950 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>AI Detection Unavailable (No Fake Prediction)</span>
              </div>
              <p className="leading-relaxed">{modelUnavailableMsg}</p>
            </div>
          )}
        </div>

        {/* Right: Results Panel */}
        <div className="lg:col-span-7 space-y-5">
          {!result && !analyzing && (
            <div className="agri-card p-8 sm:p-10 text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8 text-forest-700" />
              </div>
              <h3 className="text-lg font-bold text-forest-950">
                Ready for Real-Time Leaf Analysis
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Select or capture a leaf photo on the left, then click{" "}
                <strong>{t.scan.analyzeBtn}</strong> to run real neural network inference and
                view symptoms, organic care, and prevention guidance.
              </p>
            </div>
          )}

          {analyzing && (
            <div className="agri-card p-10 text-center space-y-3">
              <Loader2 className="w-10 h-10 text-forest-700 animate-spin mx-auto" />
              <p className="text-sm font-semibold text-forest-900">{t.scan.analyzing}</p>
              <p className="text-xs text-slate-500">
                Running MobileNetV2 PlantVillage classification on FastAPI...
              </p>
            </div>
          )}

          {result && (
            <div className="space-y-5 animate-fade-slide-up">
              {/* Summary Diagnosis Banner */}
              <div
                className={`agri-card p-5 sm:p-6 border-2 ${
                  isHealthy
                    ? "border-emerald-300 bg-gradient-to-br from-emerald-50/70 to-white"
                    : "border-rose-200 bg-gradient-to-br from-rose-50/50 to-white"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          isHealthy
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {isHealthy ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        )}
                        {isHealthy ? t.common.healthy : t.common.diseased}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {t.common.crop}: <strong className="text-forest-900">{result.crop}</strong>
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-forest-950 pt-1">
                      {result.disease_name}
                    </h3>
                    {result.model_id && (
                      <p className="text-[11px] font-medium text-slate-500">
                        Analyzed via{" "}
                        <span className="font-semibold text-forest-800">
                          {result.engine === "gemini"
                            ? `Gemini Vision (${result.model_id})`
                            : `Local Model (${result.model_id})`}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t.common.confidence}
                    </div>
                    <div
                      className={`text-2xl font-extrabold ${
                        result.low_confidence ? "text-amber-600" : "text-forest-800"
                      }`}
                    >
                      {result.confidence_pct}%
                    </div>
                  </div>
                </div>

                {/* Confidence bar */}
                <div className="mt-4">
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isHealthy
                          ? "bg-emerald-500"
                          : result.low_confidence
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${Math.min(100, result.confidence_pct)}%` }}
                    />
                  </div>
                </div>

                {/* Low Confidence Alert + Alternatives */}
                {result.low_confidence && (
                  <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{t.scan.lowConfidenceTitle}</span>
                    </div>
                    <p className="text-xs text-amber-900/90 leading-relaxed">
                      {t.scan.lowConfidenceBody}
                    </p>
                  </div>
                )}

                {result.alternatives && result.alternatives.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-200/80">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                      {t.scan.alternativesTitle}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {result.alternatives.map((alt, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs"
                        >
                          <div className="font-bold text-slate-800 truncate">{alt.crop}</div>
                          <div className="text-slate-600 truncate">{alt.disease_name}</div>
                          <div className="text-forest-700 font-semibold mt-0.5">
                            {alt.confidence_pct}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Detailed Treatment, Prevention, Ingredients & Safety */}
              <DiseaseDetailSections
                details={result.details}
                t={t}
                onFindShops={onFindShops}
              />
            </div>
          )}
        </div>
      </div>

      {/* Supported Classes & Model Limitations Section */}
      <section className="agri-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Info className="w-5 h-5 text-forest-700" />
            <div>
              <h3 className="font-bold text-forest-950 text-base">
                {t.scan.supportedClassesTitle}
              </h3>
              <p className="text-xs text-slate-500">
                Model: {modelInfo?.model_id || "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowClasses((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-forest-800 text-xs font-semibold transition-colors"
          >
            <span>{showClasses ? t.scan.hideClassesBtn : t.scan.viewClassesBtn}</span>
            {showClasses ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {showClasses && modelInfo && (
          <div className="mt-5 pt-5 border-t border-emerald-100 space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Model Limitations
              </h4>
              <ul className="space-y-1.5">
                {(modelInfo.limitations || []).map((lim, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>

            {modelInfo.supported_classes && modelInfo.supported_classes.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Supported Classes ({modelInfo.supported_class_count})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {modelInfo.supported_classes.map((cls, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-slate-800 truncate">
                        {cls.crop} — {cls.disease_name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                          cls.status === "healthy"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {cls.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

