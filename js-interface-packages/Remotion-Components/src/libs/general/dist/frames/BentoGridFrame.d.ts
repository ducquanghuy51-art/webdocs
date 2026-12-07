import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export type BentoCardSurface = 'card' | 'glass' | 'muted' | 'outline';
export interface BentoItem {
    id: string;
    title?: React.ReactNode;
    eyebrow?: React.ReactNode;
    badge?: React.ReactNode;
    content: React.ReactNode;
    footer?: React.ReactNode;
    /** Column span on landscape viewports (default `1`). */
    colSpan?: number;
    /** Row span on landscape/square viewports (default `1`). */
    rowSpan?: number;
    /** Card-specific accent color override. */
    accentColor?: string;
    /** Card-specific surface style override. */
    surface?: BentoCardSurface;
}
export interface BentoGridFrameProps extends MotionTimingProps {
    /** Modular Bento cells rendered inside the grid. */
    items: BentoItem[];
    /** Optional header strip above the Bento grid. */
    header?: React.ReactNode;
    /** Requested columns on landscape viewports (`1..4`, default `3`). */
    columns?: number;
    /** Column count when automatically reflowed onto portrait `9:16` stages (`1 | 2`, default `1`). */
    portraitColumns?: 1 | 2;
    /** Grid gap in pixels. */
    gap?: number;
    /** Outer container padding in pixels. */
    padding?: number;
    /** Default card surface style across items (default `'card'`). */
    defaultSurface?: BentoCardSurface;
    /** Enables staggered entrance animation across cells (default `true`). */
    animateItems?: boolean;
    /** Delay step between cells in frames (default `5`). */
    staggerFrames?: number;
    /** Caps total stagger window in frames for large grids (default `24`). */
    maxStaggerWindowFrames?: number;
    /** Adds `StageContext.safeInsets` to outer padding when rendered standalone (default `false`). */
    respectSafeArea?: boolean;
    /** Default accent color across Bento cards. */
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const BentoGridFrame: React.FC<BentoGridFrameProps>;
