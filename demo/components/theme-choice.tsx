"use client";

import { useEffect, useState, type ReactNode } from "react";

import type { BookDocument } from "../../src/core/document";
import { BookTheme } from "../../src/reader/themes/book-theme";
import {
  CLASSIC_THEMES,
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

const DESIGNS = [
  { id: "book", label: "Theo sách" },
  { id: "classic", label: "classic" },
  { id: "modern", label: "modern" },
] as const;

type DesignChoice = (typeof DESIGNS)[number]["id"];

const isDesignChoice = (value: unknown): value is DesignChoice => DESIGNS.some((item) => item.id === value);

/** Giao diện đang xem thử ở web xem trước. Không sửa file sách. */
const useDesignChoice = () => useStoredChoice<DesignChoice>("mdx-books.demo-design", isDesignChoice, "book");

export function DesignButtons() {
  const [design, choose] = useDesignChoice();
  return (
    <div data-part="toolbar" role="group" aria-label="Giao diện">
      <span>Giao diện:</span>
      {DESIGNS.map((item) => (
        <button key={item.id} type="button" aria-pressed={item.id === design} onClick={() => choose(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

type ThemedBook = Pick<BookDocument, "theme"> | undefined;

/** Vùng nội dung theo giao diện cuốn sách khai và chế độ màu đã chọn. */
export function ThemedArea({ book, children }: { book?: ThemedBook; children: ReactNode }) {
  const [theme] = useThemeChoice();
  return (
    <BookTheme book={book ?? {}} theme={theme}>
      {children}
    </BookTheme>
  );
}

/** Như `ThemedArea`, nhưng cho phép nút "Giao diện" đổi thử. Chỉ dùng cho khung xem trước bài, sách. */
export function TrialArea({ book, children }: { book?: ThemedBook; children: ReactNode }) {
  const [design] = useDesignChoice();
  const shown: ThemedBook = design === "book" ? book : design === "modern" ? { theme: "modern" } : {};
  return <ThemedArea book={shown}>{children}</ThemedArea>;
}
