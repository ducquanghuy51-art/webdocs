import type {ResolvedTheme} from '@webdocs/scene-renderer/theme';
import type {
  StageContextValue,
  StageOrientation,
  StageSafeInsets,
} from '../../video/stage/shell/VideoStageLayout';

export type {StageContextValue, StageSafeInsets};

export interface LayoutScaleInput {
  width: number;
  height: number;
  orientation?: StageOrientation;
}

export interface LayoutScaleMetrics {
  orientation: StageOrientation;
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

export interface SplitLayoutInput {
  width: number;
  height: number;
  orientation: StageOrientation;
  safeInsets?: StageSafeInsets;
  ratio?: readonly [number, number];
  portraitRatio?: readonly [number, number];
  direction?: 'row' | 'column';
  swapOnPortrait?: boolean;
  respectSafeArea?: boolean;
  gap?: number;
  padding?: number;
  panelPadding?: number;
}

export type SplitVerticalSizing = 'intrinsic' | 'weighted';

export type SplitPaneOrder =
  | readonly ['primary', 'secondary']
  | readonly ['secondary', 'primary'];

export interface SplitLayoutMetrics {
  isHorizontal: boolean;
  effectiveRatio: [number, number];
  verticalSizing: SplitVerticalSizing;
  primaryFlex: number | string;
  secondaryFlex: number | string;
  paneOrder: SplitPaneOrder;
  gap: number;
  padding: StageSafeInsets;
  usableWidth: number;
  usableHeight: number;
  paneWidths: [number, number];
}

export interface BentoItemSpanInput {
  colSpan?: number;
  rowSpan?: number;
}

export interface BentoGridLayoutInput {
  itemCount: number;
  spans?: BentoItemSpanInput[];
  columns?: number;
  portraitColumns?: 1 | 2;
  orientation: StageOrientation;
}

export interface ResolvedBentoItemSpan {
  index: number;
  colSpan: number;
  rowSpan: number;
}

export interface BentoGridLayoutResult {
  orientation: StageOrientation;
  columns: number;
  items: ResolvedBentoItemSpan[];
}

const ZERO_INSETS: StageSafeInsets = {top: 0, right: 0, bottom: 0, left: 0};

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
): StageOrientation {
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

type TextSizeName = keyof ResolvedTheme['textSizes'];

export type StageType = Readonly<Record<TextSizeName, number>> & {
  /** Một đơn vị px ở khổ 1080. */
  readonly unit: number;
};

/**
 * Cỡ chữ theo khổ hình. Bảng cỡ của theme đo ở cạnh ngắn 1080; khổ vuông và dọc được xem trên
 * điện thoại nên chữ lớn dần, tới 1,25 lần ở 9:16.
 */
export function computeStageType(
  width: number,
  height: number,
  sizes: ResolvedTheme['textSizes'],
): StageType {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const unit = Math.min(safeW, safeH) / 1080;
  const tall = safeH / safeW;
  const boost =
    tall <= 1
      ? 1 + 0.1 * clampLayoutValue((tall - 9 / 16) / (7 / 16), 0, 1)
      : 1.1 + 0.15 * clampLayoutValue((tall - 1) / (16 / 9 - 1), 0, 1);
  const scaled = Object.fromEntries(
    Object.entries(sizes).map(([name, size]) => [name, Math.round(size * unit * boost)]),
  ) as Record<TextSizeName, number>;
  return {...scaled, unit};
}

export function computeTitleMeasurePx(
  usableWidth: number,
  orientation: StageOrientation = 'landscape'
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

function sanitizeRatio(
  ratio: readonly [number, number] | undefined,
  fallback: [number, number] = [1.3, 1]
): [number, number] {
  if (!ratio) return fallback;
  const a = Number.isFinite(ratio[0]) && ratio[0] > 0 ? ratio[0] : fallback[0];
  const b = Number.isFinite(ratio[1]) && ratio[1] > 0 ? ratio[1] : fallback[1];
  return [a, b];
}

export function computeSplitLayoutMetrics(
  input: SplitLayoutInput
): SplitLayoutMetrics {
  const safeW = Math.max(1, input.width);
  const safeH = Math.max(1, input.height);
  const isPortrait = input.orientation === 'portrait';
  const isHorizontal =
    input.direction !== undefined ? input.direction === 'row' : !isPortrait;

  const baseRatio = sanitizeRatio(input.ratio, [1.3, 1]);
  const hasPortraitRatio = input.portraitRatio !== undefined;
  const effectiveRatio =
    !isHorizontal && hasPortraitRatio
      ? sanitizeRatio(input.portraitRatio, [1, 1])
      : baseRatio;

  const verticalSizing: SplitVerticalSizing =
    !isHorizontal && hasPortraitRatio ? 'weighted' : 'intrinsic';

  const panelPad = Math.max(8, input.panelPadding ?? 28);
  const basePad =
    input.padding ?? (isPortrait ? Math.round(panelPad * 1.5) : 80);
  const resolvedGap = input.gap ?? (isPortrait ? 36 : 64);
  const insets = input.respectSafeArea
    ? (input.safeInsets ?? ZERO_INSETS)
    : ZERO_INSETS;

  const padding: StageSafeInsets = {
    top: basePad + insets.top,
    right: basePad + insets.right,
    bottom: basePad + insets.bottom,
    left: basePad + insets.left,
  };

  const usableWidth = Math.max(1, safeW - padding.left - padding.right);
  const usableHeight = Math.max(1, safeH - padding.top - padding.bottom);

  const primaryFlex: number | string = isHorizontal
    ? effectiveRatio[0]
    : verticalSizing === 'weighted'
      ? effectiveRatio[0]
      : '0 0 auto';
  const secondaryFlex: number | string = isHorizontal
    ? effectiveRatio[1]
    : verticalSizing === 'weighted'
      ? effectiveRatio[1]
      : '0 0 auto';

  const paneOrder: SplitPaneOrder =
    !isHorizontal && input.swapOnPortrait ? ['secondary', 'primary'] : ['primary', 'secondary'];

  let paneWidths: [number, number];
  if (isHorizontal) {
    const availForPanes = Math.max(1, usableWidth - resolvedGap);
    const sum = effectiveRatio[0] + effectiveRatio[1];
    const w0 = Math.round((availForPanes * effectiveRatio[0]) / sum);
    const w1 = Math.max(1, availForPanes - w0);
    paneWidths = [w0, w1];
  } else {
    paneWidths = [usableWidth, usableWidth];
  }

  return {
    isHorizontal,
    effectiveRatio,
    verticalSizing,
    primaryFlex,
    secondaryFlex,
    paneOrder,
    gap: resolvedGap,
    padding,
    usableWidth,
    usableHeight,
    paneWidths,
  };
}

export function resolveBentoGridLayout(
  input: BentoGridLayoutInput
): BentoGridLayoutResult {
  const count = Math.max(0, Math.floor(input.itemCount));
  const requestedCols = clampLayoutValue(
    Math.round(input.columns ?? 3),
    1,
    4
  );

  let effectiveColumns: number;
  if (input.orientation === 'portrait') {
    effectiveColumns = clampLayoutValue(input.portraitColumns ?? 1, 1, 2);
  } else if (input.orientation === 'square') {
    effectiveColumns = Math.min(requestedCols, 2);
  } else {
    effectiveColumns = requestedCols;
  }

  const items: ResolvedBentoItemSpan[] = Array.from(
    {length: count},
    (_, index) => {
      const span = input.spans?.[index];
      const rawCol = Math.max(1, Math.round(span?.colSpan ?? 1));
      const rawRow = Math.max(1, Math.round(span?.rowSpan ?? 1));

      const colSpan =
        input.orientation === 'portrait'
          ? effectiveColumns === 1
            ? 1
            : Math.min(rawCol, effectiveColumns)
          : Math.min(rawCol, effectiveColumns);

      const rowSpan =
        input.orientation === 'portrait' ? 1 : clampLayoutValue(rawRow, 1, 3);

      return {index, colSpan, rowSpan};
    }
  );

  return {
    orientation: input.orientation,
    columns: effectiveColumns,
    items,
  };
}
