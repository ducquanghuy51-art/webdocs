import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface ComboBarSeries {
    id: string;
    label: string;
    values: number[];
    color?: string;
    axis?: 'left' | 'right';
}
export interface ComboLineSeries {
    id: string;
    label: string;
    values: number[];
    color?: string;
    axis?: 'left' | 'right';
    dashed?: boolean;
    smooth?: boolean;
    showMarkers?: boolean;
}
export interface ComboAxisConfig {
    label?: string;
    labelLatex?: string;
    unit?: string;
    domain?: [number, number];
    color?: string;
    decimalPlaces?: number;
}
export interface ComboChartProps extends MotionTimingProps {
    categories: string[];
    barSeries?: ComboBarSeries[];
    lineSeries?: ComboLineSeries[];
    leftAxis?: ComboAxisConfig;
    rightAxis?: ComboAxisConfig;
    title?: string;
    showBarValues?: boolean;
    showLineValues?: boolean;
    showLegend?: boolean;
    width?: number;
    height?: number;
    staggerFrames?: number;
    /** @deprecated Use `durationFrames` instead. */
    lineDrawDuration?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ComboChart: React.FC<ComboChartProps>;
