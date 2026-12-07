import React from 'react';
export interface ComparisonItem {
    feature: string;
    values: Array<boolean | string>;
}
export interface ComparisonMatrixProps {
    headers: string[];
    items: ComparisonItem[];
    highlightColumn?: number;
    /** Stagger interval between rows in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    rowStaggerFrames?: number;
    delayFrames?: number;
    width?: number | string;
    style?: React.CSSProperties;
}
export declare const ComparisonMatrix: React.FC<ComparisonMatrixProps>;
