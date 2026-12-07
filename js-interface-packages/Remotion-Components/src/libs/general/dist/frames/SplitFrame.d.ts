import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export type SplitDividerVariant = 'none' | 'hairline' | 'gradient';
export type SplitPaneSurface = 'none' | 'subtle' | 'card' | 'glass';
export type SplitVerticalAlign = 'center' | 'start' | 'stretch';
export type SplitPaneAlign = 'center' | 'start' | 'end';
export interface SplitFrameProps extends MotionTimingProps {
    /** Primary visual, diagram, or code pane. */
    left: React.ReactNode;
    /** Secondary explanation, derivation, or formula pane. */
    right: React.ReactNode;
    /** Optional shared header strip spanning above both panes. */
    header?: React.ReactNode;
    /** Optional shared footer strip spanning below both panes. */
    footer?: React.ReactNode;
    /** Horizontal flex ratio between `[left, right]` panes (default `[1.3, 1]`). */
    ratio?: [number, number];
    /** Optional height ratio when stacked vertically on portrait (`undefined` uses intrinsic height sizing). */
    portraitRatio?: [number, number];
    /** Space between panes in pixels (defaults to `64` landscape, `36` portrait). */
    gap?: number;
    /** Outer padding in pixels. */
    padding?: number;
    /** Explicit stack direction override (`portrait` -> `'column'`, otherwise `'row'`). */
    direction?: 'row' | 'column';
    /** Swaps visual & DOM order (`right` first, `left` second) when stacked vertically on portrait. */
    swapOnPortrait?: boolean;
    /** Visual divider rendered cleanly between the two panes (default `'none'`). */
    divider?: SplitDividerVariant;
    /** Optional container surface wrapping each pane (default `'none'`). */
    paneSurface?: SplitPaneSurface;
    /** Cross-axis alignment across the split row (default `'center'`). */
    verticalAlign?: SplitVerticalAlign;
    /** Horizontal alignment inside the `left` pane (default `'center'`). */
    leftAlign?: SplitPaneAlign;
    /** Horizontal alignment inside the `right` pane (default `'start'` in row, `'center'` in column). */
    rightAlign?: SplitPaneAlign;
    /** Staggers entrance reveal across panes by `staggerFrames` (default `false`). */
    animatePanes?: boolean;
    /** Delay stagger in frames between first and second pane when `animatePanes` is enabled (default `8`). */
    staggerFrames?: number;
    /** Adds `StageContext.safeInsets` to outer padding (default `false`). */
    respectSafeArea?: boolean;
    /** Optional accent tint for gradient dividers and elevated borders. */
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const SplitFrame: React.FC<SplitFrameProps>;
