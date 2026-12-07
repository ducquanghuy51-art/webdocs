import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface AsymptoteLineProps extends MotionTimingProps {
    type: 'vertical' | 'horizontal' | 'oblique';
    value?: number;
    slope?: number;
    intercept?: number;
    label?: string;
    labelPosition?: 'start' | 'middle' | 'end';
    color?: string;
    strokeWidth?: number;
    strokeDasharray?: string;
}
export declare const AsymptoteLine: React.FC<AsymptoteLineProps>;
