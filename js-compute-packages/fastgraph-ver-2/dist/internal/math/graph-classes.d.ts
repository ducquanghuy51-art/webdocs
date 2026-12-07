import type { GraphEntity } from '../../types/index.js';
export interface GraphClassInternalResult {
    readonly isChordal: boolean;
    readonly perfectEliminationOrder: readonly string[] | null;
    readonly isIntervalGraph: boolean;
    readonly intervals: Readonly<Record<string, readonly [number, number]>> | null;
    readonly isPerfect: boolean | null;
}
/**
 * Lexicographic BFS (Lex-BFS) + PEO verification for exact Chordal Graph recognition in O(V + E).
 * Also checks Interval Graph (chordal + AT-free / consecutive-cliques) and Perfect Graph (SPGT).
 */
export declare function analyzeGraphClassInternal(graph: GraphEntity, isBipartite: boolean): GraphClassInternalResult;
