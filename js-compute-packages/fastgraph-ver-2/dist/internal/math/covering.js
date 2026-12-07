/** Maximum cardinality bipartite matching using Kuhn's augmenting path algorithm. */
export function kuhnBipartiteMatching(left, right, adjL) {
    const matchR = new Map();
    const matchL = new Map();
    const dfs = (u, seen) => {
        for (const v of adjL.get(u) ?? []) {
            if (seen.has(v))
                continue;
            seen.add(v);
            const prev = matchR.get(v);
            if (prev === undefined || dfs(prev, seen)) {
                matchR.set(v, u);
                matchL.set(u, v);
                return true;
            }
        }
        return false;
    };
    for (const u of left) {
        dfs(u, new Set());
    }
    const pairs = [];
    for (const u of left) {
        const v = matchL.get(u);
        if (v !== undefined && right.includes(v)) {
            pairs.push([u, v]);
        }
    }
    return { pairs, matchL, matchR };
}
/**
 * Hungarian (Kuhn-Munkres) algorithm for maximum or minimum weight bipartite matching
 * in O(N^3) time. Supports rectangular bipartitions and incomplete bipartite graphs.
 */
export function hungarianBipartiteMatching(left, right, edges, objective) {
    const nL = left.length;
    const nR = right.length;
    if (nL === 0 || nR === 0) {
        return { pairs: [], totalWeight: 0 };
    }
    const leftIdx = new Map();
    const rightIdx = new Map();
    left.forEach((u, i) => leftIdx.set(u, i));
    right.forEach((v, j) => rightIdx.set(v, j));
    // Build adjacency weight matrix
    const edgeExists = Array.from({ length: nL }, () => new Array(nR).fill(false));
    const rawWeight = Array.from({ length: nL }, () => new Array(nR).fill(0));
    let maxAbs = 1;
    for (const e of edges) {
        const uL = leftIdx.get(e.from);
        const vR = rightIdx.get(e.to);
        if (uL !== undefined && vR !== undefined) {
            if (!edgeExists[uL][vR]) {
                edgeExists[uL][vR] = true;
                rawWeight[uL][vR] = e.weight;
            }
            else {
                rawWeight[uL][vR] =
                    objective === 'max'
                        ? Math.max(rawWeight[uL][vR], e.weight)
                        : Math.min(rawWeight[uL][vR], e.weight);
            }
            if (Math.abs(e.weight) > maxAbs)
                maxAbs = Math.abs(e.weight);
        }
        if (!e.directed) {
            const uL2 = leftIdx.get(e.to);
            const vR2 = rightIdx.get(e.from);
            if (uL2 !== undefined && vR2 !== undefined) {
                if (!edgeExists[uL2][vR2]) {
                    edgeExists[uL2][vR2] = true;
                    rawWeight[uL2][vR2] = e.weight;
                }
                else {
                    rawWeight[uL2][vR2] =
                        objective === 'max'
                            ? Math.max(rawWeight[uL2][vR2], e.weight)
                            : Math.min(rawWeight[uL2][vR2], e.weight);
                }
                if (Math.abs(e.weight) > maxAbs)
                    maxAbs = Math.abs(e.weight);
            }
        }
    }
    const N = Math.max(nL, nR);
    const FORBIDDEN = maxAbs * (N + 5) * 1000;
    // 1-indexed cost matrix (minimize cost)
    const cost = Array.from({ length: N + 1 }, () => new Array(N + 1).fill(0));
    for (let i = 1; i <= N; i += 1) {
        for (let j = 1; j <= N; j += 1) {
            if (i <= nL && j <= nR) {
                if (edgeExists[i - 1][j - 1]) {
                    cost[i][j] = objective === 'max' ? -rawWeight[i - 1][j - 1] : rawWeight[i - 1][j - 1];
                }
                else {
                    cost[i][j] = objective === 'max' ? 0 : FORBIDDEN;
                }
            }
            else {
                cost[i][j] = 0;
            }
        }
    }
    // Standard 1-indexed O(N^3) Hungarian algorithm
    const u = new Array(N + 1).fill(0);
    const v = new Array(N + 1).fill(0);
    const p = new Array(N + 1).fill(0);
    const way = new Array(N + 1).fill(0);
    for (let i = 1; i <= N; i += 1) {
        p[0] = i;
        let j0 = 0;
        const minv = new Array(N + 1).fill(Infinity);
        const used = new Array(N + 1).fill(false);
        do {
            used[j0] = true;
            const i0 = p[j0];
            let delta = Infinity;
            let j1 = 0;
            for (let j = 1; j <= N; j += 1) {
                if (!used[j]) {
                    const cur = cost[i0][j] - u[i0] - v[j];
                    if (cur < minv[j]) {
                        minv[j] = cur;
                        way[j] = j0;
                    }
                    if (minv[j] < delta) {
                        delta = minv[j];
                        j1 = j;
                    }
                }
            }
            for (let j = 0; j <= N; j += 1) {
                if (used[j]) {
                    u[p[j]] = u[p[j]] + delta;
                    v[j] = v[j] - delta;
                }
                else {
                    minv[j] = minv[j] - delta;
                }
            }
            j0 = j1;
        } while (p[j0] !== 0);
        do {
            const j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        } while (j0 !== 0);
    }
    const pairs = [];
    let totalWeight = 0;
    for (let j = 1; j <= N; j += 1) {
        const i = p[j];
        if (i >= 1 && i <= nL && j >= 1 && j <= nR && edgeExists[i - 1][j - 1]) {
            const w = rawWeight[i - 1][j - 1];
            if (objective === 'max' && w < 0)
                continue;
            pairs.push([left[i - 1], right[j - 1]]);
            totalWeight += w;
        }
    }
    return { pairs, totalWeight };
}
/** Bron-Kerbosch with pivoting to find a maximum clique (exact). */
function bronKerboschMaxClique(n, adjBits) {
    let best = [];
    const expand = (R, P, X) => {
        if (P.size === 0 && X.size === 0) {
            if (R.length > best.length) {
                best = [...R];
            }
            return;
        }
        if (R.length + P.size <= best.length)
            return;
        // Choose pivot u in P U X maximizing |N(u) ∩ P|
        let pivot = -1;
        let maxDeg = -1;
        for (const u of P) {
            let c = 0;
            for (const v of P)
                if (adjBits[u].has(v))
                    c += 1;
            if (c > maxDeg) {
                maxDeg = c;
                pivot = u;
            }
        }
        for (const u of X) {
            let c = 0;
            for (const v of P)
                if (adjBits[u].has(v))
                    c += 1;
            if (c > maxDeg) {
                maxDeg = c;
                pivot = u;
            }
        }
        const pivotNbrs = pivot !== -1 ? adjBits[pivot] : new Set();
        const candidates = [...P].filter((v) => !pivotNbrs.has(v));
        for (const v of candidates) {
            const nbrs = adjBits[v];
            const nextP = new Set();
            const nextX = new Set();
            for (const w of P)
                if (nbrs.has(w))
                    nextP.add(w);
            for (const w of X)
                if (nbrs.has(w))
                    nextX.add(w);
            R.push(v);
            expand(R, nextP, nextX);
            R.pop();
            P.delete(v);
            X.add(v);
        }
    };
    const all = new Set();
    for (let i = 0; i < n; i += 1)
        all.add(i);
    expand([], all, new Set());
    return best;
}
export function solveGraphCoverInternal(graph, bipartition, isDag) {
    const n = graph.vertices.length;
    const idxMap = new Map();
    graph.vertices.forEach((v, i) => idxMap.set(v, i));
    const adjSets = Array.from({ length: n }, () => new Set());
    const incidentEdge = new Map();
    for (const e of graph.edges) {
        if (e.from === e.to)
            continue;
        const u = idxMap.get(e.from);
        const v = idxMap.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        adjSets[u].add(v);
        adjSets[v].add(u);
        if (!incidentEdge.has(e.from))
            incidentEdge.set(e.from, e);
        if (!incidentEdge.has(e.to))
            incidentEdge.set(e.to, e);
    }
    let minimumVertexCover = [];
    let maximumIndependentSet = [];
    let maximumClique = [];
    if (bipartition !== null) {
        const [left, right] = bipartition;
        const adjL = new Map();
        for (const u of left) {
            const ui = idxMap.get(u);
            adjL.set(u, [...adjSets[ui]].map((vi) => graph.vertices[vi]));
        }
        const { matchL, matchR } = kuhnBipartiteMatching(left, right, adjL);
        // König's theorem: alternating DFS from unmatched vertices in left
        const visitedL = new Set();
        const visitedR = new Set();
        const q = [];
        for (const u of left) {
            if (!matchL.has(u)) {
                visitedL.add(u);
                q.push(u);
            }
        }
        let qh = 0;
        while (qh < q.length) {
            const u = q[qh++];
            for (const v of adjL.get(u) ?? []) {
                if (matchL.get(u) === v || visitedR.has(v))
                    continue;
                visitedR.add(v);
                const mu = matchR.get(v);
                if (mu !== undefined && !visitedL.has(mu)) {
                    visitedL.add(mu);
                    q.push(mu);
                }
            }
        }
        const mvcSet = new Set();
        for (const u of left)
            if (!visitedL.has(u))
                mvcSet.add(u);
        for (const v of right)
            if (visitedR.has(v))
                mvcSet.add(v);
        minimumVertexCover = graph.vertices.filter((v) => mvcSet.has(v));
        maximumIndependentSet = graph.vertices.filter((v) => !mvcSet.has(v));
        // Max clique in bipartite graph: any edge (size 2), or 1 vertex if no edges
        if (graph.edges.some((e) => e.from !== e.to)) {
            const edge = graph.edges.find((e) => e.from !== e.to);
            maximumClique = [edge.from, edge.to];
        }
        else if (n > 0) {
            maximumClique = [graph.vertices[0]];
        }
    }
    else {
        // General graph: complement graph clique = MIS
        const compAdj = Array.from({ length: n }, (_, i) => {
            const s = new Set();
            for (let j = 0; j < n; j += 1) {
                if (i !== j && !adjSets[i].has(j))
                    s.add(j);
            }
            return s;
        });
        const misIndices = bronKerboschMaxClique(n, compAdj);
        const misSet = new Set(misIndices.map((i) => graph.vertices[i]));
        maximumIndependentSet = graph.vertices.filter((v) => misSet.has(v));
        minimumVertexCover = graph.vertices.filter((v) => !misSet.has(v));
        const cliqueIndices = bronKerboschMaxClique(n, adjSets);
        maximumClique = cliqueIndices.map((i) => graph.vertices[i]);
    }
    // Minimum Edge Cover
    const hasIsolated = graph.vertices.some((v) => !incidentEdge.has(v));
    let hasEdgeCover = !hasIsolated;
    const minimumEdgeCover = [];
    if (n === 0) {
        hasEdgeCover = true;
    }
    else if (hasEdgeCover) {
        const covered = new Set();
        if (bipartition !== null) {
            const [left, right] = bipartition;
            const adjL = new Map();
            for (const u of left) {
                const ui = idxMap.get(u);
                adjL.set(u, [...adjSets[ui]].map((vi) => graph.vertices[vi]));
            }
            const { pairs } = kuhnBipartiteMatching(left, right, adjL);
            for (const [u, v] of pairs) {
                const e = graph.edges.find((ed) => (ed.from === u && ed.to === v) || (ed.from === v && ed.to === u));
                if (e) {
                    minimumEdgeCover.push(e);
                    covered.add(u);
                    covered.add(v);
                }
            }
        }
        else {
            // Greedy maximal matching then cover remaining vertices
            for (const e of graph.edges) {
                if (e.from === e.to)
                    continue;
                if (!covered.has(e.from) && !covered.has(e.to)) {
                    minimumEdgeCover.push(e);
                    covered.add(e.from);
                    covered.add(e.to);
                }
            }
        }
        for (const v of graph.vertices) {
            if (!covered.has(v)) {
                const e = incidentEdge.get(v);
                minimumEdgeCover.push(e);
                covered.add(e.from);
                covered.add(e.to);
            }
        }
    }
    // Minimum Vertex-Disjoint Path Cover on DAG
    let dagPathCover = null;
    if (isDag) {
        const adjOut = new Map();
        for (const u of graph.vertices)
            adjOut.set(u, []);
        for (const e of graph.edges) {
            if (e.from !== e.to)
                adjOut.get(e.from)?.push(e.to);
        }
        const { matchL, matchR } = kuhnBipartiteMatching(graph.vertices, graph.vertices, adjOut);
        dagPathCover = [];
        for (const u of graph.vertices) {
            if (!matchR.has(u)) {
                const chain = [];
                let cur = u;
                while (cur !== undefined) {
                    chain.push(cur);
                    cur = matchL.get(cur);
                }
                dagPathCover.push(chain);
            }
        }
    }
    return {
        minimumVertexCover,
        maximumIndependentSet,
        maximumClique,
        cliqueNumber: maximumClique.length,
        hasEdgeCover,
        minimumEdgeCover,
        dagPathCover,
    };
}
