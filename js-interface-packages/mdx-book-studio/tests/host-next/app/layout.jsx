import { READER_PREFERENCES_SCRIPT } from "mdx-books/reader";
import "mdx-books/themes/editorial.css";
import "mdx-books/themes/modern.css";
import "mdx-books/themes/blueprint.css";

export const metadata = { title: "Web mẫu dùng mdx-books" };

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Đặt cỡ chữ, chủ đề người đọc đã chọn trước khi vẽ trang. */}
        <script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} />
      </head>
      <body>
        {/* Mỗi trang tự chọn vùng giao diện: trang của một cuốn dùng giao diện cuốn đó khai. */}
        {children}
      </body>
    </html>
  );
}