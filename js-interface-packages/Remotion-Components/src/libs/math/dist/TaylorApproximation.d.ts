import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface TaylorApproximationItem {
    label?: string;
    fn: (x: number) => number;
}
export interface TaylorApproximationProps extends MotionTimingProps {
    /** Target function $f(x)$ drawn as dashed reference. */
    targetFn?: (x: number) => number;
    /** Ordered polynomial/Fourier approximations ($P_1, P_3, P_5, \dots$). */
    approximations: TaylorApproximationItem[];
    /** Number of samples across `xDomain` (default `160`). */
    samples?: number;
    targetColor?: string;
    approxColor?: string;
    strokeWidth?: number;
}
export declare const TaylorApproximation: React.FC<TaylorApproximationProps>;
