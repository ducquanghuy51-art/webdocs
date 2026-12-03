import type { ReactNode } from "react";

import type { BookDocument } from "../../core/document.ts";
import type { ClassicThemeId } from "./classic/theme-root.tsx";

/**
 * Vùng áp giao diện mà cuốn sách khai (`theme` trong `book.yaml`), ở chế độ màu web chọn.
 * Hai giao diện dùng cùng ba chế độ màu. Nhớ nạp CSS của giao diện: "mdx-books/themes/classic.css"
 * và, nếu có sách `modern`, "mdx-books/themes/modern.css".
 */
export function BookTheme({
  book,
  theme,
  children,
}: {
  book: Pick<BookDocument, "theme">;
  theme: ClassicThemeId;
  children: ReactNode;
}) {
  // Giá trị lạ (dữ liệu do bản mới hơn tạo ra) thì dùng classic.
  return (
    <div data-style={book.theme === "modern" ? "modern" : "classic"} data-theme={theme}>
      {children}
    </div>
  );
}
