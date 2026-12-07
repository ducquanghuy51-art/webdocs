import React from 'react';
export interface TermGroupItem {
    id: string;
    latex: string;
    operatorBefore?: string;
    annotation?: string;
    annotationMath?: string;
    position?: 'bottom' | 'top';
    color?: string;
    highlight?: boolean;
    delayFrames?: number;
}
export interface TermGroupingProps {
    groups: TermGroupItem[];
    fontSize?: number;
    staggerFrames?: number;
    style?: React.CSSProperties;
}
export declare const TermGrouping: React.FC<TermGroupingProps>;
