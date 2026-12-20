import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Lightbulb,
  Search,
  Sprout,
  X,
} from "lucide-react";
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from "../data/knowledgeHubData";

export default function KnowledgeHub({ lang, t }) {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [query, setQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((art) => {
      if (selectedCategory !== "ALL" && art.categoryId !== selectedCategory) return false;
      if (!q) return true;
      const cat = KNOWLEDGE_CATEGORIES.find((c) => c.id === art.categoryId);
      const stepsList = [...(art.steps.en || []), ...(art.steps.ta || [])];
      return (
        art.title.en.toLowerCase().includes(q) ||
        art.title.ta.toLowerCase().includes(q) ||
        art.summary.en.toLowerCase().includes(q) ||
        art.summary.ta.toLowerCase().includes(q) ||
        (cat && (cat.en.toLowerCase().includes(q) || cat.ta.toLowerCase().includes(q))) ||
        stepsList.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const getCategoryLabel = (categoryId) => {
    const cat = KNOWLEDGE_CATEGORIES.find((c) => c.id === categoryId);
    return cat ? cat[lang] : categoryId;
  };

  return (
    <div className="space-y-6">
      {/* Header + Search + Category Filter Pills */}
      <section className="agri-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
              {t.knowledge.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.knowledge.subtitle}</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.knowledge.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50/30 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => setSelectedCategory("ALL")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === "ALL"
                ? "bg-forest-800 text-white shadow-sm"
                : "bg-emerald-50 hover:bg-emerald-100 text-forest-900 border border-emerald-200"
            }`}
          >
            {t.knowledge.allCategories} ({KNOWLEDGE_ARTICLES.length})
          </button>
          {KNOWLEDGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? "bg-forest-800 text-white shadow-sm"
                  : "bg-emerald-50 hover:bg-emerald-100 text-forest-900 border border-emerald-200"
              }`}
            >
              {cat[lang]}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="agri-card p-10 text-center text-sm text-slate-500">
          {t.knowledge.noMatches}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((art) => {
            const steps = art.steps[lang] || art.steps.en || [];
            const readLabel =
              typeof art.readTime === "string"
                ? art.readTime
                : art.readTime[lang] || art.readTime.en;
            return (
              <article
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className="agri-card-hover overflow-hidden flex flex-col cursor-pointer group"
              >
                <div className="relative h-44 bg-gradient-to-br from-forest-800 to-emerald-600 overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title[lang]}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-forest-900 text-[11px] font-bold shadow-sm">
                    {getCategoryLabel(art.categoryId)}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-950/75 text-emerald-100 text-[11px] font-medium">
                    <Clock className="w-3 h-3" />
                    {readLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-700 transition-colors">
                      {art.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                      {art.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-emerald-100 flex items-center justify-between text-xs font-bold text-forest-700">
                    <span>
                      {steps.length} {t.knowledge.fieldStepsLabel}
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      {t.knowledge.readGuide}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-forest-950/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-gradient-to-br from-forest-900 to-emerald-700">
              <img
                src={activeArticle.image}
                alt={activeArticle.title[lang]}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white text-forest-950 shadow-md"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/25 border border-emerald-300/40 text-emerald-100 text-xs font-bold mb-2">
                  {getCategoryLabel(activeArticle.categoryId)}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                  {activeArticle.title[lang]}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeArticle.summary[lang]}
              </p>

              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-5">
                <div className="flex items-center gap-2 font-bold text-forest-950 text-sm sm:text-base mb-3">
                  <Sprout className="w-5 h-5 text-forest-700" />
                  <span>{t.knowledge.practicalSteps}</span>
                </div>
                <ol className="space-y-2.5">
                  {(activeArticle.steps[lang] || activeArticle.steps.en || []).map(
                    (step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="w-6 h-6 rounded-full bg-forest-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    )
                  )}
                </ol>
              </div>

              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5">
                <div className="flex items-center gap-2 font-bold text-amber-950 text-sm sm:text-base mb-2.5">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                  <span>{t.knowledge.keyTips}</span>
                </div>
                <ul className="space-y-2">
                  {(activeArticle.tips[lang] || activeArticle.tips.en || []).map(
                    (tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-amber-950/90">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-sm font-bold"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
