import React from 'react';
export interface PseudocodeStep {
    range: [number, number];
    startFrame: number;
    color?: string;
}
export interface PseudocodeLine {
    text: string;
    indent?: number;
    commentLatex?: string;
}
export interface PseudocodeBlockProps {
    title?: string;
    algorithmNumber?: string;
    inputLatex?: string;
    outputLatex?: string;
    lines: Array<string | PseudocodeLine>;
    focusRange?: [number, number];
    prevFocusRange?: [number, number];
    steps?: PseudocodeStep[];
    delayFrames?: number;
    revealPerStepFrames?: number;
    dimOpacity?: number;
    width?: number | string;
    fontSize?: number;
    lineHeight?: number;
    showLineNumbers?: boolean;
    showIndentGuides?: boolean;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const PseudocodeBlock: React.FC<PseudocodeBlockProps>;
