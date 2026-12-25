import type { FC } from 'react';
import katex from 'katex';
import type { DomainLatexMode } from './theme.js';

const UNICODE_SUBSCRIPT_MAP: Readonly<Record<string, string>> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

const UNICODE_SUPERSCRIPT_MAP: Readonly<Record<string, string>> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};

/**
 * Normalize common Unicode scientific characters (subscripts, superscripts, Ω, Δ, ×, −)
 * into clean KaTeX LaTeX syntax so catalog samples like "F₁", "R₂", "4Ω" render crisply.
 */
export function normalizeUnicodeMathForKatex(tex: string): string {
  return tex
    .normalize('NFC')
    .replace(/[₀-₉]+/g, (m) => `_{${Array.from(m, (ch) => UNICODE_SUBSCRIPT_MAP[ch] ?? ch).join('')}}`)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => `^{${Array.from(m, (ch) => UNICODE_SUPERSCRIPT_MAP[ch] ?? ch).join('')}}`)
    .replace(/−/g, '-')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/±/g, '\\pm ')
    .replace(/≥/g, '\\ge ')
    .replace(/≤/g, '\\le ')
    .replace(/≠/g, '\\neq ')
    .replace(/∞/g, '\\infty ')
    .replace(/→/g, '\\to ')
    .replace(/↔/g, '\\leftrightarrow ')
    .replace(/Ω/g, '\\,\\Omega ')
    .replace(/Δ/g, '\\Delta ')
    .replace(/φ/g, '\\varphi ')
    .replace(/θ/g, '\\theta ')
    .replace(/π/g, '\\pi ')
    .replace(/°/g, '^\\circ ');
}

/**
 * Render a LaTeX expression to static HTML using KaTeX (trust: false).
 */
export function renderKatexHtml(tex: string): string {
  return katex.renderToString(normalizeUnicodeMathForKatex(tex), {
    throwOnError: false,
    trust: false,
    strict: false,
  });
}

export interface EstimatedMathBox {
  readonly width: number;
  readonly height: number;
}

const NON_SPACING_TEX_COMMANDS =
  /\\(?:left|right|displaystyle|textstyle|mathrm|mathbf|mathit|mathsf|text|operatorname|vec|hat|bar|overline|underline|tilde|dot|ddot)(?![a-zA-Z])/g;

const SYMBOL_TEX_COMMANDS =
  /\\(?:alpha|beta|gamma|delta|epsilon|varepsilon|zeta|eta|theta|vartheta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|varphi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega|infty|pm|mp|times|cdot|div|le|leq|ge|geq|neq|ne|approx|equiv|sim|propto|to|rightarrow|leftarrow|leftrightarrow|Rightarrow|Leftarrow|Leftrightarrow|iff|implies|in|notin|subset|subseteq|cup|cap|emptyset|forall|exists|partial|nabla|circ|degree|angle|perp|parallel|triangle)(?![a-zA-Z])/g;

/**
 * Estimate a safe SVG <foreignObject> bounding box for a LaTeX expression
 * so KaTeX labels never clip vertically or horizontally (zero hardcoded 96x28).
 */
export function estimateMathBox(tex: string, fontSize = 13): EstimatedMathBox {
  const safeFont = Math.max(8, fontSize);
  const trimmed = tex.trim();
  if (!trimmed) {
    return {
      width: Math.ceil(safeFont * 2.0),
      height: Math.max(22, Math.ceil(safeFont * 1.55)),
    };
  }

  const hasFrac = /\\(?:frac|dfrac|tfrac)(?![a-zA-Z])/.test(trimmed);
  const hasBigOp = /\\(?:int|iint|iiint|oint|sum|prod|lim)(?![a-zA-Z])/.test(trimmed);
  const sqrtMatches = trimmed.match(/\\sqrt(?![a-zA-Z])/g);
  const hasSqrt = Boolean(sqrtMatches && sqrtMatches.length > 0);
  const hasScript = /[_^]/.test(trimmed);

  let height: number;
  if (hasFrac) {
    height = Math.max(32, Math.ceil(safeFont * 2.65));
  } else if (hasBigOp) {
    height = Math.max(30, Math.ceil(safeFont * 2.45));
  } else if (hasSqrt) {
    height = Math.max(26, Math.ceil(safeFont * 1.8));
  } else if (hasScript) {
    height = Math.max(24, Math.ceil(safeFont * 1.68));
  } else {
    height = Math.max(22, Math.ceil(safeFont * 1.55));
  }

  // Approximate visible width by stripping non-spacing commands and collapsing symbols to 1.15 chars.
  const withoutFormatting = trimmed.replace(NON_SPACING_TEX_COMMANDS, '');
  let symbolCount = 0;
  const withoutSymbols = withoutFormatting.replace(SYMBOL_TEX_COMMANDS, () => {
    symbolCount += 1;
    return '';
  });
  const withoutStructural = withoutSymbols
    .replace(/\\(?:frac|dfrac|tfrac|sqrt|int|iint|iiint|oint|sum|prod|lim)(?![a-zA-Z])/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}^_\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // For fractions, numerator and denominator overlap horizontally; keep a generous estimate.
  const rawChars = withoutStructural.length + symbolCount * 1.15;
  const visibleChars = hasFrac ? Math.max(2.6, rawChars * 0.78) : rawChars;
  const extraSqrt = (sqrtMatches?.length ?? 0) * Math.ceil(safeFont * 0.9);
  const width = Math.max(
    Math.ceil(safeFont * 2.0),
    Math.ceil(visibleChars * safeFont * 0.66 + extraSqrt + 16),
  );

  return { width, height };
}

/** Viền đặc quanh chữ KaTeX, dày bằng viền của nhãn SVG thường: bóng tám hướng, không mờ. */
function katexHalo(color: string, radius: number): string {
  return Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    return `${(Math.cos(angle) * radius).toFixed(2)}px ${(Math.sin(angle) * radius).toFixed(2)}px 0 ${color}`;
  }).join(', ');
}

export interface SvgMathLabelProps {
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly fill: string;
  readonly fontSize?: number;
  readonly fontWeight?: number;
  readonly textAnchor?: 'start' | 'middle' | 'end';
  readonly dominantBaseline?: 'auto' | 'middle' | 'central';
  readonly latexMode?: DomainLatexMode;
  readonly boxWidth?: number;
  readonly boxHeight?: number;
  readonly haloColor?: string;
  readonly haloWidth?: number;
}

/**
 * Renders either plain SVG <text> or KaTeX-rendered <foreignObject> when latexMode === 'svg-foreign-object'.
 */
export const SvgMathLabel: FC<SvgMathLabelProps> = ({
  x,
  y,
  text,
  fill,
  fontSize = 13,
  fontWeight = 600,
  textAnchor = 'middle',
  dominantBaseline = 'auto',
  latexMode = 'none',
  boxWidth,
  boxHeight,
  haloColor,
  haloWidth = 3.5,
}) => {
  if (latexMode === 'svg-foreign-object' && text.trim().length > 0) {
    const estimated = estimateMathBox(text, fontSize);
    const resolvedWidth = boxWidth ?? estimated.width;
    const resolvedHeight = boxHeight ?? estimated.height;
    const html = renderKatexHtml(text);
    const fx =
      textAnchor === 'start'
        ? x
        : textAnchor === 'end'
          ? x - resolvedWidth
          : x - resolvedWidth / 2;
    const fy =
      dominantBaseline === 'middle' || dominantBaseline === 'central'
        ? y - resolvedHeight / 2
        : y - resolvedHeight + 6;
    const justify =
      textAnchor === 'start' ? 'flex-start' : textAnchor === 'end' ? 'flex-end' : 'center';

    return (
      <foreignObject
        x={fx}
        y={fy}
        width={resolvedWidth}
        height={resolvedHeight}
        style={{ overflow: 'visible' }}
      >
        <div
          className="dv-katex"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: justify,
            color: fill,
            fontSize,
            fontWeight,
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
            overflow: 'visible',
            ...(haloColor
              ? { textShadow: katexHalo(haloColor, haloWidth / 2) }
              : {}),
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </foreignObject>
    );
  }

  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      dominantBaseline={dominantBaseline}
      fill={fill}
      fontSize={fontSize}
      fontWeight={fontWeight}
      {...(haloColor
        ? {
            paintOrder: 'stroke fill',
            stroke: haloColor,
            strokeWidth: haloWidth,
            strokeLinejoin: 'round',
          }
        : {})}
    >
      {text}
    </text>
  );
};
