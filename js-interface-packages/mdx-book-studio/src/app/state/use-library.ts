import { useEffect, useState } from "react";
import type { BookDocument, LessonDocument } from "../../schema/document";
import type { RouteState } from "./studio-route";

export interface LibrarySummaryItem {
  folder: string;
  ok: boolean;
  book?: BookDocument;
  warnings?: string[];
  problem?: { message: string; file?: string };
}

/** Danh sách sách mẫu, cùng sách và bài đang mở theo địa chỉ hiện tại. */
export function useLibrary(route: RouteState) {
  const [entries, setEntries] = useState<LibrarySummaryItem[]>([]);
  const [activeBook, setActiveBook] = useState<BookDocument | undefined>(undefined);
  const [activeLesson, setActiveLesson] = useState<LessonDocument | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof fetch !== "function") return;
    fetch("/api/library")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { entries: LibrarySummaryItem[] }) => {
        setEntries(data.entries ?? []);
        setError(null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được thư viện sách"));
  }, []);

  useEffect(() => {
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
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { book?: BookDocument; lesson?: LessonDocument }) => {
        setActiveBook(data.book);
        setActiveLesson(data.lesson);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Không tải được bài học"));
  }, [route, entries]);

  return { entries, activeBook, activeLesson, error };
}
