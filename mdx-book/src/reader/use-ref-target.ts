"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Dẫn chiếu tới thứ đang bị ẩn (tab khác, gợi ý chưa mở): tìm phần nào chứa đích, gọi
 * `show` để mở phần đó, rồi cuộn tới đích.
 */
export function useRefTarget(
  ready: boolean,
  parts: { current: (Element | null)[] },
  show: (index: number) => void,
) {
  /** Đích cần cuộn tới sau khi phần chứa nó đã hiện. */
  const [pending, setPending] = useState<{ id: string } | null>(null);
  const showRef = useRef(show);
  showRef.current = show;

  useEffect(() => {
    if (!ready) return;
    const reveal = (hash: string) => {
      const id = hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      const index = parts.current.findIndex((part) => part?.contains(target));
      if (index < 0) return;
      showRef.current(index);
      setPending({ id });
    };
    const fromLocation = () => reveal(window.location.hash);
    // Bấm lại đúng dẫn chiếu vừa bấm thì địa chỉ không đổi, nên phải nghe cả cú bấm.
    const fromClick = (event: MouseEvent) => {
      // Ô xem nhanh đã giữ cú bấm lại: người đọc chưa muốn đi tới, nên chưa mở phần ẩn.
      if (event.defaultPrevented) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (link) reveal(link.getAttribute("href") ?? "");
    };
    fromLocation();
    window.addEventListener("hashchange", fromLocation);
    document.addEventListener("click", fromClick);
    return () => {
      window.removeEventListener("hashchange", fromLocation);
      document.removeEventListener("click", fromClick);
    };
  }, [ready, parts]);

  useEffect(() => {
    if (pending) document.getElementById(pending.id)?.scrollIntoView();
  }, [pending]);
}
