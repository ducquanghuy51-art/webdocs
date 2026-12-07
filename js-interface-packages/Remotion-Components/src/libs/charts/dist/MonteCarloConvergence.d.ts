import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface MonteCarloSamplePoint {
    n: number;
    value: number;
}
export interface MonteCarloConvergenceProps extends MotionTimingProps {
    title?: string;
    estimates: MonteCarloSamplePoint[];
    /** Theoretical target probability/expectation $p$. */
    theoreticalValue: number;
    theoreticalLabel?: string;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const MonteCarloConvergence: React.FC<MonteCarloConvergenceProps>;
