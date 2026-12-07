import React from 'react';
export type TerminalLineKind = 'command' | 'stdin' | 'stdout' | 'stderr' | 'success' | 'info' | 'blank';
export interface TerminalLine {
    text: string;
    kind?: TerminalLineKind;
    prompt?: string;
    startFrame?: number;
    typewriter?: boolean;
    charsPerFrame?: number;
}
export interface TerminalConsoleProps {
    title?: string;
    shellLabel?: string;
    defaultPrompt?: string;
    lines: TerminalLine[];
    width?: number | string;
    fontSize?: number;
    lineHeight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    /** Stagger interval between terminal lines in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    lineIntervalFrames?: number;
    delayFrames?: number;
    showWindowControls?: boolean;
    showCursor?: boolean;
    maxVisibleLines?: number;
    footer?: React.ReactNode;
    style?: React.CSSProperties;
}
export declare const TerminalConsole: React.FC<TerminalConsoleProps>;
