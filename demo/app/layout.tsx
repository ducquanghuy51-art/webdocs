import type { Metadata } from "next";
import type { ReactNode } from "react";

import { READER_PREFERENCES_SCRIPT } from "../../src/reader/preferences";
import "../../src/reader/themes/classic/theme.css";
import "../../src/reader/themes/modern/theme.css";
import "../../src/reader/themes/notebook/theme.css";
import "./preview.css";

export const metadata: Metadata = {
  title: "mdx-books: xem trước",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Đoạn mã chạy trước khi vẽ đặt thuộc tính lên <html>, nên React được bảo bỏ qua khác biệt.
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
