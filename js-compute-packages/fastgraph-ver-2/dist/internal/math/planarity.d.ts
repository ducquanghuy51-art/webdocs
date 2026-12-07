import type { GraphEdge } from '../../types/index.js';
/**
 * Find all bridge (cut-edge) edges in the undirected view of a graph using Tarjan's algorithm.
 * Self-loops are never bridges, and parallel edges between the same pair of vertices are never bridges.
 */
export declare function findUndirectedBridges(vertices: readonly string[], edges: readonly GraphEdge[]): GraphEdge[];
/**
 * Compute the dual graph G* of a planar graph: faces become vertices (f1..fF),
 * and each edge becomes a dual edge connecting the two faces it separates.
 */
export declare function computePlanarDual(vertices: readonly string[], edges: readonly GraphEdge[]): {
    readonly planar: boolean;
    readonly dualVertices: string[];
    readonly dualEdges: {
        from: string;
        to: string;
        weight: number;
    }[];
};
/**
 * Check whether a graph is planar (ignoring self-loops and parallel edges)
 * and compute the Euler face count F = E_simple - V + C + 1 when planar.
 */
export declare function checkGraphPlanarity(vertices: readonly string[], edges: readonly GraphEdge[], componentCount: number): {
    readonly isPlanar: boolean;
    readonly faceCount: number | null;
};
