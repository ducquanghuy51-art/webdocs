import type { GraphEdge, GraphEntity } from '../../types/index.js';
export interface DfsClassificationResult {
    readonly dfsRoot: string | null;
    readonly dfsOrder: readonly string[];
    readonly dfsParent: Readonly<Record<string, string | null>>;
    readonly tin: Readonly<Record<string, number>>;
    readonly tout: Readonly<Record<string, number>>;
    readonly edgeClassification: readonly {
        readonly edgeId: string;
        readonly from: string;
        readonly to: string;
        readonly type: 'tree' | 'back' | 'forward' | 'cross';
    }[];
}
export declare function classifyDfsEdges(graph: GraphEntity, start?: string): DfsClassificationResult;
export interface UndirectedDecomposition {
    readonly articulationPoints: readonly string[];
    readonly bridges: readonly GraphEdge[];
    readonly biconnectedComponents: readonly {
        readonly vertices: readonly string[];
        readonly edges: readonly GraphEdge[];
    }[];
    readonly twoEdgeConnectedComponents: readonly (readonly string[])[];
    readonly bridgeTree: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
            readonly bridgeEdgeId: string;
        }[];
    };
}
export declare function decomposeUndirectedConnectivity(vertices: readonly string[], edges: readonly GraphEdge[]): UndirectedDecomposition;
export interface SccDecomposition {
    readonly stronglyConnectedComponents: readonly (readonly string[])[];
    readonly isStronglyConnected: boolean;
    readonly condensationDag: {
        readonly vertices: readonly string[];
        readonly edges: readonly {
            readonly from: string;
            readonly to: string;
        }[];
    };
}
export declare function decomposeScc(vertices: readonly string[], edges: readonly GraphEdge[]): SccDecomposition;
