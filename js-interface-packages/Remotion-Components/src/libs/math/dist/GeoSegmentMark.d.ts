import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoPointInput } from './GeometryContext';
export interface GeoSegmentMarkProps extends MotionTimingProps {
    /** Segment start point in math coordinates. */
    from: GeoPointInput;
    /** Segment end point in math coordinates. */
    to: GeoPointInput;
    /** Number of equal-length tick marks at segment midpoint (`0`–`3`). */
    tickCount?: 0 | 1 | 2 | 3;
    /** Number of parallel chevron arrows along the segment (`0`–`2`). */
    parallelCount?: 0 | 1 | 2;
    /** Optional tangent contact point to highlight with a crisp dot. */
    tangentPoint?: GeoPointInput;
    /** Length of each tick mark in SVG pixels (default `14`). */
    tickLength?: number;
    stroke?: string;
    strokeWidth?: number;
}
export declare const GeoSegmentMark: React.FC<GeoSegmentMarkProps>;
