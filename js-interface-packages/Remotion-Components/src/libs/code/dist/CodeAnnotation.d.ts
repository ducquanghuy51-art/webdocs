import React from 'react';
export interface CodeAnnotationProps {
    targetLine?: number;
    targetRange?: [number, number];
    side?: 'right' | 'left' | 'bottom' | 'inline-below';
    maxWidth?: number;
    text: string;
    latex?: string;
    lineHeight?: number;
    paddingTop?: number;
    headerHeight?: number;
    accentColor?: string;
    delayFrames?: number;
    style?: React.CSSProperties;
}
export declare const CodeAnnotation: React.FC<CodeAnnotationProps>;
