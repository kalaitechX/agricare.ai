import React, { useMemo, useState } from "react";
import {
  Calendar,
  Coins,
  Droplets,
  FlaskConical,
  Leaf,
  Sprout,
} from "lucide-react";
import {
  CROP_CALENDAR,
  FERTILIZER_CROPS,
  SOIL_HEALTH_TIPS,
  WATER_GUIDE,
} from "../data/farmerToolsData";

const TOOL_TABS = [
  { id: "fertilizer", icon: FlaskConical, en: "Fertilizer Calculator", ta: "உரக் கணிப்பான்" },
  { id: "water", icon: Droplets, en: "Crop Water Guide", ta: "நீர் தேவை வழிகாட்டி" },
  { id: "calendar", icon: Calendar, en: "Crop Calendar", ta: "பயிர் கால அட்டவணை" },
  { id: "expense", icon: Coins, en: "Expense & Profit", ta: "செலவு & லாபக் கணக்கு" },
  { id: "soil", icon: Leaf, en: "Soil Health Tips", ta: "மண் வளக் குறிப்புகள்" },
];

export default function FarmerTools({ lang, t }) {
  const [activeTool, setActiveTool] = useState("fertilizer");

  // Fertilizer calculator state
  const [fertCropId, setFertCropId] = useState(FERTILIZER_CROPS[0].id);
  const [area, setArea] = useState(1);
  const [unit, setUnit] = useState("acre"); // acre | hectare

  // Expense calculator state
  const [expenses, setExpenses] = useState({
    seeds: 2500,
    landPrep: 4000,
    fertilizer: 3800,
    protection: 1800,
    irrigation: 1500,
    labor: 6500,
    harvest: 3500,
  });
  const [expectedYieldQty, setExpectedYieldQty] = useState(2200);
  const [pricePerUnit, setPricePerUnit] = useState(22);

  const selectedFertCrop =
    FERTILIZER_CROPS.find((c) => c.id === fertCropId) || FERTILIZER_CROPS[0];

  const fertResult = useMemo(() => {
    const acres = unit === "hectare" ? Number(area || 0) * 2.47105 : Number(area || 0);
    const targetN = selectedFertCrop.npkPerAcreKg.n * acres;
    const targetP = selectedFertCrop.npkPerAcreKg.p * acres;
    const targetK = selectedFertCrop.npkPerAcreKg.k * acres;

    // Standard conversion:
    // DAP (18-46-0) supplies P2O5 (46%) and 18% N.
    // Remaining N supplied by Urea (46% N).
    // K2O supplied by MOP (60% K2O).
    const dapKg = targetP / 0.46;
    const nFromDap = dapKg * 0.18;
    const remainingN = Math.max(0, targetN - nFromDap);
    const ureaKg = remainingN / 0.46;
    const mopKg = targetK / 0.6;

    return {
      acres: acres.toFixed(2),
      targetN: targetN.toFixed(1),
      targetP: targetP.toFixed(1),
      targetK: targetK.toFixed(1),
      dapKg: dapKg.toFixed(1),
      ureaKg: ureaKg.toFixed(1),
      mopKg: mopKg.toFixed(1),
    };
  }, [selectedFertCrop, area, unit]);

  const financeSummary = useMemo(() => {
    const totalCost = Object.values(expenses).reduce(
      (sum, v) => sum + (Number(v) || 0),
      0
    );
    const revenue = (Number(expectedYieldQty) || 0) * (Number(pricePerUnit) || 0);
    const netProfit = revenue - totalCost;
    const roi = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;
    const breakEven =
      Number(expectedYieldQty) > 0 ? totalCost / Number(expectedYieldQty) : 0;

    return { totalCost, revenue, netProfit, roi, breakEven };
  }, [expenses, expectedYieldQty, pricePerUnit]);

  return (
    <div className="space-y-6">
      <div className="agri-card p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
            {t.tools.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{t.tools.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TOOL_TABS.map(({ id, icon: Icon, en, ta }) => {
            const active = activeTool === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTool(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-forest-800 text-white shadow-sm"
                    : "bg-emerald-50 hover:bg-emerald-100 text-forest-900 border border-emerald-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{lang === "ta" ? ta : en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Fertilizer Calculator */}
      {activeTool === "fertilizer" && (
        <section className="agri-card p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                {t.common.crop}
              </label>
              <select
                value={fertCropId}
                onChange={(e) => setFertCropId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-forest-950"
              >
                {FERTILIZER_CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Field Area
              </label>
              <input
                type="number"
                min="0.1"
                step="0.25"
                value={area}
                onChange={(e) => setArea(Math.max(0.1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Area Unit
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-emerald-50 border border-emerald-100">
                <button
                  onClick={() => setUnit("acre")}
                  className={`py-2 rounded-lg text-xs font-bold ${
                    unit === "acre" ? "bg-white text-forest-900 shadow-sm" : "text-slate-600"
                  }`}
                >
                  Acres
                </button>
                <button
                  onClick={() => setUnit("hectare")}
                  className={`py-2 rounded-lg text-xs font-bold ${
                    unit === "hectare" ? "bg-white text-forest-900 shadow-sm" : "text-slate-600"
                  }`}
                >
                  Hectares
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
              <div className="text-xs font-semibold text-forest-700">Urea (46% N)</div>
              <div className="text-2xl font-extrabold text-forest-950 mt-1">
                {fertResult.ureaKg} kg
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ~{(Number(fertResult.ureaKg) / 45).toFixed(1)} bags (45 kg bag)
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
              <div className="text-xs font-semibold text-forest-700">DAP (18-46-0)</div>
              <div className="text-2xl font-extrabold text-forest-950 mt-1">
                {fertResult.dapKg} kg
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ~{(Number(fertResult.dapKg) / 50).toFixed(1)} bags (50 kg bag)
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
              <div className="text-xs font-semibold text-forest-700">MOP (60% K₂O)</div>
              <div className="text-2xl font-extrabold text-forest-950 mt-1">
                {fertResult.mopKg} kg
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ~{(Number(fertResult.mopKg) / 50).toFixed(1)} bags (50 kg bag)
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-emerald-100 p-4 space-y-2 text-xs sm:text-sm text-slate-700">
            <div>
              <strong>Target Nutrient Equivalent ({fertResult.acres} acres):</strong>{" "}
              N: {fertResult.targetN} kg • P₂O₅: {fertResult.targetP} kg • K₂O:{" "}
              {fertResult.targetK} kg
            </div>
            <div>
              <strong>Application Split Guidance:</strong>{" "}
              {selectedFertCrop.splitAdvice[lang]}
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Note: These are general baseline nutrient estimates. Adjust rates based on
              your Soil Health Card report and local KVK recommendations.
            </p>
          </div>
        </section>
      )}

      {/* 2. Crop Water Requirement Guide */}
      {activeTool === "water" && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WATER_GUIDE.map((item, i) => (
            <div key={i} className="agri-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-forest-950">
                  {item.crop[lang]}
                </h3>
                <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold">
                  {item.totalWaterMm}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-slate-700 space-y-1.5">
                <p>
                  <strong className="text-forest-900">Irrigation Schedule: </strong>
                  {item.frequency[lang]}
                </p>
                <p>
                  <strong className="text-forest-900">Critical Moisture Stages: </strong>
                  {item.criticalStages[lang]}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-3 text-xs text-forest-900">
                <strong>Water-Saving Tip: </strong>
                {item.tip[lang]}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 3. Crop Calendar */}
      {activeTool === "calendar" && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CROP_CALENDAR.map((block, idx) => (
            <div key={idx} className="agri-card p-5 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-emerald-100">
                <Calendar className="w-5 h-5 text-forest-700" />
                <h3 className="font-bold text-base text-forest-950">
                  {block.season[lang]}
                </h3>
              </div>
              <div className="divide-y divide-emerald-50">
                {block.crops.map((c, j) => (
                  <div
                    key={j}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-slate-800">{c.name}</span>
                    <span className="text-slate-600">
                      Sow: <strong className="text-forest-800">{c.sowing}</strong> •
                      Harvest: <strong className="text-amber-700">{c.harvest}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 4. Farming Expense & Profit Calculator */}
      {activeTool === "expense" && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 agri-card p-5 sm:p-6 space-y-4">
            <h3 className="font-bold text-base text-forest-950">
              Season Input Costs (₹ / Currency Units)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                ["seeds", "Seeds / Seedlings"],
                ["landPrep", "Land Preparation / Ploughing"],
                ["fertilizer", "Fertilizers & Compost"],
                ["protection", "Pest & Disease Care"],
                ["irrigation", "Irrigation / Electricity"],
                ["labor", "Field Labor & Weeding"],
                ["harvest", "Harvest & Transport"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {label}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={expenses[key]}
                    onChange={(e) =>
                      setExpenses((prev) => ({
                        ...prev,
                        [key]: Math.max(0, Number(e.target.value)),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm font-semibold"
                  />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-emerald-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Expected Harvest Yield (kg)
                </label>
                <input
                  type="number"
                  min="0"
                  value={expectedYieldQty}
                  onChange={(e) =>
                    setExpectedYieldQty(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-emerald-200 bg-white text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Expected Market Price (per kg)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={pricePerUnit}
                  onChange={(e) =>
                    setPricePerUnit(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-emerald-200 bg-white text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 agri-card p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-white to-emerald-50/60 space-y-4">
            <div className="space-y-4">
              <h3 className="font-bold text-base text-forest-950">
                Estimated Financial Summary
              </h3>

              <div className="rounded-2xl bg-white border border-emerald-100 p-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Cultivation Cost</span>
                  <span className="font-bold text-slate-900">
                    ₹{financeSummary.totalCost.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Estimated Gross Revenue</span>
                  <span className="font-bold text-forest-800">
                    ₹{financeSummary.revenue.toLocaleString()}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-emerald-100 flex justify-between items-baseline">
                  <span className="font-bold text-forest-950">Estimated Net Profit</span>
                  <span
                    className={`text-2xl font-extrabold ${
                      financeSummary.netProfit >= 0 ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    ₹{financeSummary.netProfit.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                  <div className="text-xs text-slate-500">Return on Cost (ROI)</div>
                  <div className="text-lg font-extrabold text-forest-900 mt-0.5">
                    {financeSummary.roi.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-emerald-100 p-3.5">
                  <div className="text-xs text-slate-500">Break-even Price</div>
                  <div className="text-lg font-extrabold text-forest-900 mt-0.5">
                    ₹{financeSummary.breakEven.toFixed(2)} / kg
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Adjust any cost or market price on the left to test best-case and
              conservative harvest scenarios before planting.
            </p>
          </div>
        </section>
      )}

      {/* 5. Soil Health Tips */}
      {activeTool === "soil" && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SOIL_HEALTH_TIPS.map((tip, i) => (
            <div key={i} className="agri-card p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-forest-950 font-bold text-base">
                <Sprout className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{tip.title[lang]}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{tip.detail[lang]}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

