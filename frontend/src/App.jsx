import React, { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import Layout from "./components/Layout";
import { TRANSLATIONS } from "./i18n/translations";
import Dashboard from "./pages/Dashboard";
import DiseaseScan from "./pages/DiseaseScan";
import FarmerTools from "./pages/FarmerTools";
import HistoryPage from "./pages/HistoryPage";
import KnowledgeHub from "./pages/KnowledgeHub";
import NearbyShops from "./pages/NearbyShops";
import TreatmentGuide from "./pages/TreatmentGuide";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [lang, setLang] = useState(
    () => localStorage.getItem("agricare_lang") || "en"
  );
  const [health, setHealth] = useState(null);
  const [stats, setStats] = useState(null);
  const [openReportId, setOpenReportId] = useState(null);
  const [shopMedicineContext, setShopMedicineContext] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === "en" ? "ta" : "en";
      localStorage.setItem("agricare_lang", next);
      return next;
    });
  };

  const refreshHealth = useCallback(async () => {
    try {
      const data = await api.getHealth();
      setHealth(data);
      return data;
    } catch {
      setHealth({ offline: true, model_available: false });
      return null;
    }
  }, []);

  const refreshStats = useCallback(async () => {
    try {
      const data = await api.getStats();
      setStats(data);
    } catch {
      // keep existing or null if backend offline
    }
  }, []);

  useEffect(() => {
    refreshStats();
    let timerId = null;

    const pollHealth = async () => {
      const res = await refreshHealth();
      if (
        res &&
        (res.model_status === "loading" || res.model_status === "not_loaded")
      ) {
        timerId = setTimeout(pollHealth, 3000);
      }
    };

    pollHealth();
    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [refreshHealth, refreshStats]);

  const handleOpenReport = (scanId) => {
    setOpenReportId(scanId);
    setActiveTab("history");
  };

  const handleFindShopsForMedicine = (ctx) => {
    setShopMedicineContext(ctx);
    setActiveTab("shops");
  };

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      lang={lang}
      onToggleLang={toggleLang}
      t={t}
      health={health}
    >
      {activeTab === "dashboard" && (
        <Dashboard
          stats={stats}
          health={health}
          lang={lang}
          t={t}
          onNavigate={setActiveTab}
          onOpenReport={handleOpenReport}
          onRefreshStats={refreshStats}
        />
      )}

      {activeTab === "scan" && (
        <DiseaseScan
          lang={lang}
          t={t}
          health={health}
          onFindShops={handleFindShopsForMedicine}
          onScanSaved={() => {
            refreshStats();
            refreshHealth();
          }}
        />
      )}

      {activeTab === "treatments" && (
        <TreatmentGuide lang={lang} t={t} onFindShops={handleFindShopsForMedicine} />
      )}

      {activeTab === "shops" && (
        <NearbyShops
          t={t}
          shopMedicineContext={shopMedicineContext}
          onClearMedicineContext={() => setShopMedicineContext(null)}
        />
      )}

      {activeTab === "knowledge" && <KnowledgeHub lang={lang} t={t} />}

      {activeTab === "tools" && <FarmerTools lang={lang} t={t} />}

      {activeTab === "history" && (
        <HistoryPage
          lang={lang}
          t={t}
          initialReportId={openReportId}
          onClearInitialReport={() => setOpenReportId(null)}
          onHistoryChanged={refreshStats}
          onFindShops={handleFindShopsForMedicine}
        />
      )}
    </Layout>
  );
}

