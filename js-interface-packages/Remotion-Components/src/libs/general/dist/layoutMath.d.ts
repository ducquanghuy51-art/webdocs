import type { StageOrientation, StageSafeInsets } from '@lib/core';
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
    ratio?: [number, number];
    portraitRatio?: [number, number];
    direction?: 'row' | 'column';
    swapOnPortrait?: boolean;
    respectSafeArea?: boolean;
    gap?: number;
    padding?: number;
    panelPadding?: number;
}
export type SplitVerticalSizing = 'intrinsic' | 'weighted';
export interface SplitLayoutMetrics {
    isHorizontal: boolean;
    effectiveRatio: [number, number];
    verticalSizing: SplitVerticalSizing;
    leftFlex: number | string;
    rightFlex: number | string;
    paneOrder: readonly ['left', 'right'] | readonly ['right', 'left'];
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
export declare function clampLayoutValue(value: number, min: number, max: number): number;
export declare function deriveLayoutOrientation(width: number, height: number): StageOrientation;
export declare function computeLayoutScale(input: LayoutScaleInput): LayoutScaleMetrics;
export declare function computeTitleMeasurePx(usableWidth: number, orientation?: StageOrientation): number;
export declare function computeOpticalCenterOffsetPx(usableHeight: number, factor?: number): number;
export declare function computeSplitLayoutMetrics(input: SplitLayoutInput): SplitLayoutMetrics;
export declare function resolveBentoGridLayout(input: BentoGridLayoutInput): BentoGridLayoutResult;
