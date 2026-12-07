import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface AlgebraicTransformStep {
    /** LaTeX expression at this step. */
    expressionLatex: string;
    /** Optional transformation rule badge (e.g., "Chuyển vế", "Nhân liên hợp", "Vieta"). */
    ruleLabel?: string;
}
export interface AlgebraicTransformBoardProps extends MotionTimingProps {
    /** Ordered sequence of algebraic transformation steps. */
    steps: AlgebraicTransformStep[];
    /** Frames between consecutive steps (default `18`). */
    staggerFrames?: number;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const AlgebraicTransformBoard: React.FC<AlgebraicTransformBoardProps>;
