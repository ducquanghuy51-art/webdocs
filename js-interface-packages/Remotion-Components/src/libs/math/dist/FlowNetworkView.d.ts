import React from 'react';
import { type MotionTimingProps } from '@lib/core';
import { type GraphNodeData } from './GraphCanvas';
export interface FlowEdgeData {
    id?: string;
    from: string;
    to: string;
    flow: number;
    capacity: number;
    curveOffset?: number;
}
export interface FlowNetworkViewProps extends MotionTimingProps {
    nodes: GraphNodeData[];
    edges: FlowEdgeData[];
    /** Edge IDs (`from-to` or `edge.id`) belonging to the active augmenting path. */
    augmentingEdgeIds?: string[];
    /** Optional min-cut source-side node IDs ($S$). */
    sourceCutIds?: string[];
    /** Optional min-cut sink-side node IDs ($T$). */
    sinkCutIds?: string[];
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const FlowNetworkView: React.FC<FlowNetworkViewProps>;
