import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Loader2, Search, Stethoscope } from "lucide-react";
import { api } from "../api";
import DiseaseDetailSections from "../components/DiseaseDetailSections";

export default function TreatmentGuide({ lang, t, onFindShops }) {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState("ALL");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    setLoading(true);
    setSelectedCrop("ALL");
    api
      .getDiseases(lang)
      .then((res) => {
        const list = res.diseases || [];
        setDiseases(list);
        if (list.length > 0 && !activeId) setActiveId(list[0].id);
      })
      .catch((err) => setError(err.message || "Failed to load disease treatments."))
      .finally(() => setLoading(false));
  }, [lang]);

  const crops = useMemo(() => {
    const set = new Set(diseases.map((d) => d.crop));
    return ["ALL", ...Array.from(set).sort()];
  }, [diseases]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return diseases.filter((d) => {
      if (selectedCrop !== "ALL" && d.crop !== selectedCrop) return false;
      if (!q) return true;
      return (
        d.disease_name.toLowerCase().includes(q) ||
        d.crop.toLowerCase().includes(q) ||
        d.cause.toLowerCase().includes(q) ||
        (d.symptoms || []).some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [diseases, selectedCrop, query]);

  const activeDisease =
    filtered.find((d) => d.id === activeId) || filtered[0] || null;

  return (
    <div className="space-y-6">
      <div className="agri-card p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
            {t.treatments.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{t.treatments.subtitle}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.treatments.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm font-medium text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-500"
          >
            {crops.map((crop) => (
              <option key={crop} value={crop}>
                {crop === "ALL" ? t.treatments.allCrops : crop}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="agri-card p-10 text-center">
          <Loader2 className="w-8 h-8 text-forest-700 animate-spin mx-auto" />
          <p className="text-sm text-slate-500 mt-2">{t.common.loading}</p>
        </div>
      )}

      {error && (
        <div className="agri-card p-5 border-rose-200 bg-rose-50 text-sm text-rose-800 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Disease list */}
          <div className="lg:col-span-4 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="agri-card p-6 text-center text-sm text-slate-500">
                {t.treatments.noMatches}
              </div>
            ) : (
              filtered.map((d) => {
                const isSelected = activeDisease?.id === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setActiveId(d.id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all ${
                      isSelected
                        ? "bg-forest-900 text-white border-forest-900 shadow-md"
                        : "bg-white hover:bg-emerald-50/70 text-slate-800 border-emerald-100 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isSelected ? "text-emerald-300" : "text-forest-700"
                        }`}
                      >
                        {d.crop}
                      </span>
                      <Stethoscope
                        className={`w-4 h-4 ${
                          isSelected ? "text-emerald-300" : "text-emerald-500"
                        }`}
                      />
                    </div>
                    <div className="font-bold text-sm sm:text-base mt-1">
                      {d.disease_name}
                    </div>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        isSelected ? "text-emerald-100/80" : "text-slate-500"
                      }`}
                    >
                      {d.cause}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Detail pane */}
          <div className="lg:col-span-8">
            {activeDisease ? (
              <div className="agri-card p-5 sm:p-6 space-y-5">
                <div className="border-b border-emerald-100 pb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-forest-800 text-xs font-bold">
                    {activeDisease.crop}
                  </span>
                  <h3 className="text-2xl font-extrabold text-forest-950 mt-2">
                    {activeDisease.disease_name}
                  </h3>
                </div>
                <DiseaseDetailSections
                  details={activeDisease}
                  t={t}
                  onFindShops={onFindShops}
                />
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

