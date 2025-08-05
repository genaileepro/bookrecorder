import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getBooks = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("books").order("desc").collect();
  },
});

export const addBook = mutation({
  args: {
    title: v.string(),
    author: v.string(),
    isbn: v.optional(v.string()),
    genre: v.optional(v.string()),
    totalPages: v.optional(v.number()),
    status: v.union(v.literal("want-to-read"), v.literal("reading"), v.literal("read")),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const bookData: any = {
      ...args,
      createdAt: now,
    };

    // 읽기 시작할 때 자동으로 시작 날짜 설정
    if (args.status === "reading") {
      bookData.dateStarted = now;
      bookData.currentPage = 0;
    }

    return await ctx.db.insert("books", bookData);
  },
});

export const updateBook = mutation({
  args: {
    id: v.id("books"),
    title: v.optional(v.string()),
    author: v.optional(v.string()),
    isbn: v.optional(v.string()),
    genre: v.optional(v.string()),
    totalPages: v.optional(v.number()),
    currentPage: v.optional(v.number()),
    dateStarted: v.optional(v.number()),
    dateRead: v.optional(v.number()),
    rating: v.optional(v.number()),
    notes: v.optional(v.string()),
    status: v.optional(v.union(v.literal("want-to-read"), v.literal("reading"), v.literal("read"))),
  },
  handler: async (ctx, { id, ...updates }) => {
    const book = await ctx.db.get(id);
    if (!book) throw new Error("Book not found");

    const now = Date.now();
    const updatedData: any = { ...updates };

    // 상태 변경 시 자동 날짜 설정
    if (updates.status) {
      if (updates.status === "reading" && book.status !== "reading") {
        updatedData.dateStarted = now;
        if (!book.currentPage) updatedData.currentPage = 0;
      }
      if (updates.status === "read" && book.status !== "read") {
        updatedData.dateRead = now;
        if (book.totalPages) updatedData.currentPage = book.totalPages;
      }
    }

    return await ctx.db.patch(id, updatedData);
  },
});

// 독서 진행률 업데이트 전용 함수
export const updateReadingProgress = mutation({
  args: {
    id: v.id("books"),
    currentPage: v.number(),
  },
  handler: async (ctx, { id, currentPage }) => {
    const book = await ctx.db.get(id);
    if (!book) throw new Error("Book not found");

    const updates: any = { currentPage };

    // 현재 페이지가 총 페이지와 같으면 완료 처리
    if (book.totalPages && currentPage >= book.totalPages) {
      updates.status = "read";
      updates.dateRead = Date.now();
      updates.currentPage = book.totalPages;
    }

    return await ctx.db.patch(id, updates);
  },
});

// 통계 조회 함수
export const getReadingStats = query({
  args: {},
  handler: async (ctx) => {
    const books = await ctx.db.query("books").collect();
    
    const currentYear = new Date().getFullYear();
    const thisYearBooks = books.filter(book => {
      if (!book.dateRead) return false;
      return new Date(book.dateRead).getFullYear() === currentYear;
    });

    // 장르 통계를 배열 형태로 생성 (한글 키 문제 해결)
    const genreMap = new Map<string, number>();
    books.forEach(book => {
      if (book.genre && book.status === "read") {
        genreMap.set(book.genre, (genreMap.get(book.genre) || 0) + 1);
      }
    });
    
    const genreStats = Array.from(genreMap.entries()).map(([genre, count]) => ({
      genre,
      count
    }));

    const completedBooks = books.filter(book => book.status === "read");
    const averageRating = completedBooks.length > 0 
      ? completedBooks.reduce((sum, book) => sum + (book.rating || 0), 0) / completedBooks.length
      : 0;

    return {
      totalBooks: books.length,
      booksThisYear: thisYearBooks.length,
      completedBooks: completedBooks.length,
      currentlyReading: books.filter(book => book.status === "reading").length,
      wantToRead: books.filter(book => book.status === "want-to-read").length,
      averageRating: Math.round(averageRating * 10) / 10,
      genreDistribution: genreStats,
    };
  },
});

export const deleteBook = mutation({
  args: {
    id: v.id("books"),
  },
  handler: async (ctx, { id }) => {
    return await ctx.db.delete(id);
  },
});