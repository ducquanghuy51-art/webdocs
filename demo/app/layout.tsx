import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../../src/reader/themes/classic/theme.css";
import "./preview.css";
import "./aux-variants.css";

export const metadata: Metadata = {
  title: "mdx-books: xem trước",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
