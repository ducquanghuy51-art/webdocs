import type { GraphEdge, GraphEntity } from '../../types/index.js';
/**
 * Dynamic Link-Cut Tree supporting O(log n) amortized link, cut, connected,
 * makeRoot, and pathSum queries on a dynamic forest.
 */
export declare class LinkCutTree {
    private readonly nodes;
    constructor(vertices?: readonly string[], values?: Readonly<Record<string, number>>);
    addVertex(id: string, value?: number): void;
    private getNode;
    private isRoot;
    private pull;
    private push;
    private rotate;
    private splay;
    private access;
    makeRoot(id: string): void;
    findRoot(id: string): string;
    connected(u: string, v: string): boolean;
    link(u: string, v: string): boolean;
    cut(u: string, v: string): boolean;
    setValue(id: string, value: number): void;
    pathSum(u: string, v: string): number | null;
}
export declare function edmondsArborescence(vertices: readonly string[], edges: readonly GraphEdge[], root: string): {
    readonly exists: boolean;
    readonly totalWeight: number;
    readonly edges: readonly GraphEdge[];
};
export declare function buildBlockCutTree(vertices: readonly string[], edges: readonly GraphEdge[]): {
    readonly vertices: readonly string[];
    readonly edges: readonly {
        readonly from: string;
        readonly to: string;
    }[];
};
/** Cooper-Harvey-Kennedy iterative Dominator Tree on directed graph from root. */
export declare function buildDominatorTree(vertices: readonly string[], edges: readonly GraphEdge[], root: string): {
    readonly root: string | null;
    readonly idom: Readonly<Record<string, string | null>>;
    readonly treeEdges: readonly {
        readonly from: string;
        readonly to: string;
    }[];
};
/** Gusfield's algorithm for Gomory-Hu Tree (All-Pairs Min-Cut Tree). */
export declare function buildGomoryHuTree(graph: GraphEntity, maxFlowFn: (g: GraphEntity, s: string, t: string) => {
    maxFlow: number;
    minCut: {
        sourceSide: readonly string[];
    };
}): {
    readonly vertices: readonly string[];
    readonly edges: readonly {
        readonly from: string;
        readonly to: string;
        readonly minCut: number;
    }[];
};
/** Min-Fill Treewidth & Tree Decomposition builder. */
export declare function buildTreewidthDecomposition(vertices: readonly string[], edges: readonly GraphEdge[]): {
    readonly treewidth: number;
    readonly bags: readonly {
        readonly id: string;
        readonly vertices: readonly string[];
    }[];
    readonly treeEdges: readonly (readonly [string, string])[];
};
export declare function buildHld(root: string, children: Readonly<Record<string, readonly string[]>>, subtreeSize: Readonly<Record<string, number>>, parent: Readonly<Record<string, string | null>>, depth: Readonly<Record<string, number>>): {
    readonly heavyChild: Readonly<Record<string, string | null>>;
    readonly head: Readonly<Record<string, string>>;
    readonly pos: Readonly<Record<string, number>>;
    readonly order: readonly string[];
    readonly pathIntervals: (u: string, v: string) => readonly (readonly [number, number])[];
};
export declare function buildCentroidTree(vertices: readonly string[], edges: readonly GraphEdge[]): {
    readonly root: string | null;
    readonly parent: Readonly<Record<string, string | null>>;
    readonly children: Readonly<Record<string, readonly string[]>>;
    readonly depth: Readonly<Record<string, number>>;
};
export declare function buildVirtualTree(root: string, virtualVertices: readonly string[], tin: Readonly<Record<string, number>>, lcaFn: (u: string, v: string) => string): {
    readonly root: string | null;
    readonly vertices: readonly string[];
    readonly edges: readonly {
        readonly from: string;
        readonly to: string;
    }[];
};
