import { useEffect, useState } from "react";
import type { BookDocument, LessonDocument } from "../../schema/document";
import type { LockedLessonPage } from "../../lib/book/stage/view/book-locked-lesson";
import type { RouteState } from "./studio-route";

export interface LibrarySummaryItem {
  folder: string;
  ok: boolean;
  book?: BookDocument;
  warnings?: string[];
  problem?: { message: string; file?: string };
}

/** Số sách máy chủ ghi sẵn trong trang; không có khi trang không do máy chủ xem trước dựng. */
function declaredCount(): number | undefined {
  if (typeof document === "undefined") return undefined;
  const value = document.querySelector('meta[name="mdx-example-count"]')?.getAttribute("content");
  return value ? Number(value) : undefined;
}

/** Danh sách sách mẫu, cùng sách và bài đang mở theo địa chỉ hiện tại. */
export function useLibrary(route: RouteState) {
  const [entries, setEntries] = useState<LibrarySummaryItem[]>([]);
  const [activeBook, setActiveBook] = useState<BookDocument | undefined>(undefined);
  const [activeLesson, setActiveLesson] = useState<LessonDocument | undefined>(undefined);
  /** Có giá trị khi máy chủ báo bài thuộc phần khóa; chỉ gồm tên bài và chương. */
  const [lockedPage, setLockedPage] = useState<LockedLessonPage | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(() => typeof fetch === "function");

  useEffect(() => {
    if (typeof fetch !== "function") return;
    fetch("/api/library")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { entries: LibrarySummaryItem[] }) => {
        setEntries(data.entries ?? []);
        setError(null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được thư viện sách"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setLockedPage(undefined);
    if (route.kind === "home" || route.kind === "templates" || route.kind === "catalog") {
      setActiveBook(undefined);
      setActiveLesson(undefined);
      return;
    }
    if (route.kind === "book") {
      const found = entries.find((e) => e.folder === route.book);
      setActiveBook(found?.book);
      setActiveLesson(undefined);
      return;
    }
    if (typeof fetch !== "function") return;
    fetch(`/api/lesson?book=${encodeURIComponent(route.book)}&lesson=${encodeURIComponent(route.lesson)}`)
      .then((r) => (r.ok || r.status === 403 ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { book?: BookDocument; lesson?: LessonDocument; page?: LockedLessonPage }) => {
        setLockedPage(data.page);
        setActiveBook(data.book);
        setActiveLesson(data.lesson);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được bài học"));
  }, [route, entries]);

  const exampleCount = entries.length || loading ? entries.length || declaredCount() : 0;

  return { entries, exampleCount, activeBook, activeLesson, lockedPage, error, loading };
}
