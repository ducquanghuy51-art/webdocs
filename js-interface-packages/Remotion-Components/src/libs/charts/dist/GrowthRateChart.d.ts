import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface GrowthRatePoint {
    label: string;
    value: number;
}
export interface GrowthRateChartProps extends MotionTimingProps {
    title?: string;
    points: GrowthRatePoint[];
    /** Optional compound annual growth rate label (e.g. `"CAGR: +14.2%"`). */
    cagrLabel?: string;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const GrowthRateChart: React.FC<GrowthRateChartProps>;
