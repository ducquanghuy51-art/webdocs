import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface DisjointSetGroup {
    root: string;
    members: string[];
    color?: string;
}
export interface DisjointSetVisualizerProps extends MotionTimingProps {
    /** Current DSU components grouped by representative root. */
    groups: DisjointSetGroup[];
    /** Optional pair `[u, v]` currently being queried/unioned. */
    activePair?: [string, string];
    title?: string;
    style?: React.CSSProperties;
}
export declare const DisjointSetVisualizer: React.FC<DisjointSetVisualizerProps>;
