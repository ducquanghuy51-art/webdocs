import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface PieSlice {
    label: string;
    value: number;
    color: string;
}
export interface PieDonutChartProps extends MotionTimingProps {
    slices: PieSlice[];
    radius?: number;
    innerRadius?: number;
    centerLabel?: string;
    showLegend?: boolean;
    legendPlacement?: 'right' | 'bottom';
    style?: React.CSSProperties;
}
export declare const PieDonutChart: React.FC<PieDonutChartProps>;
