import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { GeoLineInput, GeoPointInput } from './GeometryContext';
export interface GeoSegmentProps extends MotionTimingProps {
    from?: GeoPointInput;
    to?: GeoPointInput;
    line?: GeoLineInput;
    dashed?: boolean;
    strokeDasharray?: string;
    equalMarks?: 1 | 2 | 3;
    color?: string;
    strokeWidth?: number;
    label?: string;
    labelOffset?: number;
}
export declare const GeoSegment: React.FC<GeoSegmentProps>;
