import React from 'react';
export interface RadarAxis {
    key: string;
    label?: string;
    labelLatex?: string;
    min?: number;
    max?: number;
}
export interface RadarSeries {
    id: string;
    label: string;
    color?: string;
    values: Record<string, number> | number[];
    fillOpacity?: number;
    dashed?: boolean;
}
export interface RadarChartProps {
    axes: RadarAxis[];
    series: RadarSeries[];
    title?: string;
    gridShape?: 'polygon' | 'circle';
    levels?: number;
    maxValue?: number;
    showLevelValues?: boolean;
    showPoints?: boolean;
    showValues?: boolean;
    showLegend?: boolean;
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const RadarChart: React.FC<RadarChartProps>;
