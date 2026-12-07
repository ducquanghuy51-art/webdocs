import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface ConfidenceIntervalItem {
    label: string;
    estimate: number;
    lower: number;
    upper: number;
}
export interface ConfidenceIntervalPlotProps extends MotionTimingProps {
    title?: string;
    intervals: ConfidenceIntervalItem[];
    /** Optional null/target reference value $\theta_0$. */
    referenceValue?: number;
    domain?: [number, number];
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const ConfidenceIntervalPlot: React.FC<ConfidenceIntervalPlotProps>;
