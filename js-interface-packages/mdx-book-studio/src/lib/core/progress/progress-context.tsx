"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

import { NOT_LOADED, progressState } from "../state/progress-state.ts";
import { browserProgressStore, type ProgressStore } from "./progress-store.ts";

const StoreContext = createContext<ProgressStore>(browserProgressStore);

/**
 * Thay nơi lưu tiến độ cho mọi thành phần bên trong. `store` gồm các hàm, nên phải đưa
 * vào từ một thành phần `"use client"` của web.
 */
export function ProgressProvider({ store, children }: { store: ProgressStore; children: ReactNode }) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useProgress(bookId: string) {
  const store = useContext(StoreContext);
  const state = useMemo(() => progressState(store, bookId), [store, bookId]);
  const snapshot = useSyncExternalStore(state.subscribe, state.snapshot, () => NOT_LOADED);
  return { ...snapshot, setDone: state.setDone };
}
