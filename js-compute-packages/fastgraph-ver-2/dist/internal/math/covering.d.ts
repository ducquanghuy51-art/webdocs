import type { GraphEdge, GraphEntity } from '../../types/index.js';
export interface MatchingInternalResult {
    readonly pairs: [string, string][];
    readonly matchL: Map<string, string>;
    readonly matchR: Map<string, string>;
}
/** Maximum cardinality bipartite matching using Kuhn's augmenting path algorithm. */
export declare function kuhnBipartiteMatching(left: readonly string[], right: readonly string[], adjL: ReadonlyMap<string, readonly string[]>): MatchingInternalResult;
/**
 * Hungarian (Kuhn-Munkres) algorithm for maximum or minimum weight bipartite matching
 * in O(N^3) time. Supports rectangular bipartitions and incomplete bipartite graphs.
 */
export declare function hungarianBipartiteMatching(left: readonly string[], right: readonly string[], edges: readonly GraphEdge[], objective: 'max' | 'min'): {
    readonly pairs: [string, string][];
    readonly totalWeight: number;
};
export interface GraphCoverInternalResult {
    readonly minimumVertexCover: readonly string[];
    readonly maximumIndependentSet: readonly string[];
    readonly maximumClique: readonly string[];
    readonly cliqueNumber: number;
    readonly hasEdgeCover: boolean;
    readonly minimumEdgeCover: readonly GraphEdge[];
    readonly dagPathCover: readonly (readonly string[])[] | null;
}
export declare function solveGraphCoverInternal(graph: GraphEntity, bipartition: readonly [readonly string[], readonly string[]] | null, isDag: boolean): GraphCoverInternalResult;
