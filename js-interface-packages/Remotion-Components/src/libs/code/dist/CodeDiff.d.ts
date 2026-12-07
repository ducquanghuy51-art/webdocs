import React from 'react';
import { CodeTokenizer } from './tokenizers';
export interface CodeDiffRow {
    type: 'unchanged' | 'removed' | 'added';
    text: string;
    oldLineNumber?: number;
    newLineNumber?: number;
}
export interface CodeDiffProps {
    rows: CodeDiffRow[];
    layout?: 'unified' | 'split';
    highlightWordDiff?: boolean;
    delayFrames?: number;
    revealAddFrames?: number;
    staggerFrames?: number;
    fontSize?: number;
    lineHeight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    showLineNumbers?: boolean;
    tokenizeLine?: CodeTokenizer;
    style?: React.CSSProperties;
}
export declare const CodeDiff: React.FC<CodeDiffProps>;
