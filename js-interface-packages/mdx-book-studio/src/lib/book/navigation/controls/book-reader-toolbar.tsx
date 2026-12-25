// Hàng đầu trang đọc: đặt mục lục và tùy chọn đọc cạnh nhau.
import type { ReactNode } from "react";

export function BookReaderToolbar({ children }: { children: ReactNode }) {
  return (
    <div data-part="nav-shell" data-nav="top">
      <div data-part="toolbar-row">{children}</div>
    </div>
  );
}
