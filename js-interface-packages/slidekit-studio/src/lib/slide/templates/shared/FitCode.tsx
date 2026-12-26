'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** Cỡ chữ mã nhỏ nhất còn đọc được trên slide. */
const MIN_CODE_SIZE = 12;

/**
 * Thu cỡ chữ khối mã cho dòng dài nhất vừa bề ngang cột. Mã không được xuống dòng (dải nhấn tính
 * theo số dòng), nên cột hẹp như khung 4:3 sẽ cắt mất cuối dòng nếu giữ nguyên cỡ.
 */
export function FitCode({ children }: { readonly children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const host = root.current;
    const block = host?.querySelector<HTMLElement>('[data-testid="code-block"]');
    const pre = block?.querySelector('pre');
    if (!host || !block || !pre) return;
    const base = block.style.fontSize;
    const fit = () => {
      block.style.fontSize = base;
      let size = parseFloat(getComputedStyle(block).fontSize);
      while (size > MIN_CODE_SIZE && pre.scrollWidth > pre.clientWidth) {
        size -= 0.5;
        block.style.fontSize = `${size}px`;
      }
    };
    fit();
    void document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(host);
    return () => {
      observer.disconnect();
      block.style.fontSize = base;
    };
  });

  return <div ref={root}>{children}</div>;
}
