import React from 'react';
export type VariationYPosition = 'top' | 'middle' | 'bottom';
export interface VariationColumnNode {
    x: string;
    derivativeMark?: '0' | 'double-bar' | 'none';
    yPosition?: VariationYPosition;
    yValue?: string;
    yLeft?: string;
    yRight?: string;
    yLeftPosition?: VariationYPosition;
    yRightPosition?: VariationYPosition;
    yDoubleBar?: boolean;
}
export interface VariationInterval {
    sign: '+' | '-' | 'none';
    trend: 'up' | 'down' | 'flat';
    shadeForbidden?: boolean;
}
export interface VariationTableProps {
    variableLabel?: string;
    derivativeLabel?: string;
    functionLabel?: string;
    nodes: VariationColumnNode[];
    intervals: VariationInterval[];
    width?: number;
    headerColWidth?: number;
    rowHeights?: [number, number, number];
    highlightColumn?: number;
    colorSigns?: boolean;
    revealMode?: 'all' | 'sequential';
    delayFrames?: number;
    stepFrames?: number;
    style?: React.CSSProperties;
}
export declare const VariationTable: React.FC<VariationTableProps>;
