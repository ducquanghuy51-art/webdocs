export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface ViewportRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface FitBoundsResult {
  readonly scale: number;
  readonly minX: number;
  readonly maxX: number;
  readonly minY: number;
  readonly maxY: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly toSvg: (point: Point2D) => Point2D;
}

/**
 * Fit an arbitrary set of 2D world points into a viewport using a 1:1 isotropic scale,
 * centered inside the viewport with padding clamped to [0.12, 0.40] (design-003 >= 12% margin).
 */
export function fitBoundsToViewport(
  points: readonly Point2D[],
  viewport: ViewportRect,
  paddingRatio = 0.14,
  flipY = true,
): FitBoundsResult {
  const safePad = Math.min(0.4, Math.max(0.12, Number.isFinite(paddingRatio) ? paddingRatio : 0.14));
  const safeW = Math.max(1, viewport.width);
  const safeH = Math.max(1, viewport.height);
  const innerW = safeW * (1 - 2 * safePad);
  const innerH = safeH * (1 - 2 * safePad);

  const valid = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  if (valid.length === 0) {
    const cx = viewport.x + safeW / 2;
    const cy = viewport.y + safeH / 2;
    return {
      scale: 1,
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
      offsetX: cx,
      offsetY: cy,
      toSvg: () => ({ x: cx, y: cy }),
    };
  }

  let minX = valid[0].x;
  let maxX = valid[0].x;
  let minY = valid[0].y;
  let maxY = valid[0].y;
  for (let i = 1; i < valid.length; i += 1) {
    const p = valid[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const rawSpanX = maxX - minX;
  const rawSpanY = maxY - minY;
  const spanX = rawSpanX > 1e-6 ? rawSpanX : Math.max(rawSpanY, 1);
  const spanY = rawSpanY > 1e-6 ? rawSpanY : Math.max(rawSpanX, 1);

  const scale = Math.min(innerW / spanX, innerH / spanY);
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  const centerX = viewport.x + safeW / 2;
  const centerY = viewport.y + safeH / 2;

  const toSvg = (point: Point2D): Point2D => ({
    x: centerX + (point.x - midX) * scale,
    y: flipY ? centerY - (point.y - midY) * scale : centerY + (point.y - midY) * scale,
  });

  return {
    scale,
    minX,
    maxX,
    minY,
    maxY,
    offsetX: centerX,
    offsetY: centerY,
    toSvg,
  };
}

export interface TrimmedSegment {
  readonly start: Point2D;
  readonly end: Point2D;
  readonly length: number;
}

/**
 * Trim a segment/vector at both ends along its unit direction vector.
 * If trimStart + trimEnd >= distance, returns the midpoint without inverting direction.
 */
export function trimEndpoint(
  from: Point2D,
  to: Point2D,
  trimStart = 0,
  trimEnd = 0,
): TrimmedSegment {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);

  if (dist < 1e-6 || trimStart + trimEnd >= dist) {
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    return { start: mid, end: mid, length: 0 };
  }

  const ux = dx / dist;
  const uy = dy / dist;
  const s = Math.max(0, trimStart);
  const e = Math.max(0, trimEnd);
  return {
    start: { x: from.x + ux * s, y: from.y + uy * s },
    end: { x: to.x - ux * e, y: to.y - uy * e },
    length: dist - s - e,
  };
}

/**
 * Compute dynamic rounded pill width for short SVG labels (minimum 28px).
 */
export function computeLabelPillWidth(
  text: string,
  fontSize = 12,
  paddingX = 14,
): number {
  const normalized = text.normalize('NFC');
  const width = Math.ceil(normalized.length * fontSize * 0.62 + paddingX);
  return Math.max(28, width);
}

/**
 * Normalize Vietnamese & scientific notation to NFC Unicode and typographic math symbols.
 */
export function formatScientificText(input: string): string {
  return input
    .normalize('NFC')
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/>=/g, '≥')
    .replace(/<=/g, '≤')
    .replace(/!=/g, '≠')
    .replace(/\+-/g, '±')
    .replace(/\binf\b/gi, '∞')
    .replace(/(^|[\s(=+\-×÷,;\[])-(?=\d|\s*[a-zA-Z(])/g, '$1−')
    .replace(/(\S)\s-\s(\S)/g, '$1 − $2');
}
