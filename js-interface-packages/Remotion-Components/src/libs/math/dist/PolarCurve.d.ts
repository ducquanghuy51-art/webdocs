import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface PolarGridProps {
    /** Radii of concentric polar circles (default `[1, 2, 3]`). */
    radii?: number[];
    /** Number of equal angular spokes around `360°` (default `12`). */
    spokes?: number;
    stroke?: string;
}
export declare const PolarGrid: React.FC<PolarGridProps>;
export interface PolarCurveProps extends MotionTimingProps {
    /** Polar radius function $r(\theta)$. */
    fn: (theta: number) => number;
    /** Sweep range $[\theta_{\min}, \theta_{\max}]$ in radians (default `[0, 2 * Math.PI]`). */
    thetaDomain?: [number, number];
    /** Number of curve samples (default `180`). */
    samples?: number;
    /** Draw sweeping radius ray from origin to active curve tip. */
    showRadiusRay?: boolean;
    /** Shade swept polar sector area. */
    fillArea?: boolean;
    stroke?: string;
    strokeWidth?: number;
}
export declare const PolarCurve: React.FC<PolarCurveProps>;
