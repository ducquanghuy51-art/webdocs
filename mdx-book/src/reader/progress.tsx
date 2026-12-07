"use client";

// Đánh dấu bài đã học (M2 nhóm 2). Người đọc tự đánh dấu; không đoán theo việc cuộn
// trang. Khi mã chưa chạy thì không hiện gì.
import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

import { NOT_LOADED, progressState } from "./progress-state.ts";
import { browserProgressStore, type ProgressStore } from "./progress-store.ts";
import { resumeIndex } from "./resume.ts";

const StoreContext = createContext<ProgressStore>(browserProgressStore);

/**
 * Thay nơi lưu tiến độ cho mọi thành phần bên trong. `store` gồm các hàm, nên phải đưa
 * vào từ một thành phần `"use client"` của web.
 */
export function ProgressProvider({ store, children }: { store: ProgressStore; children: ReactNode }) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

function useProgress(bookId: string) {
  const store = useContext(StoreContext);
  const state = useMemo(() => progressState(store, bookId), [store, bookId]);
  const snapshot = useSyncExternalStore(state.subscribe, state.snapshot, () => NOT_LOADED);
  return { ...snapshot, setDone: state.setDone };
}

/** Nút ở cuối bài. Web không đặt nút này ở trang phụ (bài có trường `part`). */
export function LessonDone({ bookId, lessonId }: { bookId: string; lessonId: string }) {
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
export function StartReading({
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
export function DoneMark({ bookId, lessonId }: { bookId: string; lessonId: string }) {
  const { done } = useProgress(bookId);
  return done?.has(lessonId) ? (
    <span data-part="done-mark" role="img" aria-label="đã học">
      ✓
    </span>
  ) : null;
}

/** Dòng "Đã học 1/2 bài". Chỉ đếm những bài còn có trong sách. */
export function DoneCount({ bookId, lessonIds }: { bookId: string; lessonIds: string[] }) {
  const { done } = useProgress(bookId);
  if (!done) return null;
  const count = lessonIds.filter((id) => done.has(id)).length;
  return (
    <p data-part="done-count">
      Đã học {count}/{lessonIds.length} bài
    </p>
  );
}
