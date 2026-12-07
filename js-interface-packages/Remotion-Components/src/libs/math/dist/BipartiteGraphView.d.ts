import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface BipartiteEdgeData {
    id?: string;
    from: string;
    to: string;
    weight?: number | string;
}
export interface BipartiteGraphViewProps extends MotionTimingProps {
    /** Left partition vertices ($U$). */
    leftNodes: Array<{
        id: string;
        label?: string;
    }>;
    /** Right partition vertices ($V$). */
    rightNodes: Array<{
        id: string;
        label?: string;
    }>;
    edges: BipartiteEdgeData[];
    /** Edge IDs (`from-to` or `edge.id`) selected in the matching. */
    matchedEdgeIds?: string[];
    /** Edge IDs highlighted on the current augmenting path. */
    augmentingEdgeIds?: string[];
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const BipartiteGraphView: React.FC<BipartiteGraphViewProps>;
