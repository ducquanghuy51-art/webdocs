export type LayoutScaleOrientation = 'landscape' | 'portrait' | 'square';

export interface LayoutScaleInput {
  width: number;
  height: number;
  orientation?: LayoutScaleOrientation;
}

export interface LayoutScaleMetrics {
  orientation: LayoutScaleOrientation;
  /** Geometric min-dimension scale relative to 1920×1080. */
  geoScale: number;
  /** Width-only scale relative to 1920px. */
  widthScale: number;
  /** Root-area scale relative to 1920×1080. */
  areaScale: number;
  /** Aspect-aware typography multiplier (prevents tiny fonts on 9:16 portrait). */
  typeScale: number;
  /** Aspect-aware spacing/padding/UI multiplier. */
  uiScale: number;
}

export function clampLayoutValue(
  value: number,
  min: number,
  max: number
): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function deriveLayoutOrientation(
  width: number,
  height: number
): LayoutScaleOrientation {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const maxDim = Math.max(safeW, safeH);
  if (Math.abs(safeW - safeH) <= maxDim * 0.05) {
    return 'square';
  }
  return safeH > safeW ? 'portrait' : 'landscape';
}

export function computeLayoutScale(
  input: LayoutScaleInput
): LayoutScaleMetrics {
  const safeW = Math.max(1, input.width);
  const safeH = Math.max(1, input.height);
  const orientation =
    input.orientation ?? deriveLayoutOrientation(safeW, safeH);

  const geoScale = Math.min(safeW / 1920, safeH / 1080);
  const widthScale = safeW / 1920;
  const areaScale = Math.sqrt((safeW * safeH) / (1920 * 1080));

  let typeScale: number;
  let uiScale: number;

  if (orientation === 'portrait') {
    const rawPortraitType = (safeW / 1080) * 0.78;
    const minType = safeW >= 720 ? 0.68 : 0.45;
    typeScale = clampLayoutValue(rawPortraitType, minType, 0.92);

    const rawPortraitUi = (safeW / 1080) * 0.85;
    const minUi = safeW >= 720 ? 0.68 : 0.48;
    uiScale = clampLayoutValue(rawPortraitUi, minUi, 1.0);
  } else {
    typeScale = clampLayoutValue(areaScale, 0.62, 1.45);
    uiScale = clampLayoutValue(areaScale, 0.64, 1.35);
  }

  return {
    orientation,
    geoScale,
    widthScale,
    areaScale,
    typeScale,
    uiScale,
  };
}

export function computeTitleMeasurePx(
  usableWidth: number,
  orientation: LayoutScaleOrientation = 'landscape'
): number {
  const safeW = Math.max(0, usableWidth);
  if (safeW === 0) return 0;

  if (orientation === 'portrait') {
    return Math.min(safeW, Math.round(safeW * 0.92));
  }
  const factor = orientation === 'square' ? 0.86 : 0.82;
  return Math.min(
    safeW,
    Math.round(Math.max(Math.min(safeW, 640), safeW * factor))
  );
}

export function computeOpticalCenterOffsetPx(
  usableHeight: number,
  factor = 0.025
): number {
  const safeH = Math.max(0, usableHeight);
  const clampedFactor = clampLayoutValue(factor, 0, 0.12);
  const offset = -Math.round(safeH * clampedFactor);
  return offset === 0 ? 0 : offset;
}
