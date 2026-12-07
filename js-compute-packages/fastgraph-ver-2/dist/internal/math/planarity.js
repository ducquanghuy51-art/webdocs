/**
 * Find all bridge (cut-edge) edges in the undirected view of a graph using Tarjan's algorithm.
 * Self-loops are never bridges, and parallel edges between the same pair of vertices are never bridges.
 */
export function findUndirectedBridges(vertices, edges) {
    const adj = new Map();
    for (const v of vertices)
        adj.set(v, []);
    const pairCount = new Map();
    for (let i = 0; i < edges.length; i += 1) {
        const e = edges[i];
        if (e.from === e.to)
            continue;
        const pk = e.from < e.to ? `${e.from}\0${e.to}` : `${e.to}\0${e.from}`;
        pairCount.set(pk, (pairCount.get(pk) ?? 0) + 1);
        adj.get(e.from)?.push({ to: e.to, edgeIdx: i, pairKey: pk });
        adj.get(e.to)?.push({ to: e.from, edgeIdx: i, pairKey: pk });
    }
    const tin = new Map();
    const low = new Map();
    const bridgeIndices = new Set();
    let timer = 0;
    const dfs = (u, parentEdgeIdx) => {
        const t = timer++;
        tin.set(u, t);
        low.set(u, t);
        for (const item of adj.get(u) ?? []) {
            if (item.edgeIdx === parentEdgeIdx)
                continue;
            if (tin.has(item.to)) {
                const curLow = low.get(u);
                const toTin = tin.get(item.to);
                if (toTin < curLow)
                    low.set(u, toTin);
            }
            else {
                dfs(item.to, item.edgeIdx);
                const curLow = low.get(u);
                const childLow = low.get(item.to);
                if (childLow < curLow)
                    low.set(u, childLow);
                if (childLow > tin.get(u) && (pairCount.get(item.pairKey) ?? 0) === 1) {
                    bridgeIndices.add(item.edgeIdx);
                }
            }
        }
    };
    for (const v of vertices) {
        if (!tin.has(v)) {
            dfs(v, -1);
        }
    }
    return edges.filter((_, idx) => bridgeIndices.has(idx));
}
/**
 * Extract biconnected components (blocks) of a simple undirected graph.
 * Each block is represented as a list of simple edges.
 */
function extractBiconnectedBlocks(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i += 1) {
        const { u, v } = edges[i];
        adj[u].push({ to: v, edgeIdx: i });
        adj[v].push({ to: u, edgeIdx: i });
    }
    const tin = new Int32Array(n).fill(-1);
    const low = new Int32Array(n).fill(-1);
    const edgeStack = [];
    const blocks = [];
    let timer = 0;
    const dfs = (u, parentEdge) => {
        tin[u] = timer;
        low[u] = timer;
        timer += 1;
        for (const { to, edgeIdx } of adj[u]) {
            if (edgeIdx === parentEdge)
                continue;
            if (tin[to] !== -1) {
                if (tin[to] < low[u]) {
                    low[u] = tin[to];
                }
                if (tin[to] < tin[u]) {
                    edgeStack.push(edgeIdx);
                }
            }
            else {
                edgeStack.push(edgeIdx);
                dfs(to, edgeIdx);
                if (low[to] < low[u]) {
                    low[u] = low[to];
                }
                if (low[to] >= tin[u]) {
                    const block = [];
                    while (edgeStack.length > 0) {
                        const top = edgeStack.pop();
                        block.push(edges[top]);
                        if (top === edgeIdx)
                            break;
                    }
                    blocks.push(block);
                }
            }
        }
    };
    for (let i = 0; i < n; i += 1) {
        if (tin[i] === -1) {
            dfs(i, -1);
        }
    }
    return blocks;
}
/** Find any simple cycle in a 2-connected block (with >= 3 edges) using DFS back-edge. */
function findInitialCycle(n, adj) {
    const state = new Uint8Array(n);
    const parent = new Int32Array(n).fill(-1);
    let found = [];
    const dfs = (u) => {
        state[u] = 1;
        for (const v of adj[u]) {
            if (v === parent[u])
                continue;
            if (state[v] === 1) {
                const cycle = [];
                let cur = u;
                while (cur !== v && cur !== -1) {
                    cycle.push(cur);
                    cur = parent[cur];
                }
                cycle.push(v);
                found = cycle;
                return true;
            }
            if (state[v] === 0) {
                parent[v] = u;
                if (dfs(v))
                    return true;
            }
        }
        state[u] = 2;
        return false;
    };
    for (let i = 0; i < n; i += 1) {
        if (state[i] === 0 && adj[i].length > 0) {
            if (dfs(i))
                return found;
        }
    }
    return [];
}
/**
 * Exact planarity test for a single 2-connected component using Demoucron's algorithm,
 * also returning the 2 incident faces for every edge when planar.
 */
function embedBlockDemoucron(blockEdges) {
    const edgeFaces = new Map();
    const ek = (a, b) => (a < b ? `${a}:${b}` : `${b}:${a}`);
    if (blockEdges.length <= 2) {
        for (const e of blockEdges) {
            edgeFaces.set(ek(e.u, e.v), [0, 0]);
        }
        return { planar: true, edgeFaces, faceCount: 1 };
    }
    const vertexMap = new Map();
    const revMap = [];
    const getLocal = (v) => {
        let idx = vertexMap.get(v);
        if (idx === undefined) {
            idx = vertexMap.size;
            vertexMap.set(v, idx);
            revMap.push(v);
        }
        return idx;
    };
    const localEdges = blockEdges.map((e) => ({
        u: getLocal(e.u),
        v: getLocal(e.v),
    }));
    const n = vertexMap.size;
    const m = localEdges.length;
    if (m > 3 * n - 6 && n >= 3) {
        return { planar: false, edgeFaces, faceCount: 0 };
    }
    const adj = Array.from({ length: n }, () => []);
    for (const { u, v } of localEdges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const cycle = findInitialCycle(n, adj);
    if (cycle.length < 3) {
        for (const e of blockEdges) {
            edgeFaces.set(ek(e.u, e.v), [0, 0]);
        }
        return { planar: true, edgeFaces, faceCount: 1 };
    }
    const embeddedEdgeKey = new Set();
    const edgeKey = (a, b) => (a < b ? `${a}:${b}` : `${b}:${a}`);
    const embeddedVertices = new Set(cycle);
    const localEdgeFaces = new Map();
    for (let i = 0; i < cycle.length; i += 1) {
        const a = cycle[i];
        const b = cycle[(i + 1) % cycle.length];
        const k = edgeKey(a, b);
        embeddedEdgeKey.add(k);
        localEdgeFaces.set(k, [0, 1]);
    }
    const faces = [[...cycle], [...cycle].reverse()];
    while (embeddedEdgeKey.size < m) {
        const unembedded = localEdges.filter((e) => !embeddedEdgeKey.has(edgeKey(e.u, e.v)));
        if (unembedded.length === 0)
            break;
        const fragAdj = new Map();
        for (const e of unembedded) {
            if (!fragAdj.has(e.u))
                fragAdj.set(e.u, []);
            if (!fragAdj.has(e.v))
                fragAdj.set(e.v, []);
            fragAdj.get(e.u).push({ to: e.v, edge: e });
            fragAdj.get(e.v).push({ to: e.u, edge: e });
        }
        const visitedFragEdges = new Set();
        const fragments = [];
        for (const e of unembedded) {
            const k = edgeKey(e.u, e.v);
            if (visitedFragEdges.has(k))
                continue;
            const fragEdges = [];
            const attachSet = new Set();
            const queue = [];
            visitedFragEdges.add(k);
            fragEdges.push(e);
            if (embeddedVertices.has(e.u))
                attachSet.add(e.u);
            else
                queue.push(e.u);
            if (embeddedVertices.has(e.v))
                attachSet.add(e.v);
            else
                queue.push(e.v);
            const visitedNonEmb = new Set(queue);
            let qHead = 0;
            while (qHead < queue.length) {
                const cur = queue[qHead++];
                for (const item of fragAdj.get(cur) ?? []) {
                    const ik = edgeKey(item.edge.u, item.edge.v);
                    if (!visitedFragEdges.has(ik)) {
                        visitedFragEdges.add(ik);
                        fragEdges.push(item.edge);
                    }
                    if (embeddedVertices.has(item.to)) {
                        attachSet.add(item.to);
                    }
                    else if (!visitedNonEmb.has(item.to)) {
                        visitedNonEmb.add(item.to);
                        queue.push(item.to);
                    }
                }
            }
            fragments.push({ edges: fragEdges, attachments: [...attachSet] });
        }
        const faceSets = faces.map((f) => (f ? new Set(f) : null));
        let chosenIdx = -1;
        let chosenValidFaces = [];
        for (let i = 0; i < fragments.length; i += 1) {
            const att = fragments[i].attachments;
            const valid = [];
            for (let fi = 0; fi < faceSets.length; fi += 1) {
                const fs = faceSets[fi];
                if (fs && att.every((a) => fs.has(a))) {
                    valid.push(fi);
                }
            }
            if (valid.length === 0) {
                return { planar: false, edgeFaces, faceCount: 0 };
            }
            if (valid.length === 1) {
                chosenIdx = i;
                chosenValidFaces = valid;
                break;
            }
            if (chosenIdx === -1) {
                chosenIdx = i;
                chosenValidFaces = valid;
            }
        }
        const frag = fragments[chosenIdx];
        const targetFaceIdx = chosenValidFaces[0];
        const targetFace = faces[targetFaceIdx];
        const aStart = frag.attachments[0];
        const targetAttSet = new Set(frag.attachments);
        targetAttSet.delete(aStart);
        const localFragAdj = new Map();
        for (const e of frag.edges) {
            if (!localFragAdj.has(e.u))
                localFragAdj.set(e.u, []);
            if (!localFragAdj.has(e.v))
                localFragAdj.set(e.v, []);
            localFragAdj.get(e.u).push(e.v);
            localFragAdj.get(e.v).push(e.u);
        }
        const bfsParent = new Map([[aStart, null]]);
        const bfsQ = [aStart];
        let endAtt = null;
        let bfsHead = 0;
        while (bfsHead < bfsQ.length && endAtt === null) {
            const cur = bfsQ[bfsHead++];
            for (const nxt of localFragAdj.get(cur) ?? []) {
                if (cur === aStart && targetAttSet.has(nxt)) {
                    bfsParent.set(nxt, cur);
                    endAtt = nxt;
                    break;
                }
                if (embeddedVertices.has(nxt)) {
                    if (targetAttSet.has(nxt)) {
                        bfsParent.set(nxt, cur);
                        endAtt = nxt;
                        break;
                    }
                    continue;
                }
                if (!bfsParent.has(nxt)) {
                    bfsParent.set(nxt, cur);
                    bfsQ.push(nxt);
                }
            }
        }
        if (endAtt === null) {
            return { planar: false, edgeFaces, faceCount: 0 };
        }
        const path = [];
        let pCur = endAtt;
        while (pCur !== null) {
            path.push(pCur);
            pCur = bfsParent.get(pCur) ?? null;
        }
        path.reverse();
        const idx1 = targetFace.indexOf(aStart);
        const idx2 = targetFace.indexOf(endAtt);
        const len = targetFace.length;
        const arc1 = [];
        for (let pos = idx1;; pos = (pos + 1) % len) {
            arc1.push(targetFace[pos]);
            if (pos === idx2)
                break;
        }
        const face1 = [...arc1, ...path.slice(1, -1).reverse()];
        const arc2 = [];
        for (let pos = idx2;; pos = (pos + 1) % len) {
            arc2.push(targetFace[pos]);
            if (pos === idx1)
                break;
        }
        const face2 = [...arc2, ...path.slice(1, -1)];
        const f1Idx = faces.length;
        const f2Idx = faces.length + 1;
        faces[targetFaceIdx] = null;
        faces.push(face1, face2);
        // Update face assignments for arc1 and arc2 edges
        for (let i = 0; i < arc1.length - 1; i += 1) {
            const k = edgeKey(arc1[i], arc1[i + 1]);
            const pair = localEdgeFaces.get(k);
            if (pair) {
                if (pair[0] === targetFaceIdx)
                    pair[0] = f1Idx;
                else if (pair[1] === targetFaceIdx)
                    pair[1] = f1Idx;
            }
        }
        for (let i = 0; i < arc2.length - 1; i += 1) {
            const k = edgeKey(arc2[i], arc2[i + 1]);
            const pair = localEdgeFaces.get(k);
            if (pair) {
                if (pair[0] === targetFaceIdx)
                    pair[0] = f2Idx;
                else if (pair[1] === targetFaceIdx)
                    pair[1] = f2Idx;
            }
        }
        // New edges along path separate f1Idx and f2Idx
        for (let i = 0; i < path.length - 1; i += 1) {
            const k = edgeKey(path[i], path[i + 1]);
            embeddedEdgeKey.add(k);
            embeddedVertices.add(path[i]);
            localEdgeFaces.set(k, [f1Idx, f2Idx]);
        }
        embeddedVertices.add(path[path.length - 1]);
    }
    // Re-index active faces to 0..F-1
    const activeFaces = new Map();
    for (let i = 0; i < faces.length; i += 1) {
        if (faces[i] !== null) {
            activeFaces.set(i, activeFaces.size);
        }
    }
    for (const [lk, [fa, fb]] of localEdgeFaces.entries()) {
        const [sa, sb] = lk.split(':').map(Number);
        const ga = revMap[sa];
        const gb = revMap[sb];
        edgeFaces.set(ek(ga, gb), [activeFaces.get(fa), activeFaces.get(fb)]);
    }
    return { planar: true, edgeFaces, faceCount: activeFaces.size };
}
function isBlockPlanar(blockEdges) {
    return embedBlockDemoucron(blockEdges).planar;
}
/**
 * Compute the dual graph G* of a planar graph: faces become vertices (f1..fF),
 * and each edge becomes a dual edge connecting the two faces it separates.
 */
export function computePlanarDual(vertices, edges) {
    const n = vertices.length;
    if (n === 0) {
        return { planar: true, dualVertices: [], dualEdges: [] };
    }
    const vIdx = new Map();
    vertices.forEach((v, idx) => vIdx.set(v, idx));
    const seen = new Set();
    const simpleEdges = [];
    for (const e of edges) {
        if (e.from === e.to)
            continue;
        const u = vIdx.get(e.from);
        const v = vIdx.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        const key = u < v ? `${u}:${v}` : `${v}:${u}`;
        if (!seen.has(key)) {
            seen.add(key);
            simpleEdges.push({ u, v });
        }
    }
    const blocks = extractBiconnectedBlocks(n, simpleEdges);
    const globalEdgeFaces = new Map();
    const dualVertices = ['f1'];
    let nextFaceNum = 2;
    for (const block of blocks) {
        const emb = embedBlockDemoucron(block);
        if (!emb.planar) {
            return { planar: false, dualVertices: [], dualEdges: [] };
        }
        // Map local face 0 -> global outer face 'f1', and other local faces -> new face IDs
        const localToGlobal = new Map([[0, 'f1']]);
        for (let f = 1; f < emb.faceCount; f += 1) {
            const fId = `f${nextFaceNum++}`;
            dualVertices.push(fId);
            localToGlobal.set(f, fId);
        }
        for (const [k, [fa, fb]] of emb.edgeFaces.entries()) {
            globalEdgeFaces.set(k, [localToGlobal.get(fa), localToGlobal.get(fb)]);
        }
    }
    const dualEdges = [];
    for (const e of edges) {
        if (e.from === e.to) {
            dualEdges.push({ from: 'f1', to: 'f1', weight: e.weight });
            continue;
        }
        const u = vIdx.get(e.from);
        const v = vIdx.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        const key = u < v ? `${u}:${v}` : `${v}:${u}`;
        const pair = globalEdgeFaces.get(key) ?? ['f1', 'f1'];
        dualEdges.push({ from: pair[0], to: pair[1], weight: e.weight });
    }
    return { planar: true, dualVertices, dualEdges };
}
/**
 * Check whether a graph is planar (ignoring self-loops and parallel edges)
 * and compute the Euler face count F = E_simple - V + C + 1 when planar.
 */
export function checkGraphPlanarity(vertices, edges, componentCount) {
    const n = vertices.length;
    if (n === 0) {
        return { isPlanar: true, faceCount: 1 };
    }
    const vIdx = new Map();
    vertices.forEach((v, idx) => vIdx.set(v, idx));
    const seen = new Set();
    const simpleEdges = [];
    for (const e of edges) {
        if (e.from === e.to)
            continue;
        const u = vIdx.get(e.from);
        const v = vIdx.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        const key = u < v ? `${u}:${v}` : `${v}:${u}`;
        if (!seen.has(key)) {
            seen.add(key);
            simpleEdges.push({ u, v });
        }
    }
    const blocks = extractBiconnectedBlocks(n, simpleEdges);
    for (const block of blocks) {
        if (!isBlockPlanar(block)) {
            return { isPlanar: false, faceCount: null };
        }
    }
    const faceCount = simpleEdges.length - n + componentCount + 1;
    return { isPlanar: true, faceCount };
}
