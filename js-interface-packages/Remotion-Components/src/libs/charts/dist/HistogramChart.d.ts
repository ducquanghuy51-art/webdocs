import React from 'react';
import { HistogramBinInput, MotionTimingProps } from '@lib/core';
export type HistogramMetric = 'auto' | 'count' | 'frequency' | 'density';
export interface HistogramChartProps extends MotionTimingProps {
    /** Grouped continuous interval bins [from, to) with counts. */
    bins?: HistogramBinInput[];
    /** Optional raw sample values to auto-bin when `bins` is omitted. */
    values?: number[];
    binCount?: number;
    binRange?: [number, number];
    binStep?: number;
    metric?: HistogramMetric;
    title?: string;
    xLabel?: string;
    xLabelLatex?: string;
    yLabel?: string;
    yLabelLatex?: string;
    showValues?: boolean;
    showPolygon?: boolean;
    showOgive?: boolean;
    intervalNotation?: boolean;
    highlightBins?: number[];
    decimalPlaces?: number;
    width?: number;
    height?: number;
    staggerFrames?: number;
    /** @deprecated Use `durationFrames` instead. */
    overlayDuration?: number;
    defaultColor?: string;
    polygonColor?: string;
    ogiveColor?: string;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const HistogramChart: React.FC<HistogramChartProps>;
