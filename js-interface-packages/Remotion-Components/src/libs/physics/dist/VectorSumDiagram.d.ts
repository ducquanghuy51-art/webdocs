import React from 'react';
export interface VectorSumItem {
    id?: string;
    fx: number;
    fy: number;
    label?: string;
    color?: string;
}
export interface VectorSumDiagramProps {
    origin?: [number, number];
    vectors: VectorSumItem[];
    resultantLabel?: string;
    resultantColor?: string;
    mode?: 'parallelogram' | 'polygon';
    scale?: number;
    showComponents?: boolean;
    showResultant?: boolean;
    halo?: boolean;
    delayFrames?: number;
    staggerFrames?: number;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const VectorSumDiagram: React.FC<VectorSumDiagramProps>;
