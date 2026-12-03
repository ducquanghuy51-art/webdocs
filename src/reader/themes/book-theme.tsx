import type { ReactNode } from "react";

import { BOOK_THEMES, type BookDocument } from "../../core/document.ts";
import type { ClassicThemeId } from "./classic/theme-root.tsx";

/**
 * Vùng áp giao diện mà cuốn sách khai (`theme` trong `book.yaml`), ở chế độ màu web chọn.
 * Các giao diện dùng cùng ba chế độ màu. Nhớ nạp CSS của giao diện: "mdx-books/themes/classic.css"
 * và, nếu có sách dùng giao diện khác, "mdx-books/themes/modern.css", "mdx-books/themes/notebook.css".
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
    <div data-style={BOOK_THEMES.find((id) => id === book.theme) ?? "classic"} data-theme={theme}>
      {children}
    </div>
  );
}
