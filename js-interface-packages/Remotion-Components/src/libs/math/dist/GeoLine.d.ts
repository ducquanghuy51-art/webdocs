import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoLineInput, GeoPointInput } from './GeometryContext';
export interface GeoLineProps extends MotionTimingProps {
    through?: readonly [GeoPointInput, GeoPointInput];
    line?: GeoLineInput;
    mode?: 'line' | 'ray';
    dashed?: boolean;
    strokeDasharray?: string;
    color?: string;
    strokeWidth?: number;
    label?: string;
}
export declare const GeoLine: React.FC<GeoLineProps>;
