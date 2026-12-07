import React from 'react';
export interface HessStateNode {
    id: string;
    latex: string;
    /** Normalized coordinate in [0..100] */
    x: number;
    /** Normalized coordinate in [0..100] */
    y: number;
    role?: 'initial' | 'intermediate' | 'final';
    boxWidth?: number;
}
export interface HessStepEdge {
    from: string;
    to: string;
    labelLatex: string;
    deltaHKJ?: number;
    route?: 'direct' | 'indirect';
    color?: string;
}
export interface HessCycleDiagramProps {
    variant?: 'hess' | 'born-haber';
    titleLatex?: string;
    states?: HessStateNode[];
    steps?: HessStepEdge[];
    summaryFormulaLatex?: string;
    highlightRoute?: 'auto' | 'direct' | 'indirect' | 'both';
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const HessCycleDiagram: React.FC<HessCycleDiagramProps>;
