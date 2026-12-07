import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoPointInput } from './GeometryContext';
export type GeoTransformMode = 'translate' | 'rotate' | 'reflect-point' | 'reflect-line' | 'homothety' | 'invert';
export interface GeoTransformMorphProps extends MotionTimingProps {
    /** Vertices of the source polygon/shape in math coordinates. */
    sourcePoints: GeoPointInput[];
    /** Explicit target vertices (optional; computed automatically from `mode` when omitted). */
    targetPoints?: GeoPointInput[];
    /** Transformation family used for visual guides & automatic target computation. */
    mode?: GeoTransformMode;
    /** Translation vector `[dx, dy]` for `'translate'`. */
    vector?: [number, number];
    /** Center point for `'rotate'`, `'reflect-point'`, `'homothety'`, or `'invert'`. */
    center?: GeoPointInput;
    /** Rotation angle in degrees for `'rotate'`. */
    angleDeg?: number;
    /** Scale factor `k` for `'homothety'`. */
    scale?: number;
    /** Inversion circle radius `R` for `'invert'`. */
    inversionRadius?: number;
    /** Symmetry axis `[P1, P2]` for `'reflect-line'`. */
    axisLine?: [GeoPointInput, GeoPointInput];
    /** Draw dashed construction rays / guides between source and image vertices. */
    showGuides?: boolean;
    sourceColor?: string;
    targetColor?: string;
    strokeWidth?: number;
}
export declare const GeoTransformMorph: React.FC<GeoTransformMorphProps>;
