"use client";

import { useEffect, useState, type ReactNode } from "react";

import type { HeaderStyle } from "../../src/reader/lesson-header";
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

export const HEADER_STYLES: { id: HeaderStyle; label: string }[] = [
  { id: "A", label: "Đầu trang A" },
  { id: "B", label: "Đầu trang B" },
  { id: "C", label: "Đầu trang C" },
];

const isHeaderStyle = (value: unknown): value is HeaderStyle =>
  HEADER_STYLES.some((item) => item.id === value);

export function useHeaderChoice() {
  return useStoredChoice<HeaderStyle>("mdx-books.header", isHeaderStyle, "A");
}

export function ChoiceButtons<T extends string>({
  name,
  items,
  selected,
  onChoose,
}: {
  name: string;
  items: readonly { id: T; label: string }[];
  selected: T;
  onChoose: (value: T) => void;
}) {
  return (
    <div data-part="toolbar" role="group" aria-label={name}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === selected}
          onClick={() => onChoose(item.id)}
        >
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
    <ChoiceButtons name="Chủ đề màu" items={CLASSIC_THEMES} selected={theme} onChoose={onChoose} />
  );
}

/** Vùng nội dung theo chủ đề đã chọn. */
export function ThemedArea({ children }: { children: ReactNode }) {
  const [theme] = useThemeChoice();
  return <ClassicTheme theme={theme}>{children}</ClassicTheme>;
}
