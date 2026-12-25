import type { FC } from 'react';
import { SvgMathLabel } from '../../math-label.js';
import type { DomainLatexMode } from '../../theme.js';
import { isProse, measureMath, toLatexMath, toPlainMath } from './math-text.js';

export interface MathTextLabelProps {
  readonly x: number;
  /** Tâm dòng chữ theo chiều dọc. */
  readonly y: number;
  readonly text: string;
  readonly fill: string;
  readonly fontSize: number;
  readonly latexMode?: DomainLatexMode;
  readonly textAnchor?: 'start' | 'middle' | 'end';
  readonly fontWeight?: number;
  readonly haloColor?: string;
  /** Tên phần trong hồ sơ (`data-part`). */
  readonly part: string;
}

/** Phông thân đặt lệch dấu U+0304 trên chữ hoa; gạch trên U+0305 nằm đúng giữa chữ: `Ā`, `B̄`. */
const overlined = (text: string) => text.normalize('NFD').replace(/(?<=[A-Z])\u0304/g, '\u0305').normalize('NFC');

/** Nhãn toán học đặt theo tâm; cùng vị trí dù vẽ bằng KaTeX hay bằng chữ thường. */
export const MathTextLabel: FC<MathTextLabelProps> = ({ x, y, text, fontSize, latexMode = 'none', part, ...rest }) => {
  const latex = latexMode === 'svg-foreign-object' && !isProse(text);
  const box = measureMath(text, fontSize, latex);
  return (
    <g data-part={part}>
      <SvgMathLabel
        {...rest}
        x={x}
        // Chữ số cao 0,7 cỡ chữ, nên chân chữ nằm dưới tâm 0,35.
        y={latex ? y : y + fontSize * 0.35}
        dominantBaseline={latex ? 'middle' : 'auto'}
        text={latex ? toLatexMath(text) : overlined(toPlainMath(text))}
        fontSize={fontSize}
        latexMode={latex ? latexMode : 'none'}
        boxWidth={box.width}
        boxHeight={box.height}
      />
    </g>
  );
};
