import React from 'react';
export type GraphNodeState = 'default' | 'active' | 'visited' | 'queued' | 'dimmed';
export type GraphEdgeState = 'default' | 'active' | 'selected' | 'rejected' | 'dimmed';
export interface GraphNodeData {
    id: string;
    x?: number;
    y?: number;
    label?: string;
    badge?: string;
    color?: string;
    state?: GraphNodeState;
}
export interface GraphEdgeData {
    id?: string;
    from: string;
    to: string;
    weight?: number | string;
    directed?: boolean;
    curveOffset?: number;
    state?: GraphEdgeState;
}
export interface GraphContextValue {
    toSvgX: (x: number) => number;
    toSvgY: (y: number) => number;
    nodeCoords: Map<string, {
        x: number;
        y: number;
    }>;
    nodeRadius: number;
}
export declare function useGraphCanvas(): GraphContextValue;
export interface GraphCanvasProps {
    /** Node list (coordinates optional — auto-laid out on a circle when omitted). */
    nodes?: GraphNodeData[];
    /** Node radius in SVG pixels (default `24`). */
    nodeRadius?: number;
    width?: number;
    height?: number;
    children?: React.ReactNode;
    style?: React.CSSProperties;
}
export declare const GraphCanvas: React.FC<GraphCanvasProps>;
export interface GraphNodeProps {
    id: string;
    x?: number;
    y?: number;
    label?: string;
    badge?: string;
    color?: string;
    state?: GraphNodeState;
}
export declare const GraphNode: React.FC<GraphNodeProps>;
export interface GraphEdgeProps {
    from: string;
    to: string;
    weight?: number | string;
    directed?: boolean;
    curveOffset?: number;
    state?: GraphEdgeState;
}
export declare const GraphEdge: React.FC<GraphEdgeProps>;
