import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import type { NumberInterval } from './NumberLine';
export type IntervalSetOperation = 'union' | 'intersection' | 'difference' | 'complement';
export interface IntervalSetVisualizerProps extends MotionTimingProps {
    /** Shared numeric domain `[min, max]` for all stacked number lines. */
    domain?: [number, number];
    /** Intervals for set A. */
    intervalsA: NumberInterval[];
    /** Intervals for set B (ignored when `operation === 'complement'`). */
    intervalsB?: NumberInterval[];
    /** Resulting intervals of the set operation. */
    resultIntervals: NumberInterval[];
    operation?: IntervalSetOperation;
    labelALatex?: string;
    labelBLatex?: string;
    resultLabelLatex?: string;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const IntervalSetVisualizer: React.FC<IntervalSetVisualizerProps>;
