import type { GraphEdge, GraphEntity } from '../../types/index.js';
import { DisjointSet } from '../../core/factories.js';

/* ============================================================================
 * 1. Min-Cost Max-Flow (SPFA) & Lower-Bound Flow / Circulation
 * ========================================================================== */

interface FlowArc {
  to: number;
  rev: number;
  cap: number;
  flow: number;
  cost: number;
  origEdgeIdx: number; // -1 for reverse or virtual arcs
}

function addFlowArc(adj: FlowArc[][], u: number, v: number, cap: number, cost: number, origEdgeIdx: number): void {
  const fwd: FlowArc = { to: v, rev: adj[v]!.length, cap, flow: 0, cost, origEdgeIdx };
  const bwd: FlowArc = { to: u, rev: adj[u]!.length, cap: 0, flow: 0, cost: -cost, origEdgeIdx: -1 };
  adj[u]!.push(fwd);
  adj[v]!.push(bwd);
}

function dinicMaxFlow(adj: FlowArc[][], s: number, t: number): number {
  const n = adj.length;
  const level = new Int32Array(n);
  const ptr = new Int32Array(n);

  const bfs = (): boolean => {
    level.fill(-1);
    level[s] = 0;
    const q = [s];
    let qh = 0;
    while (qh < q.length) {
      const u = q[qh++]!;
      for (const e of adj[u]!) {
        if (e.cap - e.flow > 1e-12 && level[e.to] === -1) {
          level[e.to] = level[u]! + 1;
          q.push(e.to);
        }
      }
    }
    return level[t] !== -1;
  };

  const dfs = (u: number, pushed: number): number => {
    if (pushed <= 1e-12 || u === t) return pushed;
    for (; ptr[u]! < adj[u]!.length; ptr[u] = ptr[u]! + 1) {
      const e = adj[u]![ptr[u]!]!;
      if (level[e.to] === level[u]! + 1 && e.cap - e.flow > 1e-12) {
        const tr = dfs(e.to, Math.min(pushed, e.cap - e.flow));
        if (tr > 1e-12) {
          e.flow += tr;
          adj[e.to]![e.rev]!.flow -= tr;
          return tr;
        }
      }
    }
    return 0;
  };

  let total = 0;
  while (bfs()) {
    ptr.fill(0);
    while (true) {
      const pushed = dfs(s, Infinity);
      if (pushed <= 1e-12) break;
      total += pushed;
    }
  }
  return total;
}

export function solveMinCostMaxFlowInternal(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
  source: string,
  sink: string,
  capacities?: Readonly<Record<string, number>>,
  costs?: Readonly<Record<string, number>>,
): {
  readonly maxFlow: number;
  readonly totalCost: number;
  readonly edgeFlows: number[];
  readonly residualEdges: { from: string; to: string; weight: number }[];
  readonly reachableFromSource: string[];
} {
  const n = vertices.length;
  const idxMap = new Map<string, number>();
  vertices.forEach((v, i) => idxMap.set(v, i));
  const s = idxMap.get(source)!;
  const t = idxMap.get(sink)!;

  const adj: FlowArc[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i += 1) {
    const e = edges[i]!;
    const u = idxMap.get(e.from)!;
    const v = idxMap.get(e.to)!;
    const cap = capacities?.[e.id] ?? e.weight;
    const cost = costs?.[e.id] ?? 0;
    addFlowArc(adj, u, v, cap, cost, i);
    if (!e.directed && u !== v) {
      addFlowArc(adj, v, u, cap, cost, i);
    }
  }

  let maxFlow = 0;
  let totalCost = 0;
  const dist = new Float64Array(n);
  const parentV = new Int32Array(n);
  const parentArc = new Int32Array(n);
  const inQueue = new Uint8Array(n);

  while (true) {
    dist.fill(Infinity);
    parentV.fill(-1);
    parentArc.fill(-1);
    inQueue.fill(0);
    dist[s] = 0;
    const q: number[] = [s];
    inQueue[s] = 1;
    let qh = 0;

    while (qh < q.length) {
      const u = q[qh++]!;
      inQueue[u] = 0;
      for (let ai = 0; ai < adj[u]!.length; ai += 1) {
        const arc = adj[u]![ai]!;
        if (arc.cap - arc.flow > 1e-12 && dist[u]! + arc.cost < dist[arc.to]! - 1e-12) {
          dist[arc.to] = dist[u]! + arc.cost;
          parentV[arc.to] = u;
          parentArc[arc.to] = ai;
          if (!inQueue[arc.to]) {
            q.push(arc.to);
            inQueue[arc.to] = 1;
          }
        }
      }
    }

    if (parentV[t] === -1) break;

    let push = Infinity;
    for (let cur = t; cur !== s; cur = parentV[cur]!) {
      const p = parentV[cur]!;
      const arc = adj[p]![parentArc[cur]!]!;
      if (arc.cap - arc.flow < push) push = arc.cap - arc.flow;
    }

    maxFlow += push;
    totalCost += push * dist[t]!;
    for (let cur = t; cur !== s; cur = parentV[cur]!) {
      const p = parentV[cur]!;
      const arc = adj[p]![parentArc[cur]!]!;
      arc.flow += push;
      adj[cur]![arc.rev]!.flow -= push;
    }
  }

  const edgeFlows = new Array<number>(edges.length).fill(0);
  const residualEdges: { from: string; to: string; weight: number }[] = [];
  for (let u = 0; u < n; u += 1) {
    for (const arc of adj[u]!) {
      if (arc.origEdgeIdx >= 0 && arc.flow > 0) {
        edgeFlows[arc.origEdgeIdx] = edgeFlows[arc.origEdgeIdx]! + arc.flow;
      }
      const rem = arc.cap - arc.flow;
      if (rem > 1e-12) {
        residualEdges.push({ from: vertices[u]!, to: vertices[arc.to]!, weight: rem });
      }
    }
  }

  // BFS on residual graph for min-cut
  const vis = new Set<number>([s]);
  const bfsQ = [s];
  let qh = 0;
  while (qh < bfsQ.length) {
    const u = bfsQ[qh++]!;
    for (const arc of adj[u]!) {
      if (arc.cap - arc.flow > 1e-12 && !vis.has(arc.to)) {
        vis.add(arc.to);
        bfsQ.push(arc.to);
      }
    }
  }

  return {
    maxFlow,
    totalCost,
    edgeFlows,
    residualEdges,
    reachableFromSource: [...vis].map((i) => vertices[i]!),
  };
}

export function solveLowerBoundFlowInternal(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
  source: string,
  sink: string,
  isCirculation: boolean,
  capacities?: Readonly<Record<string, number>>,
  lowerBounds?: Readonly<Record<string, number>>,
): {
  readonly feasible: boolean;
  readonly maxFlow: number;
  readonly edgeFlows: number[];
  readonly residualEdges: { from: string; to: string; weight: number }[];
  readonly reachableFromSource: string[];
} {
  const n = vertices.length;
  const idxMap = new Map<string, number>();
  vertices.forEach((v, i) => idxMap.set(v, i));
  const s = idxMap.get(source)!;
  const t = idxMap.get(sink)!;

  const S = n;
  const T = n + 1;
  const adj: FlowArc[][] = Array.from({ length: n + 2 }, () => []);
  const balance = new Float64Array(n);
  const edgeLowers = new Array<number>(edges.length).fill(0);

  for (let i = 0; i < edges.length; i += 1) {
    const e = edges[i]!;
    const u = idxMap.get(e.from)!;
    const v = idxMap.get(e.to)!;
    const cap = capacities?.[e.id] ?? e.weight;
    const low = lowerBounds?.[e.id] ?? 0;
    if (low > cap + 1e-12 || low < 0) {
      return {
        feasible: false,
        maxFlow: 0,
        edgeFlows: new Array<number>(edges.length).fill(0),
        residualEdges: [],
        reachableFromSource: [source],
      };
    }
    edgeLowers[i] = low;
    addFlowArc(adj, u, v, cap - low, 0, i);
    balance[u] = balance[u]! - low;
    balance[v] = balance[v]! + low;
  }

  let tsBackArc: FlowArc | null = null;
  if (!isCirculation && s !== t) {
    addFlowArc(adj, t, s, Infinity, 0, -1);
    tsBackArc = adj[t]![adj[t]!.length - 1]!;
  }

  let requiredFlow = 0;
  for (let i = 0; i < n; i += 1) {
    if (balance[i]! > 1e-12) {
      addFlowArc(adj, S, i, balance[i]!, 0, -1);
      requiredFlow += balance[i]!;
    } else if (balance[i]! < -1e-12) {
      addFlowArc(adj, i, T, -balance[i]!, 0, -1);
    }
  }

  const pushed = dinicMaxFlow(adj, S, T);
  if (pushed + 1e-9 < requiredFlow) {
    return {
      feasible: false,
      maxFlow: 0,
      edgeFlows: new Array<number>(edges.length).fill(0),
      residualEdges: [],
      reachableFromSource: [source],
    };
  }

  let maxFlow = tsBackArc ? tsBackArc.flow : 0;
  if (!isCirculation && s !== t && tsBackArc) {
    // Disable virtual S, T and t->s back arc, then push extra s->t flow
    tsBackArc.cap = 0;
    tsBackArc.flow = 0;
    adj[s]![tsBackArc.rev]!.cap = 0;
    adj[s]![tsBackArc.rev]!.flow = 0;
    for (const a of adj[S]!) a.cap = 0;
    for (const a of adj[T]!) adj[a.to]![a.rev]!.cap = 0;
    maxFlow += dinicMaxFlow(adj, s, t);
  }

  const edgeFlows = new Array<number>(edges.length).fill(0);
  const residualEdges: { from: string; to: string; weight: number }[] = [];
  for (let u = 0; u < n; u += 1) {
    for (const arc of adj[u]!) {
      if (arc.to >= n) continue;
      if (arc.origEdgeIdx >= 0) {
        edgeFlows[arc.origEdgeIdx] = edgeLowers[arc.origEdgeIdx]! + arc.flow;
      }
      const rem = arc.cap - arc.flow;
      if (rem > 1e-12) {
        residualEdges.push({ from: vertices[u]!, to: vertices[arc.to]!, weight: rem });
      }
    }
  }

  const vis = new Set<number>([s]);
  const bfsQ = [s];
  let qh = 0;
  while (qh < bfsQ.length) {
    const u = bfsQ[qh++]!;
    for (const arc of adj[u]!) {
      if (arc.to < n && arc.cap - arc.flow > 1e-12 && !vis.has(arc.to)) {
        vis.add(arc.to);
        bfsQ.push(arc.to);
      }
    }
  }

  return {
    feasible: true,
    maxFlow,
    edgeFlows,
    residualEdges,
    reachableFromSource: [...vis].map((i) => vertices[i]!),
  };
}

/* ============================================================================
 * 2. Edmonds' Blossom Algorithm (General Graph Maximum Matching)
 * ========================================================================== */

export function edmondsBlossomMatching(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): [string, string][] {
  const n = vertices.length;
  if (n <= 1) return [];

  const idxMap = new Map<string, number>();
  vertices.forEach((v, i) => idxMap.set(v, i));
  const adj: number[][] = Array.from({ length: n }, () => []);
  const seen = new Set<string>();
  for (const e of edges) {
    if (e.from === e.to) continue;
    const u = idxMap.get(e.from);
    const v = idxMap.get(e.to);
    if (u === undefined || v === undefined) continue;
    const k = u < v ? `${u}:${v}` : `${v}:${u}`;
    if (!seen.has(k)) {
      seen.add(k);
      adj[u]!.push(v);
      adj[v]!.push(u);
    }
  }

  const match = new Int32Array(n).fill(-1);
  const p = new Int32Array(n).fill(-1);
  const base = new Int32Array(n);
  const used = new Uint8Array(n);
  const blossom = new Uint8Array(n);

  const lca = (a0: number, b0: number): number => {
    const usedPath = new Uint8Array(n);
    let a = a0;
    let b = b0;
    while (true) {
      a = base[a]!;
      usedPath[a] = 1;
      if (match[a] === -1) break;
      a = p[match[a]!]!;
    }
    while (true) {
      b = base[b]!;
      if (usedPath[b]) return b;
      b = p[match[b]!]!;
    }
  };

  const markPath = (v0: number, b: number, children0: number): void => {
    let v = v0;
    let children = children0;
    while (base[v] !== b) {
      blossom[base[v]!] = 1;
      blossom[base[match[v]!]!] = 1;
      p[v] = children;
      children = match[v]!;
      v = p[match[v]!]!;
    }
  };

  const findPath = (root: number): number => {
    used.fill(0);
    p.fill(-1);
    for (let i = 0; i < n; i += 1) base[i] = i;
    used[root] = 1;
    const q: number[] = [root];
    let qh = 0;

    while (qh < q.length) {
      const v = q[qh++]!;
      for (const to of adj[v]!) {
        if (base[v] === base[to] || match[v] === to) continue;
        if (to === root || (match[to] !== -1 && p[match[to]!] !== -1)) {
          const curbase = lca(v, to);
          blossom.fill(0);
          markPath(v, curbase, to);
          markPath(to, curbase, v);
          for (let i = 0; i < n; i += 1) {
            if (blossom[base[i]!]) {
              base[i] = curbase;
              if (!used[i]) {
                used[i] = 1;
                q.push(i);
              }
            }
          }
        } else if (p[to] === -1) {
          p[to] = v;
          if (match[to] === -1) return to;
          const mto = match[to]!;
          used[mto] = 1;
          q.push(mto);
        }
      }
    }
    return -1;
  };

  for (let i = 0; i < n; i += 1) {
    if (match[i] === -1) {
      const v = findPath(i);
      if (v !== -1) {
        let cur = v;
        while (cur !== -1) {
          const pv = p[cur]!;
          const ppv = match[pv]!;
          match[cur] = pv;
          match[pv] = cur;
          cur = ppv;
        }
      }
    }
  }

  const pairs: [string, string][] = [];
  for (let i = 0; i < n; i += 1) {
    if (match[i]! > i) {
      pairs.push([vertices[i]!, vertices[match[i]!]!]);
    }
  }
  return pairs;
}

/* ============================================================================
 * 3. Graphic Matroid M(G)
 * ========================================================================== */

export function computeGraphicMatroid(
  graph: GraphEntity,
  edgeSubset?: readonly string[],
): {
  readonly rank: number;
  readonly nullity: number;
  readonly isIndependent: boolean;
  readonly basisEdgeIds: readonly string[];
  readonly fundamentalCycles: readonly { readonly chordEdgeId: string; readonly cycleEdgeIds: readonly string[] }[];
} {
  const dsuAll = new DisjointSet<string>(graph.vertices);
  const basisEdges: GraphEdge[] = [];
  const nonTreeEdges: GraphEdge[] = [];

  for (const e of graph.edges) {
    if (e.from === e.to) {
      nonTreeEdges.push(e);
      continue;
    }
    if (dsuAll.connected(e.from, e.to)) {
      nonTreeEdges.push(e);
    } else {
      dsuAll.union(e.from, e.to);
      basisEdges.push(e);
    }
  }

  const rank = basisEdges.length;
  const nullity = graph.edges.length - rank;

  // Check independence of edgeSubset (or whole edge set if omitted)
  const checkIds = edgeSubset !== undefined ? new Set(edgeSubset) : null;
  const dsuSub = new DisjointSet<string>(graph.vertices);
  let isIndependent = true;
  for (const e of graph.edges) {
    if (checkIds !== null && !checkIds.has(e.id)) continue;
    if (e.from === e.to || dsuSub.connected(e.from, e.to)) {
      isIndependent = false;
      break;
    }
    dsuSub.union(e.from, e.to);
  }

  // Fundamental cycles for each non-tree edge (chord) relative to basisEdges
  const treeAdj = new Map<string, { to: string; edgeId: string }[]>();
  for (const v of graph.vertices) treeAdj.set(v, []);
  for (const e of basisEdges) {
    treeAdj.get(e.from)?.push({ to: e.to, edgeId: e.id });
    treeAdj.get(e.to)?.push({ to: e.from, edgeId: e.id });
  }

  const fundamentalCycles: { chordEdgeId: string; cycleEdgeIds: string[] }[] = [];
  for (const chord of nonTreeEdges) {
    if (chord.from === chord.to) {
      fundamentalCycles.push({ chordEdgeId: chord.id, cycleEdgeIds: [chord.id] });
      continue;
    }
    const parent = new Map<string, { p: string; edgeId: string } | null>([[chord.from, null]]);
    const q = [chord.from];
    let qh = 0;
    let found = false;
    while (qh < q.length && !found) {
      const u = q[qh++]!;
      for (const item of treeAdj.get(u) ?? []) {
        if (!parent.has(item.to)) {
          parent.set(item.to, { p: u, edgeId: item.edgeId });
          q.push(item.to);
          if (item.to === chord.to) {
            found = true;
            break;
          }
        }
      }
    }
    const cycleIds = [chord.id];
    let cur = chord.to;
    while (cur !== chord.from) {
      const info = parent.get(cur);
      if (!info) break;
      cycleIds.push(info.edgeId);
      cur = info.p;
    }
    fundamentalCycles.push({ chordEdgeId: chord.id, cycleEdgeIds: cycleIds });
  }

  return {
    rank,
    nullity,
    isIndependent,
    basisEdgeIds: basisEdges.map((e) => e.id),
    fundamentalCycles,
  };
}
