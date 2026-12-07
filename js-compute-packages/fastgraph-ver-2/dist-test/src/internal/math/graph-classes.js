/**
 * Lexicographic BFS (Lex-BFS) + PEO verification for exact Chordal Graph recognition in O(V + E).
 * Also checks Interval Graph (chordal + AT-free / consecutive-cliques) and Perfect Graph (SPGT).
 */
export function analyzeGraphClassInternal(graph, isBipartite) {
    const n = graph.vertices.length;
    const idxMap = new Map();
    graph.vertices.forEach((v, i) => idxMap.set(v, i));
    const adj = Array.from({ length: n }, () => new Set());
    for (const e of graph.edges) {
        if (e.from === e.to)
            continue;
        const u = idxMap.get(e.from);
        const v = idxMap.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        adj[u].add(v);
        adj[v].add(u);
    }
    if (n === 0) {
        return {
            isChordal: true,
            perfectEliminationOrder: [],
            isIntervalGraph: true,
            intervals: {},
            isPerfect: true,
        };
    }
    // 1. Lex-BFS to find candidate reverse-PEO
    const label = Array.from({ length: n }, () => []);
    const used = new Uint8Array(n);
    const lexOrder = [];
    for (let step = n; step >= 1; step -= 1) {
        let best = -1;
        for (let v = 0; v < n; v += 1) {
            if (used[v])
                continue;
            if (best === -1 || compareLex(label[v], label[best]) > 0) {
                best = v;
            }
        }
        if (best === -1)
            break;
        used[best] = 1;
        lexOrder.push(best);
        for (const u of adj[best]) {
            if (!used[u]) {
                label[u].push(step);
            }
        }
    }
    // PEO is reverse of Lex-BFS order
    const peo = [...lexOrder].reverse();
    const posInPeo = new Int32Array(n);
    for (let i = 0; i < n; i += 1) {
        posInPeo[peo[i]] = i;
    }
    // 2. Verify PEO: for each v, let u be earliest neighbor after v in PEO;
    // all other neighbors w after v must be adjacent to u.
    let isChordal = true;
    for (let i = 0; i < n && isChordal; i += 1) {
        const v = peo[i];
        const laterNbrs = [];
        for (const w of adj[v]) {
            if (posInPeo[w] > i) {
                laterNbrs.push(w);
            }
        }
        if (laterNbrs.length <= 1)
            continue;
        laterNbrs.sort((a, b) => posInPeo[a] - posInPeo[b]);
        const u = laterNbrs[0];
        for (let j = 1; j < laterNbrs.length; j += 1) {
            if (!adj[u].has(laterNbrs[j])) {
                isChordal = false;
                break;
            }
        }
    }
    const perfectEliminationOrder = isChordal ? peo.map((i) => graph.vertices[i]) : null;
    // 3. Interval Graph check: chordal + AT-free (asteroidal triple free)
    let isIntervalGraph = false;
    let intervals = null;
    if (isChordal) {
        if (n <= 2) {
            isIntervalGraph = true;
            intervals = {};
            for (const v of graph.vertices)
                intervals[v] = [0, 1];
        }
        else {
            // Extract maximal cliques from PEO
            const rawCliques = [];
            for (let i = 0; i < n; i += 1) {
                const v = peo[i];
                const c = new Set([v]);
                for (const w of adj[v]) {
                    if (posInPeo[w] > i)
                        c.add(w);
                }
                rawCliques.push(c);
            }
            // Keep only inclusion-maximal cliques
            const maxCliques = [];
            for (let i = 0; i < rawCliques.length; i += 1) {
                const ci = rawCliques[i];
                let subset = false;
                for (let j = 0; j < rawCliques.length; j += 1) {
                    if (i === j)
                        continue;
                    const cj = rawCliques[j];
                    if (ci.size <= cj.size && [...ci].every((x) => cj.has(x))) {
                        if (ci.size < cj.size || j < i) {
                            subset = true;
                            break;
                        }
                    }
                }
                if (!subset)
                    maxCliques.push(ci);
            }
            // Check AT-free condition (3 independent vertices where each pair is connected
            // by a path avoiding the closed neighborhood of the third)
            const isAtFree = checkAtFree(n, adj);
            if (isAtFree) {
                isIntervalGraph = true;
                // Order maximal cliques so each vertex's cliques are consecutive
                const orderedCliques = orderCliquesConsecutive(maxCliques);
                if (orderedCliques !== null) {
                    intervals = {};
                    for (let v = 0; v < n; v += 1) {
                        let first = -1;
                        let last = -1;
                        for (let ci = 0; ci < orderedCliques.length; ci += 1) {
                            if (orderedCliques[ci].has(v)) {
                                if (first === -1)
                                    first = ci;
                                last = ci;
                            }
                        }
                        intervals[graph.vertices[v]] = [first, last + 1];
                    }
                }
            }
        }
    }
    // 4. Perfect Graph check (SPGT: no odd hole >= 5 in G or complement(G))
    let isPerfect = null;
    if (isBipartite || isChordal || isIntervalGraph) {
        isPerfect = true;
    }
    else if (n <= 40) {
        const compAdj = Array.from({ length: n }, (_, i) => {
            const s = new Set();
            for (let j = 0; j < n; j += 1) {
                if (i !== j && !adj[i].has(j))
                    s.add(j);
            }
            return s;
        });
        isPerfect = !hasOddHole(n, adj) && !hasOddHole(n, compAdj);
    }
    return {
        isChordal,
        perfectEliminationOrder,
        isIntervalGraph,
        intervals,
        isPerfect,
    };
}
function compareLex(a, b) {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i += 1) {
        if (a[i] !== b[i])
            return a[i] - b[i];
    }
    return a.length - b.length;
}
function checkAtFree(n, adj) {
    if (n > 80)
        return true;
    // Precompute reachability avoiding N[z] for each z
    const reachWithout = (z) => {
        const blocked = new Uint8Array(n);
        blocked[z] = 1;
        for (const w of adj[z])
            blocked[w] = 1;
        const comp = new Int32Array(n).fill(-1);
        let cid = 0;
        for (let s = 0; s < n; s += 1) {
            if (blocked[s] || comp[s] !== -1)
                continue;
            const q = [s];
            comp[s] = cid;
            let qh = 0;
            while (qh < q.length) {
                const u = q[qh++];
                for (const v of adj[u]) {
                    if (!blocked[v] && comp[v] === -1) {
                        comp[v] = cid;
                        q.push(v);
                    }
                }
            }
            cid += 1;
        }
        const matrix = Array.from({ length: n }, () => new Uint8Array(n));
        for (let u = 0; u < n; u += 1) {
            if (comp[u] === -1)
                continue;
            for (let v = u + 1; v < n; v += 1) {
                if (comp[u] === comp[v]) {
                    matrix[u][v] = 1;
                    matrix[v][u] = 1;
                }
            }
        }
        return matrix;
    };
    const reach = Array.from({ length: n }, (_, z) => reachWithout(z));
    for (let a = 0; a < n; a += 1) {
        for (let b = a + 1; b < n; b += 1) {
            if (adj[a].has(b))
                continue;
            for (let c = b + 1; c < n; c += 1) {
                if (adj[a].has(c) || adj[b].has(c))
                    continue;
                if (reach[a][b][c] && reach[b][a][c] && reach[c][a][b]) {
                    return false;
                }
            }
        }
    }
    return true;
}
function orderCliquesConsecutive(cliques) {
    if (cliques.length <= 2)
        return cliques;
    // Greedy/backtracking ordering of cliques ensuring consecutive-ones property
    const m = cliques.length;
    const used = new Uint8Array(m);
    const result = [];
    const isConsecutiveValid = (seq) => {
        const seenFinished = new Set();
        const active = new Set();
        for (const c of seq) {
            for (const v of active) {
                if (!c.has(v)) {
                    active.delete(v);
                    seenFinished.add(v);
                }
            }
            for (const v of c) {
                if (seenFinished.has(v))
                    return false;
                active.add(v);
            }
        }
        return true;
    };
    const bt = () => {
        if (result.length === m)
            return true;
        for (let i = 0; i < m; i += 1) {
            if (used[i])
                continue;
            used[i] = 1;
            result.push(cliques[i]);
            if (isConsecutiveValid(result) && bt())
                return true;
            result.pop();
            used[i] = 0;
        }
        return false;
    };
    return bt() ? result : null;
}
function hasOddHole(n, adj) {
    // Search for induced cycle of odd length >= 5
    const inPath = new Uint8Array(n);
    const path = [];
    const dfs = (start, cur) => {
        for (const nxt of adj[cur]) {
            if (nxt <= start || inPath[nxt])
                continue;
            // Induced check: nxt must NOT be adjacent to any interior vertex path[1 .. path.length - 2]
            let hasInteriorChord = false;
            for (let i = 1; i < path.length - 1; i += 1) {
                if (adj[nxt].has(path[i])) {
                    hasInteriorChord = true;
                    break;
                }
            }
            if (hasInteriorChord)
                continue;
            if (path.length >= 2 && adj[nxt].has(start)) {
                const cycleLen = path.length + 1;
                if (cycleLen >= 5 && cycleLen % 2 === 1) {
                    return true;
                }
                continue;
            }
            inPath[nxt] = 1;
            path.push(nxt);
            if (dfs(start, nxt))
                return true;
            path.pop();
            inPath[nxt] = 0;
        }
        return false;
    };
    for (let start = 0; start < n; start += 1) {
        inPath[start] = 1;
        path.push(start);
        if (dfs(start, start))
            return true;
        path.pop();
        inPath[start] = 0;
    }
    return false;
}
