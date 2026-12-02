import { ClassicTheme, READER_PREFERENCES_SCRIPT } from "mdx-books/reader";
import "mdx-books/themes/classic.css";

export const metadata = { title: "Web mẫu dùng mdx-books" };

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Đặt cỡ chữ, chủ đề người đọc đã chọn trước khi vẽ trang. */}
        <script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} />
      </head>
      <body>
        <ClassicTheme theme="paper">{children}</ClassicTheme>
      </body>
    </html>
  );
}