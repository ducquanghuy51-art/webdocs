import katex from 'katex';

export type DiagramAspectRatio = '16/9' | '4/3' | '3/2' | '1/1' | 'auto' | number;

export interface RenderedKatexResult {
  html: string;
  hasError: boolean;
  errorMessage?: string;
}

/**
 * Safely renders a LaTeX expression to HTML using KaTeX.
 * Never throws on malformed user input; sets `hasError` when KaTeX reports a parse error.
 */
export function renderKatexToHtml(
  formula: string,
  displayMode: boolean,
): RenderedKatexResult {
  const trimmed = formula.trim();
  if (!trimmed) {
    return { html: '', hasError: false };
  }

  try {
    const html = katex.renderToString(trimmed, {
      displayMode,
      throwOnError: true,
      strict: false,
      trust: false,
      output: 'htmlAndMathml',
    });
    return { html, hasError: false };
  } catch (error) {
    const fallbackHtml = katex.renderToString(trimmed, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      errorColor: '#dc2626',
    });
    return {
      html: fallbackHtml,
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'Công thức LaTeX không hợp lệ',
    };
  }
}

/**
 * Converts a DiagramFrame aspectRatio prop into a CSS `aspect-ratio` string.
 */
export function resolveAspectRatioValue(aspectRatio: DiagramAspectRatio = '16/9'): string | undefined {
  if (aspectRatio === 'auto') return undefined;
  if (typeof aspectRatio === 'number') {
    return Number.isFinite(aspectRatio) && aspectRatio > 0 ? String(aspectRatio) : '16 / 9';
  }
  return aspectRatio.replace('/', ' / ');
}

export interface ChartPoint2D {
  x: number;
  y: number;
}

export function roundCoord(value: number): string {
  return (Math.round(value * 100) / 100).toString();
}

/**
 * Converts polar angle (degrees, 0° at 12 o'clock, clockwise) to SVG Cartesian point.
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number,
): ChartPoint2D {
  const rad = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

/**
 * Generates an SVG circular arc path (`M ... A ...`) from `startAngleDeg` to `endAngleDeg`
 * measured clockwise from 12 o'clock. Safely clamps near-full 360° arcs to prevent SVG collapse.
 */
export function describeSvgArc(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number,
): string {
  const sweep = endAngleDeg - startAngleDeg;
  if (radius <= 0 || Math.abs(sweep) < 0.01) return '';

  const clampedEnd = Math.abs(sweep) >= 359.9 ? startAngleDeg + Math.sign(sweep) * 359.9 : endAngleDeg;
  const start = polarToCartesian(cx, cy, radius, startAngleDeg);
  const end = polarToCartesian(cx, cy, radius, clampedEnd);
  const largeArcFlag = Math.abs(clampedEnd - startAngleDeg) > 180 ? 1 : 0;
  const sweepFlag = clampedEnd >= startAngleDeg ? 1 : 0;

  return `M ${roundCoord(start.x)} ${roundCoord(start.y)} A ${roundCoord(radius)} ${roundCoord(radius)} 0 ${largeArcFlag} ${sweepFlag} ${roundCoord(end.x)} ${roundCoord(end.y)}`;
}
