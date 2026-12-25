// Trạng thái tiến độ dùng chung cho mọi chỗ trên một trang (nút cuối bài, dấu ✓ ở mục
// lục). Không dùng React, để kiểm được riêng.
import type { ProgressStore } from "../progress/progress-store.ts";

export interface ProgressSnapshot {
  /** `null` khi chưa đọc xong kho. */
  done: ReadonlySet<string> | null;
  error: string | null;
}

export const NOT_LOADED: ProgressSnapshot = { done: null, error: null };

export interface ProgressState {
  snapshot(): ProgressSnapshot;
  subscribe(listener: () => void): () => void;
  setDone(lessonId: string, done: boolean): Promise<void>;
}

function create(store: ProgressStore, bookId: string): ProgressState {
  let state = NOT_LOADED;
  let stop: (() => void) | undefined;
  const listeners = new Set<() => void>();

  const publish = (next: ProgressSnapshot) => {
    state = next;
    listeners.forEach((listener) => listener());
  };
  const reload = async () => {
    try {
      publish({ done: new Set(await store.load(bookId)), error: null });
    } catch {
      publish({ done: state.done ?? new Set(), error: "Chưa đọc được tiến độ." });
    }
  };
  const withLesson = (lessonId: string, done: boolean) => {
    const next = new Set(state.done);
    if (done) next.add(lessonId);
    else next.delete(lessonId);
    return next;
  };

  return {
    snapshot: () => state,
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) {
        stop = store.subscribe?.(bookId, () => void reload());
        void reload();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) stop?.();
      };
    },
    async setDone(lessonId, done) {
      const before = state.done?.has(lessonId) ?? false;
      // Hiện ngay; nếu kho báo lỗi thì trả lại như cũ.
      publish({ done: withLesson(lessonId, done), error: null });
      try {
        await store.setDone(bookId, lessonId, done);
      } catch {
        publish({ done: withLesson(lessonId, before), error: "Chưa lưu được. Hãy thử lại." });
      }
    },
  };
}

const states = new WeakMap<ProgressStore, Map<string, ProgressState>>();

export function progressState(store: ProgressStore, bookId: string): ProgressState {
  const books = states.get(store) ?? new Map<string, ProgressState>();
  states.set(store, books);
  const found = books.get(bookId) ?? create(store, bookId);
  books.set(bookId, found);
  return found;
}
