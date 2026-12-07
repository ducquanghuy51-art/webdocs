import React from 'react';
export interface FormulaRevealProps {
    latex: string;
    displayMode?: boolean;
    caption?: React.ReactNode;
    delayFrames?: number;
    captionDelayFrames?: number;
    accentColor?: string;
    boxed?: boolean;
    boxPadding?: string | number;
    fontSize?: number;
    style?: React.CSSProperties;
}
export declare const FormulaReveal: React.FC<FormulaRevealProps>;
