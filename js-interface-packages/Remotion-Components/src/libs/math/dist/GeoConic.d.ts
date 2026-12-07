import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoPointInput } from './GeometryContext';
export type GeoConicKind = 'ellipse' | 'hyperbola' | 'parabola';
export interface GeoConicProps extends MotionTimingProps {
    /** Conic family: `'ellipse'`, `'hyperbola'`, or `'parabola'`. */
    kind: GeoConicKind;
    /** Center (for ellipse/hyperbola) or vertex (for parabola) in math coordinates. */
    center?: GeoPointInput;
    /** Semi-major axis `a` (ellipse/hyperbola) or focal parameter `p` (parabola: `y^2 = 2px`). */
    a?: number;
    /** Semi-minor / conjugate axis `b` (ellipse/hyperbola). */
    b?: number;
    /** Focal parameter `p` for parabola (`y^2 = 2px`). Overrides `a` when set. */
    p?: number;
    /** Rotation angle around `center` in degrees (default `0`). */
    rotationDeg?: number;
    /** Parameter extent for hyperbola/parabola sampling (default `2.2` for hyperbola, `3.2` for parabola). */
    tMax?: number;
    /** Show foci ($F_1, F_2$ or $F$). */
    showFoci?: boolean;
    /** Show asymptotes (hyperbola only). */
    showAsymptotes?: boolean;
    /** Show directrices ($\Delta_1, \Delta_2$ or $\Delta$). */
    showDirectrices?: boolean;
    /** Optional point on the conic to draw focal radii ($MF_1, MF_2$). */
    focalPoint?: GeoPointInput;
    stroke?: string;
    strokeWidth?: number;
    fill?: string;
}
export declare const GeoConic: React.FC<GeoConicProps>;
