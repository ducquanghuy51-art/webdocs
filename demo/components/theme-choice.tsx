"use client";

import { useEffect, useState, type ReactNode } from "react";

import {
  CLASSIC_THEMES,
  ClassicTheme,
  isClassicThemeId,
  type ClassicThemeId,
} from "../../src/reader/themes/classic/theme-root";

const KEY = "mdx-books.theme";

/**
 * Chủ đề đang chọn, dùng chung cho trang ngoài và các khung nhúng: khi một trang đổi,
 * trình duyệt gửi sự kiện "storage" cho các khung cùng địa chỉ.
 */
export function useThemeChoice(): [ClassicThemeId, (theme: ClassicThemeId) => void] {
  const [theme, setTheme] = useState<ClassicThemeId>("paper");

  useEffect(() => {
    const read = () => {
      try {
        const stored = window.localStorage.getItem(KEY);
        if (isClassicThemeId(stored)) setTheme(stored);
      } catch {
        // Trình duyệt chặn lưu trữ: giữ chủ đề mặc định.
      }
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  const choose = (next: ClassicThemeId) => {
    setTheme(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      // Không lưu được thì chỉ trang này đổi.
    }
  };

  return [theme, choose];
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
export function ThemedArea({ children, buttons }: { children: ReactNode; buttons?: boolean }) {
  const [theme, choose] = useThemeChoice();
  return (
    <>
      {buttons ? <ThemeButtons theme={theme} onChoose={choose} /> : null}
      <ClassicTheme theme={theme}>{children}</ClassicTheme>
    </>
  );
}
