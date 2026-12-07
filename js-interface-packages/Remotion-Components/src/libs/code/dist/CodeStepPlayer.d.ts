import React from 'react';
import { CodeWindowTab } from './CodeWindow';
import { ArrayWatchState, CallStackFrame, WatchVariable } from './ExecutionWatchPanel';
import { InlineCodeHighlight } from './LineHighlighter';
import { TerminalLine } from './TerminalConsole';
import { CodeLanguage, CodeTokenizer } from './tokenizers';
export interface CodeWalkthroughStep {
    startFrame: number;
    title: string;
    focusRange: [number, number];
    extraRanges?: Array<[number, number]>;
    scrollToLine?: number;
    color?: string;
    inlineHighlights?: InlineCodeHighlight[];
    annotation?: {
        targetLine?: number;
        targetRange?: [number, number];
        side?: 'right' | 'left' | 'bottom' | 'inline-below';
        maxWidth?: number;
        text: string;
        latex?: string;
    };
    variables?: WatchVariable[];
    arrayState?: ArrayWatchState;
    callStack?: CallStackFrame[];
}
export interface CodeStepPlayerProps {
    filename?: string;
    languageLabel?: string;
    language?: CodeLanguage;
    tabs?: CodeWindowTab[];
    activeTabId?: string;
    lines: string[];
    walkthroughSteps: CodeWalkthroughStep[];
    terminalLines?: TerminalLine[];
    terminalTitle?: string;
    watchTitle?: string;
    showWindowControls?: boolean;
    showLineNumbers?: boolean;
    showIndentGuides?: boolean;
    indentSize?: number;
    maxVisibleLines?: number;
    dimOpacity?: number;
    fontSize?: number;
    lineHeight?: number;
    width?: number | string;
    gap?: number;
    tokenizeLine?: CodeTokenizer;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const CodeStepPlayer: React.FC<CodeStepPlayerProps>;
