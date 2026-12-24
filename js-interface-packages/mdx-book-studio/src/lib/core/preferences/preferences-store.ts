"use client";

// Đọc, ghi và áp lựa chọn chủ đề, cỡ chữ. Lựa chọn đặt trên thẻ <html>, nên còn nguyên
// khi chuyển bài mà không tải lại trang.
import { useSyncExternalStore } from "react";

import {
  isReaderViewId,
  isTextSizeId,
  PREFERENCE_ATTRIBUTES,
  PREFERENCE_KEYS,
  type ReaderViewId,
  type TextSizeId,
} from "./preferences.ts";
import { isClassicThemeId, type ClassicThemeId } from "../tokens/classic-theme-tokens.ts";

export interface ReaderPreferences {
  /** `null`: người đọc chưa chọn, dùng mặc định của web. */
  theme: ClassicThemeId | null;
  textSize: TextSizeId | null;
  /** `null`: chưa chọn, đọc bằng cách cuộn. */
  view: ReaderViewId | null;
}

const NONE: ReaderPreferences = { theme: null, textSize: null, view: null };
const listeners = new Set<() => void>();
/** `null` cho tới khi đọc lần đầu. */
let current: ReaderPreferences | null = null;

function stored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // Trình duyệt chặn lưu trữ.
  }
}

function load(): ReaderPreferences {
  const theme = stored(PREFERENCE_KEYS.theme);
  const textSize = stored(PREFERENCE_KEYS.textSize);
  const view = stored(PREFERENCE_KEYS.view);
  return {
    theme: isClassicThemeId(theme) ? theme : null,
    textSize: isTextSizeId(textSize) ? textSize : null,
    view: isReaderViewId(view) ? view : null,
  };
}

function apply(preferences: ReaderPreferences) {
  const root = document.documentElement;
  for (const name of ["theme", "textSize", "view"] as const) {
    const value = preferences[name];
    if (value) root.setAttribute(PREFERENCE_ATTRIBUTES[name], value);
    else root.removeAttribute(PREFERENCE_ATTRIBUTES[name]);
  }
}

function publish(next: ReaderPreferences) {
  current = next;
  apply(next);
  listeners.forEach((listener) => listener());
}

function snapshot(): ReaderPreferences {
  current ??= load();
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Web chưa đặt đoạn mã chạy trước thì áp ở đây (khi đó có thể thấy chớp một lần).
  apply(snapshot());
  // Đổi ở thẻ trình duyệt khác thì thẻ này đổi theo.
  const onStorage = () => publish(load());
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function choose(change: Partial<ReaderPreferences>) {
  const next = { ...(current ?? NONE), ...change };
  for (const name of ["theme", "textSize", "view"] as const) {
    const value = change[name];
    if (!value) continue;
    try {
      window.localStorage.setItem(PREFERENCE_KEYS[name], value);
    } catch {
      // Không lưu được thì lựa chọn chỉ giữ tới khi tải lại trang.
    }
  }
  publish(next);
}

/** `preferences` là `null` khi mã chưa chạy trên trình duyệt. */
export function useReaderPreferences() {
  const preferences = useSyncExternalStore(subscribe, snapshot, () => null);
  return { preferences, choose };
}
