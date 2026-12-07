import type { GraphEdge, GraphEntity } from '../../types/index.js';
import { decomposeUndirectedConnectivity } from './connectivity.js';

/* ============================================================================
 * 1. Link-Cut Tree (Dynamic Forest via Splay Trees)
 * ========================================================================== */

interface LctNode {
  id: string;
  left: LctNode | null;
  right: LctNode | null;
  parent: LctNode | null;
  rev: boolean;
  val: number;
  sum: number;
}

/**
 * Dynamic Link-Cut Tree supporting O(log n) amortized link, cut, connected,
 * makeRoot, and pathSum queries on a dynamic forest.
 */
export class LinkCutTree {
  private readonly nodes = new Map<string, LctNode>();

  constructor(vertices: readonly string[] = [], values: Readonly<Record<string, number>> = {}) {
    for (const v of vertices) {
      this.addVertex(v, values[v] ?? 1);
    }
  }

  addVertex(id: string, value = 1): void {
    if (this.nodes.has(id)) return;
    this.nodes.set(id, {
      id,
      left: null,
      right: null,
      parent: null,
      rev: false,
      val: value,
      sum: value,
    });
  }

  private getNode(id: string): LctNode {
    const node = this.nodes.get(id);
    if (!node) {
      throw new Error(`Vertex "${id}" not found in LinkCutTree.`);
    }
    return node;
  }

  private isRoot(x: LctNode): boolean {
    return x.parent === null || (x.parent.left !== x && x.parent.right !== x);
  }

  private pull(x: LctNode): void {
    x.sum = x.val + (x.left?.sum ?? 0) + (x.right?.sum ?? 0);
  }

  private push(x: LctNode): void {
    if (x.rev) {
      const tmp = x.left;
      x.left = x.right;
      x.right = tmp;
      if (x.left) x.left.rev = !x.left.rev;
      if (x.right) x.right.rev = !x.right.rev;
      x.rev = false;
    }
  }

  private rotate(x: LctNode): void {
    const p = x.parent!;
    const g = p.parent;
    const isRight = p.right === x;
    const b = isRight ? x.left : x.right;
    if (g && !this.isRoot(p)) {
      if (g.left === p) g.left = x;
      else g.right = x;
    }
    x.parent = g;
    if (isRight) {
      x.left = p;
      p.right = b;
    } else {
      x.right = p;
      p.left = b;
    }
    if (b) b.parent = p;
    p.parent = x;
    this.pull(p);
    this.pull(x);
  }

  private splay(x: LctNode): void {
    const stack: LctNode[] = [x];
    let cur = x;
    while (!this.isRoot(cur)) {
      cur = cur.parent!;
      stack.push(cur);
    }
    for (let i = stack.length - 1; i >= 0; i -= 1) {
      this.push(stack[i]!);
    }
    while (!this.isRoot(x)) {
      const p = x.parent!;
      const g = p.parent;
      if (!this.isRoot(p) && g) {
        if ((g.left === p) === (p.left === x)) {
          this.rotate(p);
        } else {
          this.rotate(x);
        }
      }
      this.rotate(x);
    }
  }

  private access(x: LctNode): LctNode {
    let last: LctNode | null = null;
    let cur: LctNode | null = x;
    while (cur !== null) {
      this.splay(cur);
      cur.right = last;
      this.pull(cur);
      last = cur;
      cur = cur.parent;
    }
    this.splay(x);
    return last!;
  }

  makeRoot(id: string): void {
    const x = this.getNode(id);
    this.access(x);
    x.rev = !x.rev;
    this.push(x);
  }

  findRoot(id: string): string {
    const x = this.getNode(id);
    this.access(x);
    let cur = x;
    while (true) {
      this.push(cur);
      if (!cur.left) break;
      cur = cur.left;
    }
    this.splay(cur);
    return cur.id;
  }

  connected(u: string, v: string): boolean {
    if (u === v) {
      this.getNode(u);
      return true;
    }
    return this.findRoot(u) === this.findRoot(v);
  }

  link(u: string, v: string): boolean {
    if (this.connected(u, v)) return false;
    this.makeRoot(u);
    const x = this.getNode(u);
    const y = this.getNode(v);
    x.parent = y;
    return true;
  }

  cut(u: string, v: string): boolean {
    this.makeRoot(u);
    const x = this.getNode(u);
    const y = this.getNode(v);
    this.access(y);
    if (y.left === x && x.right === null) {
      y.left = null;
      x.parent = null;
      this.pull(y);
      return true;
    }
    return false;
  }

  setValue(id: string, value: number): void {
    const x = this.getNode(id);
    this.access(x);
    x.val = value;
    this.pull(x);
  }

  pathSum(u: string, v: string): number | null {
    if (!this.connected(u, v)) return null;
    this.makeRoot(u);
    const y = this.getNode(v);
    this.access(y);
    return y.sum;
  }
}

/* ============================================================================
 * 2. Chu-Liu / Edmonds' Algorithm (Minimum Directed Spanning Tree)
 * ========================================================================== */

interface DirEdgeInternal {
  u: number;
  v: number;
  w: number;
  origIdx: number;
}

export function edmondsArborescence(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
  root: string,
): { readonly exists: boolean; readonly totalWeight: number; readonly edges: readonly GraphEdge[] } {
  const n = vertices.length;
  const idxMap = new Map<string, number>();
  vertices.forEach((v, i) => idxMap.set(v, i));
  const rootIdx = idxMap.get(root);
  if (rootIdx === undefined || n === 0) {
    return { exists: false, totalWeight: 0, edges: [] };
  }
  if (n === 1) {
    return { exists: true, totalWeight: 0, edges: [] };
  }

  const initEdges: DirEdgeInternal[] = [];
  for (let i = 0; i < edges.length; i += 1) {
    const e = edges[i]!;
    const u = idxMap.get(e.from);
    const v = idxMap.get(e.to);
    if (u === undefined || v === undefined || u === v) continue;
    initEdges.push({ u, v, w: e.weight, origIdx: i });
    if (!e.directed) {
      initEdges.push({ u: v, v: u, w: e.weight, origIdx: i });
    }
  }

  const solveRec = (
    curN: number,
    curRoot: number,
    curEdges: readonly DirEdgeInternal[],
  ): { exists: boolean; chosenOrig: number[] } => {
    const minInW = new Array<number>(curN).fill(Infinity);
    const minInEdge = new Array<DirEdgeInternal | null>(curN).fill(null);

    for (const e of curEdges) {
      if (e.v === curRoot || e.u === e.v) continue;
      if (e.w < minInW[e.v]!) {
        minInW[e.v] = e.w;
        minInEdge[e.v] = e;
      }
    }

    for (let v = 0; v < curN; v += 1) {
      if (v !== curRoot && minInEdge[v] === null) {
        return { exists: false, chosenOrig: [] };
      }
    }

    // Detect cycles among chosen incoming edges
    const vis = new Int32Array(curN).fill(-1);
    const compId = new Int32Array(curN).fill(-1);
    let compCount = 0;

    for (let v = 0; v < curN; v += 1) {
      if (v === curRoot) continue;
      let cur = v;
      while (cur !== curRoot && vis[cur] !== v && compId[cur] === -1) {
        vis[cur] = v;
        cur = minInEdge[cur]!.u;
      }
      if (cur !== curRoot && compId[cur] === -1) {
        // Found a cycle starting at cur
        let x = cur;
        do {
          compId[x] = compCount;
          x = minInEdge[x]!.u;
        } while (x !== cur);
        compCount += 1;
      }
    }

    if (compCount === 0) {
      const chosen: number[] = [];
      for (let v = 0; v < curN; v += 1) {
        if (v !== curRoot) chosen.push(minInEdge[v]!.origIdx);
      }
      return { exists: true, chosenOrig: chosen };
    }

    for (let v = 0; v < curN; v += 1) {
      if (compId[v] === -1) {
        compId[v] = compCount++;
      }
    }

    const nextRoot = compId[curRoot]!;
    const nextEdges: DirEdgeInternal[] = [];
    const contractMap = new Map<DirEdgeInternal, DirEdgeInternal>();

    for (const e of curEdges) {
      const nu = compId[e.u]!;
      const nv = compId[e.v]!;
      if (nu === nv) continue;
      const adjustedW = e.w - (e.v !== curRoot ? minInW[e.v]! : 0);
      const ne: DirEdgeInternal = { u: nu, v: nv, w: adjustedW, origIdx: e.origIdx };
      nextEdges.push(ne);
      contractMap.set(ne, e);
    }

    const sub = solveRec(compCount, nextRoot, nextEdges);
    if (!sub.exists) return sub;

    // Reconstruct: pick all edges from sub, plus cycle edges except the one entering the same cycle vertex as a sub edge
    const chosenSet = new Set<number>(sub.chosenOrig);
    const cycleVertexReplaced = new Set<number>();
    for (const orig of sub.chosenOrig) {
      const match = curEdges.find((e) => e.origIdx === orig && compId[e.u] !== compId[e.v]);
      if (match) cycleVertexReplaced.add(match.v);
    }
    for (let v = 0; v < curN; v += 1) {
      if (v === curRoot) continue;
      if (!cycleVertexReplaced.has(v)) {
        const edge = minInEdge[v]!;
        // Only add if it's inside a contracted cycle
        if (compId[edge.u] === compId[v]) {
          chosenSet.add(edge.origIdx);
        }
      }
    }

    return { exists: true, chosenOrig: [...chosenSet] };
  };

  const res = solveRec(n, rootIdx, initEdges);
  if (!res.exists) {
    return { exists: false, totalWeight: 0, edges: [] };
  }
  const chosenEdges = res.chosenOrig.map((idx) => edges[idx]!);
  const totalWeight = chosenEdges.reduce((acc, e) => acc + e.weight, 0);
  return { exists: true, totalWeight, edges: chosenEdges };
}

/* ============================================================================
 * 3. Block-Cut Tree, Dominator Tree, Gomory-Hu Tree & Treewidth Decomposition
 * ========================================================================== */

export function buildBlockCutTree(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): {
  readonly vertices: readonly string[];
  readonly edges: readonly { readonly from: string; readonly to: string }[];
} {
  const decomp = decomposeUndirectedConnectivity(vertices, edges);
  const bctVertices: string[] = [];
  const bctEdges: { from: string; to: string }[] = [];
  const artSet = new Set(decomp.articulationPoints);

  for (const ap of decomp.articulationPoints) {
    bctVertices.push(`art_${ap}`);
  }
  decomp.biconnectedComponents.forEach((bcc, idx) => {
    const bId = `block_${idx + 1}`;
    bctVertices.push(bId);
    for (const v of bcc.vertices) {
      if (artSet.has(v)) {
        bctEdges.push({ from: `art_${v}`, to: bId });
      }
    }
  });

  return { vertices: bctVertices, edges: bctEdges };
}

/** Cooper-Harvey-Kennedy iterative Dominator Tree on directed graph from root. */
export function buildDominatorTree(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
  root: string,
): {
  readonly root: string | null;
  readonly idom: Readonly<Record<string, string | null>>;
  readonly treeEdges: readonly { readonly from: string; readonly to: string }[];
} {
  if (vertices.length === 0 || !vertices.includes(root)) {
    return { root: null, idom: {}, treeEdges: [] };
  }

  const succ = new Map<string, string[]>();
  const pred = new Map<string, string[]>();
  for (const v of vertices) {
    succ.set(v, []);
    pred.set(v, []);
  }
  for (const e of edges) {
    succ.get(e.from)?.push(e.to);
    pred.get(e.to)?.push(e.from);
    if (!e.directed && e.from !== e.to) {
      succ.get(e.to)?.push(e.from);
      pred.get(e.from)?.push(e.to);
    }
  }

  const visited = new Set<string>();
  const postorder: string[] = [];
  const dfs = (u: string): void => {
    visited.add(u);
    for (const v of succ.get(u) ?? []) {
      if (!visited.has(v)) dfs(v);
    }
    postorder.push(u);
  };
  dfs(root);

  const rpo = [...postorder].reverse();
  const rpoNum = new Map<string, number>();
  rpo.forEach((v, i) => rpoNum.set(v, i));

  const doms = new Map<string, string>();
  doms.set(root, root);

  const intersect = (b1: string, b2: string): string => {
    let f1 = b1;
    let f2 = b2;
    while (f1 !== f2) {
      while (rpoNum.get(f1)! > rpoNum.get(f2)!) f1 = doms.get(f1)!;
      while (rpoNum.get(f2)! > rpoNum.get(f1)!) f2 = doms.get(f2)!;
    }
    return f1;
  };

  let changed = true;
  while (changed) {
    changed = false;
    for (const b of rpo) {
      if (b === root) continue;
      let newIdom: string | null = null;
      for (const p of pred.get(b) ?? []) {
        if (doms.has(p)) {
          newIdom = newIdom === null ? p : intersect(p, newIdom);
        }
      }
      if (newIdom !== null && doms.get(b) !== newIdom) {
        doms.set(b, newIdom);
        changed = true;
      }
    }
  }

  const idom: Record<string, string | null> = {};
  const treeEdges: { from: string; to: string }[] = [];
  for (const v of vertices) {
    if (v === root) {
      idom[v] = null;
    } else if (doms.has(v)) {
      const p = doms.get(v)!;
      idom[v] = p;
      treeEdges.push({ from: p, to: v });
    } else {
      idom[v] = null;
    }
  }

  return { root, idom, treeEdges };
}

/** Gusfield's algorithm for Gomory-Hu Tree (All-Pairs Min-Cut Tree). */
export function buildGomoryHuTree(
  graph: GraphEntity,
  maxFlowFn: (g: GraphEntity, s: string, t: string) => { maxFlow: number; minCut: { sourceSide: readonly string[] } },
): {
  readonly vertices: readonly string[];
  readonly edges: readonly { readonly from: string; readonly to: string; readonly minCut: number }[];
} {
  const n = graph.vertices.length;
  if (n === 0) return { vertices: [], edges: [] };
  if (n === 1) return { vertices: [...graph.vertices], edges: [] };

  const p = new Array<number>(n).fill(0);
  const edges: { from: string; to: string; minCut: number }[] = [];

  for (let i = 1; i < n; i += 1) {
    const s = graph.vertices[i]!;
    const t = graph.vertices[p[i]!]!;
    const flowRes = maxFlowFn(graph, s, t);
    const sourceSet = new Set(flowRes.minCut.sourceSide);
    edges.push({ from: s, to: t, minCut: flowRes.maxFlow });

    for (let j = i + 1; j < n; j += 1) {
      if (sourceSet.has(graph.vertices[j]!) && p[j] === p[i]) {
        p[j] = i;
      }
    }
  }

  return { vertices: [...graph.vertices], edges };
}

/** Min-Fill Treewidth & Tree Decomposition builder. */
export function buildTreewidthDecomposition(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): {
  readonly treewidth: number;
  readonly bags: readonly { readonly id: string; readonly vertices: readonly string[] }[];
  readonly treeEdges: readonly (readonly [string, string])[];
} {
  const n = vertices.length;
  if (n === 0) return { treewidth: 0, bags: [], treeEdges: [] };

  const idxMap = new Map<string, number>();
  vertices.forEach((v, i) => idxMap.set(v, i));
  const adj: Set<number>[] = Array.from({ length: n }, () => new Set<number>());
  for (const e of edges) {
    if (e.from === e.to) continue;
    const u = idxMap.get(e.from);
    const v = idxMap.get(e.to);
    if (u === undefined || v === undefined) continue;
    adj[u]!.add(v);
    adj[v]!.add(u);
  }

  const active = new Set<number>(Array.from({ length: n }, (_, i) => i));
  const bags: { id: string; vertices: string[]; rawSet: Set<number>; elimVertex: number }[] = [];

  while (active.size > 0) {
    let bestV = -1;
    let bestFill = Infinity;
    let bestDeg = Infinity;

    for (const v of active) {
      const nbrs = [...adj[v]!].filter((w) => active.has(w));
      let fill = 0;
      for (let i = 0; i < nbrs.length; i += 1) {
        for (let j = i + 1; j < nbrs.length; j += 1) {
          if (!adj[nbrs[i]!]!.has(nbrs[j]!)) fill += 1;
        }
      }
      if (fill < bestFill || (fill === bestFill && nbrs.length < bestDeg)) {
        bestFill = fill;
        bestDeg = nbrs.length;
        bestV = v;
      }
    }

    const nbrs = [...adj[bestV]!].filter((w) => active.has(w));
    for (let i = 0; i < nbrs.length; i += 1) {
      for (let j = i + 1; j < nbrs.length; j += 1) {
        adj[nbrs[i]!]!.add(nbrs[j]!);
        adj[nbrs[j]!]!.add(nbrs[i]!);
      }
    }

    const bagSet = new Set<number>([bestV, ...nbrs]);
    bags.push({
      id: `bag_${bags.length + 1}`,
      vertices: [...bagSet].map((i) => vertices[i]!),
      rawSet: bagSet,
      elimVertex: bestV,
    });
    active.delete(bestV);
  }

  const treeEdges: [string, string][] = [];
  for (let i = 0; i < bags.length; i += 1) {
    const bi = bags[i]!;
    // Connect to the earliest later bag containing all neighbors of elimVertex in bi
    const nbrsOnly = [...bi.rawSet].filter((x) => x !== bi.elimVertex);
    if (nbrsOnly.length === 0) {
      if (i + 1 < bags.length) {
        treeEdges.push([bi.id, bags[i + 1]!.id]);
      }
      continue;
    }
    for (let j = i + 1; j < bags.length; j += 1) {
      if (nbrsOnly.every((x) => bags[j]!.rawSet.has(x))) {
        treeEdges.push([bi.id, bags[j]!.id]);
        break;
      }
    }
  }

  let maxBag = 0;
  for (const b of bags) {
    if (b.vertices.length > maxBag) maxBag = b.vertices.length;
  }

  return {
    treewidth: Math.max(0, maxBag - 1),
    bags: bags.map((b) => ({ id: b.id, vertices: b.vertices })),
    treeEdges,
  };
}

/* ============================================================================
 * 4. HLD, Centroid Decomposition & Virtual Tree
 * ========================================================================== */

export function buildHld(
  root: string,
  children: Readonly<Record<string, readonly string[]>>,
  subtreeSize: Readonly<Record<string, number>>,
  parent: Readonly<Record<string, string | null>>,
  depth: Readonly<Record<string, number>>,
): {
  readonly heavyChild: Readonly<Record<string, string | null>>;
  readonly head: Readonly<Record<string, string>>;
  readonly pos: Readonly<Record<string, number>>;
  readonly order: readonly string[];
  readonly pathIntervals: (u: string, v: string) => readonly (readonly [number, number])[];
} {
  const heavyChild: Record<string, string | null> = {};
  const head: Record<string, string> = {};
  const pos: Record<string, number> = {};
  const order: string[] = [];

  const findHeavy = (u: string): void => {
    let best: string | null = null;
    let bestSz = -1;
    for (const c of children[u] ?? []) {
      const sz = subtreeSize[c] ?? 0;
      if (sz > bestSz) {
        bestSz = sz;
        best = c;
      }
      findHeavy(c);
    }
    heavyChild[u] = best;
  };
  findHeavy(root);

  const decompose = (u: string, h: string): void => {
    head[u] = h;
    pos[u] = order.length;
    order.push(u);
    const hc = heavyChild[u] ?? null;
    if (hc !== null) decompose(hc, h);
    for (const c of children[u] ?? []) {
      if (c !== hc) decompose(c, c);
    }
  };
  decompose(root, root);

  const pathIntervals = (u0: string, v0: string): [number, number][] => {
    const intervals: [number, number][] = [];
    let u = u0;
    let v = v0;
    while (head[u] !== head[v]) {
      if ((depth[head[u]!] ?? 0) < (depth[head[v]!] ?? 0)) {
        [u, v] = [v, u];
      }
      intervals.push([pos[head[u]!]!, pos[u]!]);
      u = parent[head[u]!]!;
    }
    if ((depth[u] ?? 0) > (depth[v] ?? 0)) {
      [u, v] = [v, u];
    }
    intervals.push([pos[u]!, pos[v]!]);
    return intervals;
  };

  return { heavyChild, head, pos, order, pathIntervals };
}

export function buildCentroidTree(
  vertices: readonly string[],
  edges: readonly GraphEdge[],
): {
  readonly root: string | null;
  readonly parent: Readonly<Record<string, string | null>>;
  readonly children: Readonly<Record<string, readonly string[]>>;
  readonly depth: Readonly<Record<string, number>>;
} {
  if (vertices.length === 0) {
    return { root: null, parent: {}, children: {}, depth: {} };
  }

  const adj = new Map<string, string[]>();
  for (const v of vertices) adj.set(v, []);
  for (const e of edges) {
    if (e.from === e.to) continue;
    adj.get(e.from)?.push(e.to);
    adj.get(e.to)?.push(e.from);
  }

  const removed = new Set<string>();
  const parent: Record<string, string | null> = {};
  const children: Record<string, string[]> = {};
  const depth: Record<string, number> = {};
  for (const v of vertices) {
    parent[v] = null;
    children[v] = [];
  }

  const subSz = new Map<string, number>();
  const calcSize = (u: string, p: string | null): number => {
    let s = 1;
    for (const v of adj.get(u) ?? []) {
      if (v !== p && !removed.has(v)) s += calcSize(v, u);
    }
    subSz.set(u, s);
    return s;
  };

  const findCentroid = (u: string, p: string | null, total: number): string => {
    for (const v of adj.get(u) ?? []) {
      if (v !== p && !removed.has(v) && (subSz.get(v) ?? 0) > total / 2) {
        return findCentroid(v, u, total);
      }
    }
    return u;
  };

  const build = (entry: string, pCentroid: string | null, d: number): string => {
    const total = calcSize(entry, null);
    const c = findCentroid(entry, null, total);
    removed.add(c);
    parent[c] = pCentroid;
    depth[c] = d;
    if (pCentroid !== null) children[pCentroid]!.push(c);
    for (const nxt of adj.get(c) ?? []) {
      if (!removed.has(nxt)) build(nxt, c, d + 1);
    }
    return c;
  };

  const root = build(vertices[0]!, null, 0);
  return { root, parent, children, depth };
}

export function buildVirtualTree(
  root: string,
  virtualVertices: readonly string[],
  tin: Readonly<Record<string, number>>,
  lcaFn: (u: string, v: string) => string,
): {
  readonly root: string | null;
  readonly vertices: readonly string[];
  readonly edges: readonly { readonly from: string; readonly to: string }[];
} {
  if (virtualVertices.length === 0) {
    return { root: null, vertices: [], edges: [] };
  }
  const unique = [...new Set(virtualVertices)].sort((a, b) => (tin[a] ?? 0) - (tin[b] ?? 0));
  const stack: string[] = [root];
  const vtVertSet = new Set<string>([root]);
  const vtEdges: { from: string; to: string }[] = [];

  for (const v of unique) {
    if (v === root) continue;
    const lca = lcaFn(v, stack[stack.length - 1]!);
    if (lca !== stack[stack.length - 1]) {
      while (
        stack.length >= 2 &&
        (tin[lca] ?? 0) < (tin[stack[stack.length - 2]!] ?? 0)
      ) {
        const child = stack.pop()!;
        vtEdges.push({ from: stack[stack.length - 1]!, to: child });
      }
      if ((tin[lca] ?? 0) > (tin[stack[stack.length - 1]!] ?? 0)) {
        // Impossible since stack top has tin >= lca; handled below
      }
      if (lca !== stack[stack.length - 2]) {
        const child = stack.pop()!;
        vtVertSet.add(lca);
        vtEdges.push({ from: lca, to: child });
        stack.push(lca);
      } else {
        const child = stack.pop()!;
        vtEdges.push({ from: lca, to: child });
      }
    }
    vtVertSet.add(v);
    stack.push(v);
  }

  while (stack.length >= 2) {
    const child = stack.pop()!;
    vtEdges.push({ from: stack[stack.length - 1]!, to: child });
  }

  return { root, vertices: [...vtVertSet], edges: vtEdges };
}
