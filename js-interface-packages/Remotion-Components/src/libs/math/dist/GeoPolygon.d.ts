import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoPointInput, GeoTriangleInput } from './GeometryContext';
export interface GeoPolygonProps extends MotionTimingProps {
    points?: ReadonlyArray<GeoPointInput>;
    triangle?: GeoTriangleInput;
    fill?: string;
    showFill?: boolean;
    stroke?: string;
    strokeWidth?: number;
}
export declare const GeoPolygon: React.FC<GeoPolygonProps>;
