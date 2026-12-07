import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoPointInput } from './GeometryContext';
export interface GeoAngleProps extends MotionTimingProps {
    vertex: GeoPointInput;
    rayA: GeoPointInput;
    rayB: GeoPointInput;
    isRightAngle?: boolean;
    arcs?: 1 | 2 | 3;
    radiusPx?: number;
    fill?: string;
    color?: string;
    label?: string;
    reflex?: boolean;
}
export declare const GeoAngle: React.FC<GeoAngleProps>;
