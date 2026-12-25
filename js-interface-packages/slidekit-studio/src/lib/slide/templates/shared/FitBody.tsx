'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Thu không quá mức này, để chữ thân trên slide không xuống dưới sàn đọc được từ xa. */
const MIN_ZOOM = 0.76;

/**
 * Lưới an toàn khi nội dung cao hơn vùng (khung 4:3, chữ dài ở theme cỡ lớn): thu cả phần nội dung
 * bằng `zoom`, nên chữ được dàn lại theo bề rộng mới chứ không bị bóp hình.
 */
export function FitBody({ children }: { readonly children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = content.current;
    const room = element?.parentElement;
    if (!element || !room) return;
    const fit = () => {
      let zoom = 1;
      element.style.zoom = '1';
      while (zoom > MIN_ZOOM && element.getBoundingClientRect().height > room.getBoundingClientRect().height + 0.5) {
        zoom = Math.round((zoom - 0.02) * 100) / 100;
        element.style.zoom = String(zoom);
      }
    };
    fit();
    void document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(room);
    // Công thức co xong mới biết chiều cao thật.
    Array.from(element.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  });

  return <div ref={content}>{children}</div>;
}
