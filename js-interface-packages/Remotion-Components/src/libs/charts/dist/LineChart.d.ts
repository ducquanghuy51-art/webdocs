import React from 'react';
import { MotionTimingProps, Point2D } from '@lib/core';
export interface LineChartSeries {
    id: string;
    label: string;
    points: Point2D[];
    color: string;
}
export interface LineChartProps extends MotionTimingProps {
    series: LineChartSeries[];
    xDomain?: [number, number];
    yDomain?: [number, number];
    width?: number;
    height?: number;
    /** @deprecated Use `durationFrames` instead. */
    drawDuration?: number;
    showMarkers?: boolean;
    showLegend?: boolean;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const LineChart: React.FC<LineChartProps>;
