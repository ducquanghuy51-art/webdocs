/** Chữ hóa học: chỉ số trên, chỉ số dưới thật và ký hiệu in đứng, ở cả nhãn SVG thường lẫn KaTeX. */
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { SvgMathLabel } from '../../math-label.js';
import { estimateTextWidth } from '../../label-layout.js';
import type { DomainLatexMode, ResolvedTheme } from '../../theme.js';
import type { TextRuns } from './chem-notation.js';

/** Ký hiệu toán phải nằm ngoài `\text{…}`: ở trong, KaTeX đổi dấu trừ thành gạch nối và báo lỗi mũi tên. */
const MATH_SYMBOLS = /([+−=<>≈±×→⇌Δδ°‡′])/;
const LATEX_SYMBOLS: Readonly<Record<string, string>> = { '‡': '\\ddagger', '⇌': '\\rightleftharpoons', '′': '^{\\prime}' };

function runsToLatex(runs: TextRuns): string {
  return runs
    .map(({ text, script, italic }) => {
      const body = italic
        ? text
        : text
            .split(MATH_SYMBOLS)
            .filter(Boolean)
            .map((piece) => (MATH_SYMBOLS.test(piece) ? `{${LATEX_SYMBOLS[piece] ?? piece}}` : `\\text{${piece.replace(/[%#&$_]/g, '\\$&')}}`))
            .join('');
      return script ? `${script === 'sup' ? '^' : '_'}{${body}}` : body;
    })
    .join('');
}

const SCRIPT_RATIO = 0.72;
/** Tỉ lệ cỡ chỉ số của KaTeX, không đổi được từ ngoài. */
const KATEX_SCRIPT_RATIO = 0.7;
/** Chỉ số cũng không được nhỏ hơn cỡ sàn của phương tiện. */
const scriptSize = (theme: ResolvedTheme, fontSize: number) =>
  Math.max(MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel, fontSize * SCRIPT_RATIO);

export function runsWidth(theme: ResolvedTheme, runs: TextRuns, fontSize: number): number {
  return runs.reduce(
    (sum, { text, script }) => sum + estimateTextWidth(text, script ? scriptSize(theme, fontSize) : fontSize),
    0,
  );
}

export interface ChemLabelProps {
  readonly theme: ResolvedTheme;
  readonly x: number;
  readonly y: number;
  readonly runs: TextRuns;
  readonly fill: string;
  readonly fontSize: number;
  readonly textAnchor?: 'start' | 'middle' | 'end';
  readonly latexMode?: DomainLatexMode;
  readonly haloColor?: string;
  readonly part?: string;
}

/** Nhãn có chỉ số, căn giữa theo chiều dọc tại `y`. */
export function ChemLabel({ theme, x, y, runs, fill, fontSize, textAnchor = 'middle', latexMode, haloColor, part }: ChemLabelProps) {
  // Trên slide và video, chỉ số của KaTeX dưới sàn cỡ chữ thì viết bằng chữ SVG, nơi chỉ số giữ được sàn.
  const scriptTooSmall =
    theme.medium !== 'book' &&
    runs.some((run) => run.script) &&
    fontSize * KATEX_SCRIPT_RATIO < MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;
  if (latexMode === 'svg-foreign-object' && !scriptTooSmall) {
    return (
      <g data-part={part}>
        <SvgMathLabel
          x={x}
          y={y}
          text={runsToLatex(runs)}
          fill={fill}
          fontSize={fontSize}
          textAnchor={textAnchor}
          dominantBaseline="middle"
          latexMode={latexMode}
          boxWidth={runsWidth(theme, runs, fontSize)}
          haloColor={haloColor}
        />
      </g>
    );
  }
  const small = scriptSize(theme, fontSize);
  const offsets = { sup: -0.36 * fontSize, sub: 0.24 * fontSize };
  return (
    <text
      data-part={part}
      x={x}
      y={y + fontSize * 0.34}
      textAnchor={textAnchor}
      fill={fill}
      fontSize={fontSize}
      fontWeight={600}
      {...(haloColor ? { paintOrder: 'stroke fill', stroke: haloColor, strokeWidth: 3.5, strokeLinejoin: 'round' as const } : {})}
    >
      {runs.map(({ text, script, italic }, index) => {
        const previous = runs[index - 1]?.script;
        const dy = (script ? offsets[script] : 0) - (previous ? offsets[previous] : 0);
        return (
          <tspan key={index} dy={dy || undefined} fontSize={script ? small : undefined} fontStyle={italic ? 'italic' : undefined}>
            {text}
          </tspan>
        );
      })}
    </text>
  );
}
