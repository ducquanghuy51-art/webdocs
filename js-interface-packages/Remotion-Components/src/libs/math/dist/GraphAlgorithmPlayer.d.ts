import React from 'react';
import { type GraphEdgeData, type GraphNodeData } from './GraphCanvas';
export interface GraphAlgorithmStep {
    activeNodeIds?: string[];
    visitedNodeIds?: string[];
    queuedNodeIds?: string[];
    activeEdgeIds?: string[];
    selectedEdgeIds?: string[];
    rejectedEdgeIds?: string[];
    nodeBadges?: Record<string, string>;
    caption?: string;
}
export interface GraphAlgorithmPlayerProps {
    nodes: GraphNodeData[];
    edges: GraphEdgeData[];
    steps: GraphAlgorithmStep[];
    /** Frames per algorithm step (default `32`). */
    stepFrames?: number;
    delayFrames?: number;
    directed?: boolean;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const GraphAlgorithmPlayer: React.FC<GraphAlgorithmPlayerProps>;
