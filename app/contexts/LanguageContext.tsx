"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ko";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Header
    "header.title": "Book Recorder",
    "header.subtitle": "Track your reading journey, organize your personal library, and discover your next great read",
    "header.digitalLibrary": "Your Digital Library",
    "header.readingProgress": "Reading Progress",
    
    // Stats Dashboard
    "stats.title": "Reading Statistics",
    "stats.totalBooks": "Total Books",
    "stats.completed": "Completed",
    "stats.readingNow": "Reading Now",
    "stats.thisYear": "This Year",
    "stats.averageRating": "Average Rating",
    "stats.basedOn": "Based on {count} completed books",
    "stats.topGenres": "Top Genres",
    "stats.moreGenres": "+{count} more genres",
    "stats.completeBooks": "Complete some books to see genre distribution",
    "stats.readingGoal": "2025 Reading Goal",
    "stats.booksCompleted": "{count} books completed",
    "stats.setGoal": "Set your yearly reading goal to track progress! (Coming soon)",
    
    // Add Book Form
    "addBook.button": "Add New Book",
    "addBook.title": "Add New Book",
    "addBook.bookTitle": "Book Title",
    "addBook.author": "Author",
    "addBook.genre": "Genre",
    "addBook.totalPages": "Total Pages",
    "addBook.isbn": "ISBN",
    "addBook.readingStatus": "Reading Status",
    "addBook.wantToRead": "Want to Read",
    "addBook.reading": "Reading",
    "addBook.completed": "Completed",
    "addBook.planningToRead": "Planning to read",
    "addBook.currentlyReading": "Currently reading",
    "addBook.finishedReading": "Finished reading",
    "addBook.addToLibrary": "Add to Library",
    "addBook.cancel": "Cancel",
    "addBook.titlePlaceholder": "Enter the book title...",
    "addBook.authorPlaceholder": "Enter author name...",
    "addBook.genrePlaceholder": "e.g., Fiction, Mystery, Romance...",
    "addBook.pagesPlaceholder": "Enter total pages...",
    "addBook.isbnPlaceholder": "Enter ISBN number...",
    
    // Book List
    "bookList.title": "Your Library",
    "bookList.booksCount": "{filtered} of {total} book{plural}",
    "bookList.loading": "Loading your library...",
    "bookList.empty": "Your library is empty",
    "bookList.emptySubtitle": "Start building your reading collection by adding your first book!",
    "bookList.searchBooks": "Search Books",
    "bookList.filterByStatus": "Filter by Status",
    "bookList.filterByGenre": "Filter by Genre",
    "bookList.allStatus": "All Status",
    "bookList.allGenres": "All Genres",
    "bookList.clearFilters": "Clear All Filters",
    "bookList.noResults": "No books found",
    "bookList.noResultsSubtitle": "Try adjusting your search or filters",
    "bookList.readingProgress": "Reading Progress",
    "bookList.update": "Update",
    "bookList.remove": "Remove",
    "bookList.notes": "Notes",
    "bookList.started": "Started",
    "bookList.finished": "Finished",
    "bookList.pages": "{count} pages",
    "bookList.added": "Added",
    "bookList.complete": "{percent}% complete",
    "bookList.searchPlaceholder": "Search by title, author, or genre...",
    
    // Footer
    "footer.madeWith": "Made with",
    "footer.forBookLovers": "for book lovers",
    
    // Common
    "common.wantToRead": "Want to Read",
    "common.reading": "Reading",
    "common.read": "Read",
  },
  ko: {
    // Header
    "header.title": "나만의 독서 기록장",
    "header.subtitle": "독서 여정을 추적하고, 개인 도서관을 정리하며, 다음에 읽을 멋진 책을 발견하세요",
    "header.digitalLibrary": "디지털 도서관",
    "header.readingProgress": "독서 진행률",
    
    // Stats Dashboard  
    "stats.title": "독서 통계",
    "stats.totalBooks": "전체 도서",
    "stats.completed": "완독",
    "stats.readingNow": "읽는 중",
    "stats.thisYear": "올해",
    "stats.averageRating": "평균 평점",
    "stats.basedOn": "완독한 {count}권 기준",
    "stats.topGenres": "주요 장르",
    "stats.moreGenres": "+{count}개 장르 더보기",
    "stats.completeBooks": "완독한 책이 있으면 장르 분포를 확인할 수 있습니다",
    "stats.readingGoal": "2025년 독서 목표",
    "stats.booksCompleted": "{count}권 완독",
    "stats.setGoal": "연간 독서 목표를 설정해서 진행상황을 확인하세요! (곧 출시 예정)",
    
    // Add Book Form
    "addBook.button": "새 책 추가",
    "addBook.title": "새 책 추가",
    "addBook.bookTitle": "도서 제목",
    "addBook.author": "저자",
    "addBook.genre": "장르",
    "addBook.totalPages": "전체 페이지",
    "addBook.isbn": "ISBN",
    "addBook.readingStatus": "읽기 상태",
    "addBook.wantToRead": "읽고 싶은 책",
    "addBook.reading": "읽는 중",
    "addBook.completed": "완독",
    "addBook.planningToRead": "읽을 예정",
    "addBook.currentlyReading": "현재 읽는 중",
    "addBook.finishedReading": "읽기 완료",
    "addBook.addToLibrary": "도서관에 추가",
    "addBook.cancel": "취소",
    "addBook.titlePlaceholder": "도서 제목을 입력하세요...",
    "addBook.authorPlaceholder": "저자명을 입력하세요...",
    "addBook.genrePlaceholder": "예: 소설, 추리, 로맨스...",
    "addBook.pagesPlaceholder": "전체 페이지 수를 입력하세요...",
    "addBook.isbnPlaceholder": "ISBN 번호를 입력하세요...",
    
    // Book List
    "bookList.title": "나의 도서관",
    "bookList.booksCount": "전체 {total}권 중 {filtered}권{plural}",
    "bookList.loading": "도서관을 불러오는 중...",
    "bookList.empty": "도서관이 비어있습니다",
    "bookList.emptySubtitle": "첫 번째 책을 추가해서 독서 컬렉션을 시작해보세요!",
    "bookList.searchBooks": "도서 검색",
    "bookList.filterByStatus": "상태별 필터",
    "bookList.filterByGenre": "장르별 필터",
    "bookList.allStatus": "모든 상태",
    "bookList.allGenres": "모든 장르",
    "bookList.clearFilters": "필터 초기화",
    "bookList.noResults": "검색 결과가 없습니다",
    "bookList.noResultsSubtitle": "검색어나 필터를 조정해보세요",
    "bookList.readingProgress": "독서 진행률",
    "bookList.update": "업데이트",
    "bookList.remove": "제거",
    "bookList.notes": "메모",
    "bookList.started": "시작일",
    "bookList.finished": "완독일",
    "bookList.pages": "{count}페이지",
    "bookList.added": "추가일",
    "bookList.complete": "{percent}% 완료",
    "bookList.searchPlaceholder": "제목, 저자, 장르로 검색...",
    
    // Footer
    "footer.madeWith": "책을 사랑하는 사람들을 위해",
    "footer.forBookLovers": "만든 서비스",
    
    // Common
    "common.wantToRead": "읽고 싶은 책",
    "common.reading": "읽는 중",
    "common.read": "완독",
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string, params?: Record<string, string | number>): string => {
    let translation = translations[language][key as keyof typeof translations[typeof language]] || key;
    
    // Handle parameter substitution
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(`{${param}}`, String(value));
      });
    }
    
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}