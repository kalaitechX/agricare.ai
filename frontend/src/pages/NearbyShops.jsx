import React, { useState } from "react";
import {
  AlertCircle,
  Clock,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Pill,
  Search,
  Store,
  X,
} from "lucide-react";
import { api } from "../api";
import ShopMap from "../components/ShopMap";

export default function NearbyShops({ t, shopMedicineContext, onClearMedicineContext }) {
  const [locationQuery, setLocationQuery] = useState("");
  const [radiusM, setRadiusM] = useState(10000);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);

  const runSearch = async (params) => {
    setLoading(true);
    setErrorMsg(null);
    setSelectedShopId(null);
    try {
      const data = await api.getNearbyShops({ ...params, radius_m: radiusM });
      setResult(data);
      if (data.error) {
        setErrorMsg(data.error);
      }
    } catch (err) {
      setResult(null);
      setErrorMsg(err.message || "Failed to search nearby shops.");
    } finally {
      setLoading(false);
    }
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setErrorMsg(
        "Browser geolocation is not supported on this device. Please search manually by town or district."
      );
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        runSearch({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lon: Number(pos.coords.longitude.toFixed(5)),
        });
      },
      () => {
        setLoading(false);
        setErrorMsg(
          "Location permission was denied or unavailable. Use the manual location search box below."
        );
      },
      { timeout: 10000 }
    );
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!locationQuery.trim()) return;
    runSearch({ location: locationQuery.trim() });
  };

  const fallbackGoogleMapsUrl =
    result?.google_maps_search_url ||
    (locationQuery.trim()
      ? `https://www.google.com/maps/search/${encodeURIComponent(
          "fertilizer pesticide agriculture shop " + locationQuery.trim()
        )}`
      : "https://www.google.com/maps/search/fertilizer+pesticide+agriculture+shop");

  return (
    <div className="space-y-6">
      {/* Optional medicine context banner when jumped from AI Disease Scan */}
      {shopMedicineContext && (
        <div className="agri-card p-4 border-emerald-300 bg-gradient-to-r from-emerald-50 to-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Pill className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-forest-950">
              <span className="font-bold">
                Looking for inputs for {shopMedicineContext.crop} —{" "}
                {shopMedicineContext.disease_name}:
              </span>{" "}
              {shopMedicineContext.active_ingredients?.length > 0 ? (
                <span className="text-forest-800 font-semibold">
                  {shopMedicineContext.active_ingredients.join(", ")}
                </span>
              ) : (
                <span>Organic / bio-control agricultural supplies</span>
              )}
            </div>
          </div>
          {onClearMedicineContext && (
            <button
              onClick={onClearMedicineContext}
              className="p-1.5 rounded-lg hover:bg-emerald-100 text-slate-500"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Search Controls */}
      <section className="agri-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
              {t.shops.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.shops.subtitle}</p>
          </div>
          <button
            onClick={handleUseGps}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>{t.shops.useGpsBtn}</span>
          </button>
        </div>

        <form onSubmit={handleManualSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder={t.shops.manualPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600 whitespace-nowrap">
              {t.shops.radiusLabel}:
            </label>
            <select
              value={radiusM}
              onChange={(e) => setRadiusM(Number(e.target.value))}
              className="px-3 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm font-medium text-forest-900"
            >
              <option value={5000}>5 km</option>
              <option value={10000}>10 km</option>
              <option value={20000}>20 km</option>
              <option value={30000}>30 km</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-forest-900 font-bold text-sm transition-colors"
          >
            {t.shops.searchBtn}
          </button>
        </form>
      </section>

      {loading && (
        <div className="agri-card p-10 text-center space-y-2">
          <Loader2 className="w-8 h-8 text-forest-700 animate-spin mx-auto" />
          <p className="text-sm text-slate-600">
            Searching OpenStreetMap for nearby fertilizer &amp; agri supply stores...
          </p>
        </div>
      )}

      {!loading && errorMsg && (
        <div className="agri-card p-4 border-amber-200 bg-amber-50 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p>{errorMsg}</p>
            <a
              href={fallbackGoogleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.shops.openGmapsFallback}</span>
            </a>
          </div>
        </div>
      )}

      {!loading && !result && !errorMsg && (
        <div className="agri-card p-10 text-center space-y-3">
          <Store className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="text-base font-bold text-forest-950">
            Locate Real Agricultural Supply Stores on Map
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Click <strong>{t.shops.useGpsBtn}</strong> or enter your town/district above to
            plot nearby fertilizer, seed, and crop-care stores on the map and get Google Maps directions.
          </p>
        </div>
      )}

      {!loading && result && result.location_found && (
        <div className="space-y-5">
          {/* Location Summary */}
          <div className="agri-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-forest-700 uppercase tracking-wide">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  Search Center ({result.radius_km} km radius • {result.source || "OpenStreetMap"})
                </span>
              </div>
              <p className="text-sm font-bold text-forest-950 mt-0.5">
                {result.location_name}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Found {result.shops?.length || 0} agricultural supply store(s)
              </p>
            </div>

            {result.google_maps_search_url && (
              <a
                href={result.google_maps_search_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-forest-900 text-xs font-bold transition-colors self-start lg:self-center"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t.shops.openGmapsFallback}</span>
              </a>
            )}
          </div>

          {/* Interactive OpenStreetMap View */}
          {result.lat != null && result.lon != null && (
            <ShopMap
              centerLat={result.lat}
              centerLon={result.lon}
              locationName={result.location_name}
              shops={result.shops || []}
              selectedShopId={selectedShopId}
              onSelectShop={setSelectedShopId}
            />
          )}

          {/* Shop cards */}
          {result.shops && result.shops.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.shops.map((shop) => {
                const isSelected = selectedShopId === shop.id;
                return (
                  <div
                    key={shop.id}
                    onClick={() => setSelectedShopId(shop.id)}
                    className={`agri-card-hover p-5 flex flex-col justify-between space-y-4 cursor-pointer ${
                      isSelected ? "ring-2 ring-forest-600 border-forest-600" : ""
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-forest-800 text-[11px] font-bold">
                            {shop.category}
                          </span>
                          <h3 className="text-base font-bold text-forest-950 mt-1.5">
                            {shop.name}
                          </h3>
                        </div>
                        <span className="px-2.5 py-1 rounded-xl bg-forest-50 border border-emerald-200 text-forest-900 text-xs font-extrabold shrink-0">
                          {shop.distance_km} km
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                        <span>{shop.address}</span>
                      </p>

                      {shop.phone && (
                        <p className="text-xs text-slate-600 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-forest-600 shrink-0" />
                          <span>{shop.phone}</span>
                        </p>
                      )}

                      {shop.opening_hours && (
                        <p className="text-xs text-slate-600 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-forest-600 shrink-0" />
                          <span>{shop.opening_hours}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-emerald-100">
                      <a
                        href={shop.directions_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>{t.shops.directionsBtn}</span>
                      </a>
                      <a
                        href={shop.osm_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-2 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-forest-800 text-xs font-semibold transition-colors"
                      >
                        OSM
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            !errorMsg && (
              <div className="agri-card p-8 text-center space-y-3">
                <Store className="w-9 h-9 text-amber-500 mx-auto" />
                <p className="text-sm text-slate-700 max-w-lg mx-auto">
                  {t.shops.noShopsFound}
                </p>
                {result.google_maps_search_url && (
                  <a
                    href={result.google_maps_search_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{t.shops.openGmapsFallback}</span>
                  </a>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
