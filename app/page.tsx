"use client";

import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import StatsDashboard from "./components/StatsDashboard";
import LanguageToggle from "./components/LanguageToggle";
import { useLanguage } from "./contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-indigo-100 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-purple-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-amber-100 rounded-full opacity-20 blur-2xl"></div>
      </div>
      
      {/* Language Toggle */}
      <LanguageToggle />
      
      <div className="relative container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <span className="text-3xl">📚</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-slate-800 via-indigo-800 to-purple-800 bg-clip-text text-transparent mb-4 leading-tight">
            {t("header.title")}
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t("header.subtitle")}
          </p>
          
          {/* Stats Cards */}
          <div className="flex justify-center gap-6 mt-8">
            <div className="bg-white/70 backdrop-blur-sm border border-white/50 rounded-xl px-4 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">📖</span>
                <span className="text-sm font-semibold text-slate-700">{t("header.digitalLibrary")}</span>
              </div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm border border-white/50 rounded-xl px-4 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">✨</span>
                <span className="text-sm font-semibold text-slate-700">{t("header.readingProgress")}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="space-y-12">
          <section>
            <StatsDashboard />
          </section>
          
          <section>
            <AddBookForm />
          </section>
          
          <section>
            <BookList />
          </section>
        </div>

        {/* Footer */}
        <footer className="text-center mt-20 pt-8 border-t border-slate-200">
          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
            <span>{t("footer.madeWith")}</span>
            <span className="text-red-500 text-base">❤️</span>
            <span>{t("footer.forBookLovers")}</span>
            <span className="text-base">📚</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
