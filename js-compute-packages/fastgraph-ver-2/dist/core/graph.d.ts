import { LinkCutTree } from '../internal/math/decompositions.js';
export { LinkCutTree };
import type { BaseEntity, BigRat, ContextStore, CoreEntityKind, CyclotomicResult, DeterminantResult, FormatPropOptions, GraphEntity, GraphSpec, GraphTransformOp, GraphTransformOptions, Identifier, Point2D, PointInput, PointsGraphOptions, PruferCodeResult, PruferOptions } from '../types/index.js';
import { ratAdd, ratCompare, ratDiv, ratMul, ratNormalize, ratParse, ratSub, ratToNumber, ratToString } from '../internal/math/index.js';
/** Reserved keywords disallowed as entity identifiers. */
export declare const RESERVED_KEYWORDS: readonly string[];
/** Disjoint-set (Union-Find) data structure with path compression and union by rank. */
export declare class DisjointSet<T = string> {
    #private;
    constructor(items?: Iterable<T>);
    makeSet(x: T): boolean;
    find(x: T): T;
    union(a: T, b: T): boolean;
    connected(a: T, b: T): boolean;
    size(x: T): number;
    get count(): number;
    groups(): readonly (readonly T[])[];
}
/** Binary min-heap priority queue with custom comparator. */
export declare class MinHeap<T> {
    #private;
    constructor(compare?: (a: T, b: T) => number);
    get size(): number;
    isEmpty(): boolean;
    peek(): T | undefined;
    push(item: T): void;
    pop(): T | undefined;
}
/** Deterministic Lehmer MINSTD PRNG (multiplier 48271, modulus 2^31 - 1). */
export declare class MinstdPrng {
    #private;
    static readonly MODULUS = 2147483647;
    static readonly MULTIPLIER = 48271;
    constructor(seed?: number);
    get seed(): number;
    nextInt(): number;
    next(): number;
    nextRange(min: number, max: number): number;
    nextIntRange(min: number, max: number): number;
    shuffle<T>(items: readonly T[]): readonly T[];
}
/** Create an immutable GraphEntity from edge DSL, preset string, or spec object. */
export declare function createGraph(id: Identifier, spec: GraphSpec, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity;
/** Create a geometric GraphEntity from 2D points using a distance metric and connection rule. */
export declare function createGraphFromPoints(id: Identifier, points: readonly (Point2D | PointInput)[], options?: PointsGraphOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity;
/** Reconstruct the unique labeled tree from a Prüfer sequence. */
export declare function createGraphFromPrufer(id: Identifier, code: readonly number[], options?: PruferOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity;
/** Convert an undirected labeled tree into its unique Prüfer sequence. */
export declare function toPruferCode(graph: GraphEntity): PruferCodeResult;
/** Apply a structural transformation to a GraphEntity and return a new immutable GraphEntity. */
export declare function transformGraph(id: Identifier, graph: GraphEntity, op: GraphTransformOp, options?: GraphTransformOptions, ctx?: ContextStore<GraphEntity> | ContextStore<BaseEntity<CoreEntityKind>>): GraphEntity;
/** Exact rational arithmetic namespace wrapping BigRat primitives. */
export declare const BigRatMath: Readonly<{
    zero: BigRat;
    one: BigRat;
    parse: typeof ratParse;
    normalize: typeof ratNormalize;
    add: typeof ratAdd;
    sub: typeof ratSub;
    mul: typeof ratMul;
    div: typeof ratDiv;
    neg: (r: BigRat) => BigRat;
    abs: (r: BigRat) => BigRat;
    compare: typeof ratCompare;
    equals: (a: BigRat, b: BigRat) => boolean;
    toNumber: typeof ratToNumber;
    toString: typeof ratToString;
    pow: (r: BigRat, exp: number) => BigRat;
    gcd: (a: bigint, b: bigint) => bigint;
    lcm: (a: bigint, b: bigint) => bigint;
}>;
/** Compute the exact determinant of a square matrix via rational Gaussian elimination. */
export declare function computeDeterminant(matrix: readonly (readonly (number | string | bigint | BigRat)[])[]): DeterminantResult;
/** Compute the n-th cyclotomic polynomial Phi_n(x) over exact BigInt coefficients. */
export declare function computeCyclotomic(n: number): CyclotomicResult;
/** Safely read a nested dot-path property from an object or Map. */
export declare function getValue<T = unknown>(target: unknown, path: string, defaultValue?: T): T | undefined;
/** Read an own property from an object, throwing MISSING_FIELD if absent and no defaultValue is given. */
export declare function readProp<T = unknown>(obj: unknown, key: string, defaultValue?: T): T;
/** Format a property value (number, bigint, BigRat, MathValue, array, boolean) for display. */
export declare function formatProp(value: unknown, options?: FormatPropOptions): string;
