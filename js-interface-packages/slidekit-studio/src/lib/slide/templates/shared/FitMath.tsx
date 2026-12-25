'use client';

import { useEffect, useRef, useState } from 'react';
import { SlideMathBlock } from '../../../primitives/typography/SlideMathBlock';

export interface FitMathProps {
  readonly latex: string;
  /** Cỡ chữ khi công thức đủ chỗ. */
  readonly fontSize: number;
  readonly equationNumber?: string;
}

/** Công thức hiển thị tự co theo bề rộng khung, vì KaTeX không tự xuống dòng. */
export function FitMath({ latex, fontSize, equationNumber }: FitMathProps) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(fontSize);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const fit = () => {
      const math = element.querySelector<HTMLElement>('.katex-html');
      const room = element.querySelector<HTMLElement>('[data-fit-room]')?.clientWidth;
      if (!math || !room) return;
      const width = Array.from(math.children).reduce((sum, part) => sum + (part as HTMLElement).offsetWidth, 0);
      const current = parseFloat(getComputedStyle(math.closest('[data-fit-room]')!).fontSize);
      if (width <= 0) return;
      setSize(Math.min(fontSize, Math.floor(((current * room) / width) * 0.97 * 10) / 10));
    };
    fit();
    // Phông KaTeX nạp chậm làm đổi bề rộng.
    void document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, [latex, fontSize, equationNumber]);

  return (
    <div ref={box} style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%' }}>
      <div data-fit-room="" style={{ flex: 1, minWidth: 0, fontSize: size }}>
        <SlideMathBlock latex={latex} />
      </div>
      {equationNumber ? (
        <span style={{ flexShrink: 0, fontSize: 'var(--theme-size-label)', color: 'var(--theme-text-secondary)' }}>
          {equationNumber}
        </span>
      ) : null}
    </div>
  );
}
