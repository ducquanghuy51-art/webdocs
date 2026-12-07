import React from 'react';
import { CodeLanguage, CodeTokenizer } from './tokenizers';
export interface NotebookOutputTable {
    columns: string[];
    rows: Array<Array<string | number>>;
}
export interface NotebookCodeCellProps {
    executionCount?: number | string;
    title?: string;
    language?: CodeLanguage;
    filename?: string;
    code: string | string[];
    outputText?: string | string[];
    outputLatex?: string;
    outputTable?: NotebookOutputTable;
    outputNode?: React.ReactNode;
    executionTimeLabel?: string;
    delayFrames?: number;
    codeRevealMode?: 'instant' | 'line' | 'typewriter';
    framesPerStep?: number;
    charsPerFrame?: number;
    outputDelayFrames?: number;
    width?: number | string;
    fontSize?: number;
    lineHeight?: number;
    showLineNumbers?: boolean;
    showIndentGuides?: boolean;
    indentSize?: number;
    tokenizeLine?: CodeTokenizer;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const NotebookCodeCell: React.FC<NotebookCodeCellProps>;
