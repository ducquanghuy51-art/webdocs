"use client";

import type { ReactNode } from "react";

import { useProgress } from "../../../core/progress/progress-context.tsx";
import { resumeIndex } from "../transitions/book-resume.ts";

/** Nút ở cuối bài. Web không đặt nút này ở trang phụ (bài có trường `part`). */
export function BookLessonDone({ bookId, lessonId }: { bookId: string; lessonId: string }) {
  const { done, error, setDone } = useProgress(bookId);
  if (!done) return null;
  const marked = done.has(lessonId);
  return (
    <div data-part="nav-shell" data-nav="done">
      <div data-block="lesson-done">
        <button type="button" aria-pressed={marked} onClick={() => void setDone(lessonId, !marked)}>
          {marked ? "✓ Đã học" : "Đánh dấu đã học"}
        </button>
        <p data-part="status" role="status">
          {error}
        </p>
      </div>
    </div>
  );
}

/** Nút đọc ở trang sách. Khi mã chưa chạy thì là "Bắt đầu đọc". */
export function BookStartReading({
  bookId,
  lessonIds,
  start,
  resume,
}: {
  bookId: string;
  lessonIds: string[];
  /** Liên kết "Bắt đầu đọc". */
  start: ReactNode;
  /** Liên kết "Đọc tiếp" của từng bài, cùng thứ tự với `lessonIds`. */
  resume: ReactNode[];
}) {
  const { done } = useProgress(bookId);
  const index = done ? resumeIndex(lessonIds, done) : null;
  return <div data-part="start-row">{index === null ? start : resume[index]}</div>;
}

/** Dấu ✓ bên bài đã học trong mục lục. */
export function BookDoneMark({ bookId, lessonId }: { bookId: string; lessonId: string }) {
  const { done } = useProgress(bookId);
  return done?.has(lessonId) ? (
    <span data-part="done-mark" role="img" aria-label="đã học">
      ✓
    </span>
  ) : null;
}

/** Dòng "Đã học 1/2 bài". Chỉ đếm những bài còn có trong sách. */
export function BookDoneCount({ bookId, lessonIds }: { bookId: string; lessonIds: string[] }) {
  const { done } = useProgress(bookId);
  if (!done) return null;
  const count = lessonIds.filter((id) => done.has(id)).length;
  return (
    <p data-part="done-count">
      Đã học {count}/{lessonIds.length} bài
    </p>
  );
}
