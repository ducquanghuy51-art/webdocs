import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoCircleInput, type GeoPointInput } from './GeometryContext';
export interface GeoArcProps extends MotionTimingProps {
    /** Center of the arc in math coordinates. */
    center?: GeoPointInput;
    /** Radius in math units. */
    radius?: number;
    /** Optional `fastgeo` circle/arc entity (`createArc` / `createCircle`). */
    arc?: GeoCircleInput;
    /** Start angle in degrees (counter-clockwise from +X). */
    startAngleDeg?: number;
    /** End angle in degrees (counter-clockwise from +X). */
    endAngleDeg?: number;
    /** Start angle in radians (overrides `startAngleDeg` when provided). */
    startAngleRad?: number;
    /** End angle in radians (overrides `endAngleDeg` when provided). */
    endAngleRad?: number;
    /** Sweep direction when using radian angles. */
    anticlockwise?: boolean;
    /** Draw a midpoint dot on the arc (compatible with `createArcMidpoint`). */
    showMidpoint?: boolean;
    /** Optional LaTeX label near the arc midpoint. */
    label?: string;
    /** Draw an arrowhead at the sweeping tip of the arc. */
    arrowEnd?: boolean;
    /** Dashed stroke style. */
    dashed?: boolean;
    strokeDasharray?: string;
    stroke?: string;
    strokeWidth?: number;
}
export declare const GeoArc: React.FC<GeoArcProps>;
