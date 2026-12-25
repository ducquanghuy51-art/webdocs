import type { ReactElement } from 'react';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { SvgMathLabel } from '../../math-label.js';
import type { DomainLatexMode, ResolvedTheme } from '../../theme.js';
import { SCRIPT_RATIO, isProse, parseQuantity, quantityWidth, runsToLatex } from './quantity-text.js';

const minScript = (theme: ResolvedTheme) => MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;

/** Khung chữ của nhãn, để đặt nhãn tránh nét và tránh nhãn khác. */
export function measureLabel(theme: ResolvedTheme, text: string, fontSize = theme.textSizes.figureLabel) {
  const runs = parseQuantity(text);
  const tall = runs.some(({ vector }) => vector) ? 1.5 : runs.some(({ script }) => script) ? 1.35 : 1.15;
  return { width: quantityWidth(runs, fontSize, minScript(theme)), height: fontSize * tall };
}

export interface QuantityLabelProps {
  readonly theme: ResolvedTheme;
  readonly x: number;
  /** Tâm dòng chữ theo chiều dọc. */
  readonly y: number;
  readonly text: string;
  readonly fill: string;
  /** Tên phần trong hồ sơ (`data-part`). */
  readonly part: string;
  readonly fontSize?: number;
  readonly fontWeight?: number;
  readonly textAnchor?: 'start' | 'middle' | 'end';
  readonly latexMode?: DomainLatexMode;
  readonly haloColor?: string;
}

/** Nhãn đại lượng đặt theo tâm dòng; cùng vị trí dù vẽ bằng KaTeX hay bằng chữ SVG. */
export function QuantityLabel({
  theme,
  x,
  y,
  text,
  fill,
  part,
  fontSize = theme.textSizes.figureLabel,
  fontWeight = 600,
  textAnchor = 'middle',
  latexMode,
  haloColor = theme.colors.background,
}: QuantityLabelProps): ReactElement {
  const runs = parseQuantity(text);
  if (latexMode === 'svg-foreign-object' && !isProse(runs)) {
    const { width, height } = measureLabel(theme, text, fontSize);
    return (
      <g data-part={part}>
        <SvgMathLabel
          x={x}
          y={y}
          text={runsToLatex(runs)}
          fill={fill}
          fontSize={fontSize}
          fontWeight={fontWeight}
          textAnchor={textAnchor}
          dominantBaseline="middle"
          latexMode={latexMode}
          boxWidth={width}
          boxHeight={height}
          haloColor={haloColor}
        />
      </g>
    );
  }
  const small = Math.max(minScript(theme), fontSize * SCRIPT_RATIO);
  const shift = { sub: 0.24 * fontSize, sup: -0.36 * fontSize };
  return (
    <text
      data-part={part}
      x={x}
      y={y + fontSize * 0.34}
      textAnchor={textAnchor}
      fill={fill}
      fontSize={fontSize}
      fontWeight={fontWeight}
      paintOrder="stroke fill"
      stroke={haloColor}
      strokeWidth={3.5}
      strokeLinejoin="round"
    >
      {runs.map(({ text: piece, script, italic, vector }, index) => {
        const before = runs[index - 1]?.script;
        const dy = (script ? shift[script] : 0) - (before ? shift[before] : 0);
        return (
          <tspan
            key={index}
            dy={dy || undefined}
            fontSize={script ? small : undefined}
            // Không có KaTeX thì vectơ in đậm đứng, theo ISO 80000-2.
            fontStyle={italic ? 'italic' : undefined}
            fontWeight={vector ? 700 : undefined}
          >
            {piece}
          </tspan>
        );
      })}
    </text>
  );
}
