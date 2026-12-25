import React, {useLayoutEffect, useRef} from 'react';
import {MIN_TEXT_PX} from '@lib/core';
import type {LayoutFrame} from './useLayoutFrame';

export interface LayoutFitProps {
  frame: LayoutFrame;
  gap?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** Thu nhỏ tới mức này thì chữ chú thích hoặc chữ thân bài chạm cỡ nhỏ nhất cho phép. */
export function smallestFit({type, unit}: Pick<LayoutFrame, 'type' | 'unit'>): number {
  return Math.min(
    1,
    Math.max((MIN_TEXT_PX.body * unit) / type.body, (MIN_TEXT_PX.caption * unit) / type.caption),
  );
}

/**
 * Xếp các vùng thành một cột ở giữa khung. Nội dung cao hơn khung thì thu cả cột lại vừa đủ,
 * nhưng không bao giờ để chữ nhỏ hơn cỡ cho phép.
 */
export const LayoutFit: React.FC<LayoutFitProps> = ({frame, gap, children, style}) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const least = smallestFit(frame);

  // Đo lại ở mỗi khung hình: kết quả chỉ phụ thuộc nội dung, nên khung nào cũng ra cùng một cỡ.
  useLayoutEffect(() => {
    const box = outer.current;
    const column = inner.current;
    if (!box || !column) return;
    const fits = (scale: number): boolean => {
      column.style.zoom = String(scale);
      return column.offsetHeight * scale <= box.clientHeight + 1;
    };
    if (fits(1)) return;
    let low = least;
    let high = 1;
    for (let round = 0; round < 6; round += 1) {
      const middle = (low + high) / 2;
      if (fits(middle)) low = middle;
      else high = middle;
    }
    fits(low);
  });

  return (
    <div
      ref={outer}
      data-layout-fit="true"
      style={{
        flex: '1 1 0%',
        width: '100%',
        minWidth: 0,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div
        ref={inner}
        style={{
          flexShrink: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};
