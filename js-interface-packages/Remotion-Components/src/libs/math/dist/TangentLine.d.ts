import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { ScalarFnInput } from './fastcalcTypes';
export interface TangentLineProps extends MotionTimingProps {
    fn: ScalarFnInput;
    derivativeFn?: ScalarFnInput;
    x0: number | ((progress: number) => number);
    span?: number;
    color?: string;
    strokeWidth?: number;
    showPoint?: boolean;
    showSlopeTriangle?: boolean;
    slopeTriangleDx?: number;
    label?: string;
}
export declare const TangentLine: React.FC<TangentLineProps>;
