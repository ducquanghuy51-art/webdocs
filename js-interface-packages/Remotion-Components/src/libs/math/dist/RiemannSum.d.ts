import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { ScalarFnInput } from './fastcalcTypes';
export type RiemannMethod = 'left' | 'right' | 'midpoint' | 'trapezoid';
export interface RiemannSumProps extends MotionTimingProps {
    fn: ScalarFnInput;
    fromX: number;
    toX: number;
    subdivisions?: number | number[];
    method?: RiemannMethod;
    fill?: string;
    stroke?: string;
    showSumLabel?: boolean;
}
export declare const RiemannSum: React.FC<RiemannSumProps>;
