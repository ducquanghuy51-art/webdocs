import React from 'react';
export type TraceCellState = 'read' | 'write' | 'compare' | 'match' | 'muted';
export interface TraceColumnGroup {
    label: React.ReactNode;
    colSpan: number;
    accent?: 'input' | 'output' | 'neutral';
}
export interface TraceTableColumn {
    key: string;
    label: React.ReactNode;
    align?: 'left' | 'center' | 'right';
    width?: number | string;
    role?: 'step' | 'input' | 'output' | 'pointer' | 'state';
}
export interface TraceTableRow {
    stepLabel?: React.ReactNode;
    values: Record<string, React.ReactNode>;
    cellStates?: Record<string, TraceCellState>;
    rowState?: 'normal' | 'highlight' | 'match' | 'error';
    note?: React.ReactNode;
}
export interface TraceTruthTableProps {
    mode?: 'trace' | 'truth';
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    columnGroups?: TraceColumnGroup[];
    columns: TraceTableColumn[];
    rows: TraceTableRow[];
    /** Explicit step index to focus; when omitted in trace mode, advances automatically over frames. */
    activeStep?: number;
    framesPerStep?: number;
    delayFrames?: number;
    /** Stagger interval between rows in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    rowStaggerFrames?: number;
    progressiveReveal?: boolean;
    showStepColumn?: boolean;
    stepColumnLabel?: React.ReactNode;
    showLegend?: boolean;
    width?: number | string;
    compact?: boolean;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const TraceTruthTable: React.FC<TraceTruthTableProps>;
