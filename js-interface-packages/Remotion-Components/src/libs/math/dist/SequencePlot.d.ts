import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface SequencePoint {
    n: number;
    value: number;
}
export interface SequencePlotProps extends MotionTimingProps {
    /** Explicit `(n, u_n)` terms (or pass `values` starting from `startIndex`). */
    points?: SequencePoint[];
    /** Convenience array of `u_n` values starting at `startIndex` (default `1`). */
    values?: number[];
    startIndex?: number;
    /** Optional limit line $L = \lim u_n$. */
    limit?: number;
    /** Optional $\varepsilon$-neighborhood band $(L - \varepsilon, L + \varepsilon)$. */
    epsilon?: number;
    /** Draw vertical stems from $y = 0$ to each term $(n, u_n)$. */
    showStems?: boolean;
    /** Connect consecutive terms with a light polygonal guide. */
    connectLine?: boolean;
    color?: string;
    limitColor?: string;
}
export declare const SequencePlot: React.FC<SequencePlotProps>;
