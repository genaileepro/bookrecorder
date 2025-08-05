"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function BookList() {
  const books = useQuery(api.books.getBooks);
  const deleteBook = useMutation(api.books.deleteBook);
  const updateBook = useMutation(api.books.updateBook);
  const updateReadingProgress = useMutation(api.books.updateReadingProgress);
  const { t } = useLanguage();
  const [editingProgress, setEditingProgress] = useState<string | null>(null);
  const [tempPage, setTempPage] = useState<string>("");
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "want-to-read" | "reading" | "read">("all");
  const [genreFilter, setGenreFilter] = useState<string>("all");

  const handleDelete = async (id: Id<"books">) => {
    await deleteBook({ id });
  };

  const handleStatusChange = async (id: Id<"books">, status: "want-to-read" | "reading" | "read") => {
    await updateBook({ id, status });
  };

  const handleProgressEdit = (bookId: string, currentPage: number) => {
    setEditingProgress(bookId);
    setTempPage(currentPage.toString());
  };

  const handleProgressSave = async (bookId: Id<"books">) => {
    const pageNum = parseInt(tempPage);
    if (!isNaN(pageNum) && pageNum >= 0) {
      await updateReadingProgress({ id: bookId, currentPage: pageNum });
    }
    setEditingProgress(null);
    setTempPage("");
  };

  const handleProgressCancel = () => {
    setEditingProgress(null);
    setTempPage("");
  };

  // Filter and search logic
  const filteredBooks = books?.filter((book) => {
    // Search filter
    const matchesSearch = searchQuery === "" || 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.genre && book.genre.toLowerCase().includes(searchQuery.toLowerCase()));

    // Status filter
    const matchesStatus = statusFilter === "all" || book.status === statusFilter;

    // Genre filter
    const matchesGenre = genreFilter === "all" || book.genre === genreFilter;

    return matchesSearch && matchesStatus && matchesGenre;
  });

  // Get unique genres for filter dropdown
  const uniqueGenres = books ? [...new Set(books.map(book => book.genre).filter(Boolean))] : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "want-to-read": return "bg-amber-100 text-amber-800 border-amber-200";
      case "reading": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "read": return "bg-indigo-100 text-indigo-800 border-indigo-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "want-to-read": return "📚";
      case "reading": return "📖";
      case "read": return "✅";
      default: return "📋";
    }
  };

  if (books === undefined) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">{t("bookList.loading")}</p>
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">{t("bookList.empty")}</h3>
        <p className="text-slate-600">{t("bookList.emptySubtitle")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="text-2xl">📚</div>
        <h2 className="text-3xl font-bold text-slate-800">{t("bookList.title")}</h2>
        <div className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full">
          {t("bookList.booksCount", { filtered: filteredBooks?.length || 0, total: books.length, plural: books.length !== 1 ? 's' : '' })}
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-1">
            <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
              🔍 {t("bookList.searchBooks")}
            </label>
            <input
              type="text"
              id="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("bookList.searchPlaceholder")}
              className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white hover:border-slate-400 font-medium transition-colors"
            />
          </div>

          {/* Status Filter */}
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-slate-700 mb-2">
              📋 Filter by Status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white hover:border-slate-400 font-medium transition-colors"
            >
              <option value="all">All Status</option>
              <option value="want-to-read">Want to Read</option>
              <option value="reading">Currently Reading</option>
              <option value="read">Completed</option>
            </select>
          </div>

          {/* Genre Filter */}
          <div>
            <label htmlFor="genre-filter" className="block text-sm font-medium text-slate-700 mb-2">
              🏷️ Filter by Genre
            </label>
            <select
              id="genre-filter"
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              className="w-full border-2 border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white hover:border-slate-400 font-medium transition-colors"
            >
              <option value="all">All Genres</option>
              {uniqueGenres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {(searchQuery || statusFilter !== "all" || genreFilter !== "all") && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setGenreFilter("all");
              }}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              🗑️ Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* No Results Message */}
      {filteredBooks && filteredBooks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No books found</h3>
          <p className="text-slate-600">Try adjusting your search or filters</p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {filteredBooks?.map((book) => (
          <div key={book._id} className="group bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:border-indigo-200">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-3 mb-2">
                  <div className="text-2xl shrink-0">📖</div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-slate-900 leading-6 truncate">{book.title}</h3>
                    <p className="text-slate-600 font-medium mt-1">by {book.author}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full border ${getStatusColor(book.status)}`}>
                    <span>{getStatusIcon(book.status)}</span>
                    {book.status === "want-to-read" ? "Want to Read" : 
                     book.status === "reading" ? "Reading" : "Completed"}
                  </span>
                  
                  {book.genre && (
                    <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      🏷️ {book.genre}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-2 ml-4">
                <select 
                  value={book.status} 
                  onChange={(e) => handleStatusChange(book._id, e.target.value as any)}
                  className="text-sm border-2 border-slate-300 rounded-lg px-3 py-1.5 bg-white hover:border-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-colors text-slate-900 font-medium"
                >
                  <option value="want-to-read">Want to Read</option>
                  <option value="reading">Reading</option>
                  <option value="read">Completed</option>
                </select>
                
                <button
                  onClick={() => handleDelete(book._id)}
                  className="text-xs text-red-600 hover:text-red-700 px-3 py-1.5 border border-red-200 rounded-lg hover:bg-red-50 transition-colors font-medium"
                >
                  🗑️ Remove
                </button>
              </div>
            </div>
            
            {/* Reading Progress */}
            {book.status === "reading" && book.totalPages && (
              <div className="mb-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-emerald-800 flex items-center gap-1">
                    📈 Reading Progress
                  </span>
                  {editingProgress === book._id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={tempPage}
                        onChange={(e) => setTempPage(e.target.value)}
                        className="w-16 px-2 py-1 text-xs border-2 border-emerald-300 rounded text-slate-900 font-semibold bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        min="0"
                        max={book.totalPages}
                      />
                      <button
                        onClick={() => handleProgressSave(book._id)}
                        className="text-xs px-2 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                      >
                        ✓
                      </button>
                      <button
                        onClick={handleProgressCancel}
                        className="text-xs px-2 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleProgressEdit(book._id, book.currentPage || 0)}
                      className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200"
                    >
                      📝 Update
                    </button>
                  )}
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="w-full bg-emerald-200 rounded-full h-2">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(((book.currentPage || 0) / book.totalPages) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-emerald-700">
                    {book.currentPage || 0} / {book.totalPages}
                  </span>
                </div>
                
                <div className="text-xs text-emerald-600 mt-1">
                  {Math.round(((book.currentPage || 0) / book.totalPages) * 100)}% complete
                </div>
              </div>
            )}

            {book.rating && (
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < book.rating! ? 'text-yellow-400' : 'text-slate-300'}`}>
                      ⭐
                    </span>
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-700">{book.rating}/5</span>
              </div>
            )}
            
            {book.notes && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm">💭</span>
                  <span className="text-sm font-semibold text-slate-700">Notes</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{book.notes}</p>
              </div>
            )}
            
            <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100">
              {book.dateStarted && (
                <div className="flex items-center gap-1">
                  <span>🟢</span>
                  <span>Started: {new Date(book.dateStarted).toLocaleDateString()}</span>
                </div>
              )}
              {book.dateRead && (
                <div className="flex items-center gap-1">
                  <span>✅</span>
                  <span>Finished: {new Date(book.dateRead).toLocaleDateString()}</span>
                </div>
              )}
              {book.totalPages && (
                <div className="flex items-center gap-1">
                  <span>📄</span>
                  <span>{book.totalPages} pages</span>
                </div>
              )}
              {book.isbn && (
                <div className="flex items-center gap-1">
                  <span>🔢</span>
                  <span>ISBN: {book.isbn}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <span>⏰</span>
                <span>Added: {new Date(book.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}