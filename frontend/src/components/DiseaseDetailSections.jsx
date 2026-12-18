import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  MapPin,
  Pill,
  ShieldAlert,
  Sprout,
  Stethoscope,
} from "lucide-react";

export default function DiseaseDetailSections({ details, t, onFindShops }) {
  if (!details) return null;

  const isDiseased = details.status !== "healthy";
  const ingredients = details.active_ingredients || [];

  return (
    <div className="space-y-4">
      {/* Prominent Medicine / Active Ingredients & Shop Action Card (when diseased) */}
      {isDiseased && (
        <div className="rounded-2xl bg-gradient-to-br from-forest-50 via-white to-emerald-50/70 border-2 border-emerald-300 p-4 sm:p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-forest-950 font-extrabold text-sm sm:text-base">
              <div className="w-8 h-8 rounded-xl bg-forest-700 text-white flex items-center justify-center shrink-0">
                <Pill className="w-4 h-4" />
              </div>
              <span>Recommended Medicines &amp; Active Ingredients to Use</span>
            </div>

            {onFindShops && (
              <button
                onClick={() =>
                  onFindShops({
                    crop: details.crop,
                    disease_name: details.disease_name,
                    active_ingredients: ingredients,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold shadow-sm transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Find Nearby Agri Shops</span>
              </button>
            )}
          </div>

          {ingredients.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ing, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-forest-900 text-xs sm:text-sm font-bold shadow-sm"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                  <span>{ing}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-700">
              No synthetic chemical cure is recommended for this condition—follow the organic and field sanitation steps below.
            </p>
          )}

          <p className="text-[11px] text-slate-600">
            Ask a licensed local agricultural input dealer or KVK officer for registered formulations containing these active ingredients and follow the exact label dosage.
          </p>
        </div>
      )}

      {/* Cause & Symptoms */}
      <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-forest-900 font-bold text-sm sm:text-base mb-2">
          <Stethoscope className="w-4 h-4 text-forest-700" />
          <span>{t.scan.symptomsTitle}</span>
        </div>
        <p className="text-sm text-slate-700 mb-3 leading-relaxed">
          <span className="font-semibold text-forest-900">Cause: </span>
          {details.cause}
        </p>
        <ul className="space-y-1.5">
          {(details.symptoms || []).map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600 mt-2 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Organic + Recommended IPM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-emerald-100 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-forest-900 font-bold text-sm mb-2.5">
            <Sprout className="w-4 h-4 text-emerald-600" />
            <span>{t.scan.organicTitle}</span>
          </div>
          <ul className="space-y-2">
            {(details.organic_treatment || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-emerald-100 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-forest-900 font-bold text-sm mb-2.5">
            <FlaskConical className="w-4 h-4 text-forest-700" />
            <span>{t.scan.recommendedTitle}</span>
          </div>
          <ul className="space-y-2">
            {(details.recommended_treatment || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-600 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Prevention & Safety */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-emerald-100 p-4 sm:p-5 shadow-sm">
          <div className="text-forest-900 font-bold text-sm mb-2.5">
            {t.scan.preventionTitle}
          </div>
          <ul className="space-y-1.5">
            {(details.prevention || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>{t.scan.safetyTitle}</span>
          </div>
          <ul className="space-y-1.5">
            {(details.safety_precautions || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-amber-950/90">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mandatory Agricultural Verification Disclaimer */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-800">{t.common.disclaimerTitle}: </span>
          {details.disclaimer || t.common.disclaimerText}
        </div>
      </div>
    </div>
  );
}
