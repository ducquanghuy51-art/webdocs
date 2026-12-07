import React from 'react';
import { MotionTimingProps, Point2D } from '@lib/core';
import { AsymptotesInput, ParametricFnInput, ScalarFnInput } from './fastcalcTypes';
export interface AnimatedCurveProps extends MotionTimingProps {
    fn?: ScalarFnInput;
    parametric?: ParametricFnInput;
    fromX?: number;
    toX?: number;
    tDomain?: [number, number];
    samples?: number;
    asymptotes?: number[] | AsymptotesInput;
    discontinuityThreshold?: number;
    stroke?: string;
    strokeWidth?: number;
    dashed?: boolean;
    strokeDasharray?: string;
    label?: string;
    labelOffset?: Point2D;
}
export declare const AnimatedCurve: React.FC<AnimatedCurveProps>;
