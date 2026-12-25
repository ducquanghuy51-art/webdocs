import type { GraphEdge, GraphEntity } from '../../types/index.js';
import { findUndirectedBridges } from './planarity.js';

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

export function classifyDfsEdges(graph: GraphEntity, start?: string): DfsClassificationResult {
  const n = graph.vertices.length;
  if (n === 0) {
    return {
      dfsRoot: null,
      dfsOrder: [],
      dfsParent: {},
      tin: {},
      tout: {},
      edgeClassification: [],
    };
  }

  const root = start ?? graph.vertices[0]!;
  const adj = new Map<string, { to: string; edge: GraphEdge; edgeIdx: number }[]>();
  for (const v of graph.vertices) adj.set(v, []);

  for (let i = 0; i < graph.edges.length; i += 1) {
    const e = graph.edges[i]!;
    adj.get(e.from)?.push({ to: e.to, edge: e, edgeIdx: i });
    if (!e.directed && e.from !== e.to) {
      adj.get(e.to)?.push({ to: e.from, edge: e, edgeIdx: i });
    }
  }

  const state = new Map<string, 0 | 1 | 2>();
  const tin: Record<string, number> = {};
  const tout: Record<string, number> = {};
  const dfsParent: Record<string, string | null> = {};
  const dfsOrder: string[] = [];
  const edgeTypes = new Map<number, 'tree' | 'back' | 'forward' | 'cross'>();
  let timer = 0;

  const dfs = (u: string, parentEdgeIdx: number): void => {
    state.set(u, 1);
    tin[u] = timer++;
    dfsOrder.push(u);

    for (const item of adj.get(u) ?? []) {
      const { to, edge, edgeIdx } = item;
      if (!edge.directed && edgeIdx === parentEdgeIdx) continue;

      const s = state.get(to) ?? 0;
      if (s === 0) {
        edgeTypes.set(edgeIdx, 'tree');
        dfsParent[to] = u;
        dfs(to, edgeIdx);
      } else if (!edgeTypes.has(edgeIdx)) {
        if (s === 1) {
          edgeTypes.set(edgeIdx, 'back');
        } else if ((tin[u] ?? 0) < (tin[to] ?? 0)) {
          edgeTypes.set(edgeIdx, 'forward');
        } else {
          edgeTypes.set(edgeIdx, 'cross');
        }
      }
    }

    state.set(u, 2);
    tout[u] = timer++;
  };

  const orderRoots = [root, ...graph.vertices.filter((v) => v !== root)];
  for (const v of orderRoots) {
    if ((state.get(v) ?? 0) === 0) {
      dfsParent[v] = null;
      dfs(v, -1);
    }
  }

  const edgeClassification = graph.edges.map((e, idx) => ({
    edgeId: e.id,
    from: e.from,
    to: e.to,
    type: edgeTypes.get(idx) ?? 'cross',
  }));

  return {
    dfsRoot: root,
    dfsOrder,
    dfsParent,
    tin,
    tout,
    edgeClassification,
  };
}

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

export function decomposeUndirectedConnectivity(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): UndirectedDecomposition {
  const bridges = findUndirectedBridges(vertices, edges);
  const bridgeIdSet = new Set(bridges.map((b) => b.id));

  const adj = new Map<string, { to: string; edgeIdx: number }[]>();
  for (const v of vertices) adj.set(v, []);

  for (let i = 0; i < edges.length; i += 1) {
    const e = edges[i]!;
    if (e.from === e.to) continue;
    adj.get(e.from)?.push({ to: e.to, edgeIdx: i });
    adj.get(e.to)?.push({ to: e.from, edgeIdx: i });
  }

  const tin = new Map<string, number>();
  const low = new Map<string, number>();
  const artSet = new Set<string>();
  const edgeStack: number[] = [];
  const biconnectedComponents: { vertices: string[]; edges: GraphEdge[] }[] = [];
  let timer = 0;

  const dfsBcc = (u: string, parentEdgeIdx: number): void => {
    const t = timer++;
    tin.set(u, t);
    low.set(u, t);
    let children = 0;

    for (const item of adj.get(u) ?? []) {
      const { to, edgeIdx } = item;
      if (edgeIdx === parentEdgeIdx) continue;
      if (tin.has(to)) {
        if (tin.get(to)! < low.get(u)!) {
          low.set(u, tin.get(to)!);
        }
        if (tin.get(to)! < tin.get(u)!) {
          edgeStack.push(edgeIdx);
        }
      } else {
        children += 1;
        edgeStack.push(edgeIdx);
        dfsBcc(to, edgeIdx);
        if (low.get(to)! < low.get(u)!) {
          low.set(u, low.get(to)!);
        }
        if (parentEdgeIdx !== -1 && low.get(to)! >= tin.get(u)!) {
          artSet.add(u);
        }
        if (low.get(to)! >= tin.get(u)!) {
          const compEdges: GraphEdge[] = [];
          const compVertSet = new Set<string>();
          while (edgeStack.length > 0) {
            const topIdx = edgeStack.pop()!;
            const ce = edges[topIdx]!;
            compEdges.push(ce);
            compVertSet.add(ce.from);
            compVertSet.add(ce.to);
            if (topIdx === edgeIdx) break;
          }
          biconnectedComponents.push({
            vertices: [...compVertSet],
            edges: compEdges,
          });
        }
      }
    }

    if (parentEdgeIdx === -1 && children >= 2) {
      artSet.add(u);
    }
  };

  for (const v of vertices) {
    if (!tin.has(v)) {
      dfsBcc(v, -1);
      if ((adj.get(v)?.length ?? 0) === 0) {
        biconnectedComponents.push({ vertices: [v], edges: [] });
      }
    }
  }

  // 2-Edge-Connected Components (remove bridges, BFS/DFS remaining edges)
  const nonBridgeAdj = new Map<string, string[]>();
  for (const v of vertices) nonBridgeAdj.set(v, []);
  for (const e of edges) {
    if (e.from === e.to || bridgeIdSet.has(e.id)) continue;
    nonBridgeAdj.get(e.from)?.push(e.to);
    nonBridgeAdj.get(e.to)?.push(e.from);
  }

  const visited2Ecc = new Set<string>();
  const twoEdgeConnectedComponents: string[][] = [];
  const compIdOf = new Map<string, string>();

  for (const v of vertices) {
    if (visited2Ecc.has(v)) continue;
    const comp: string[] = [];
    const compId = `c${twoEdgeConnectedComponents.length + 1}`;
    const q = [v];
    visited2Ecc.add(v);
    let head = 0;
    while (head < q.length) {
      const cur = q[head++]!;
      comp.push(cur);
      compIdOf.set(cur, compId);
      for (const nxt of nonBridgeAdj.get(cur) ?? []) {
        if (!visited2Ecc.has(nxt)) {
          visited2Ecc.add(nxt);
          q.push(nxt);
        }
      }
    }
    twoEdgeConnectedComponents.push(comp);
  }

  const bridgeTreeVertices = twoEdgeConnectedComponents.map((_, i) => `c${i + 1}`);
  const bridgeTreeEdges = bridges.map((b) => ({
    from: compIdOf.get(b.from)!,
    to: compIdOf.get(b.to)!,
    bridgeEdgeId: b.id,
  }));

  return {
    articulationPoints: vertices.filter((v) => artSet.has(v)),
    bridges,
    biconnectedComponents,
    twoEdgeConnectedComponents,
    bridgeTree: {
      vertices: bridgeTreeVertices,
      edges: bridgeTreeEdges,
    },
  };
}

export interface SccDecomposition {
  readonly stronglyConnectedComponents: readonly (readonly string[])[];
  readonly isStronglyConnected: boolean;
  readonly condensationDag: {
    readonly vertices: readonly string[];
    readonly edges: readonly { readonly from: string; readonly to: string }[];
  };
}

export function decomposeScc(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): SccDecomposition {
  const n = vertices.length;
  if (n === 0) {
    return {
      stronglyConnectedComponents: [],
      isStronglyConnected: true,
      condensationDag: { vertices: [], edges: [] },
    };
  }

  const adj = new Map<string, string[]>();
  for (const v of vertices) adj.set(v, []);
  for (const e of edges) {
    adj.get(e.from)?.push(e.to);
    if (!e.directed && e.from !== e.to) {
      adj.get(e.to)?.push(e.from);
    }
  }

  const indexMap = new Map<string, number>();
  const lowMap = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const rawSccs: string[][] = [];
  let index = 0;

  const strongConnect = (v: string): void => {
    indexMap.set(v, index);
    lowMap.set(v, index);
    index += 1;
    stack.push(v);
    onStack.add(v);

    for (const w of adj.get(v) ?? []) {
      if (!indexMap.has(w)) {
        strongConnect(w);
        if (lowMap.get(w)! < lowMap.get(v)!) {
          lowMap.set(v, lowMap.get(w)!);
        }
      } else if (onStack.has(w)) {
        if (indexMap.get(w)! < lowMap.get(v)!) {
          lowMap.set(v, indexMap.get(w)!);
        }
      }
    }

    if (lowMap.get(v) === indexMap.get(v)) {
      const scc: string[] = [];
      while (stack.length > 0) {
        const w = stack.pop()!;
        onStack.delete(w);
        scc.push(w);
        if (w === v) break;
      }
      rawSccs.push(scc);
    }
  };

  for (const v of vertices) {
    if (!indexMap.has(v)) {
      strongConnect(v);
    }
  }

  // Reverse so SCCs are in topological order
  const stronglyConnectedComponents = rawSccs.reverse();
  const sccIdOf = new Map<string, string>();
  const dagVertices: string[] = [];
  for (let i = 0; i < stronglyConnectedComponents.length; i += 1) {
    const cid = `scc${i + 1}`;
    dagVertices.push(cid);
    for (const v of stronglyConnectedComponents[i]!) {
      sccIdOf.set(v, cid);
    }
  }

  const seenDagEdge = new Set<string>();
  const dagEdges: { from: string; to: string }[] = [];
  for (const e of edges) {
    const cu = sccIdOf.get(e.from)!;
    const cv = sccIdOf.get(e.to)!;
    if (cu !== cv) {
      const key = `${cu}->${cv}`;
      if (!seenDagEdge.has(key)) {
        seenDagEdge.add(key);
        dagEdges.push({ from: cu, to: cv });
      }
    }
    if (!e.directed && cu !== cv) {
      const key2 = `${cv}->${cu}`;
      if (!seenDagEdge.has(key2)) {
        seenDagEdge.add(key2);
        dagEdges.push({ from: cv, to: cu });
      }
    }
  }

  return {
    stronglyConnectedComponents,
    isStronglyConnected: stronglyConnectedComponents.length === 1,
    condensationDag: {
      vertices: dagVertices,
      edges: dagEdges,
    },
  };
}
