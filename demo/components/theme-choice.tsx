"use client";

import { useEffect, useState, type ReactNode } from "react";

import type { BookDocument } from "../../src/core/document";
import { BookTheme } from "../../src/reader/themes/book-theme";
import {
  CLASSIC_THEMES,
  isClassicThemeId,
  type ClassicThemeId,
} from "../../src/reader/themes/classic/theme-root";
import {
  DESIGN_KEY,
  DESIGNS,
  designCookie,
  designFromCookies,
  isDesignChoice,
  type DesignChoice,
} from "../lib/design-choice";

/** Bản ghi thứ hai của một lựa chọn, ở nơi máy chủ đọc được. Phải là đối tượng cố định. */
type Mirror<T> = { load: () => T | undefined; save: (value: T) => void };

/**
 * Một lựa chọn dùng chung cho trang ngoài và các khung nhúng: khi một trang đổi, trình
 * duyệt gửi sự kiện "storage" cho các khung cùng địa chỉ.
 */
export function useStoredChoice<T extends string>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
  mirror?: Mirror<T>,
): [T, (value: T) => void] {
  const [choice, setChoice] = useState<T>(fallback);

  useEffect(() => {
    const read = () => {
      try {
        const stored = window.localStorage.getItem(key);
        if (isValid(stored)) {
          setChoice(stored);
          // Lựa chọn đã bấm từ trước mà máy chủ chưa biết thì ghi bù.
          mirror?.save(stored);
          return;
        }
        const mirrored = mirror?.load();
        if (mirrored !== undefined) setChoice(mirrored);
      } catch {
        // Trình duyệt chặn lưu trữ: giữ giá trị mặc định.
      }
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, [key, isValid, mirror]);

  const choose = (next: T) => {
    setChoice(next);
    // Ghi trước localStorage: khung nhúng đổi theo sự kiện "storage" và có thể tải lại ngay.
    mirror?.save(next);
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

const designMirror: Mirror<DesignChoice> = {
  load: () => designFromCookies(document.cookie),
  save: (design) => {
    document.cookie = designCookie(design);
  },
};

/** Giao diện đang xem thử ở web xem trước. Không sửa file sách. */
const useDesignChoice = (initial: DesignChoice = "book") =>
  useStoredChoice<DesignChoice>(DESIGN_KEY, isDesignChoice, initial, designMirror);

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

/**
 * Như `ThemedArea`, nhưng cho phép nút "Giao diện" đổi thử. Chỉ dùng cho khung xem trước bài, sách.
 * `initialDesign` do máy chủ đọc từ cookie, để lần vẽ đầu đã đúng giao diện.
 */
export function TrialArea({
  book,
  initialDesign,
  children,
}: {
  book?: ThemedBook;
  initialDesign?: DesignChoice;
  children: ReactNode;
}) {
  const [design] = useDesignChoice(initialDesign);
  const shown: ThemedBook = design === "book" ? book : design === "modern" ? { theme: "modern" } : {};
  return <ThemedArea book={shown}>{children}</ThemedArea>;
}
