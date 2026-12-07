import React from 'react';
export interface BarChartDatum {
    label: string;
    value: number;
    color?: string;
}
export interface BarChartProps {
    data: BarChartDatum[];
    orientation?: 'vertical' | 'horizontal';
    maxValue?: number;
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    showValues?: boolean;
    unit?: string;
    defaultColor?: string;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const BarChart: React.FC<BarChartProps>;
