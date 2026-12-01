"use client";

// Đoạn văn có dẫn chiếu. Bình thường chỉ là thẻ <p>; ở cách trình bày "mở dưới đoạn văn",
// ô xem nhanh được chèn ngay sau nó. Không thêm thẻ nào khi ô đóng, để không đổi bố cục.
import { useContext, useId, type ReactNode } from "react";

import { PreviewContext } from "./preview-context.ts";

export function PreviewParagraph({ children }: { children: ReactNode }) {
  const preview = useContext(PreviewContext);
  const slot = useId();
  return (
    <>
      <p data-preview-slot={preview ? slot : undefined}>{children}</p>
      {preview?.active?.slot === slot ? preview.active.panel : null}
    </>
  );
}
