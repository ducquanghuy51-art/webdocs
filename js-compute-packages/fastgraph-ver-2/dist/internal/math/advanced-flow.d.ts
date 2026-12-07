import type { GraphEdge, GraphEntity } from '../../types/index.js';
export declare function solveMinCostMaxFlowInternal(vertices: readonly string[], edges: readonly GraphEdge[], source: string, sink: string, capacities?: Readonly<Record<string, number>>, costs?: Readonly<Record<string, number>>): {
    readonly maxFlow: number;
    readonly totalCost: number;
    readonly edgeFlows: number[];
    readonly residualEdges: {
        from: string;
        to: string;
        weight: number;
    }[];
    readonly reachableFromSource: string[];
};
export declare function solveLowerBoundFlowInternal(vertices: readonly string[], edges: readonly GraphEdge[], source: string, sink: string, isCirculation: boolean, capacities?: Readonly<Record<string, number>>, lowerBounds?: Readonly<Record<string, number>>): {
    readonly feasible: boolean;
    readonly maxFlow: number;
    readonly edgeFlows: number[];
    readonly residualEdges: {
        from: string;
        to: string;
        weight: number;
    }[];
    readonly reachableFromSource: string[];
};
export declare function edmondsBlossomMatching(vertices: readonly string[], edges: readonly GraphEdge[]): [string, string][];
export declare function computeGraphicMatroid(graph: GraphEntity, edgeSubset?: readonly string[]): {
    readonly rank: number;
    readonly nullity: number;
    readonly isIndependent: boolean;
    readonly basisEdgeIds: readonly string[];
    readonly fundamentalCycles: readonly {
        readonly chordEdgeId: string;
        readonly cycleEdgeIds: readonly string[];
    }[];
};
