import React from 'react';
export interface FunnelStage {
    id: string;
    label: string;
    value: number;
    sublabel?: string;
    color?: string;
}
export interface FunnelChartProps {
    stages: FunnelStage[];
    title?: string;
    shape?: 'trapezoid' | 'bar-centered';
    unit?: string;
    showPercentages?: boolean;
    showStepConversion?: boolean;
    decimalPlaces?: number;
    width?: number;
    height?: number;
    staggerFrames?: number;
    delayFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const FunnelChart: React.FC<FunnelChartProps>;
