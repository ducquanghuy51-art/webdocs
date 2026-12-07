import React from 'react';
import { MotionTimingProps } from '@lib/core';
export type RegressionType = 'none' | 'linear' | 'quadratic' | 'exponential';
export interface ScatterPoint {
    x: number;
    y: number;
    xErr?: number;
    yErr?: number;
    label?: string;
    labelLatex?: string;
    color?: string;
    radius?: number;
}
export interface ScatterSeries {
    id: string;
    label: string;
    labelLatex?: string;
    color?: string;
    points: ScatterPoint[];
    regression?: RegressionType;
    showResiduals?: boolean;
    showConfidenceBand?: boolean;
}
export interface ScatterRegressionChartProps extends MotionTimingProps {
    /** Shorthand single-series point list. */
    points?: ScatterPoint[];
    /** Multi-series experimental or statistical datasets. */
    series?: ScatterSeries[];
    regression?: RegressionType;
    xDomain?: [number, number];
    yDomain?: [number, number];
    title?: string;
    xLabel?: string;
    xLabelLatex?: string;
    yLabel?: string;
    yLabelLatex?: string;
    showEquation?: boolean;
    showR2?: boolean;
    showResiduals?: boolean;
    showConfidenceBand?: boolean;
    showLegend?: boolean;
    decimalPlaces?: number;
    width?: number;
    height?: number;
    /** Stagger interval between scatter points in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    pointStaggerFrames?: number;
    /** @deprecated Use `durationFrames` instead. */
    regressionDuration?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const ScatterRegressionChart: React.FC<ScatterRegressionChartProps>;
