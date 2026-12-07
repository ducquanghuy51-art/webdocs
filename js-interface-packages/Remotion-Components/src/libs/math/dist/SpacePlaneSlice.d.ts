import React from 'react';
import { MotionTimingProps, Point3D } from '@lib/core';
export interface SpacePlaneSliceProps extends MotionTimingProps {
    points: Array<Point3D | [number, number, number]>;
    fill?: string;
    stroke?: string;
    dashedBorder?: boolean;
    label?: string;
}
export declare const SpacePlaneSlice: React.FC<SpacePlaneSliceProps>;
