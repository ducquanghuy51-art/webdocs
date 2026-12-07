import React from 'react';
export type HeatmapColorScale = 'sequential' | 'diverging' | 'confusion' | {
    lowColor: string;
    midColor?: string;
    highColor: string;
};
export interface HeatmapAxisItem {
    label: string;
    labelLatex?: string;
}
export interface HeatmapHighlightCell {
    row: number;
    col: number;
    color?: string;
}
export interface HeatmapMatrixProps {
    values: Array<Array<number | null>>;
    rowLabels: Array<string | HeatmapAxisItem>;
    colLabels: Array<string | HeatmapAxisItem>;
    colorScale?: HeatmapColorScale;
    minValue?: number;
    maxValue?: number;
    title?: string;
    xAxisTitle?: string;
    yAxisTitle?: string;
    showValues?: boolean;
    showColorbar?: boolean;
    decimalPlaces?: number;
    unit?: string;
    nullLabel?: string;
    highlightCells?: HeatmapHighlightCell[];
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const HeatmapMatrix: React.FC<HeatmapMatrixProps>;
