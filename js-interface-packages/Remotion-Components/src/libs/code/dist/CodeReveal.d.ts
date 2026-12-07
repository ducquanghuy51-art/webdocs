import React from 'react';
import { CodeTokenizer } from './tokenizers';
export interface CodeRevealProps {
    lines: string[];
    mode?: 'line' | 'typewriter';
    framesPerStep?: number;
    charsPerFrame?: number;
    delayFrames?: number;
    fontSize?: number;
    lineHeight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    showLineNumbers?: boolean;
    showCursor?: boolean;
    showIndentGuides?: boolean;
    indentSize?: number;
    revealGroups?: number[][];
    tokenizeLine?: CodeTokenizer;
    style?: React.CSSProperties;
}
export declare const CodeReveal: React.FC<CodeRevealProps>;
