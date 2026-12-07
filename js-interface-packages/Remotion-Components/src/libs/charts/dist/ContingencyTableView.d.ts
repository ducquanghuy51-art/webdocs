import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface ContingencyTableViewProps extends MotionTimingProps {
    title?: string;
    rowLabels: string[];
    colLabels: string[];
    /** Observed counts $O_{ij}$. */
    observed: number[][];
    /** Optional expected counts $E_{ij}$ (displayed below $O_{ij}$). */
    expected?: number[][];
    /** Optional highlighted cell `[rowIdx, colIdx]`. */
    highlightCell?: [number, number];
    style?: React.CSSProperties;
}
export declare const ContingencyTableView: React.FC<ContingencyTableViewProps>;
