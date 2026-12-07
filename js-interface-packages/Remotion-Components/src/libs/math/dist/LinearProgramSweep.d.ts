import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type Point2DInput } from './fastcalcTypes';
export interface LinearProgramSweepProps extends MotionTimingProps {
    /** Vertices of the feasible region polygon (from `fromFastCalcFeasibleRegion`). */
    vertices: Point2DInput[];
    /** Objective function coefficients `F(x, y) = a*x + b*y`. */
    objective: {
        a: number;
        b: number;
    };
    /** Optimization goal (defaults to `'max'`). */
    goal?: 'max' | 'min';
    /** Optional explicit optimal point (computed from `vertices` & `objective` if omitted). */
    optimalPoint?: Point2DInput;
    /** Show coordinate markers at polygon vertices. */
    showVertices?: boolean;
    regionColor?: string;
    sweepColor?: string;
    optimalColor?: string;
}
export declare const LinearProgramSweep: React.FC<LinearProgramSweepProps>;
