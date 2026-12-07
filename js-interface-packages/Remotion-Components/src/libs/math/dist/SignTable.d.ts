import React from 'react';
export type SignMark = '0' | 'double-bar' | '|' | 'none' | '';
export type SignIntervalValue = '+' | '-' | 'forbidden' | 'none';
export interface SignTableRow {
    label: string;
    marks: SignMark[];
    signs: SignIntervalValue[];
}
export interface SignTableProps {
    variableLabel?: string;
    xValues: string[];
    rows: SignTableRow[];
    highlightRow?: number;
    highlightSigns?: '+' | '-';
    width?: number;
    headerColWidth?: number;
    rowHeight?: number;
    colorSigns?: boolean;
    delayFrames?: number;
    /** Stagger interval between rows in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    rowStaggerFrames?: number;
    style?: React.CSSProperties;
}
export declare const SignTable: React.FC<SignTableProps>;
