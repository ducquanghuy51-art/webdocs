import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface UnitCircleProps extends MotionTimingProps {
    fromAngle?: number;
    toAngle: number;
    width?: number;
    height?: number;
    showSpecialAngles?: boolean;
    showProjections?: boolean;
    showTanAxis?: boolean;
    showCotAxis?: boolean;
    angleLabel?: string;
    pointLabel?: string;
    style?: React.CSSProperties;
}
export declare const UnitCircle: React.FC<UnitCircleProps>;
