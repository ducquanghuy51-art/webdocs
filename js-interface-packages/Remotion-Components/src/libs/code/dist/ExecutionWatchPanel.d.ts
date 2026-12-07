import React from 'react';
export interface WatchVariable {
    name: string;
    latexName?: string;
    value: string | number | boolean | null;
    type?: string;
    changed?: boolean;
}
export interface ArrayPointer {
    name: string;
    index: number;
    color?: string;
}
export interface ArrayWatchState {
    name?: string;
    values: Array<string | number>;
    pointers?: ArrayPointer[];
    highlightedIndices?: number[];
    sortedIndices?: number[];
}
export interface CallStackFrame {
    id?: string;
    fn: string;
    args?: string;
    state?: 'active' | 'waiting' | 'returning';
    returnValue?: string | number;
}
export interface ExecutionSnapshot {
    startFrame: number;
    label?: string;
    line?: number;
    variables?: WatchVariable[];
    arrayState?: ArrayWatchState;
    callStack?: CallStackFrame[];
}
export interface ExecutionWatchPanelProps {
    title?: string;
    snapshots?: ExecutionSnapshot[];
    variables?: WatchVariable[];
    arrayState?: ArrayWatchState;
    callStack?: CallStackFrame[];
    width?: number | string;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const ExecutionWatchPanel: React.FC<ExecutionWatchPanelProps>;
