"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useLanguage } from "../contexts/LanguageContext";

export default function AddBookForm() {
  const addBook = useMutation(api.books.addBook);
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    genre: "",
    totalPages: "",
    status: "want-to-read" as "want-to-read" | "reading" | "read",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.author.trim()) {
      alert("Title and author are required!");
      return;
    }

    try {
      await addBook({
        title: formData.title,
        author: formData.author,
        isbn: formData.isbn || undefined,
        genre: formData.genre || undefined,
        totalPages: formData.totalPages ? parseInt(formData.totalPages) : undefined,
        status: formData.status,
      });

      // Reset form
      setFormData({
        title: "",
        author: "",
        isbn: "",
        genre: "",
        totalPages: "",
        status: "want-to-read",
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to add book:", error);
      alert("Failed to add book. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isOpen) {
    return (
      <div className="text-center">
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <span className="text-2xl">📚</span>
          {t("addBook.button")}
          <span className="text-xl">✨</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">📖</span>
        <h3 className="text-2xl font-bold text-slate-800">{t("addBook.title")}</h3>
        <div className="flex-1 h-px bg-gradient-to-r from-indigo-200 to-purple-200"></div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="title" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">📚</span>
              {t("addBook.bookTitle")} *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white hover:border-slate-400 font-medium"
              placeholder={t("addBook.titlePlaceholder")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="author" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">✍️</span>
              {t("addBook.author")} *
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white hover:border-slate-400 font-medium"
              placeholder={t("addBook.authorPlaceholder")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="genre" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">🏷️</span>
              {t("addBook.genre")}
            </label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white hover:border-slate-400 font-medium"
              placeholder={t("addBook.genrePlaceholder")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="totalPages" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">📄</span>
              {t("addBook.totalPages")}
            </label>
            <input
              type="number"
              id="totalPages"
              name="totalPages"
              value={formData.totalPages}
              onChange={handleChange}
              min="1"
              className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white hover:border-slate-400 font-medium"
              placeholder={t("addBook.pagesPlaceholder")}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="isbn" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">🔢</span>
              {t("addBook.isbn")}
            </label>
            <input
              type="text"
              id="isbn"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-white hover:border-slate-400 font-medium"
              placeholder={t("addBook.isbnPlaceholder")}
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label htmlFor="status" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="text-base">📋</span>
              {t("addBook.readingStatus")}
            </label>
            <div className="grid grid-cols-3 gap-3">
              <label className={`relative cursor-pointer rounded-xl border-2 p-4 text-center transition-all hover:bg-slate-50 ${formData.status === 'want-to-read' ? 'border-amber-400 bg-amber-50' : 'border-slate-200'}`}>
                <input
                  type="radio"
                  name="status"
                  value="want-to-read"
                  checked={formData.status === 'want-to-read'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="text-2xl mb-2">📚</div>
                <div className="font-semibold text-slate-700">{t("addBook.wantToRead")}</div>
                <div className="text-xs text-slate-500 mt-1">{t("addBook.planningToRead")}</div>
              </label>
              
              <label className={`relative cursor-pointer rounded-xl border-2 p-4 text-center transition-all hover:bg-slate-50 ${formData.status === 'reading' ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200'}`}>
                <input
                  type="radio"
                  name="status"
                  value="reading"
                  checked={formData.status === 'reading'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="text-2xl mb-2">📖</div>
                <div className="font-semibold text-slate-700">{t("addBook.reading")}</div>
                <div className="text-xs text-slate-500 mt-1">{t("addBook.currentlyReading")}</div>
              </label>
              
              <label className={`relative cursor-pointer rounded-xl border-2 p-4 text-center transition-all hover:bg-slate-50 ${formData.status === 'read' ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200'}`}>
                <input
                  type="radio"
                  name="status"
                  value="read"
                  checked={formData.status === 'read'}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className="text-2xl mb-2">✅</div>
                <div className="font-semibold text-slate-700">{t("addBook.completed")}</div>
                <div className="text-xs text-slate-500 mt-1">{t("addBook.finishedReading")}</div>
              </label>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-200">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <span className="text-lg">📚</span>
            {t("addBook.addToLibrary")}
            <span className="text-lg">✨</span>
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
          >
            <span className="text-lg">❌</span>
            {t("addBook.cancel")}
          </button>
        </div>
      </form>
    </div>
  );
}