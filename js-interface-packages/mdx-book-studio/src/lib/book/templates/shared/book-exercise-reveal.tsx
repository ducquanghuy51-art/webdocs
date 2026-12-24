"use client";

// Mở lần lượt gợi ý rồi lời giải (M1 nhóm 5). Đóng mở là việc của thẻ details, nên bàn
// phím và chạm dùng được sẵn. Khi mã chưa chạy, mọi dòng đều hiện nhưng vẫn đóng: không
// lộ đáp án, không mất nội dung, chỉ không ép được thứ tự.
// Đây chỉ là cách hiển thị, không phải lớp bảo vệ nội dung.
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useRefTarget } from "../../../core/links/use-ref-target.ts";

export interface RevealItem {
  kind: "hint" | "solution";
  summary: ReactNode;
  content: ReactNode;
}

export function BookExerciseReveal({ items }: { items: RevealItem[] }) {
  const [ready, setReady] = useState(false);
  /** Số dòng đang được hiện; chỉ tăng, nên đóng lại không làm ẩn dòng đã hiện. */
  const [shown, setShown] = useState(1);
  const parts = useRef<(HTMLDetailsElement | null)[]>([]);
  const showAtLeast = (count: number) => setShown((current) => Math.max(current, count));

  useEffect(() => {
    // Người đọc có thể đã mở vài dòng trước khi mã chạy.
    parts.current.forEach((part, index) => {
      if (part?.open) showAtLeast(index + 2);
    });
    setReady(true);
  }, []);

  useRefTarget(ready, parts, (index) => {
    const part = parts.current[index];
    if (part) part.open = true;
    showAtLeast(index + 1);
  });

  return (
    <div data-part="reveal">
      {items.map((item, index) => (
        <details
          key={index}
          ref={(element) => {
            parts.current[index] = element;
          }}
          data-block={item.kind}
          // Trước khi mã chạy, người đọc hoặc chính trình duyệt (mở địa chỉ có #) có thể
          // đã thêm thuộc tính open. Khác biệt đó là đúng, không phải lỗi.
          suppressHydrationWarning
          hidden={ready && index >= shown}
          onToggle={(event) => {
            if (event.currentTarget.open) showAtLeast(index + 2);
          }}
        >
          <summary data-part="summary">{item.summary}</summary>
          <div data-part="body">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
