"use client";

import { useEffect, useState, type ReactNode } from "react";

import {
  CLASSIC_THEMES,
  ClassicTheme,
  isClassicThemeId,
  type ClassicThemeId,
} from "../../src/reader/themes/classic/theme-root";

/**
 * Một lựa chọn dùng chung cho trang ngoài và các khung nhúng: khi một trang đổi, trình
 * duyệt gửi sự kiện "storage" cho các khung cùng địa chỉ.
 */
function useStoredChoice<T extends string>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): [T, (value: T) => void] {
  const [choice, setChoice] = useState<T>(fallback);

  useEffect(() => {
    const read = () => {
      try {
        const stored = window.localStorage.getItem(key);
        if (isValid(stored)) setChoice(stored);
      } catch {
        // Trình duyệt chặn lưu trữ: giữ giá trị mặc định.
      }
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, [key, isValid]);

  const choose = (next: T) => {
    setChoice(next);
    try {
      window.localStorage.setItem(key, next);
    } catch {
      // Không lưu được thì chỉ trang này đổi.
    }
  };

  return [choice, choose];
}

export function useThemeChoice() {
  return useStoredChoice<ClassicThemeId>("mdx-books.theme", isClassicThemeId, "paper");
}

/** Phương án đặt nút chủ đề, cỡ chữ, để chủ dự án so và chọn (M2 nhóm 2). */
export const OPTIONS_STYLES = [
  { id: "menu", label: "Tùy chọn: 1. Gập cạnh mục lục" },
  { id: "bar", label: "2. Hàng nút luôn hiện" },
] as const;

export type OptionsStyleId = (typeof OPTIONS_STYLES)[number]["id"];

const isOptionsStyleId = (value: unknown): value is OptionsStyleId =>
  OPTIONS_STYLES.some((item) => item.id === value);

export function useOptionsStyle() {
  return useStoredChoice<OptionsStyleId>("mdx-books.options-style", isOptionsStyleId, "menu");
}

export function OptionsStyleButtons() {
  const [style, choose] = useOptionsStyle();
  return (
    <div data-part="toolbar" role="group" aria-label="Phương án tùy chọn đọc">
      {OPTIONS_STYLES.map((item) => (
        <button key={item.id} type="button" aria-pressed={item.id === style} onClick={() => choose(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function ThemeButtons({
  theme,
  onChoose,
}: {
  theme: ClassicThemeId;
  onChoose: (theme: ClassicThemeId) => void;
}) {
  return (
    <div data-part="toolbar" role="group" aria-label="Chủ đề màu">
      {CLASSIC_THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === theme}
          onClick={() => onChoose(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

/** Vùng nội dung theo chủ đề đã chọn. */
export function ThemedArea({ children }: { children: ReactNode }) {
  const [theme] = useThemeChoice();
  return <ClassicTheme theme={theme}>{children}</ClassicTheme>;
}
