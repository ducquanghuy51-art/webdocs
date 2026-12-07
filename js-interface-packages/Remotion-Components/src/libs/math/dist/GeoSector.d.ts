import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GeoCircleInput, type GeoPointInput } from './GeometryContext';
export type GeoSectorVariant = 'sector' | 'segment' | 'annulus';
export interface GeoSectorProps extends MotionTimingProps {
    /** Center of the sector in math coordinates. */
    center?: GeoPointInput;
    /** Outer radius in math units. */
    radius?: number;
    /** Inner radius in math units (used when `variant === 'annulus'`). */
    innerRadius?: number;
    /** Optional `fastgeo` sector/circle entity (`createSector`). */
    sector?: GeoCircleInput;
    /** Visual shape mode: `'sector'` (quạt), `'segment'` (viên phân), `'annulus'` (vành khăn). */
    variant?: GeoSectorVariant;
    /** Start angle in degrees (counter-clockwise from +X). */
    startAngleDeg?: number;
    /** End angle in degrees (counter-clockwise from +X). */
    endAngleDeg?: number;
    /** Start angle in radians (overrides `startAngleDeg`). */
    startAngleRad?: number;
    /** End angle in radians (overrides `endAngleDeg`). */
    endAngleRad?: number;
    fill?: string;
    fillOpacity?: number;
    stroke?: string;
    strokeWidth?: number;
    /** Optional LaTeX label placed inside the region. */
    label?: string;
}
export declare const GeoSector: React.FC<GeoSectorProps>;
