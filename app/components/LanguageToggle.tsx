"use client";

import { useLanguage } from "../contexts/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="bg-white/90 backdrop-blur-sm border border-white/50 rounded-xl shadow-lg overflow-hidden">
        <div className="flex">
          <button
            onClick={() => setLanguage("en")}
            className={`px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              language === "en"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
            }`}
          >
            🇺🇸 EN
          </button>
          <button
            onClick={() => setLanguage("ko")}
            className={`px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              language === "ko"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-800 hover:bg-slate-50"
            }`}
          >
            🇰🇷 한글
          </button>
        </div>
      </div>
    </div>
  );
}