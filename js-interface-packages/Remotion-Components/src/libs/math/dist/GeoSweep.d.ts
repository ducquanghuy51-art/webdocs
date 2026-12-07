import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoPointInput } from './GeometryContext';
export interface GeoSweepSegment {
    from: GeoPointInput;
    to: GeoPointInput;
}
export interface GeoSweepProps extends MotionTimingProps {
    /** Family of segments generated across a parameter sweep (`fastgeo` `computeSweep` / `computeDistanceExtrema`). */
    segments: GeoSweepSegment[];
    /** Optional index of the optimal (min/max) segment to highlight. */
    extremumIndex?: number;
    stroke?: string;
    extremumColor?: string;
    strokeWidth?: number;
}
export declare const GeoSweep: React.FC<GeoSweepProps>;
