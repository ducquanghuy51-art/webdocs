import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface TreeHierarchyViewProps extends MotionTimingProps {
    nodes: Array<{
        id: string;
        label?: string;
        badge?: string;
    }>;
    edges: Array<{
        from: string;
        to: string;
        id?: string;
    }>;
    /** Root vertex ID for top-down BFS layering. */
    rootId: string;
    /** Highlighted node IDs (e.g. centroid, LCA). */
    highlightNodeIds?: string[];
    /** Highlighted edge IDs (e.g. tree diameter path). */
    highlightEdgeIds?: string[];
    /** Optional Prüfer code footer badge. */
    pruferCode?: Array<string | number>;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const TreeHierarchyView: React.FC<TreeHierarchyViewProps>;
