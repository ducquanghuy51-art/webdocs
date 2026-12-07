import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface DistributionCurveProps extends MotionTimingProps {
    /** Optional custom PDF function $f(x)$ (defaults to Normal distribution with `mean` & `stdDev`). */
    pdfFn?: (x: number) => number;
    /** Mean $\mu$ for built-in Normal PDF and sigma markers (default `0`). */
    mean?: number;
    /** Standard deviation $\sigma > 0$ for built-in Normal PDF (default `1`). */
    stdDev?: number;
    /** Optional shaded probability interval $[a, b]$ ($P(a \le X \le b)$). */
    shadeRange?: [number, number];
    /** Show vertical dashed markers at $\mu$ and $\mu \pm \sigma$. */
    showSigmaMarkers?: boolean;
    /** Number of samples across `xDomain` (default `160`). */
    samples?: number;
    stroke?: string;
    shadeColor?: string;
    strokeWidth?: number;
}
export declare const DistributionCurve: React.FC<DistributionCurveProps>;
