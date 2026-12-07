import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export type ComparisonTone = 'neutral' | 'accent' | 'positive' | 'negative' | 'warning';
export type ComparisonConnector = 'vs' | 'arrow' | 'neq' | 'line' | 'none';
export type ComparisonSurface = 'card' | 'glass' | 'subtle';
export interface ComparisonColumn {
    id: string;
    title: React.ReactNode;
    badge?: React.ReactNode;
    tone?: ComparisonTone;
    accentColor?: string;
    content: React.ReactNode;
    summary?: React.ReactNode;
}
export interface ComparisonFrameProps extends MotionTimingProps {
    /** 2 or 3 parallel columns to compare (e.g. Before/After or Method A vs B). */
    columns: ComparisonColumn[];
    /** Optional shared header strip above the columns. */
    header?: React.ReactNode;
    /** Optional shared footer strip below the columns. */
    footer?: React.ReactNode;
    /** Connector motif placed between adjacent columns (default `'vs'`). */
    connector?: ComparisonConnector;
    /** Card surface style for comparison columns (default `'card'`). */
    surface?: ComparisonSurface;
    /** Space between columns in pixels. */
    gap?: number;
    /** Outer padding in pixels. */
    padding?: number;
    /** Animates columns and connector badge sequentially (default `true`). */
    animateColumns?: boolean;
    /** Delay step between adjacent columns in frames (default `8`). */
    staggerFrames?: number;
    /** Adds `StageContext.safeInsets` padding around the frame (default `false`). */
    respectSafeArea?: boolean;
    /** Default accent color override when column tone is `'accent'`. */
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const ComparisonFrame: React.FC<ComparisonFrameProps>;
