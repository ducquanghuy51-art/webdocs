import React from 'react';
import { CodeLanguage, CodeToken, CodeTokenizer, tokenizeCodeLine } from './tokenizers';
export type { CodeLanguage, CodeToken, CodeTokenizer };
export { tokenizeCodeLine };
export interface CodeWindowTab {
    id: string;
    filename: string;
    languageLabel?: string;
    modified?: boolean;
}
export interface CodeWindowProps {
    filename?: string;
    languageLabel?: string;
    language?: CodeLanguage;
    tabs?: CodeWindowTab[];
    activeTabId?: string;
    showWindowControls?: boolean;
    footer?: React.ReactNode;
    maxVisibleLines?: number;
    scrollToLine?: number;
    scrollOffsetLines?: number;
    paddingTop?: number;
    paddingBottom?: number;
    tokenizeLine?: CodeTokenizer;
    children: React.ReactNode;
    width?: number | string;
    fontSize?: number;
    lineHeight?: number;
    style?: React.CSSProperties;
}
export declare const CodeWindow: React.FC<CodeWindowProps>;
