import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoCircleInput, GeoPointInput } from './GeometryContext';
export interface GeoCircleProps extends MotionTimingProps {
    center?: GeoPointInput;
    radius?: number;
    circle?: GeoCircleInput;
    startAngleDeg?: number;
    endAngleDeg?: number;
    startAngleRad?: number;
    endAngleRad?: number;
    anticlockwise?: boolean;
    dashed?: boolean;
    strokeDasharray?: string;
    showCenter?: boolean;
    stroke?: string;
    fill?: string;
    strokeWidth?: number;
    label?: string;
}
export declare const GeoCircle: React.FC<GeoCircleProps>;
