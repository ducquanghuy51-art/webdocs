import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface MarkovChainViewProps extends MotionTimingProps {
    title?: string;
    states: string[];
    /** Row-stochastic transition matrix $P[i][j]$. */
    matrix: number[][];
    /** Initial state distribution $\pi^{(0)}$ (defaults to `[1, 0, ...]`). */
    initialDistribution?: number[];
    /** Total Markov steps to simulate (default `8`). */
    maxSteps?: number;
    stepFrames?: number;
    style?: React.CSSProperties;
}
export declare const MarkovChainView: React.FC<MarkovChainViewProps>;
