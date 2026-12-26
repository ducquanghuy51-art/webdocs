import React, {useInsertionEffect, useLayoutEffect, useRef} from 'react';
import {MIN_TEXT_PX, useSafeFrame} from '@lib/core';
import {centerNarrowColumn, growColumn} from './growFit';
import type {LayoutFrame} from './useLayoutFrame';
import {useRemeasureOnFonts} from './useRemeasureOnFonts';

export interface LayoutFitProps {
  frame: Pick<LayoutFrame, 'type'>;
  gap?: number;
  /** Cỡ chữ nhỏ nhất đang dùng trong cột. Mặc định là cỡ chú thích. */
  smallestText?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  /** Cho phép phóng nội dung và đặt giữa khi cảnh còn nhiều chỗ trống. */
  grow?: {shortSide: number; headline: number};
}

/** Thu nhỏ tới mức này thì chữ chú thích hoặc chữ thân bài chạm cỡ nhỏ nhất cho phép. */
export function smallestFit(
  {type}: Pick<LayoutFrame, 'type'>,
  smallestText: number = type.caption,
): number {
  return Math.min(
    1,
    Math.max(MIN_TEXT_PX.body / type.body, MIN_TEXT_PX.caption / smallestText),
  );
}

/**
 * Xếp các vùng thành một cột ở giữa khung. Nội dung cao hơn khung thì thu cả cột lại vừa đủ,
 * nhưng không bao giờ để chữ nhỏ hơn cỡ cho phép.
 */
export const LayoutFit: React.FC<LayoutFitProps> = ({frame, gap, smallestText, children, style, grow}) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const least = smallestFit(frame, smallestText);

  // Đo lại ở mỗi khung hình, luôn bắt đầu từ cỡ gốc. Bước này chạy trước phép đo của mọi khối
  // bên trong, nên kết quả chỉ phụ thuộc nội dung và khung nào cũng ra cùng một cỡ.
  useSafeFrame();
  useRemeasureOnFonts();
  useInsertionEffect(() => {
    inner.current?.style.setProperty('zoom', '1');
    inner.current?.style.setProperty('padding-inline', '0px');
  });
  useLayoutEffect(() => {
    const box = outer.current;
    const column = inner.current;
    if (!box || !column) return;
    const fits = (scale: number): boolean => {
      column.style.zoom = String(scale);
      return column.offsetHeight * scale <= box.clientHeight + 1;
    };
    if (fits(1)) {
      if (grow) {
        growColumn(box, column, grow.shortSide, grow.headline);
        centerNarrowColumn(column);
      }
      return;
    }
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
