import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  CloudRain,
  Droplets,
  Leaf,
  Lightbulb,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import { api, resolveMediaUrl } from "../api";
import { FARMING_TIPS } from "../data/tipsData";

export default function Dashboard({
  stats,
  health,
  lang,
  t,
  onNavigate,
  onOpenReport,
  onRefreshStats,
}) {
  const [tipIndex, setTipIndex] = useState(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
    );
    return dayOfYear % FARMING_TIPS.length;
  });

  const [cityInput, setCityInput] = useState("");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState(null);

  useEffect(() => {
    // Load saved weather location if user already searched earlier in this browser
    const saved = localStorage.getItem("agricare_weather_location");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.lat && parsed.lon) {
          loadWeather({ lat: parsed.lat, lon: parsed.lon });
        } else if (parsed.location) {
          setCityInput(parsed.location);
          loadWeather({ location: parsed.location });
        }
      } catch {
        // ignore invalid stored value
      }
    }
  }, []);

  const loadWeather = async (params) => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const data = await api.getWeather(params);
      if (data.available) {
        setWeather(data);
        localStorage.setItem("agricare_weather_location", JSON.stringify(params));
      } else {
        setWeather(null);
        setWeatherError(data.error || "Weather service unavailable.");
      }
    } catch (err) {
      setWeather(null);
      setWeatherError(err.message || "Could not load weather.");
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleUseGpsWeather = () => {
    if (!navigator.geolocation) {
      setWeatherError("Browser geolocation is not supported. Please search by city name.");
      return;
    }
    setWeatherLoading(true);
    setWeatherError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        loadWeather({
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
        });
      },
      () => {
        setWeatherLoading(false);
        setWeatherError(
          "Location permission denied. Enter your town or district below to check local weather."
        );
      },
      { timeout: 10000 }
    );
  };

  const handleCityWeatherSubmit = (e) => {
    e.preventDefault();
    if (!cityInput.trim()) return;
    loadWeather({ location: cityInput.trim() });
  };

  const currentTip = FARMING_TIPS[tipIndex];
  const totalScans = stats?.total_scans ?? 0;
  const healthyCount = stats?.healthy_count ?? 0;
  const diseasedCount = stats?.diseased_count ?? 0;
  const healthyPct = stats?.healthy_percentage ?? 0;
  const recentScans = stats?.recent_scans ?? [];

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-900 via-forest-800 to-emerald-700 text-white shadow-xl shadow-forest-950/15">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-900/75 to-transparent" />

        <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs font-semibold text-emerald-100">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>{t.dashboard.welcomeBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {t.dashboard.welcomeTitle}
            </h2>
            <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
              {t.dashboard.welcomeSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate("scan")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-forest-950 font-bold text-sm shadow-lg shadow-emerald-950/25 transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>{t.dashboard.startScanBtn}</span>
              </button>
              <button
                onClick={() => onNavigate("knowledge")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/25 backdrop-blur-sm transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.dashboard.browseHubBtn}</span>
              </button>
            </div>
          </div>

          <div className="hidden xl:flex flex-col items-end gap-2 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 w-64">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                AI Vision Engine
              </div>
              <div className="mt-1 font-bold text-base text-white">
                {health?.model_available
                  ? t.status.modelReady
                  : health?.offline
                  ? t.status.backendOffline
                  : health?.model_status === "loading"
                  ? t.status.modelLoading
                  : t.status.modelUnavailable}
              </div>
              <div className="mt-1 text-xs text-emerald-100/80">
                {health?.gemini_configured
                  ? "Gemini Vision AI • Multi-Crop Field Care"
                  : "MobileNetV2 • 38 PlantVillage Classes"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Cards (Real SQLite Data) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <div className="agri-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.dashboard.totalScans}
            </p>
            <p className="text-3xl font-extrabold text-forest-950 mt-1.5">{totalScans}</p>
            <button
              onClick={onRefreshStats}
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-forest-700 hover:text-forest-900"
            >
              <RefreshCw className="w-3 h-3" />
              <span>SQLite Live Count</span>
            </button>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
            <Activity className="w-6 h-6 text-forest-700" />
          </div>
        </div>

        <div className="agri-card p-5 flex items-center justify-between">
          <div className="flex-1 pr-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.dashboard.healthyPlants}
            </p>
            <div className="flex items-baseline gap-2 mt-1.5">
              <p className="text-3xl font-extrabold text-emerald-700">{healthyCount}</p>
              {totalScans > 0 && (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {healthyPct}% {t.dashboard.healthyRate}
                </span>
              )}
            </div>
            <div className="mt-2.5 h-1.5 w-full bg-emerald-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${healthyPct}%` }}
              />
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
        </div>

        <div className="agri-card p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.dashboard.diseasedPlants}
            </p>
            <p className="text-3xl font-extrabold text-amber-700 mt-1.5">{diseasedCount}</p>
            <p className="mt-2 text-xs text-slate-500">
              {diseasedCount > 0 ? "Review treatment guides" : "No disease detections"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
        </div>
      </section>

      {/* Main Grid: Weather + Tip of the Day + Recent History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weather Card */}
        <section className="lg:col-span-7 agri-card p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                <Sun className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-bold text-forest-950 text-base">
                  {t.dashboard.weatherTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {weather?.provider
                    ? `Live via ${weather.provider}`
                    : "Open-Meteo Live Weather"}
                </p>
              </div>
            </div>

            <button
              onClick={handleUseGpsWeather}
              disabled={weatherLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-700 hover:bg-forest-800 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.dashboard.useMyLocation}</span>
            </button>
          </div>

          <form onSubmit={handleCityWeatherSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder={t.dashboard.searchCityPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
            </div>
            <button
              type="submit"
              disabled={weatherLoading}
              className="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-forest-900 font-semibold text-sm transition-colors"
            >
              {t.dashboard.getWeatherBtn}
            </button>
          </form>

          {weatherLoading && (
            <div className="py-8 text-center text-sm text-slate-500">{t.common.loading}</div>
          )}

          {!weatherLoading && weatherError && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
              {weatherError}
            </div>
          )}

          {!weatherLoading && !weather && !weatherError && (
            <div className="rounded-2xl bg-emerald-50/50 border border-dashed border-emerald-200 p-5 text-sm text-slate-600">
              {t.dashboard.weatherPrompt}
            </div>
          )}

          {!weatherLoading && weather && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-forest-700">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{weather.location_name}</span>
                  </div>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-3xl font-extrabold text-forest-950">
                      {weather.temperature_c}°C
                    </span>
                    <span className="text-sm font-semibold text-slate-600">
                      {weather.condition}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <div>
                      <div className="font-bold text-slate-800">{weather.humidity_pct}%</div>
                      <div>{t.dashboard.humidity}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="font-bold text-slate-800">{weather.wind_kmh} km/h</div>
                      <div>{t.dashboard.wind}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CloudRain className="w-4 h-4 text-indigo-600" />
                    <div>
                      <div className="font-bold text-slate-800">{weather.precipitation_mm} mm</div>
                      <div>{t.dashboard.rain}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-forest-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-forest-900">
                <span className="font-bold">Farming Advisory: </span>
                {weather.farming_advice}
              </div>

              {weather.forecast && weather.forecast.length > 0 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                    {t.dashboard.forecast3Day}
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {weather.forecast.map((day) => (
                      <div
                        key={day.date}
                        className="rounded-xl bg-emerald-50/40 border border-emerald-100 p-2.5 text-center"
                      >
                        <div className="text-[11px] font-semibold text-slate-500">
                          {day.date}
                        </div>
                        <div className="text-xs font-bold text-forest-900 mt-1">
                          {day.temp_min_c}° / {day.temp_max_c}°C
                        </div>
                        <div className="text-[11px] text-sky-700 mt-0.5">
                          Rain: {day.rain_probability_pct ?? 0}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Tip of the Day */}
        <section className="lg:col-span-5 agri-card p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-white via-white to-emerald-50/60">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-forest-950 text-base">
                    {t.dashboard.tipTitle}
                  </h3>
                  <span className="inline-block text-[11px] font-semibold text-forest-700 bg-emerald-100 px-2 py-0.5 rounded-full mt-0.5">
                    {currentTip.category[lang]}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setTipIndex((i) => (i + 1) % FARMING_TIPS.length)}
                className="text-xs font-semibold text-forest-700 hover:text-forest-900 px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
              >
                {t.dashboard.nextTip} →
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {currentTip[lang]}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-emerald-100 flex flex-wrap gap-2">
            <button
              onClick={() => onNavigate("shops")}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-forest-800 text-xs font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.nav.shops}</span>
            </button>
            <button
              onClick={() => onNavigate("tools")}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-forest-800 text-xs font-semibold transition-colors"
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>{t.nav.tools}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Recent Detection History */}
      <section className="agri-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="font-bold text-forest-950 text-base sm:text-lg">
            {t.dashboard.recentHistory}
          </h3>
          {recentScans.length > 0 && (
            <button
              onClick={() => onNavigate("history")}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest-700 hover:text-forest-900"
            >
              <span>{t.dashboard.viewAllHistory}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {recentScans.length === 0 ? (
          <div className="rounded-2xl bg-emerald-50/50 border border-dashed border-emerald-200 p-8 text-center space-y-3">
            <Leaf className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {t.dashboard.noScansYet}
            </p>
            <button
              onClick={() => onNavigate("scan")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold"
            >
              <Camera className="w-4 h-4" />
              <span>{t.dashboard.startScanBtn}</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-emerald-100">
            {recentScans.map((scan) => (
              <div
                key={scan.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={resolveMediaUrl(scan.image_url)}
                    alt={`${scan.crop} leaf`}
                    className="w-14 h-14 rounded-xl object-cover border border-emerald-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-forest-950 truncate">
                        {scan.crop} — {scan.disease_name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          scan.status === "healthy"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {scan.status === "healthy" ? t.common.healthy : t.common.diseased}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {new Date(scan.created_at).toLocaleString()} • {t.common.confidence}:{" "}
                      {(scan.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenReport(scan.id)}
                  className="self-start sm:self-center px-3.5 py-1.5 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-forest-800 text-xs font-semibold transition-colors shrink-0"
                >
                  {t.common.viewReport}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

