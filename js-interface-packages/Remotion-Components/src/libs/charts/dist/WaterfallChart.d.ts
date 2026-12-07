import React from 'react';
export type WaterfallItemKind = 'start' | 'delta' | 'total';
export interface WaterfallItem {
    id: string;
    label?: string;
    labelLatex?: string;
    /** Numeric amount (for 'total', omit or leave undefined to auto-sum running total). */
    value?: number;
    kind?: WaterfallItemKind;
    color?: string;
}
export interface WaterfallChartProps {
    items: WaterfallItem[];
    title?: string;
    yLabel?: string;
    yLabelLatex?: string;
    unit?: string;
    prefix?: string;
    decimalPlaces?: number;
    yDomain?: [number, number];
    showConnectors?: boolean;
    showValues?: boolean;
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    totalColor?: string;
    positiveColor?: string;
    negativeColor?: string;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const WaterfallChart: React.FC<WaterfallChartProps>;
