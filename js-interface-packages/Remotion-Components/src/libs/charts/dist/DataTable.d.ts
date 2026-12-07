import React from 'react';
export interface DataTableColumn {
    key: string;
    label: React.ReactNode;
    align?: 'left' | 'center' | 'right';
    width?: number | string;
}
export interface DataTableProps {
    columns: DataTableColumn[];
    rows: Array<Record<string, React.ReactNode>>;
    highlightRow?: number;
    highlightCol?: string;
    /** Stagger interval between rows in frames. */
    staggerFrames?: number;
    /** @deprecated Use `staggerFrames` instead. */
    rowStaggerFrames?: number;
    delayFrames?: number;
    accentColor?: string;
    width?: number | string;
    style?: React.CSSProperties;
}
export declare const DataTable: React.FC<DataTableProps>;
