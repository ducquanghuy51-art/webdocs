import type { GraphEntity } from '../../types/index.js';
/**
 * Compute all eigenvalues of a real symmetric matrix using the Jacobi rotation method.
 * Pure TypeScript, zero-dependency, accurate to ~1e-12.
 */
export declare function symmetricEigenvalues(matrix: readonly (readonly number[])[]): number[];
/**
 * Exact Cheeger constant (edge expansion) h(G) = min_{1 <= |S| <= n/2} |E(S, V\S)| / |S|
 * for n <= 20.
 */
export declare function computeCheegerConstant(n: number, adjMat: readonly (readonly number[])[]): number | null;
export interface IsomorphismInternalResult {
    readonly isomorphic: boolean;
    readonly mapping: Readonly<Record<string, string>> | null;
    readonly automorphismCount: number | null;
    readonly isVertexTransitive: boolean | null;
}
/**
 * Exact Graph Isomorphism & Automorphism solver using degree-refined backtracking.
 */
export declare function solveIsomorphismInternal(gA: GraphEntity, gB: GraphEntity, countAutomorphisms: boolean): IsomorphismInternalResult;
