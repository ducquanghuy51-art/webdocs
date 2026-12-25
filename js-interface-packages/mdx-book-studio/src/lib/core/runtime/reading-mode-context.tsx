"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

import { useReaderPreferences } from "../preferences/preferences-store.ts";
import { DEFAULT_READING_MODE, type ReadingMode } from "../tokens/index.ts";

const ReadingModeContext = createContext<ReadingMode>(DEFAULT_READING_MODE);

export function ReadingModeProvider({ mode, children }: { mode: ReadingMode; children: ReactNode }) {
  return <ReadingModeContext.Provider value={mode}>{children}</ReadingModeContext.Provider>;
}

const PRINT = "print";
function subscribePrint(onChange: () => void) {
  const query = window.matchMedia?.(PRINT);
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
}
const isPrinting = () => window.matchMedia?.(PRINT).matches ?? false;

/**
 * Kiểu đọc đang áp, cho thứ không lấy được màu bằng biến CSS (hình tính toán tự ghi mã màu).
 * Cùng thứ tự với `tokens.css`: đang in thì `paper`, rồi tới lựa chọn của người đọc, rồi tới mặc định của web.
 */
export function useReadingMode(): ReadingMode {
  const areaMode = useContext(ReadingModeContext);
  const { preferences } = useReaderPreferences();
  const printing = useSyncExternalStore(subscribePrint, isPrinting, () => false);
  return printing ? "paper" : (preferences?.theme ?? areaMode);
}
