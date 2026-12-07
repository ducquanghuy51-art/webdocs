import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface SlopeFieldProps extends MotionTimingProps {
    /** Derivative function $y' = f(x, y)$. */
    derivativeFn: (x: number, y: number) => number;
    /** Grid columns across `xDomain` (default `14`). */
    cols?: number;
    /** Grid rows across `yDomain` (default `10`). */
    rows?: number;
    /** Optional ODE solution trajectory points (e.g. from `fromFastCalcOdeTrajectory`). */
    solutionPoints?: Array<[number, number]>;
    fieldColor?: string;
    solutionColor?: string;
}
export declare const SlopeField: React.FC<SlopeFieldProps>;
