import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface TwoSatClauseEdge {
    from: string;
    to: string;
    id?: string;
}
export interface TwoSatImplicationViewProps extends MotionTimingProps {
    /** Base variable names (e.g. `['x_1', 'x_2', 'x_3']`). */
    variables: string[];
    /** Directed implication edges (e.g. `{ from: 'x_1', to: '!x_2' }`). */
    edges: TwoSatClauseEdge[];
    /** Optional truth assignment per base variable (`true` / `false`). */
    assignment?: Record<string, boolean>;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const TwoSatImplicationView: React.FC<TwoSatImplicationViewProps>;
