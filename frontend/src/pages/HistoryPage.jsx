import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Eye,
  History,
  Loader2,
  Trash2,
  X,
} from "lucide-react";
import { api, resolveMediaUrl } from "../api";
import DiseaseDetailSections from "../components/DiseaseDetailSections";

export default function HistoryPage({
  lang,
  t,
  initialReportId,
  onClearInitialReport,
  onHistoryChanged,
  onFindShops,
}) {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeReport, setActiveReport] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  const loadScans = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getHistory();
      setScans(data.scans || []);
    } catch (err) {
      setError(err.message || "Failed to load scan history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadScans();
  }, []);

  useEffect(() => {
    if (initialReportId) {
      openReport(initialReportId);
      if (onClearInitialReport) onClearInitialReport();
    }
  }, [initialReportId]);

  const openReport = async (id) => {
    setReportLoading(true);
    try {
      const detail = await api.getHistoryDetail(id, lang);
      setActiveReport(detail);
    } catch (err) {
      setError(err.message || "Failed to open scan report.");
    } finally {
      setReportLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteHistoryItem(id);
      setScans((prev) => prev.filter((s) => s.id !== id));
      if (activeReport?.id === id) setActiveReport(null);
      if (onHistoryChanged) onHistoryChanged();
    } catch (err) {
      setError(err.message || "Failed to delete scan record.");
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm(t.history.confirmClear)) return;
    try {
      await api.clearHistory();
      setScans([]);
      setActiveReport(null);
      if (onHistoryChanged) onHistoryChanged();
    } catch (err) {
      setError(err.message || "Failed to clear history.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="agri-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
            {t.history.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{t.history.subtitle}</p>
        </div>

        {scans.length > 0 && (
          <button
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.history.clearAll}</span>
          </button>
        )}
      </div>

      {error && (
        <div className="agri-card p-4 border-rose-200 bg-rose-50 text-sm text-rose-800">
          {error}
        </div>
      )}

      {loading && (
        <div className="agri-card p-10 text-center">
          <Loader2 className="w-8 h-8 text-forest-700 animate-spin mx-auto" />
          <p className="text-sm text-slate-500 mt-2">{t.common.loading}</p>
        </div>
      )}

      {!loading && scans.length === 0 && (
        <div className="agri-card p-12 text-center space-y-3">
          <History className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="text-base font-bold text-forest-950">{t.history.emptyTitle}</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">{t.history.emptyBody}</p>
        </div>
      )}

      {!loading && scans.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {scans.map((scan) => {
            const isHealthy = scan.status === "healthy";
            return (
              <div key={scan.id} className="agri-card-hover overflow-hidden flex flex-col">
                <div className="relative h-44 bg-slate-900">
                  <img
                    src={resolveMediaUrl(scan.image_url)}
                    alt={`${scan.crop} leaf`}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${isHealthy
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
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-forest-700">
                      {scan.crop}
                    </div>
                    <h3 className="font-bold text-base text-forest-950 mt-0.5">
                      {scan.disease_name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(scan.created_at).toLocaleDateString()}
                      </span>
                      <span>
                        {t.common.confidence}: {(scan.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-emerald-100">
                    <button
                      onClick={() => openReport(scan.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.common.viewReport}</span>
                    </button>
                    <button
                      onClick={() => handleDelete(scan.id)}
                      className="p-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 transition-colors"
                      title={t.common.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Modal */}
      {(activeReport || reportLoading) && (
        <div
          className="fixed inset-0 z-50 bg-forest-950/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveReport(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-100 p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {reportLoading ? (
              <div className="py-12 text-center">
                <Loader2 className="w-8 h-8 text-forest-700 animate-spin mx-auto" />
              </div>
            ) : (
              activeReport && (
                <>
                  <div className="flex items-start justify-between gap-4 border-b border-emerald-100 pb-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={resolveMediaUrl(activeReport.image_url)}
                        alt={activeReport.crop}
                        className="w-20 h-20 rounded-2xl object-cover border border-emerald-200"
                      />
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wide text-forest-700">
                          {activeReport.crop}
                        </span>
                        <h3 className="text-xl font-extrabold text-forest-950">
                          {activeReport.disease_name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {new Date(activeReport.created_at).toLocaleString()} •{" "}
                          {t.common.confidence}: {activeReport.confidence_pct}%
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveReport(null)}
                      className="p-2 rounded-full hover:bg-emerald-50 text-slate-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <DiseaseDetailSections
                    details={activeReport.details}
                    t={t}
                    onFindShops={(ctx) => {
                      setActiveReport(null);
                      if (onFindShops) onFindShops(ctx);
                    }}
                  />
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

