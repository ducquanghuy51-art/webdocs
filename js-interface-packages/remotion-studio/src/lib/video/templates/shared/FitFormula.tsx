import React, {useLayoutEffect, useRef} from 'react';
import {useRemeasureOnFonts} from '../../../layouts/shell/useRemeasureOnFonts';
import {Latex} from '../../../primitives/typography/Latex';

export interface FitFormulaProps {
  latex: string;
  /** Cỡ lớn nhất, dùng khi công thức ngắn. */
  maxSize: number;
  /** Cỡ nhỏ nhất. Công thức còn dài hơn thì cần ngắt dòng bằng `aligned`. */
  minSize: number;
  color?: string;
  /** Phần đã hiện, quét từ trái sang phải. */
  progress?: number;
  spokenLabel?: string;
}

/** Công thức trên một dòng, lớn nhất có thể trong bề rộng đang có. */
export const FitFormula: React.FC<FitFormulaProps> = ({
  latex,
  maxSize,
  minSize,
  color,
  progress = 1,
  spokenLabel,
}) => {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  useRemeasureOnFonts();
  useLayoutEffect(() => {
    if (!box.current || !line.current) return;
    line.current.style.fontSize = `${maxSize}px`;
    const ratio = box.current.clientWidth / Math.max(1, line.current.offsetWidth);
    const size = Math.max(minSize, maxSize * Math.min(1, ratio));
    line.current.style.fontSize = `${Math.floor(size * 10) / 10}px`;
  });
  return (
    <div ref={box} style={{width: '100%', minWidth: 0}}>
      <span
        ref={line}
        data-fit-formula="true"
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
          fontSize: maxSize,
          lineHeight: 1.2,
          clipPath:
            progress >= 1 ? undefined : `inset(-30% ${((1 - progress) * 100).toFixed(2)}% -30% -5%)`,
        }}
      >
        <Latex
          latex={latex}
          mathStyle="display"
          fontSize="inherit"
          color={color}
          spokenLabel={spokenLabel}
        />
      </span>
    </div>
  );
};
