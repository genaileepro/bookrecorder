"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useLanguage } from "../contexts/LanguageContext";

export default function StatsDashboard() {
  const stats = useQuery(api.books.getReadingStats);
  const { t } = useLanguage();

  if (stats === undefined) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-200 rounded mb-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-slate-100 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const genreEntries = stats.genreDistribution.sort((a, b) => b.count - a.count);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">📊</span>
        <h2 className="text-2xl font-bold text-slate-800">{t("stats.title")}</h2>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center border border-blue-200">
          <div className="text-2xl mb-1">📚</div>
          <div className="text-2xl font-bold text-blue-800">{stats.totalBooks}</div>
          <div className="text-sm text-blue-600 font-medium">{t("stats.totalBooks")}</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center border border-green-200">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-2xl font-bold text-green-800">{stats.completedBooks}</div>
          <div className="text-sm text-green-600 font-medium">{t("stats.completed")}</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 text-center border border-orange-200">
          <div className="text-2xl mb-1">📖</div>
          <div className="text-2xl font-bold text-orange-800">{stats.currentlyReading}</div>
          <div className="text-sm text-orange-600 font-medium">{t("stats.readingNow")}</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center border border-purple-200">
          <div className="text-2xl mb-1">🎯</div>
          <div className="text-2xl font-bold text-purple-800">{stats.booksThisYear}</div>
          <div className="text-sm text-purple-600 font-medium">{t("stats.thisYear")}</div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Average Rating */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 border border-yellow-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">⭐</span>
            <h3 className="font-semibold text-yellow-800">{t("stats.averageRating")}</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold text-yellow-800">
              {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : "—"}
            </div>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-lg ${i < Math.round(stats.averageRating) ? 'text-yellow-500' : 'text-yellow-300'}`}>
                  ⭐
                </span>
              ))}
            </div>
          </div>
          <div className="text-sm text-yellow-600 mt-1">
            {t("stats.basedOn", { count: stats.completedBooks })}
          </div>
        </div>

        {/* Genre Distribution */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 border border-indigo-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🏷️</span>
            <h3 className="font-semibold text-indigo-800">{t("stats.topGenres")}</h3>
          </div>
          {genreEntries.length > 0 ? (
            <div className="space-y-2">
              {genreEntries.slice(0, 4).map((genreEntry) => (
                <div key={genreEntry.genre} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-indigo-700 truncate pr-2">{genreEntry.genre}</span>
                  <div className="flex items-center gap-2">
                    <div className="bg-indigo-200 rounded-full h-2 w-16 overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-full transition-all duration-300"
                        style={{ width: `${(genreEntry.count / Math.max(...genreEntries.map(e => e.count))) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-indigo-800 min-w-[20px]">{genreEntry.count}</span>
                  </div>
                </div>
              ))}
              {genreEntries.length > 4 && (
                <div className="text-xs text-indigo-600 pt-1">
                  {t("stats.moreGenres", { count: genreEntries.length - 4 })}
                </div>
              )}
            </div>
          ) : (
            <div className="text-sm text-indigo-600 italic">
              {t("stats.completeBooks")}
            </div>
          )}
        </div>
      </div>

      {/* Reading Goals Section (Placeholder) */}
      <div className="mt-6 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span className="font-semibold text-slate-700">{t("stats.readingGoal")}</span>
          </div>
          <div className="text-sm text-slate-500">
            {t("stats.booksCompleted", { count: stats.booksThisYear })}
          </div>
        </div>
        <div className="mt-2 text-xs text-slate-500">
          {t("stats.setGoal")}
        </div>
      </div>
    </div>
  );
}