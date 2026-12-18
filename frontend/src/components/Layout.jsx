import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Calculator,
  Camera,
  Download,
  History,
  Languages,
  LayoutDashboard,
  Leaf,
  MapPin,
  Menu,
  ShieldCheck,
  Sprout,
  Stethoscope,
  WifiOff,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", icon: LayoutDashboard },
  { id: "scan", icon: Camera },
  { id: "treatments", icon: Stethoscope },
  { id: "shops", icon: MapPin },
  { id: "knowledge", icon: BookOpen },
  { id: "tools", icon: Calculator },
  { id: "history", icon: History },
];

const MOBILE_BOTTOM_ITEMS = [
  { id: "dashboard", icon: LayoutDashboard },
  { id: "scan", icon: Camera },
  { id: "treatments", icon: Stethoscope },
  { id: "shops", icon: MapPin },
];

export default function Layout({
  activeTab,
  onTabChange,
  lang,
  onToggleLang,
  t,
  health,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() =>
    typeof window !== "undefined" &&
    (window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true)
  );
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setInstallPrompt(null);
    }
  };

  const handleSelect = (id) => {
    onTabChange(id);
    setMobileOpen(false);
  };

  const renderStatusBadge = () => {
    if (!health) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          {t.status.modelLoading}
        </span>
      );
    }
    if (health.offline) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          {t.status.backendOffline}
        </span>
      );
    }
    if (health.model_available) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          {t.status.modelReady}
        </span>
      );
    }
    if (health.model_status === "loading" || health.model_status === "not_loaded") {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          {t.status.modelLoading}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
        <span className="w-2 h-2 rounded-full bg-rose-500" />
        {t.status.modelUnavailable}
      </span>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-forest-950 via-forest-900 to-[#0d3b1e] text-white">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-forest-600 flex items-center justify-center shadow-lg shadow-emerald-950/40">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg tracking-tight leading-none text-white">
              {t.brandName}
            </div>
            <div className="text-[11px] text-emerald-200/80 font-medium mt-1">
              {t.brandTagline}
            </div>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-emerald-100 hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                active
                  ? "bg-emerald-500/20 text-white border border-emerald-400/30 shadow-sm"
                  : "text-emerald-100/80 hover:bg-white/10 hover:text-white border border-transparent"
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 ${
                  active ? "text-emerald-300" : "text-emerald-300/70"
                }`}
              />
              <span className="truncate text-left">{t.nav[id]}</span>
            </button>
          );
        })}

        {installPrompt && !isInstalled && (
          <button
            onClick={handleInstallClick}
            className="w-full mt-3 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-forest-950 text-sm font-bold shadow-md transition-all"
          >
            <Download className="w-5 h-5 shrink-0" />
            <span>{lang === "ta" ? "ஆப் நிறுவு (PWA)" : "Install Mobile / Desktop App"}</span>
          </button>
        )}
      </nav>

      {/* Bottom info card */}
      <div className="p-4 border-t border-white/10">
        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {health?.gemini_configured
                ? "Gemini Vision + PlantVillage"
                : "PlantVillage Vision AI"}
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-emerald-100/70">
            {lang === "ta"
              ? "மொபைல் & கணினியில் PWA ஆப் போல பயன்படுத்தலாம்."
              : "Installable PWA for mobile phones, tablets, and desktop browsers."}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#f4faf5]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen shadow-xl shadow-forest-950/10 z-20">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-forest-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white/85 backdrop-blur-md border-b border-emerald-100 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-emerald-200 text-forest-800 hover:bg-emerald-50"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 min-w-0">
                <Leaf className="w-5 h-5 text-forest-700 hidden sm:block shrink-0" />
                <h1 className="text-base sm:text-lg font-bold text-forest-950 truncate">
                  {t.nav[activeTab]}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="hidden md:block">{renderStatusBadge()}</div>

              {installPrompt && !isInstalled && (
                <button
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-forest-900 text-xs sm:text-sm font-bold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {lang === "ta" ? "நிறுவு" : "Install App"}
                  </span>
                </button>
              )}

              <button
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-forest-800 text-xs sm:text-sm font-semibold transition-colors"
                title="Switch Language (English / Tamil)"
              >
                <Languages className="w-4 h-4 text-forest-700" />
                <span>{lang === "en" ? "தமிழ்" : "English"}</span>
              </button>

              {activeTab !== "scan" && (
                <button
                  onClick={() => onTabChange("scan")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
                >
                  <Camera className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.common.quickScan}</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {isOffline && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center justify-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              You are offline. Knowledge Hub and Farmer Tools remain available; live weather, shops, and cloud AI require internet.
            </span>
          </div>
        )}

        {/* Page body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pb-8 max-w-7xl w-full mx-auto animate-fade-slide-up">
          {children}
        </main>
      </div>

      {/* Mobile App Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-emerald-100 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {MOBILE_BOTTOM_ITEMS.map(({ id, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-semibold transition-colors ${
                active ? "text-forest-800 bg-emerald-50" : "text-slate-500"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "text-forest-700" : "text-slate-500"}`} />
              <span className="truncate max-w-[68px]">{t.nav[id]}</span>
            </button>
          );
        })}
        <button
          onClick={() => setMobileOpen(true)}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-semibold ${
            ["knowledge", "tools", "history"].includes(activeTab)
              ? "text-forest-800 bg-emerald-50"
              : "text-slate-500"
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>{lang === "ta" ? "மேலும்" : "More"}</span>
        </button>
      </nav>
    </div>
  );
}
