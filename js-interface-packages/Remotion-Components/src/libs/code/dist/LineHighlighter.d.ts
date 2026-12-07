import React from 'react';
import { CodeTokenizer } from './tokenizers';
export interface LineHighlightStep {
    range: [number, number];
    startFrame: number;
    color?: string;
    extraRanges?: Array<[number, number]>;
}
export interface InlineCodeHighlight {
    line: number;
    match: string;
    color?: string;
    occurrence?: number;
}
export interface LineHighlighterProps {
    lines: string[];
    focusRange?: [number, number];
    prevFocusRange?: [number, number];
    focusRanges?: Array<[number, number]>;
    steps?: LineHighlightStep[];
    inlineHighlights?: InlineCodeHighlight[];
    delayFrames?: number;
    dimOpacity?: number;
    fontSize?: number;
    lineHeight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    showLineNumbers?: boolean;
    showIndentGuides?: boolean;
    indentSize?: number;
    accentColor?: string;
    tokenizeLine?: CodeTokenizer;
    style?: React.CSSProperties;
}
export declare const LineHighlighter: React.FC<LineHighlighterProps>;
