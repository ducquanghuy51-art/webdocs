'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Thu không quá mức này, để chữ thân trên slide không xuống dưới sàn đọc được từ xa. */
const MIN_ZOOM = 0.76;
/** Trần phóng to: hơn mức này thì chữ thân lấn át tiêu đề slide. */
const MAX_ZOOM = 1.6;
/** Chỉ một hai dòng: tới trần thường mà vẫn dưới `SPARSE_FILL` thì được phóng thêm. */
const SPARSE_MAX_ZOOM = 2;
const SPARSE_FILL = 0.45;
/** Phóng to thì chừa lại phần thoáng trên và dưới, không lấp kín vùng. */
const GROW_FILL = 0.9;
const STEP = 0.02;
/** Hình tự dàn theo bề ngang (nhãn giữ cỡ) mà hẹp hơn mức này thì nét vẽ co lại, nhãn chồng nhau. */
const MIN_FIGURE_WIDTH = 420;

/** Số khối có ruột rộng hơn chính nó: công thức, mã, dòng một hàng không còn đủ bề ngang. */
function squeezed(root: HTMLElement): number {
  return Array.from(root.querySelectorAll<HTMLElement>('*')).filter(
    (node) => node.clientWidth > 0 && node.scrollWidth > node.clientWidth + 1 && !node.closest('.katex'),
  ).length;
}

/** Bề ngang dàn trang của từng hình tự đo (`StemFigure`). */
function figureWidths(root: HTMLElement): number[] {
  return Array.from(root.querySelectorAll<HTMLElement>('[data-part="stem-figure"]'), (node) => node.clientWidth);
}

/**
 * Cho nội dung vừa vùng bằng `zoom`, nên chữ và hình được dàn lại theo bề rộng mới chứ không bị kéo
 * méo. Ít nội dung thì phóng to (có trần) để slide không trống; cao hơn vùng (khung 4:3, chữ dài ở
 * theme cỡ lớn) thì thu lại. Việc canh giữa theo chiều dọc do khung ngoài lo.
 */
export function FitBody({ children }: { readonly children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = content.current;
    const room = element?.parentElement;
    if (!element || !room) return;
    const fit = () => {
      const zoomTo = (zoom: number) => {
        element.style.zoom = String(Math.round(zoom * 100) / 100);
      };
      const tallerThan = (share: number) =>
        element.getBoundingClientRect().height > room.getBoundingClientRect().height * share + 0.5;
      zoomTo(1);
      // Chưa dàn trang (đang ẩn) thì không có gì để đo.
      if (room.getBoundingClientRect().height === 0) return;
      if (tallerThan(1)) {
        for (let zoom = 1 - STEP; zoom > MIN_ZOOM - STEP / 2 && tallerThan(1); zoom -= STEP) zoomTo(zoom);
        return;
      }
      // Bố cục đã đặt cỡ sẵn (`SparseStage`) thì chỉ thu khi tràn, không phóng.
      if (tallerThan(GROW_FILL) || element.querySelector('[data-fit="designed"]')) return;
      const allowed = squeezed(element);
      const narrowest = figureWidths(element).map((width) => Math.min(width, MIN_FIGURE_WIDTH));
      /* Tìm nhị phân mức lớn nhất trong (`from`, `to`] còn cao không quá `share` của vùng. */
      const grow = (from: number, to: number, share: number) => {
        const fits = () =>
          !tallerThan(share) &&
          squeezed(element) <= allowed &&
          figureWidths(element).every((width, index) => width >= narrowest[index] - 1);
        let low = from;
        let high = to;
        zoomTo(high);
        if (fits()) return high;
        while (high - low > STEP) {
          const middle = (low + high) / 2;
          zoomTo(middle);
          if (fits()) low = middle;
          else high = middle;
        }
        zoomTo(low);
        return low;
      };
      if (grow(1, MAX_ZOOM, GROW_FILL) === MAX_ZOOM && !tallerThan(SPARSE_FILL)) {
        grow(MAX_ZOOM, SPARSE_MAX_ZOOM, SPARSE_FILL);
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
