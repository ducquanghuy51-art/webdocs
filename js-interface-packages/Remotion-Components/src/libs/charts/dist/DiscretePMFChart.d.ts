import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface DiscretePMFOutcome {
    x: number | string;
    p: number;
    label?: string;
}
export interface DiscretePMFChartProps extends MotionTimingProps {
    outcomes: DiscretePMFOutcome[];
    title?: string;
    /** Optional expected value $E[X]$ vertical reference marker. */
    expectedValue?: number;
    highlightIndices?: number[];
    width?: number;
    height?: number;
    color?: string;
    style?: React.CSSProperties;
}
export declare const DiscretePMFChart: React.FC<DiscretePMFChartProps>;
