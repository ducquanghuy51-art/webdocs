import React from 'react';
export interface BoxPlotStatsInput {
    min: number;
    q1: number;
    median: number;
    q3: number;
    max: number;
    mean?: number;
    outliers?: number[];
}
export interface BoxPlotGroup {
    id: string;
    label?: string;
    labelLatex?: string;
    /** Raw sample observations (auto-computes Q1, Me, Q3, IQR, and 1.5*IQR outliers). */
    values?: readonly number[];
    /** Explicit five-number summary when values are pre-aggregated. */
    stats?: BoxPlotStatsInput;
    color?: string;
}
export interface BoxPlotReferenceLine {
    value: number;
    label?: string;
    color?: string;
}
export interface BoxPlotChartProps {
    groups: BoxPlotGroup[];
    orientation?: 'vertical' | 'horizontal';
    domain?: [number, number];
    title?: string;
    valueLabel?: string;
    valueLabelLatex?: string;
    showOutliers?: boolean;
    showMean?: boolean;
    showAnnotations?: boolean;
    showIqrBracket?: boolean;
    referenceLine?: BoxPlotReferenceLine;
    highlightGroupId?: string;
    decimalPlaces?: number;
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const BoxPlotChart: React.FC<BoxPlotChartProps>;
