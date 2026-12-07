import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface OxyzAxesProps extends MotionTimingProps {
    axisLength?: number;
    showUnitVectors?: boolean;
    showNegativeAxes?: boolean;
    color?: string;
}
export declare const OxyzAxes: React.FC<OxyzAxesProps>;
