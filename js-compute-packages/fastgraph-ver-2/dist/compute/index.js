import { FastGraphError, FASTGRAPH_ERROR_CODES } from '../errors/index.js';
import { computeGraphicMatroid, edmondsBlossomMatching, solveLowerBoundFlowInternal, solveMinCostMaxFlowInternal, } from '../internal/math/advanced-flow.js';
import { classifyDfsEdges, decomposeScc, decomposeUndirectedConnectivity, } from '../internal/math/connectivity.js';
import { hungarianBipartiteMatching, solveGraphCoverInternal, } from '../internal/math/covering.js';
import { buildBlockCutTree, buildCentroidTree, buildDominatorTree, buildGomoryHuTree, buildHld, buildTreewidthDecomposition, buildVirtualTree, edmondsArborescence, } from '../internal/math/decompositions.js';
import { analyzeGraphClassInternal } from '../internal/math/graph-classes.js';
import { checkGraphPlanarity, findUndirectedBridges } from '../internal/math/planarity.js';
import { computeCheegerConstant, solveIsomorphismInternal, symmetricEigenvalues, } from '../internal/math/spectral.js';
import { DisjointSet, MinHeap, computeDeterminant, createGraph, transformGraph } from '../core/graph.js';
import { ratNormalize } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateEntityKind, validateFinite, } from '../internal/validation/index.js';
function getUndirectedNeighbors(graph) {
    const adj = new Map();
    for (const v of graph.vertices)
        adj.set(v, []);
    for (const e of graph.edges) {
        adj.get(e.from)?.push(e.to);
        if (e.from !== e.to)
            adj.get(e.to)?.push(e.from);
    }
    return adj;
}
function getDirectedNeighbors(graph) {
    const adj = new Map();
    for (const v of graph.vertices)
        adj.set(v, []);
    for (const e of graph.edges) {
        adj.get(e.from)?.push(e);
        if (!e.directed && e.from !== e.to) {
            adj.get(e.to)?.push({ ...e, from: e.to, to: e.from });
        }
    }
    return adj;
}
function gcdInt(a, b) {
    let x = Math.abs(Math.trunc(a));
    let y = Math.abs(Math.trunc(b));
    while (y !== 0) {
        const t = x % y;
        x = y;
        y = t;
    }
    return x;
}
function findBipartition(graph) {
    const adj = getUndirectedNeighbors(graph);
    const side = new Map();
    const left = [];
    const right = [];
    for (const start of graph.vertices) {
        if (side.has(start))
            continue;
        side.set(start, 0);
        left.push(start);
        const queue = [start];
        let head = 0;
        while (head < queue.length) {
            const u = queue[head++];
            const su = side.get(u);
            const neighbors = adj.get(u) ?? [];
            for (const v of neighbors) {
                if (v === u)
                    return null; // self-loop is not bipartite
                const sv = side.get(v);
                if (sv === undefined) {
                    const nextSide = (su === 0 ? 1 : 0);
                    side.set(v, nextSide);
                    if (nextSide === 0)
                        left.push(v);
                    else
                        right.push(v);
                    queue.push(v);
                }
                else if (sv === su) {
                    return null;
                }
            }
        }
    }
    return [left, right];
}
/* ============================================================================
 * 1. analyzeGraph
 * ========================================================================== */
export function analyzeGraph(graph) {
    validateEntityKind(graph, ['graph'], 'analyzeGraph');
    const n = graph.vertices.length;
    const m = graph.edges.length;
    const degrees = {};
    const inDegrees = {};
    const outDegrees = {};
    for (const v of graph.vertices) {
        degrees[v] = 0;
        inDegrees[v] = 0;
        outDegrees[v] = 0;
    }
    for (const e of graph.edges) {
        outDegrees[e.from] = (outDegrees[e.from] ?? 0) + 1;
        inDegrees[e.to] = (inDegrees[e.to] ?? 0) + 1;
        if (e.directed) {
            degrees[e.from] = (degrees[e.from] ?? 0) + 1;
            degrees[e.to] = (degrees[e.to] ?? 0) + 1;
        }
        else {
            degrees[e.from] = (degrees[e.from] ?? 0) + 1;
            if (e.from !== e.to) {
                degrees[e.to] = (degrees[e.to] ?? 0) + 1;
            }
            else {
                degrees[e.from] = (degrees[e.from] ?? 0) + 1;
            }
        }
    }
    const degValues = graph.vertices.map((v) => degrees[v] ?? 0);
    const degreeSequence = [...degValues].sort((a, b) => b - a);
    const minDegree = n === 0 ? 0 : Math.min(...degValues);
    const maxDegree = n === 0 ? 0 : Math.max(...degValues);
    const sumDeg = degValues.reduce((acc, d) => acc + d, 0);
    const averageDegree = n === 0 ? 0 : sumDeg / n;
    const maxPossibleEdges = n <= 1 ? 0 : graph.directed ? n * (n - 1) : (n * (n - 1)) / 2;
    const density = maxPossibleEdges === 0 ? 0 : m / maxPossibleEdges;
    // Connected components (weakly connected for directed)
    const dsu = new DisjointSet(graph.vertices);
    for (const e of graph.edges) {
        dsu.union(e.from, e.to);
    }
    const components = dsu.groups();
    const componentCount = components.length;
    const isConnected = n <= 1 ? true : componentCount === 1;
    const hasSelfLoop = graph.edges.some((e) => e.from === e.to);
    const isForest = !graph.directed && !hasSelfLoop && m === n - componentCount;
    const isTree = isForest && isConnected && n >= 1;
    const bipartition = findBipartition(graph);
    const isBipartite = bipartition !== null;
    // Cycle detection & shortest cycle (girth) on undirected view
    let hasCycle = hasSelfLoop;
    let girth = hasSelfLoop ? 1 : null;
    const adj = getUndirectedNeighbors(graph);
    if (!hasCycle) {
        if (!graph.directed) {
            hasCycle = m > n - componentCount;
        }
        else {
            // Directed cycle detection via 3-color DFS
            const color = new Map();
            const dirAdj = getDirectedNeighbors(graph);
            const dfs = (u) => {
                color.set(u, 1);
                for (const e of dirAdj.get(u) ?? []) {
                    const c = color.get(e.to) ?? 0;
                    if (c === 1)
                        return true;
                    if (c === 0 && dfs(e.to))
                        return true;
                }
                color.set(u, 2);
                return false;
            };
            for (const v of graph.vertices) {
                if ((color.get(v) ?? 0) === 0 && dfs(v)) {
                    hasCycle = true;
                    break;
                }
            }
        }
    }
    // BFS girth for undirected graphs when n <= 300
    if (!graph.directed && hasCycle && girth === null && n <= 300) {
        let best = Infinity;
        for (const start of graph.vertices) {
            const dist = new Map([[start, 0]]);
            const parent = new Map([[start, null]]);
            const q = [start];
            let head = 0;
            while (head < q.length) {
                const u = q[head++];
                const du = dist.get(u);
                for (const v of adj.get(u) ?? []) {
                    if (!dist.has(v)) {
                        dist.set(v, du + 1);
                        parent.set(v, u);
                        q.push(v);
                    }
                    else if (parent.get(u) !== v) {
                        const cycleLen = du + dist.get(v) + 1;
                        if (cycleLen < best)
                            best = cycleLen;
                    }
                }
            }
        }
        if (Number.isFinite(best))
            girth = best;
    }
    // Diameter & Radius for connected graphs (unweighted BFS eccentricity)
    let diameter = null;
    let radius = null;
    if (isConnected && n > 0 && n <= 300) {
        const dirAdj = getDirectedNeighbors(graph);
        let maxEcc = 0;
        let minEcc = Infinity;
        let reachableAll = true;
        for (const start of graph.vertices) {
            const dist = new Map([[start, 0]]);
            const q = [start];
            let head = 0;
            while (head < q.length) {
                const u = q[head++];
                const du = dist.get(u);
                for (const e of dirAdj.get(u) ?? []) {
                    if (!dist.has(e.to)) {
                        dist.set(e.to, du + 1);
                        q.push(e.to);
                    }
                }
            }
            if (dist.size < n) {
                reachableAll = false;
                break;
            }
            let ecc = 0;
            for (const d of dist.values()) {
                if (d > ecc)
                    ecc = d;
            }
            if (ecc > maxEcc)
                maxEcc = ecc;
            if (ecc < minEcc)
                minEcc = ecc;
        }
        if (reachableAll) {
            diameter = maxEcc;
            radius = minEcc;
        }
    }
    const selfLoopVerticesSet = new Set();
    let selfLoopCount = 0;
    let parallelEdgeCount = 0;
    const seenPairs = new Set();
    for (const e of graph.edges) {
        if (e.from === e.to) {
            selfLoopCount += 1;
            selfLoopVerticesSet.add(e.from);
        }
        else {
            const key = graph.directed
                ? `${e.from}\0${e.to}`
                : e.from < e.to
                    ? `${e.from}\0${e.to}`
                    : `${e.to}\0${e.from}`;
            if (seenPairs.has(key)) {
                parallelEdgeCount += 1;
            }
            else {
                seenPairs.add(key);
            }
        }
    }
    const selfLoopVertices = [...selfLoopVerticesSet];
    const isSimple = selfLoopCount === 0 && parallelEdgeCount === 0;
    const evenDegreeVertices = graph.vertices.filter((v) => (degrees[v] ?? 0) % 2 === 0);
    const oddDegreeVertices = graph.vertices.filter((v) => (degrees[v] ?? 0) % 2 !== 0);
    const isolatedVertices = graph.vertices.filter((v) => (degrees[v] ?? 0) === 0);
    const leafVertices = graph.vertices.filter((v) => (degrees[v] ?? 0) === 1);
    const bridges = findUndirectedBridges(graph.vertices, graph.edges);
    const { isPlanar, faceCount } = checkGraphPlanarity(graph.vertices, graph.edges, componentCount);
    const isDag = graph.directed && !hasCycle;
    const isRegular = n === 0 || minDegree === maxDegree;
    const regularityDegree = isRegular ? minDegree : null;
    return deepFreeze({
        kind: 'graph-analysis',
        graphId: graph.id,
        vertexCount: n,
        edgeCount: m,
        directed: graph.directed,
        weighted: graph.weighted,
        degrees,
        inDegrees,
        outDegrees,
        degreeSequence,
        minDegree,
        maxDegree,
        averageDegree,
        density,
        components,
        componentCount,
        isConnected,
        isTree,
        isForest,
        isBipartite,
        bipartition,
        hasCycle,
        girth,
        diameter,
        radius,
        isSimple,
        selfLoopCount,
        selfLoopVertices,
        parallelEdgeCount,
        evenDegreeVertices,
        oddDegreeVertices,
        isolatedVertices,
        leafVertices,
        bridges,
        isPlanar,
        faceCount,
        isDag,
        isRegular,
        regularityDegree,
    });
}
/* ============================================================================
 * 1c. analyzeDag (Topological Sort & Longest Path on DAG)
 * ========================================================================== */
export function analyzeDag(graph) {
    validateEntityKind(graph, ['graph'], 'analyzeDag');
    const n = graph.vertices.length;
    const inDeg = new Map();
    const outDeg = new Map();
    const dirAdj = new Map();
    for (const v of graph.vertices) {
        inDeg.set(v, 0);
        outDeg.set(v, 0);
        dirAdj.set(v, []);
    }
    for (const e of graph.edges) {
        dirAdj.get(e.from)?.push(e.to);
        inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
        outDeg.set(e.from, (outDeg.get(e.from) ?? 0) + 1);
        if (!e.directed && e.from !== e.to) {
            dirAdj.get(e.to)?.push(e.from);
            inDeg.set(e.from, (inDeg.get(e.from) ?? 0) + 1);
            outDeg.set(e.to, (outDeg.get(e.to) ?? 0) + 1);
        }
    }
    const sources = graph.vertices.filter((v) => (inDeg.get(v) ?? 0) === 0);
    const sinks = graph.vertices.filter((v) => (outDeg.get(v) ?? 0) === 0);
    const q = [...sources];
    const topo = [];
    let head = 0;
    while (head < q.length) {
        const u = q[head++];
        topo.push(u);
        for (const v of dirAdj.get(u) ?? []) {
            const nextDeg = (inDeg.get(v) ?? 0) - 1;
            inDeg.set(v, nextDeg);
            if (nextDeg === 0) {
                q.push(v);
            }
        }
    }
    const isDag = graph.directed && topo.length === n;
    if (!isDag) {
        return deepFreeze({
            kind: 'dag-analysis',
            graphId: graph.id,
            isDag: false,
            topologicalOrder: [],
            longestPathLength: null,
            longestPath: [],
            sources,
            sinks,
        });
    }
    const dp = new Map();
    const prev = new Map();
    for (const v of graph.vertices) {
        dp.set(v, 0);
        prev.set(v, null);
    }
    let bestEnd = n > 0 ? graph.vertices[0] : null;
    let bestLen = 0;
    for (const u of topo) {
        const du = dp.get(u) ?? 0;
        if (du > bestLen) {
            bestLen = du;
            bestEnd = u;
        }
        for (const v of dirAdj.get(u) ?? []) {
            if (du + 1 > (dp.get(v) ?? 0)) {
                dp.set(v, du + 1);
                prev.set(v, u);
                if (du + 1 > bestLen) {
                    bestLen = du + 1;
                    bestEnd = v;
                }
            }
        }
    }
    const longestPath = [];
    let cur = bestEnd;
    while (cur !== null) {
        longestPath.push(cur);
        cur = prev.get(cur) ?? null;
    }
    longestPath.reverse();
    return deepFreeze({
        kind: 'dag-analysis',
        graphId: graph.id,
        isDag: true,
        topologicalOrder: topo,
        longestPathLength: n === 0 ? null : bestLen,
        longestPath,
        sources,
        sinks,
    });
}
/* ============================================================================
 * 1d. analyzeConnectivity (Articulation, Bridges, BCC, 2-ECC, SCC, DFS Tree)
 * ========================================================================== */
export function analyzeConnectivity(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'analyzeConnectivity');
    assertPlainObject(options, 'analyzeConnectivity');
    rejectUnknownKeys(options, ['start'], 'analyzeConnectivity');
    if (options.start !== undefined && !graph.vertices.includes(options.start)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'analyzeConnectivity', `Start vertex "${options.start}" not found in graph "${graph.id}".`);
    }
    const undir = decomposeUndirectedConnectivity(graph.vertices, graph.edges);
    const scc = decomposeScc(graph.vertices, graph.edges);
    const dfs = classifyDfsEdges(graph, options.start);
    return deepFreeze({
        kind: 'connectivity-analysis',
        graphId: graph.id,
        ...undir,
        ...scc,
        ...dfs,
    });
}
/* ============================================================================
 * 1e. solveTwoSat (Implication Graph + Tarjan SCC)
 * ========================================================================== */
function parseTwoSatLiteral(lit) {
    if (typeof lit === 'string') {
        const t = lit.trim();
        if (t.startsWith('!') || t.startsWith('~') || t.startsWith('¬')) {
            const variable = t.slice(1).trim();
            if (!variable) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveTwoSat', `Invalid literal "${lit}".`);
            }
            return { variable, negated: true };
        }
        if (!t) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveTwoSat', 'Literal cannot be empty.');
        }
        return { variable: t, negated: false };
    }
    assertPlainObject(lit, 'solveTwoSat');
    if (typeof lit.variable !== 'string' || lit.variable.trim() === '') {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveTwoSat', 'Literal "variable" must be a non-empty string.');
    }
    return { variable: lit.variable.trim(), negated: Boolean(lit.negated) };
}
export function solveTwoSat(clauses, options = {}) {
    if (!Array.isArray(clauses)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveTwoSat', 'Clauses must be an array of [literalA, literalB] pairs.');
    }
    assertPlainObject(options, 'solveTwoSat');
    rejectUnknownKeys(options, ['id', 'variables'], 'solveTwoSat');
    const varSet = new Set(options.variables ?? []);
    const parsedClauses = [];
    for (const clause of clauses) {
        if (!Array.isArray(clause) || clause.length !== 2) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveTwoSat', 'Each 2-SAT clause must be a 2-element tuple [litA, litB].');
        }
        const a = parseTwoSatLiteral(clause[0]);
        const b = parseTwoSatLiteral(clause[1]);
        varSet.add(a.variable);
        varSet.add(b.variable);
        parsedClauses.push([a, b]);
    }
    const variables = [...varSet];
    const nodeOf = (v, neg) => (neg ? `not_${v}` : v);
    const vertices = [];
    for (const v of variables) {
        vertices.push(nodeOf(v, false), nodeOf(v, true));
    }
    const edges = [];
    for (const [a, b] of parsedClauses) {
        // (a || b)  <=>  (!a -> b) && (!b -> a)
        edges.push({
            from: nodeOf(a.variable, !a.negated),
            to: nodeOf(b.variable, b.negated),
            directed: true,
        });
        edges.push({
            from: nodeOf(b.variable, !b.negated),
            to: nodeOf(a.variable, a.negated),
            directed: true,
        });
    }
    const graphId = options.id ?? 'two_sat_implication';
    const implicationGraph = createGraph(graphId, {
        directed: true,
        vertices,
        edges,
    });
    const scc = decomposeScc(implicationGraph.vertices, implicationGraph.edges);
    const compIndex = new Map();
    for (let i = 0; i < scc.stronglyConnectedComponents.length; i += 1) {
        for (const node of scc.stronglyConnectedComponents[i]) {
            compIndex.set(node, i);
        }
    }
    const assignment = {};
    let satisfiable = true;
    for (const v of variables) {
        const posIdx = compIndex.get(nodeOf(v, false));
        const negIdx = compIndex.get(nodeOf(v, true));
        if (posIdx === negIdx) {
            satisfiable = false;
            break;
        }
        // SCCs are in topological order; later SCC (higher index) is preferred to be true
        assignment[v] = posIdx > negIdx;
    }
    return deepFreeze({
        kind: 'two-sat-solution',
        satisfiable,
        variables,
        assignment: satisfiable ? assignment : {},
        implicationGraph,
        stronglyConnectedComponents: scc.stronglyConnectedComponents,
    });
}
/* ============================================================================
 * 1b. analyzeTree (Rooted, Binary & k-ary Tree Analysis)
 * ========================================================================== */
export function analyzeTree(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'analyzeTree');
    assertPlainObject(options, 'analyzeTree');
    rejectUnknownKeys(options, ['root', 'arity', 'lcaQueries'], 'analyzeTree');
    const arityChecked = options.arity ?? 2;
    if (!Number.isInteger(arityChecked) || arityChecked < 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeTree', 'Option "arity" must be an integer >= 1.');
    }
    const n = graph.vertices.length;
    if (n === 0) {
        return deepFreeze({
            kind: 'tree-analysis',
            graphId: graph.id,
            isTree: false,
            root: null,
            height: null,
            diameter: null,
            diameterPath: [],
            centers: [],
            centroids: [],
            maxBranchingFactor: 0,
            isBinaryTree: false,
            isFullBinaryTree: false,
            arityChecked,
            fitsArity: false,
            parent: {},
            children: {},
            depth: {},
            subtreeSize: {},
            tin: {},
            tout: {},
            eulerTour: [],
            leaves: [],
            preorder: [],
            postorder: [],
            levelOrder: [],
            lcaResults: [],
        });
    }
    const root = options.root ?? graph.vertices[0];
    if (!graph.vertices.includes(root)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'analyzeTree', `Root vertex "${root}" not found in graph "${graph.id}".`);
    }
    const hasSelfLoop = graph.edges.some((e) => e.from === e.to);
    const edgeCountOk = graph.edges.length === n - 1;
    const children = {};
    const parent = {};
    const depth = {};
    const subtreeSize = {};
    for (const v of graph.vertices) {
        children[v] = [];
        parent[v] = null;
    }
    const dirAdj = getDirectedNeighbors(graph);
    const visited = new Set([root]);
    const levelOrder = [root];
    depth[root] = 0;
    let head = 0;
    let validTree = !hasSelfLoop && edgeCountOk;
    while (head < levelOrder.length && validTree) {
        const u = levelOrder[head++];
        for (const e of dirAdj.get(u) ?? []) {
            const v = e.to;
            if (!graph.directed && v === parent[u])
                continue;
            if (visited.has(v)) {
                validTree = false;
                break;
            }
            visited.add(v);
            parent[v] = u;
            depth[v] = depth[u] + 1;
            children[u].push(v);
            levelOrder.push(v);
        }
    }
    if (visited.size !== n) {
        validTree = false;
    }
    if (!validTree) {
        return deepFreeze({
            kind: 'tree-analysis',
            graphId: graph.id,
            isTree: false,
            root,
            height: null,
            diameter: null,
            diameterPath: [],
            centers: [],
            centroids: [],
            maxBranchingFactor: 0,
            isBinaryTree: false,
            isFullBinaryTree: false,
            arityChecked,
            fitsArity: false,
            parent: {},
            children: {},
            depth: {},
            subtreeSize: {},
            tin: {},
            tout: {},
            eulerTour: [],
            leaves: [],
            preorder: [],
            postorder: [],
            levelOrder: [],
            lcaResults: [],
        });
    }
    const preorder = [];
    const postorder = [];
    const eulerTour = [];
    const tin = {};
    const tout = {};
    let timer = 0;
    const dfsTree = (u) => {
        tin[u] = timer++;
        eulerTour.push(u);
        preorder.push(u);
        let size = 1;
        for (const c of children[u]) {
            size += dfsTree(c);
        }
        subtreeSize[u] = size;
        postorder.push(u);
        tout[u] = timer - 1;
        return size;
    };
    dfsTree(root);
    let height = 0;
    let maxBranchingFactor = 0;
    const leaves = [];
    const centroids = [];
    let isFullBinaryTree = true;
    for (const v of graph.vertices) {
        const d = depth[v] ?? 0;
        if (d > height)
            height = d;
        const degChild = children[v].length;
        if (degChild > maxBranchingFactor)
            maxBranchingFactor = degChild;
        if (degChild === 0)
            leaves.push(v);
        if (degChild !== 0 && degChild !== 2)
            isFullBinaryTree = false;
        let maxPart = n - (subtreeSize[v] ?? 0);
        for (const c of children[v]) {
            const cs = subtreeSize[c] ?? 0;
            if (cs > maxPart)
                maxPart = cs;
        }
        if (maxPart <= n / 2)
            centroids.push(v);
    }
    // Diameter & Centers via 2-BFS on undirected view of the tree
    const undirAdj = getUndirectedNeighbors(graph);
    const bfsFurthest = (startNode) => {
        const dMap = new Map([[startNode, 0]]);
        const pMap = new Map([[startNode, null]]);
        const q = [startNode];
        let qh = 0;
        let farNode = startNode;
        let maxD = 0;
        while (qh < q.length) {
            const cur = q[qh++];
            const dc = dMap.get(cur);
            if (dc > maxD) {
                maxD = dc;
                farNode = cur;
            }
            for (const nxt of undirAdj.get(cur) ?? []) {
                if (!dMap.has(nxt)) {
                    dMap.set(nxt, dc + 1);
                    pMap.set(nxt, cur);
                    q.push(nxt);
                }
            }
        }
        return { node: farNode, parentMap: pMap, dist: maxD };
    };
    const pass1 = bfsFurthest(root);
    const pass2 = bfsFurthest(pass1.node);
    const diameter = pass2.dist;
    const diameterPath = [];
    let dCur = pass2.node;
    while (dCur !== null) {
        diameterPath.push(dCur);
        dCur = pass2.parentMap.get(dCur) ?? null;
    }
    diameterPath.reverse();
    const centers = [];
    if (diameterPath.length > 0) {
        const mid = Math.floor(diameterPath.length / 2);
        if (diameterPath.length % 2 === 1) {
            centers.push(diameterPath[mid]);
        }
        else {
            centers.push(diameterPath[mid - 1], diameterPath[mid]);
        }
    }
    // Binary Lifting for LCA queries
    const lcaResults = [];
    if (options.lcaQueries && options.lcaQueries.length > 0) {
        const LOG = Math.max(1, Math.ceil(Math.log2(n + 1)) + 1);
        const up = new Map();
        for (const v of graph.vertices) {
            const arr = new Array(LOG).fill(null);
            arr[0] = parent[v] ?? null;
            up.set(v, arr);
        }
        for (let k = 1; k < LOG; k += 1) {
            for (const v of levelOrder) {
                const midParent = up.get(v)[k - 1];
                up.get(v)[k] = midParent ? (up.get(midParent)[k - 1] ?? null) : null;
            }
        }
        const findLca = (a0, b0) => {
            let a = a0;
            let b = b0;
            if ((depth[a] ?? 0) < (depth[b] ?? 0)) {
                [a, b] = [b, a];
            }
            let diff = (depth[a] ?? 0) - (depth[b] ?? 0);
            for (let k = 0; k < LOG; k += 1) {
                if ((diff & (1 << k)) !== 0) {
                    a = up.get(a)[k];
                }
            }
            if (a === b)
                return a;
            for (let k = LOG - 1; k >= 0; k -= 1) {
                const pa = up.get(a)[k] ?? null;
                const pb = up.get(b)[k] ?? null;
                if (pa !== pb) {
                    a = pa;
                    b = pb;
                }
            }
            return up.get(a)[0] ?? null;
        };
        for (const [qu, qv] of options.lcaQueries) {
            if (!graph.vertices.includes(qu) || !graph.vertices.includes(qv)) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'analyzeTree', `LCA query vertex "${!graph.vertices.includes(qu) ? qu : qv}" not found in graph "${graph.id}".`);
            }
            const lca = findLca(qu, qv);
            const distance = lca !== null ? (depth[qu] ?? 0) + (depth[qv] ?? 0) - 2 * (depth[lca] ?? 0) : null;
            lcaResults.push({ u: qu, v: qv, lca, distance });
        }
    }
    const isBinaryTree = maxBranchingFactor <= 2;
    const fitsArity = maxBranchingFactor <= arityChecked;
    return deepFreeze({
        kind: 'tree-analysis',
        graphId: graph.id,
        isTree: true,
        root,
        height,
        diameter,
        diameterPath,
        centers,
        centroids,
        maxBranchingFactor,
        isBinaryTree,
        isFullBinaryTree,
        arityChecked,
        fitsArity,
        parent,
        children,
        depth,
        subtreeSize,
        tin,
        tout,
        eulerTour,
        leaves,
        preorder,
        postorder,
        levelOrder,
        lcaResults,
    });
}
/* ============================================================================
 * 2. analyzeExtremal (Turán's theorem)
 * ========================================================================== */
export function analyzeExtremal(graphOrN, options = {}) {
    assertPlainObject(options, 'analyzeExtremal');
    rejectUnknownKeys(options, ['forbiddenClique', 'ramsey'], 'analyzeExtremal');
    let n;
    let actualEdges = null;
    let inputGraph = null;
    if (typeof graphOrN === 'number') {
        if (!Number.isInteger(graphOrN) || graphOrN < 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeExtremal', 'Vertex count n must be a non-negative integer.');
        }
        n = graphOrN;
    }
    else {
        validateEntityKind(graphOrN, ['graph'], 'analyzeExtremal');
        inputGraph = graphOrN;
        n = graphOrN.vertices.length;
        actualEdges = graphOrN.edges.length;
    }
    const r = options.forbiddenClique ?? 3;
    if (!Number.isInteger(r) || r < 2) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeExtremal', 'forbiddenClique r must be an integer >= 2.');
    }
    const parts = r - 1;
    const base = Math.floor(n / parts);
    const rem = n % parts;
    const partitionSizes = [];
    for (let i = 0; i < parts; i += 1) {
        partitionSizes.push(base + (i < rem ? 1 : 0));
    }
    let turanEdges = 0;
    for (let i = 0; i < parts; i += 1) {
        for (let j = i + 1; j < parts; j += 1) {
            turanEdges += partitionSizes[i] * partitionSizes[j];
        }
    }
    const maxEdges = n <= 1 ? 0 : (n * (n - 1)) / 2;
    const densityBound = maxEdges === 0 ? 0 : turanEdges / maxEdges;
    let ramseyResult = null;
    if (options.ramsey !== undefined) {
        const [sRaw, tRaw] = options.ramsey;
        if (!Number.isInteger(sRaw) || !Number.isInteger(tRaw) || sRaw < 1 || tRaw < 1) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeExtremal', 'Option "ramsey" must be [s, t] with integers >= 1.');
        }
        const s = Math.min(sRaw, tRaw);
        const t = Math.max(sRaw, tRaw);
        const exactTable = {
            '3,3': 6,
            '3,4': 9,
            '3,5': 14,
            '3,6': 18,
            '3,7': 23,
            '3,8': 28,
            '3,9': 36,
            '4,4': 18,
            '4,5': 25,
        };
        let exact = null;
        if (s === 1)
            exact = 1;
        else if (s === 2)
            exact = t;
        else
            exact = exactTable[`${s},${t}`] ?? null;
        // Binomial C(s + t - 2, s - 1) upper bound
        let upperBound = 1;
        for (let i = 1; i <= s - 1; i += 1) {
            upperBound = Math.round((upperBound * (s + t - 1 - i)) / i);
        }
        const lowerBound = exact ?? Math.max(s, t, Math.floor(Math.pow(2, (s + t - 2) / 2)));
        let isRamseyWitness = null;
        if (inputGraph !== null && inputGraph.vertices.length <= 40) {
            const cov = solveGraphCover(inputGraph);
            isRamseyWitness = cov.cliqueNumber < sRaw && cov.maximumIndependentSet.length < tRaw;
        }
        ramseyResult = {
            s: sRaw,
            t: tRaw,
            exact,
            lowerBound,
            upperBound,
            isRamseyWitness,
        };
    }
    return deepFreeze({
        kind: 'extremal-analysis',
        vertices: n,
        forbiddenClique: r,
        turanEdges,
        partitionSizes,
        actualEdges,
        exceedsTuran: actualEdges !== null ? actualEdges > turanEdges : null,
        densityBound,
        ramseyResult,
    });
}
/* ============================================================================
 * 2b. analyzeGraphClass (Chordal, Interval, Perfect Graph Recognition)
 * ========================================================================== */
export function analyzeGraphClass(graph) {
    validateEntityKind(graph, ['graph'], 'analyzeGraphClass');
    const isBipartite = findBipartition(graph) !== null;
    const res = analyzeGraphClassInternal(graph, isBipartite);
    return deepFreeze({
        kind: 'graph-class-analysis',
        graphId: graph.id,
        ...res,
    });
}
/* ============================================================================
 * 3. analyzeTournament
 * ========================================================================== */
export function analyzeTournament(graph) {
    validateEntityKind(graph, ['graph'], 'analyzeTournament');
    if (!graph.directed) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeTournament', 'Tournament must be a directed graph.');
    }
    const n = graph.vertices.length;
    const hasEdge = new Set();
    for (const e of graph.edges) {
        hasEdge.add(`${e.from}->${e.to}`);
    }
    let isTournament = true;
    for (let i = 0; i < n && isTournament; i += 1) {
        for (let j = i + 1; j < n; j += 1) {
            const u = graph.vertices[i];
            const v = graph.vertices[j];
            const uv = hasEdge.has(`${u}->${v}`);
            const vu = hasEdge.has(`${v}->${u}`);
            if (uv === vu) {
                isTournament = false;
                break;
            }
        }
    }
    const scores = {};
    for (const v of graph.vertices)
        scores[v] = 0;
    for (const e of graph.edges) {
        if (e.from !== e.to) {
            scores[e.from] = (scores[e.from] ?? 0) + 1;
        }
    }
    const sortedScores = Object.values(scores).sort((a, b) => a - b);
    const landau = checkLandauSequence(sortedScores);
    // Kings: every vertex reachable in <= 2 directed steps
    const kings = [];
    for (const u of graph.vertices) {
        const reached = new Set([u]);
        for (const v of graph.vertices) {
            if (u !== v && hasEdge.has(`${u}->${v}`)) {
                reached.add(v);
                for (const w of graph.vertices) {
                    if (v !== w && hasEdge.has(`${v}->${w}`)) {
                        reached.add(w);
                    }
                }
            }
        }
        if (reached.size === n)
            kings.push(u);
    }
    const condorcetWinner = graph.vertices.find((v) => (scores[v] ?? 0) === n - 1) ?? null;
    // Count 3-cycles
    let threeCycleCount = 0;
    for (let i = 0; i < n; i += 1) {
        for (let j = i + 1; j < n; j += 1) {
            for (let k = j + 1; k < n; k += 1) {
                const a = graph.vertices[i];
                const b = graph.vertices[j];
                const c = graph.vertices[k];
                const fwd = hasEdge.has(`${a}->${b}`) && hasEdge.has(`${b}->${c}`) && hasEdge.has(`${c}->${a}`);
                const bwd = hasEdge.has(`${a}->${c}`) && hasEdge.has(`${c}->${b}`) && hasEdge.has(`${b}->${a}`);
                if (fwd || bwd)
                    threeCycleCount += 1;
            }
        }
    }
    const isTransitive = isTournament && threeCycleCount === 0;
    // Construct Hamiltonian path (insertion sort by tournament relation, guaranteed by Rédei's theorem)
    const hamiltonianPath = [];
    for (const v of graph.vertices) {
        let inserted = false;
        for (let i = 0; i < hamiltonianPath.length; i += 1) {
            if (hasEdge.has(`${v}->${hamiltonianPath[i]}`)) {
                hamiltonianPath.splice(i, 0, v);
                inserted = true;
                break;
            }
        }
        if (!inserted)
            hamiltonianPath.push(v);
    }
    return deepFreeze({
        kind: 'tournament-analysis',
        graphId: graph.id,
        vertexCount: n,
        isTournament,
        scores,
        sortedScores,
        landauValid: landau.valid,
        kings,
        condorcetWinner,
        isTransitive,
        threeCycleCount,
        hamiltonianPath,
    });
}
/* ============================================================================
 * 4. analyzeLatticePolygon (Pick's Theorem)
 * ========================================================================== */
export function analyzeLatticePolygon(vertices, options = {}) {
    assertPlainObject(options, 'analyzeLatticePolygon');
    rejectUnknownKeys(options, ['id'], 'analyzeLatticePolygon');
    if (!Array.isArray(vertices) || vertices.length < 3) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeLatticePolygon', 'Lattice polygon requires at least 3 vertices.');
    }
    const pts = vertices.map((pt, idx) => {
        const x = Array.isArray(pt) ? pt[0] : pt.x;
        const y = Array.isArray(pt) ? pt[1] : pt.y;
        const vx = validateFinite(x, 'analyzeLatticePolygon', `vertices[${idx}].x`);
        const vy = validateFinite(y, 'analyzeLatticePolygon', `vertices[${idx}].y`);
        if (!Number.isInteger(vx) || !Number.isInteger(vy)) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeLatticePolygon', `Lattice polygon vertex ${idx} must have integer coordinates (got (${vx}, ${vy})).`);
        }
        return [vx, vy];
    });
    let signedDoubleArea = 0;
    let boundaryPoints = 0;
    let perimeter = 0;
    const n = pts.length;
    for (let i = 0; i < n; i += 1) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % n];
        signedDoubleArea += x1 * y2 - x2 * y1;
        const dx = Math.abs(x2 - x1);
        const dy = Math.abs(y2 - y1);
        boundaryPoints += gcdInt(dx, dy);
        perimeter += Math.hypot(dx, dy);
    }
    if (signedDoubleArea === 0) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'analyzeLatticePolygon', 'Polygon is degenerate (zero area).');
    }
    const doubleArea = Math.abs(signedDoubleArea);
    const area = doubleArea / 2;
    // Pick's theorem: A = I + B/2 - 1  =>  2A = 2I + B - 2  =>  I = (2A - B + 2) / 2
    const interiorPoints = (doubleArea - boundaryPoints + 2) / 2;
    return deepFreeze({
        kind: 'lattice-polygon-analysis',
        vertices: pts,
        vertexCount: n,
        doubleArea,
        area,
        boundaryPoints,
        interiorPoints,
        perimeter,
        orientation: signedDoubleArea > 0 ? 'ccw' : 'cw',
    });
}
/* ============================================================================
 * 5. computeGraphAlgebra (Adjacency, Degree, Laplacian, Matrix-Tree Theorem)
 * ========================================================================== */
function multiplySquareMatrices(a, b) {
    const n = a.length;
    const out = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i += 1) {
        const ai = a[i];
        const oi = out[i];
        for (let k = 0; k < n; k += 1) {
            const aik = ai[k];
            if (aik === 0)
                continue;
            const bk = b[k];
            for (let j = 0; j < n; j += 1) {
                oi[j] = oi[j] + aik * bk[j];
            }
        }
    }
    return out;
}
function powerSquareMatrix(mat, exp) {
    const n = mat.length;
    let result = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    let base = mat.map((row) => [...row]);
    let e = exp;
    while (e > 0) {
        if ((e & 1) === 1) {
            result = multiplySquareMatrices(result, base);
        }
        e >>= 1;
        if (e > 0) {
            base = multiplySquareMatrices(base, base);
        }
    }
    return result;
}
function mulPoly(a, b) {
    const res = new Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i += 1) {
        for (let j = 0; j < b.length; j += 1) {
            res[i + j] = res[i + j] + a[i] * b[j];
        }
    }
    return res;
}
function subPoly(a, b) {
    const len = Math.max(a.length, b.length);
    const res = new Array(len).fill(0);
    for (let i = 0; i < len; i += 1) {
        res[i] = (a[i] ?? 0) - (b[i] ?? 0);
    }
    return res;
}
function formatChromaticPolynomial(coeffs) {
    const terms = [];
    for (let deg = coeffs.length - 1; deg >= 0; deg -= 1) {
        const c = coeffs[deg];
        if (c === 0)
            continue;
        const absC = Math.abs(c);
        const varPart = deg === 0 ? '' : deg === 1 ? 'k' : `k^${deg}`;
        const coefPart = absC === 1 && deg > 0 ? '' : String(absC);
        const term = `${coefPart}${varPart}`;
        if (terms.length === 0) {
            terms.push(c < 0 ? `-${term}` : term);
        }
        else {
            terms.push(c < 0 ? `- ${term}` : `+ ${term}`);
        }
    }
    return terms.length === 0 ? '0' : terms.join(' ');
}
function computeChromaticPolyInternal(n, edges) {
    if (n === 0)
        return [1];
    // Deduplicate simple undirected edges
    const seen = new Set();
    const simple = [];
    for (const [u0, v0] of edges) {
        if (u0 === v0)
            return [0]; // self-loop => 0 colorings
        const u = Math.min(u0, v0);
        const v = Math.max(u0, v0);
        const key = `${u}:${v}`;
        if (!seen.has(key)) {
            seen.add(key);
            simple.push([u, v]);
        }
    }
    if (simple.length === 0) {
        const res = new Array(n + 1).fill(0);
        res[n] = 1;
        return res;
    }
    const maxEdges = (n * (n - 1)) / 2;
    if (simple.length === maxEdges) {
        // Complete graph K_n: k(k-1)...(k-n+1)
        let poly = [0, 1];
        for (let i = 1; i < n; i += 1) {
            poly = mulPoly(poly, [-i, 1]);
        }
        return poly;
    }
    // Deletion-contraction on last edge (u, v)
    const [u, v] = simple[simple.length - 1];
    const deleted = simple.slice(0, -1);
    const pDel = computeChromaticPolyInternal(n, deleted);
    // Contract v into u (re-index vertices > v down by 1)
    const mapV = (x) => {
        const t = x === v ? u : x;
        return t > v ? t - 1 : t;
    };
    const contracted = [];
    for (const [a, b] of deleted) {
        const na = mapV(a);
        const nb = mapV(b);
        if (na !== nb)
            contracted.push([na, nb]);
    }
    const pCon = computeChromaticPolyInternal(n - 1, contracted);
    return subPoly(pDel, pCon);
}
export function computeGraphAlgebra(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'computeGraphAlgebra');
    assertPlainObject(options, 'computeGraphAlgebra');
    rejectUnknownKeys(options, ['walkLength', 'chromaticPolynomial', 'spectrum'], 'computeGraphAlgebra');
    let walkLength = null;
    if (options.walkLength !== undefined) {
        if (!Number.isInteger(options.walkLength) || options.walkLength < 0 || options.walkLength > 1000) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeGraphAlgebra', 'Option "walkLength" must be an integer between 0 and 1000.');
        }
        walkLength = options.walkLength;
    }
    const n = graph.vertices.length;
    const idxMap = new Map();
    graph.vertices.forEach((v, i) => idxMap.set(v, i));
    const m = graph.edges.length;
    const adjMat = Array.from({ length: n }, () => new Array(n).fill(0));
    const degMat = Array.from({ length: n }, () => new Array(n).fill(0));
    const lapMat = Array.from({ length: n }, () => new Array(n).fill(0));
    const incMat = Array.from({ length: n }, () => new Array(m).fill(0));
    for (let ei = 0; ei < m; ei += 1) {
        const e = graph.edges[ei];
        const u = idxMap.get(e.from);
        const v = idxMap.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        adjMat[u][v] = (adjMat[u][v] ?? 0) + 1;
        if (!e.directed && u !== v) {
            adjMat[v][u] = (adjMat[v][u] ?? 0) + 1;
        }
        if (e.directed) {
            if (u !== v) {
                incMat[u][ei] = 1;
                incMat[v][ei] = -1;
            }
        }
        else if (u === v) {
            incMat[u][ei] = 2;
        }
        else {
            incMat[u][ei] = 1;
            incMat[v][ei] = 1;
        }
    }
    for (let i = 0; i < n; i += 1) {
        let deg = 0;
        for (let j = 0; j < n; j += 1) {
            deg += adjMat[i][j];
        }
        degMat[i][i] = deg;
        for (let j = 0; j < n; j += 1) {
            lapMat[i][j] = degMat[i][j] - adjMat[i][j];
        }
    }
    let triangleCount = null;
    let spanningTreeCount = null;
    if (!graph.directed) {
        // Trace(A^3) / 6 for simple undirected graph
        let traceA3 = 0;
        for (let i = 0; i < n; i += 1) {
            for (let j = 0; j < n; j += 1) {
                if (adjMat[i][j] === 0)
                    continue;
                for (let k = 0; k < n; k += 1) {
                    traceA3 += adjMat[i][j] * adjMat[j][k] * adjMat[k][i];
                }
            }
        }
        triangleCount = traceA3 / 6;
        if (n === 1) {
            spanningTreeCount = 1;
        }
        else if (n >= 2) {
            const cofactor = lapMat.slice(1).map((row) => row.slice(1));
            spanningTreeCount = computeDeterminant(cofactor).value;
        }
    }
    const walkMatrix = walkLength !== null ? powerSquareMatrix(adjMat, walkLength) : null;
    let chromaticPolynomialCoefficients = null;
    let chromaticPolynomialExpression = null;
    if (options.chromaticPolynomial) {
        enforceLimit(n, 14, 'computeGraphAlgebra', 'chromaticPolynomial vertices');
        const simpleEdges = graph.edges.map((e) => [
            idxMap.get(e.from),
            idxMap.get(e.to),
        ]);
        chromaticPolynomialCoefficients = computeChromaticPolyInternal(n, simpleEdges);
        chromaticPolynomialExpression = formatChromaticPolynomial(chromaticPolynomialCoefficients);
    }
    let adjacencySpectrum = null;
    let laplacianSpectrum = null;
    let algebraicConnectivity = null;
    let spectralGap = null;
    let cheegerConstant = null;
    if (options.spectrum && !graph.directed) {
        enforceLimit(n, 80, 'computeGraphAlgebra', 'spectrum vertices');
        adjacencySpectrum = symmetricEigenvalues(adjMat).sort((a, b) => b - a);
        laplacianSpectrum = symmetricEigenvalues(lapMat).sort((a, b) => a - b);
        if (n >= 2) {
            algebraicConnectivity = laplacianSpectrum[1];
            spectralGap = Math.round((adjacencySpectrum[0] - adjacencySpectrum[1]) * 1e10) / 1e10;
            if (Object.is(spectralGap, -0))
                spectralGap = 0;
        }
        cheegerConstant = computeCheegerConstant(n, adjMat);
    }
    return deepFreeze({
        kind: 'graph-algebra',
        graphId: graph.id,
        vertices: graph.vertices,
        edgeIds: graph.edges.map((e) => e.id),
        adjacencyMatrix: adjMat,
        degreeMatrix: degMat,
        laplacianMatrix: lapMat,
        incidenceMatrix: incMat,
        walkLength,
        walkMatrix,
        chromaticPolynomialCoefficients,
        chromaticPolynomialExpression,
        adjacencySpectrum,
        laplacianSpectrum,
        algebraicConnectivity,
        spectralGap,
        cheegerConstant,
        triangleCount,
        spanningTreeCount,
    });
}
/* ============================================================================
 * 6. computeConvexHull (Andrew's Monotone Chain)
 * ========================================================================== */
function cross2D(o, a, b) {
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}
export function computeConvexHull(points, options = {}) {
    assertPlainObject(options, 'computeConvexHull');
    rejectUnknownKeys(options, ['includeCollinear'], 'computeConvexHull');
    if (!Array.isArray(points) || points.length === 0) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeConvexHull', 'Expected a non-empty array of points.');
    }
    const pts = points.map((pt, idx) => {
        const x = Array.isArray(pt) ? pt[0] : pt.x;
        const y = Array.isArray(pt) ? pt[1] : pt.y;
        return [
            validateFinite(x, 'computeConvexHull', `points[${idx}].x`),
            validateFinite(y, 'computeConvexHull', `points[${idx}].y`),
        ];
    });
    // Deduplicate and sort lexicographically
    const uniqueMap = new Map();
    for (const p of pts) {
        uniqueMap.set(`${p[0]},${p[1]}`, p);
    }
    const sorted = [...uniqueMap.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (sorted.length <= 2) {
        const perim = sorted.length === 2 ? 2 * Math.hypot(sorted[1][0] - sorted[0][0], sorted[1][1] - sorted[0][1]) : 0;
        return deepFreeze({
            kind: 'convex-hull',
            hull: sorted,
            vertexCount: sorted.length,
            area: 0,
            perimeter: perim,
            interiorCount: 0,
        });
    }
    const includeCollinear = options.includeCollinear ?? false;
    const shouldPop = (o, a, b) => {
        const c = cross2D(o, a, b);
        return includeCollinear ? c < 0 : c <= 0;
    };
    const lower = [];
    for (const p of sorted) {
        while (lower.length >= 2 && shouldPop(lower[lower.length - 2], lower[lower.length - 1], p)) {
            lower.pop();
        }
        lower.push(p);
    }
    const upper = [];
    for (let i = sorted.length - 1; i >= 0; i -= 1) {
        const p = sorted[i];
        while (upper.length >= 2 && shouldPop(upper[upper.length - 2], upper[upper.length - 1], p)) {
            upper.pop();
        }
        upper.push(p);
    }
    lower.pop();
    upper.pop();
    const hull = [...lower, ...upper];
    let doubleArea = 0;
    let perimeter = 0;
    for (let i = 0; i < hull.length; i += 1) {
        const a = hull[i];
        const b = hull[(i + 1) % hull.length];
        doubleArea += a[0] * b[1] - b[0] * a[1];
        perimeter += Math.hypot(b[0] - a[0], b[1] - a[1]);
    }
    return deepFreeze({
        kind: 'convex-hull',
        hull,
        vertexCount: hull.length,
        area: Math.abs(doubleArea) / 2,
        perimeter,
        interiorCount: Math.max(0, sorted.length - hull.length),
    });
}
/* ============================================================================
 * 7. computeFarey
 * ========================================================================== */
export function computeFarey(n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeFarey', 'Order n must be an integer >= 1.');
    }
    enforceLimit(n, 500, 'computeFarey', 'n');
    const terms = [];
    let a = 0;
    let b = 1;
    let c = 1;
    let d = n;
    terms.push(ratNormalize(BigInt(a), BigInt(b)));
    while (c <= n) {
        const k = Math.floor((n + b) / d);
        const nextA = k * c - a;
        const nextB = k * d - b;
        a = c;
        b = d;
        c = nextA;
        d = nextB;
        terms.push(ratNormalize(BigInt(a), BigInt(b)));
    }
    return deepFreeze({
        kind: 'farey-sequence',
        n,
        length: terms.length,
        terms,
        strings: terms.map((r) => `${r.num.toString()}/${r.den.toString()}`),
    });
}
/* ============================================================================
 * 8. computeMaxFlow (Edmonds-Karp)
 * ========================================================================== */
export function computeMaxFlow(graph, source, sink, options = {}) {
    validateEntityKind(graph, ['graph'], 'computeMaxFlow');
    assertPlainObject(options, 'computeMaxFlow');
    rejectUnknownKeys(options, ['mode', 'capacities', 'costs', 'lowerBounds'], 'computeMaxFlow');
    if (!graph.vertices.includes(source) || !graph.vertices.includes(sink)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'computeMaxFlow', `Source "${source}" and sink "${sink}" must exist in graph.`);
    }
    const mode = options.mode ?? 'max-flow';
    if (mode !== 'circulation' && source === sink) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeMaxFlow', 'Source and sink must be distinct.');
    }
    if (mode === 'min-cost-max-flow') {
        const mcmf = solveMinCostMaxFlowInternal(graph.vertices, graph.edges, source, sink, options.capacities, options.costs);
        const flows = graph.edges.map((e, i) => ({
            from: e.from,
            to: e.to,
            flow: mcmf.edgeFlows[i] ?? 0,
            capacity: options.capacities?.[e.id] ?? e.weight,
        }));
        const sourceSet = new Set(mcmf.reachableFromSource);
        const sinkSide = graph.vertices.filter((v) => !sourceSet.has(v));
        const cutEdges = graph.edges
            .filter((e) => sourceSet.has(e.from) && !sourceSet.has(e.to))
            .map((e) => ({ from: e.from, to: e.to, capacity: options.capacities?.[e.id] ?? e.weight }));
        const residualGraph = createGraph(`${graph.id}_residual`, {
            directed: true,
            weighted: true,
            vertices: [...graph.vertices],
            edges: mcmf.residualEdges.map((re) => ({ ...re, directed: true })),
        });
        return deepFreeze({
            kind: 'max-flow',
            graphId: graph.id,
            source,
            sink,
            maxFlow: mcmf.maxFlow,
            feasible: true,
            totalCost: mcmf.totalCost,
            flows,
            residualGraph,
            minCut: { sourceSide: mcmf.reachableFromSource, sinkSide, cutEdges },
        });
    }
    if (mode === 'lower-bound' || mode === 'circulation') {
        const lb = solveLowerBoundFlowInternal(graph.vertices, graph.edges, source, sink, mode === 'circulation', options.capacities, options.lowerBounds);
        const flows = graph.edges.map((e, i) => ({
            from: e.from,
            to: e.to,
            flow: lb.edgeFlows[i] ?? 0,
            capacity: options.capacities?.[e.id] ?? e.weight,
        }));
        const sourceSet = new Set(lb.reachableFromSource);
        const sinkSide = graph.vertices.filter((v) => !sourceSet.has(v));
        const cutEdges = graph.edges
            .filter((e) => sourceSet.has(e.from) && !sourceSet.has(e.to))
            .map((e) => ({ from: e.from, to: e.to, capacity: options.capacities?.[e.id] ?? e.weight }));
        const residualGraph = createGraph(`${graph.id}_residual`, {
            directed: true,
            weighted: true,
            vertices: [...graph.vertices],
            edges: lb.residualEdges.map((re) => ({ ...re, directed: true })),
        });
        return deepFreeze({
            kind: 'max-flow',
            graphId: graph.id,
            source,
            sink,
            maxFlow: lb.maxFlow,
            feasible: lb.feasible,
            totalCost: 0,
            flows,
            residualGraph,
            minCut: { sourceSide: lb.reachableFromSource, sinkSide, cutEdges },
        });
    }
    const adj = new Map();
    for (const v of graph.vertices)
        adj.set(v, []);
    const addResidual = (u, v, cap, origIndex) => {
        const listU = adj.get(u);
        const listV = adj.get(v);
        const idxU = listU.length;
        const idxV = listV.length;
        listU.push({ to: v, rev: idxV, cap, origCap: cap, origIndex });
        listV.push({ to: u, rev: idxU, cap: graph.directed ? 0 : cap, origCap: graph.directed ? 0 : cap, origIndex: -1 });
    };
    for (let i = 0; i < graph.edges.length; i += 1) {
        const e = graph.edges[i];
        if (e.weight < 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeMaxFlow', 'Edge capacities must be non-negative.');
        }
        addResidual(e.from, e.to, e.weight, i);
    }
    let maxFlow = 0;
    while (true) {
        const parentNode = new Map();
        const parentEdge = new Map();
        const visited = new Set([source]);
        const q = [source];
        let head = 0;
        while (head < q.length && !visited.has(sink)) {
            const u = q[head++];
            for (const re of adj.get(u) ?? []) {
                if (!visited.has(re.to) && re.cap > 1e-12) {
                    visited.add(re.to);
                    parentNode.set(re.to, u);
                    parentEdge.set(re.to, re);
                    q.push(re.to);
                    if (re.to === sink)
                        break;
                }
            }
        }
        if (!visited.has(sink))
            break;
        let push = Infinity;
        let curr = sink;
        while (curr !== source) {
            const re = parentEdge.get(curr);
            if (re.cap < push)
                push = re.cap;
            curr = parentNode.get(curr);
        }
        curr = sink;
        while (curr !== source) {
            const p = parentNode.get(curr);
            const re = parentEdge.get(curr);
            re.cap -= push;
            adj.get(re.to)[re.rev].cap += push;
            curr = p;
        }
        maxFlow += push;
    }
    // Min-cut reachability in residual graph
    const reachable = new Set([source]);
    const rq = [source];
    let rHead = 0;
    while (rHead < rq.length) {
        const u = rq[rHead++];
        for (const re of adj.get(u) ?? []) {
            if (!reachable.has(re.to) && re.cap > 1e-12) {
                reachable.add(re.to);
                rq.push(re.to);
            }
        }
    }
    const sourceSide = graph.vertices.filter((v) => reachable.has(v));
    const sinkSide = graph.vertices.filter((v) => !reachable.has(v));
    const cutEdges = graph.edges
        .filter((e) => {
        if (e.directed)
            return reachable.has(e.from) && !reachable.has(e.to);
        return (reachable.has(e.from) && !reachable.has(e.to)) || (reachable.has(e.to) && !reachable.has(e.from));
    })
        .map((e) => ({ from: e.from, to: e.to, capacity: e.weight }));
    const flows = [];
    for (const [u, list] of adj.entries()) {
        for (const re of list) {
            if (re.origIndex >= 0) {
                const flow = Math.max(0, re.origCap - re.cap);
                flows.push({ from: u, to: re.to, flow, capacity: re.origCap });
            }
        }
    }
    const resEdges = [];
    for (const [u, list] of adj.entries()) {
        for (const edge of list) {
            if (edge.cap > 1e-12) {
                resEdges.push({ from: u, to: edge.to, weight: edge.cap, directed: true });
            }
        }
    }
    const residualGraph = createGraph(`${graph.id}_residual`, {
        directed: true,
        weighted: true,
        vertices: [...graph.vertices],
        edges: resEdges,
    });
    return deepFreeze({
        kind: 'max-flow',
        graphId: graph.id,
        source,
        sink,
        maxFlow,
        feasible: true,
        totalCost: 0,
        flows,
        residualGraph,
        minCut: { sourceSide, sinkSide, cutEdges },
    });
}
/* ============================================================================
 * 8b. solveGeneralMatching (Edmonds' Blossom) & analyzeGraphicMatroid
 * ========================================================================== */
export function solveGeneralMatching(graph) {
    validateEntityKind(graph, ['graph'], 'solveGeneralMatching');
    const pairs = edmondsBlossomMatching(graph.vertices, graph.edges);
    return deepFreeze({
        kind: 'general-matching',
        graphId: graph.id,
        size: pairs.length,
        pairs,
        isPerfect: graph.vertices.length % 2 === 0 && pairs.length * 2 === graph.vertices.length,
    });
}
export function analyzeGraphicMatroid(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'analyzeGraphicMatroid');
    assertPlainObject(options, 'analyzeGraphicMatroid');
    rejectUnknownKeys(options, ['edgeSubset'], 'analyzeGraphicMatroid');
    const res = computeGraphicMatroid(graph, options.edgeSubset);
    return deepFreeze({
        kind: 'graphic-matroid',
        graphId: graph.id,
        ...res,
    });
}
/* ============================================================================
 * 9. colorGraph (DSATUR / Welsh-Powell / Greedy / Exact)
 * ========================================================================== */
export function colorGraph(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'colorGraph');
    assertPlainObject(options, 'colorGraph');
    rejectUnknownKeys(options, ['algorithm', 'maxColors', 'target'], 'colorGraph');
    const target = options.target ?? 'vertices';
    if (target !== 'vertices' && target !== 'edges') {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_OPTION, 'colorGraph', `Invalid target "${String(target)}". Expected "vertices" or "edges".`);
    }
    if (target === 'edges') {
        const lineG = transformGraph(`${graph.id}_line`, graph, 'line');
        const lineRes = colorGraph(lineG, {
            algorithm: options.algorithm,
            maxColors: options.maxColors,
            target: 'vertices',
        });
        return deepFreeze({
            kind: 'graph-coloring',
            graphId: graph.id,
            algorithm: lineRes.algorithm,
            target: 'edges',
            chromaticNumber: lineRes.chromaticNumber,
            chromaticIndex: lineRes.chromaticNumber,
            colors: lineRes.colors,
            colorClasses: lineRes.colorClasses,
            valid: lineRes.valid,
        });
    }
    const algorithm = options.algorithm ?? 'dsatur';
    const adj = getUndirectedNeighbors(graph);
    const colors = {};
    for (const e of graph.edges) {
        if (e.from === e.to) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'colorGraph', 'Cannot color a graph with self-loops.');
        }
    }
    const assignGreedyOrder = (order) => {
        for (const u of order) {
            const used = new Set();
            for (const v of adj.get(u) ?? []) {
                const c = colors[v];
                if (c !== undefined)
                    used.add(c);
            }
            let c = 1;
            while (used.has(c))
                c += 1;
            colors[u] = c;
        }
    };
    if (algorithm === 'greedy') {
        assignGreedyOrder(graph.vertices);
    }
    else if (algorithm === 'welsh-powell') {
        const order = [...graph.vertices].sort((a, b) => (adj.get(b)?.length ?? 0) - (adj.get(a)?.length ?? 0));
        assignGreedyOrder(order);
    }
    else if (algorithm === 'dsatur') {
        const uncolored = new Set(graph.vertices);
        const neighborColors = new Map();
        for (const v of graph.vertices)
            neighborColors.set(v, new Set());
        while (uncolored.size > 0) {
            let best = null;
            let bestSat = -1;
            let bestDeg = -1;
            for (const v of uncolored) {
                const sat = neighborColors.get(v).size;
                const deg = adj.get(v)?.length ?? 0;
                if (sat > bestSat || (sat === bestSat && deg > bestDeg)) {
                    best = v;
                    bestSat = sat;
                    bestDeg = deg;
                }
            }
            if (!best)
                break;
            const used = neighborColors.get(best);
            let c = 1;
            while (used.has(c))
                c += 1;
            colors[best] = c;
            uncolored.delete(best);
            for (const nb of adj.get(best) ?? []) {
                if (uncolored.has(nb))
                    neighborColors.get(nb).add(c);
            }
        }
    }
    else if (algorithm === 'exact') {
        const n = graph.vertices.length;
        enforceLimit(n, 20, 'colorGraph', 'exact coloring vertices');
        const maxK = options.maxColors ?? n;
        let solved = false;
        for (let k = 1; k <= maxK; k += 1) {
            const attempt = {};
            const backtrack = (idx) => {
                if (idx === n)
                    return true;
                const u = graph.vertices[idx];
                for (let c = 1; c <= k; c += 1) {
                    let ok = true;
                    for (const nb of adj.get(u) ?? []) {
                        if (attempt[nb] === c) {
                            ok = false;
                            break;
                        }
                    }
                    if (ok) {
                        attempt[u] = c;
                        if (backtrack(idx + 1))
                            return true;
                        delete attempt[u];
                    }
                }
                return false;
            };
            if (backtrack(0)) {
                Object.assign(colors, attempt);
                solved = true;
                break;
            }
        }
        if (!solved) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.COMPUTATION_FAILED, 'colorGraph', `Graph is not ${maxK}-colorable.`);
        }
    }
    else {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_OPTION, 'colorGraph', `Unknown coloring algorithm "${String(algorithm)}".`);
    }
    let chromaticNumber = 0;
    const classMap = new Map();
    for (const v of graph.vertices) {
        const c = colors[v] ?? 1;
        if (c > chromaticNumber)
            chromaticNumber = c;
        let list = classMap.get(c);
        if (!list) {
            list = [];
            classMap.set(c, list);
        }
        list.push(v);
    }
    const colorClasses = [];
    for (let c = 1; c <= chromaticNumber; c += 1) {
        colorClasses.push(classMap.get(c) ?? []);
    }
    const valid = graph.edges.every((e) => colors[e.from] !== colors[e.to]);
    return deepFreeze({
        kind: 'graph-coloring',
        graphId: graph.id,
        algorithm,
        target: 'vertices',
        chromaticNumber,
        chromaticIndex: null,
        colors,
        colorClasses,
        valid,
    });
}
/* ============================================================================
 * 10. dijkstra
 * ========================================================================== */
export function dijkstra(graph, source, targetOrOptions) {
    validateEntityKind(graph, ['graph'], 'dijkstra');
    if (!graph.vertices.includes(source)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'dijkstra', `Source vertex "${source}" not found.`);
    }
    let target = null;
    if (typeof targetOrOptions === 'string') {
        target = targetOrOptions;
    }
    else if (targetOrOptions !== undefined) {
        assertPlainObject(targetOrOptions, 'dijkstra');
        rejectUnknownKeys(targetOrOptions, ['target'], 'dijkstra');
        target = targetOrOptions.target ?? null;
    }
    if (target !== null && !graph.vertices.includes(target)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'dijkstra', `Target vertex "${target}" not found.`);
    }
    for (const e of graph.edges) {
        if (e.weight < 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'dijkstra', `Dijkstra requires non-negative weights (edge ${e.from}->${e.to} has weight ${e.weight}).`);
        }
    }
    const dirAdj = getDirectedNeighbors(graph);
    const distances = {};
    const predecessors = {};
    for (const v of graph.vertices) {
        distances[v] = Infinity;
        predecessors[v] = null;
    }
    distances[source] = 0;
    const pq = new MinHeap((a, b) => a.d - b.d);
    pq.push({ v: source, d: 0 });
    while (!pq.isEmpty()) {
        const top = pq.pop();
        if (top.d > (distances[top.v] ?? Infinity))
            continue;
        if (target !== null && top.v === target)
            break;
        for (const e of dirAdj.get(top.v) ?? []) {
            const nd = top.d + e.weight;
            if (nd < (distances[e.to] ?? Infinity)) {
                distances[e.to] = nd;
                predecessors[e.to] = top.v;
                pq.push({ v: e.to, d: nd });
            }
        }
    }
    let path = null;
    let distance = null;
    if (target !== null) {
        const d = distances[target] ?? Infinity;
        if (Number.isFinite(d)) {
            distance = d;
            const rev = [];
            let curr = target;
            while (curr !== null) {
                rev.push(curr);
                curr = predecessors[curr] ?? null;
            }
            path = rev.reverse();
        }
    }
    return deepFreeze({
        kind: 'shortest-path',
        algorithm: 'dijkstra',
        graphId: graph.id,
        source,
        target,
        distances,
        predecessors,
        path,
        distance,
    });
}
/* ============================================================================
 * 10b. bellmanFord (Single-Source Shortest Path with Negative Weights & Cycle)
 * ========================================================================== */
export function bellmanFord(graph, source, options = {}) {
    validateEntityKind(graph, ['graph'], 'bellmanFord');
    assertPlainObject(options, 'bellmanFord');
    rejectUnknownKeys(options, ['target'], 'bellmanFord');
    if (!graph.vertices.includes(source)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'bellmanFord', `Source vertex "${source}" not found in graph "${graph.id}".`);
    }
    const target = options.target ?? null;
    if (target !== null && !graph.vertices.includes(target)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'bellmanFord', `Target vertex "${target}" not found in graph "${graph.id}".`);
    }
    const distances = {};
    const predecessors = {};
    for (const v of graph.vertices) {
        distances[v] = Infinity;
        predecessors[v] = null;
    }
    distances[source] = 0;
    const directedEdges = [];
    for (const e of graph.edges) {
        directedEdges.push({ from: e.from, to: e.to, weight: e.weight });
        if (!e.directed && e.from !== e.to) {
            directedEdges.push({ from: e.to, to: e.from, weight: e.weight });
        }
    }
    const n = graph.vertices.length;
    let lastRelaxed = null;
    for (let i = 0; i < n; i += 1) {
        lastRelaxed = null;
        for (const e of directedEdges) {
            const du = distances[e.from] ?? Infinity;
            if (du < Infinity && du + e.weight < (distances[e.to] ?? Infinity)) {
                distances[e.to] = du + e.weight;
                predecessors[e.to] = e.from;
                lastRelaxed = e.to;
            }
        }
        if (lastRelaxed === null)
            break;
    }
    const hasNegativeCycle = lastRelaxed !== null;
    const negativeCycle = [];
    if (hasNegativeCycle && lastRelaxed !== null) {
        let cur = lastRelaxed;
        for (let i = 0; i < n; i += 1) {
            cur = predecessors[cur] ?? cur;
        }
        const startNode = cur;
        negativeCycle.push(startNode);
        let step = predecessors[startNode] ?? startNode;
        while (step !== startNode && negativeCycle.length <= n) {
            negativeCycle.push(step);
            step = predecessors[step] ?? startNode;
        }
        negativeCycle.push(startNode);
        negativeCycle.reverse();
    }
    let path = null;
    let distance = null;
    if (!hasNegativeCycle && target !== null) {
        const d = distances[target] ?? Infinity;
        if (Number.isFinite(d)) {
            distance = d;
            const rev = [];
            let cur = target;
            while (cur !== null) {
                rev.push(cur);
                cur = predecessors[cur] ?? null;
            }
            path = rev.reverse();
        }
    }
    return deepFreeze({
        kind: 'shortest-path',
        algorithm: 'bellman-ford',
        graphId: graph.id,
        source,
        target,
        distances,
        predecessors,
        path,
        distance,
        hasNegativeCycle,
        negativeCycle,
    });
}
/* ============================================================================
 * 11. floydWarshall
 * ========================================================================== */
export function floydWarshall(graph) {
    validateEntityKind(graph, ['graph'], 'floydWarshall');
    const n = graph.vertices.length;
    enforceLimit(n, 300, 'floydWarshall', 'vertices');
    const idxMap = new Map();
    graph.vertices.forEach((v, i) => idxMap.set(v, i));
    const dist = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
    const next = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? graph.vertices[i] : null)));
    for (const e of graph.edges) {
        const u = idxMap.get(e.from);
        const v = idxMap.get(e.to);
        if (u === undefined || v === undefined)
            continue;
        if (e.weight < dist[u][v]) {
            dist[u][v] = e.weight;
            next[u][v] = e.to;
        }
        if (!e.directed && e.weight < dist[v][u]) {
            dist[v][u] = e.weight;
            next[v][u] = e.from;
        }
    }
    for (let k = 0; k < n; k += 1) {
        for (let i = 0; i < n; i += 1) {
            const dik = dist[i][k];
            if (!Number.isFinite(dik))
                continue;
            for (let j = 0; j < n; j += 1) {
                const dkj = dist[k][j];
                if (!Number.isFinite(dkj))
                    continue;
                const cand = dik + dkj;
                if (cand < dist[i][j]) {
                    dist[i][j] = cand;
                    next[i][j] = next[i][k];
                }
            }
        }
    }
    let hasNegativeCycle = false;
    for (let i = 0; i < n; i += 1) {
        if (dist[i][i] < 0) {
            hasNegativeCycle = true;
            break;
        }
    }
    return deepFreeze({
        kind: 'all-pairs-shortest-path',
        graphId: graph.id,
        vertices: graph.vertices,
        matrix: dist,
        next,
        hasNegativeCycle,
    });
}
/* ============================================================================
 * 12. solveBipartiteMatching (Kuhn's Augmenting Path)
 * ========================================================================== */
export function solveBipartiteMatching(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'solveBipartiteMatching');
    assertPlainObject(options, 'solveBipartiteMatching');
    rejectUnknownKeys(options, ['left', 'right', 'weighted', 'objective'], 'solveBipartiteMatching');
    let left;
    let right;
    if (options.left && options.right) {
        left = options.left;
        right = options.right;
    }
    else {
        const part = findBipartition(graph);
        if (!part) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveBipartiteMatching', 'Graph is not bipartite.');
        }
        [left, right] = part;
    }
    if (options.weighted || options.objective !== undefined) {
        const objective = options.objective ?? 'max';
        if (objective !== 'max' && objective !== 'min') {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_OPTION, 'solveBipartiteMatching', `Invalid objective "${String(objective)}". Expected "max" or "min".`);
        }
        const hungarian = hungarianBipartiteMatching(left, right, graph.edges, objective);
        const pairs = [...hungarian.pairs].sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
        return deepFreeze({
            kind: 'bipartite-matching',
            graphId: graph.id,
            size: pairs.length,
            pairs,
            left,
            right,
            isPerfect: left.length === right.length && pairs.length === left.length,
            totalWeight: hungarian.totalWeight,
        });
    }
    const leftSet = new Set(left);
    const rightSet = new Set(right);
    const adj = new Map();
    for (const u of left)
        adj.set(u, []);
    for (const e of graph.edges) {
        if (leftSet.has(e.from) && rightSet.has(e.to)) {
            adj.get(e.from).push(e.to);
        }
        else if (!e.directed && leftSet.has(e.to) && rightSet.has(e.from)) {
            adj.get(e.to).push(e.from);
        }
    }
    const matchRight = new Map();
    const dfs = (u, visited) => {
        for (const v of adj.get(u) ?? []) {
            if (visited.has(v))
                continue;
            visited.add(v);
            const matchedU = matchRight.get(v);
            if (matchedU === undefined || dfs(matchedU, visited)) {
                matchRight.set(v, u);
                return true;
            }
        }
        return false;
    };
    for (const u of left) {
        dfs(u, new Set());
    }
    const pairs = [];
    let totalWeight = 0;
    for (const [v, u] of matchRight.entries()) {
        pairs.push([u, v]);
        const edge = graph.edges.find((e) => (e.from === u && e.to === v) || (!e.directed && e.from === v && e.to === u));
        totalWeight += edge?.weight ?? 1;
    }
    pairs.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
    return deepFreeze({
        kind: 'bipartite-matching',
        graphId: graph.id,
        size: pairs.length,
        pairs,
        left,
        right,
        isPerfect: left.length === right.length && pairs.length === left.length,
        totalWeight,
    });
}
/* ============================================================================
 * 12b. solveGraphCover (Vertex Cover, MIS, Clique, Edge Cover, DAG Path Cover)
 * ========================================================================== */
export function solveGraphCover(graph) {
    validateEntityKind(graph, ['graph'], 'solveGraphCover');
    const bipartition = findBipartition(graph);
    if (bipartition === null) {
        enforceLimit(graph.vertices.length, 60, 'solveGraphCover', 'non-bipartite vertices');
    }
    const isDag = analyzeDag(graph).isDag;
    const cover = solveGraphCoverInternal(graph, bipartition, isDag);
    return deepFreeze({
        kind: 'graph-cover',
        graphId: graph.id,
        isBipartite: bipartition !== null,
        isDag,
        ...cover,
    });
}
/* ============================================================================
 * 13. solveEuler (Hierholzer's Algorithm)
 * ========================================================================== */
export function solveEuler(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'solveEuler');
    assertPlainObject(options, 'solveEuler');
    rejectUnknownKeys(options, ['start'], 'solveEuler');
    if (graph.edges.length === 0) {
        const start = options.start ?? graph.vertices[0];
        return deepFreeze({
            kind: 'euler-solution',
            graphId: graph.id,
            exists: true,
            type: 'circuit',
            trail: start ? [start] : [],
            edgeIds: [],
            reason: 'Graph has no edges; trivial Eulerian circuit.',
        });
    }
    // Check connectivity of non-isolated vertices
    const nonIsolated = new Set();
    for (const e of graph.edges) {
        nonIsolated.add(e.from);
        nonIsolated.add(e.to);
    }
    const dsu = new DisjointSet(nonIsolated);
    for (const e of graph.edges)
        dsu.union(e.from, e.to);
    if (dsu.count > 1) {
        return deepFreeze({
            kind: 'euler-solution',
            graphId: graph.id,
            exists: false,
            type: 'none',
            trail: [],
            edgeIds: [],
            reason: 'Non-isolated vertices are not in a single connected component.',
        });
    }
    let startVertex = options.start;
    let type = 'circuit';
    if (graph.directed) {
        const inDeg = new Map();
        const outDeg = new Map();
        for (const v of nonIsolated) {
            inDeg.set(v, 0);
            outDeg.set(v, 0);
        }
        for (const e of graph.edges) {
            outDeg.set(e.from, (outDeg.get(e.from) ?? 0) + 1);
            inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1);
        }
        let plusOne = 0;
        let minusOne = 0;
        let trailStart;
        for (const v of nonIsolated) {
            const diff = (outDeg.get(v) ?? 0) - (inDeg.get(v) ?? 0);
            if (diff === 1) {
                plusOne += 1;
                trailStart = v;
            }
            else if (diff === -1) {
                minusOne += 1;
            }
            else if (diff !== 0) {
                return deepFreeze({
                    kind: 'euler-solution',
                    graphId: graph.id,
                    exists: false,
                    type: 'none',
                    trail: [],
                    edgeIds: [],
                    reason: `Vertex "${v}" has in-degree ${inDeg.get(v)} != out-degree ${outDeg.get(v)}.`,
                });
            }
        }
        if (!((plusOne === 0 && minusOne === 0) || (plusOne === 1 && minusOne === 1))) {
            return deepFreeze({
                kind: 'euler-solution',
                graphId: graph.id,
                exists: false,
                type: 'none',
                trail: [],
                edgeIds: [],
                reason: 'Directed degree imbalance prevents an Eulerian trail or circuit.',
            });
        }
        if (plusOne === 1) {
            type = 'trail';
            startVertex = startVertex ?? trailStart;
        }
        else {
            startVertex = startVertex ?? graph.edges[0].from;
        }
    }
    else {
        const deg = new Map();
        for (const v of nonIsolated)
            deg.set(v, 0);
        for (const e of graph.edges) {
            deg.set(e.from, (deg.get(e.from) ?? 0) + 1);
            deg.set(e.to, (deg.get(e.to) ?? 0) + 1);
        }
        const oddVertices = [...deg.entries()].filter(([, d]) => d % 2 !== 0).map(([v]) => v);
        if (oddVertices.length !== 0 && oddVertices.length !== 2) {
            return deepFreeze({
                kind: 'euler-solution',
                graphId: graph.id,
                exists: false,
                type: 'none',
                trail: [],
                edgeIds: [],
                reason: `Graph has ${oddVertices.length} odd-degree vertices (must be 0 or 2).`,
            });
        }
        if (oddVertices.length === 2) {
            type = 'trail';
            startVertex = startVertex ?? oddVertices[0];
        }
        else {
            startVertex = startVertex ?? graph.edges[0].from;
        }
    }
    if (!startVertex) {
        return deepFreeze({
            kind: 'euler-solution',
            graphId: graph.id,
            exists: false,
            type: 'none',
            trail: [],
            edgeIds: [],
            reason: 'Could not determine a valid start vertex.',
        });
    }
    // Hierholzer's algorithm
    const used = new Array(graph.edges.length).fill(false);
    const adj = new Map();
    for (const v of graph.vertices)
        adj.set(v, []);
    for (let i = 0; i < graph.edges.length; i += 1) {
        const e = graph.edges[i];
        adj.get(e.from)?.push({ to: e.to, edgeIdx: i, id: e.id });
        if (!e.directed && e.from !== e.to) {
            adj.get(e.to)?.push({ to: e.from, edgeIdx: i, id: e.id });
        }
    }
    const stack = [{ vertex: startVertex, viaEdgeId: null }];
    const trail = [];
    const edgeIds = [];
    while (stack.length > 0) {
        const top = stack[stack.length - 1];
        const list = adj.get(top.vertex) ?? [];
        let nextEdge;
        while (list.length > 0) {
            const cand = list.pop();
            if (!used[cand.edgeIdx]) {
                used[cand.edgeIdx] = true;
                nextEdge = cand;
                break;
            }
        }
        if (nextEdge) {
            stack.push({ vertex: nextEdge.to, viaEdgeId: nextEdge.id });
        }
        else {
            const popped = stack.pop();
            trail.push(popped.vertex);
            if (popped.viaEdgeId !== null)
                edgeIds.push(popped.viaEdgeId);
        }
    }
    trail.reverse();
    edgeIds.reverse();
    return deepFreeze({
        kind: 'euler-solution',
        graphId: graph.id,
        exists: edgeIds.length === graph.edges.length,
        type,
        trail,
        edgeIds,
        reason: type === 'circuit' ? 'Eulerian circuit found.' : 'Eulerian trail found.',
    });
}
/* ============================================================================
 * 14. solveGridTiling (Domino tiling with AbortSignalLike)
 * ========================================================================== */
export function solveGridTiling(rows, cols, options = {}) {
    if (!Number.isInteger(rows) || rows < 1 || !Number.isInteger(cols) || cols < 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveGridTiling', 'rows and cols must be integers >= 1.');
    }
    enforceLimit(rows * cols, 64, 'solveGridTiling', 'rows*cols');
    assertPlainObject(options, 'solveGridTiling');
    rejectUnknownKeys(options, ['blocked', 'maxSolutions', 'signal'], 'solveGridTiling');
    checkAborted(options.signal, 'solveGridTiling');
    const maxSolutions = options.maxSolutions ?? 1;
    const grid = Array.from({ length: rows }, () => new Array(cols).fill(false));
    let openCells = rows * cols;
    if (options.blocked) {
        for (const [r, c] of options.blocked) {
            if (Number.isInteger(r) && Number.isInteger(c) && r >= 0 && r < rows && c >= 0 && c < cols) {
                if (!grid[r][c]) {
                    grid[r][c] = true;
                    openCells -= 1;
                }
            }
        }
    }
    if (openCells % 2 !== 0) {
        return deepFreeze({
            kind: 'grid-tiling',
            rows,
            cols,
            solvable: false,
            tilings: [],
            count: 0,
        });
    }
    const tilings = [];
    const current = [];
    let steps = 0;
    const backtrack = () => {
        steps += 1;
        if ((steps & 255) === 0) {
            checkAborted(options.signal, 'solveGridTiling');
        }
        if (tilings.length >= maxSolutions)
            return;
        let fr = -1;
        let fc = -1;
        for (let r = 0; r < rows && fr === -1; r += 1) {
            for (let c = 0; c < cols; c += 1) {
                if (!grid[r][c]) {
                    fr = r;
                    fc = c;
                    break;
                }
            }
        }
        if (fr === -1) {
            tilings.push([...current]);
            return;
        }
        grid[fr][fc] = true;
        // Horizontal domino
        if (fc + 1 < cols && !grid[fr][fc + 1]) {
            grid[fr][fc + 1] = true;
            current.push([[fr, fc], [fr, fc + 1]]);
            backtrack();
            current.pop();
            grid[fr][fc + 1] = false;
        }
        // Vertical domino
        if (tilings.length < maxSolutions && fr + 1 < rows && !grid[fr + 1][fc]) {
            grid[fr + 1][fc] = true;
            current.push([[fr, fc], [fr + 1, fc]]);
            backtrack();
            current.pop();
            grid[fr + 1][fc] = false;
        }
        grid[fr][fc] = false;
    };
    backtrack();
    return deepFreeze({
        kind: 'grid-tiling',
        rows,
        cols,
        solvable: tilings.length > 0,
        tilings,
        count: tilings.length,
    });
}
/* ============================================================================
 * 15. solveHamilton (Backtracking with AbortSignalLike)
 * ========================================================================== */
export function solveHamilton(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'solveHamilton');
    assertPlainObject(options, 'solveHamilton');
    rejectUnknownKeys(options, ['cycle', 'start', 'signal', 'maxSteps'], 'solveHamilton');
    checkAborted(options.signal, 'solveHamilton');
    const n = graph.vertices.length;
    const wantCycle = options.cycle ?? true;
    const maxSteps = options.maxSteps ?? 500_000;
    if (n === 0) {
        return deepFreeze({
            kind: 'hamilton-solution',
            graphId: graph.id,
            exists: false,
            type: 'none',
            path: [],
            closed: false,
        });
    }
    if (n === 1) {
        const v = graph.vertices[0];
        return deepFreeze({
            kind: 'hamilton-solution',
            graphId: graph.id,
            exists: true,
            type: wantCycle ? 'cycle' : 'path',
            path: [v],
            closed: wantCycle,
        });
    }
    const adj = new Map();
    for (const v of graph.vertices)
        adj.set(v, new Set());
    for (const e of graph.edges) {
        adj.get(e.from)?.add(e.to);
        if (!e.directed)
            adj.get(e.to)?.add(e.from);
    }
    const starts = options.start ? [options.start] : wantCycle ? [graph.vertices[0]] : [...graph.vertices];
    let steps = 0;
    for (const start of starts) {
        if (!adj.has(start)) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'solveHamilton', `Start vertex "${start}" not found.`);
        }
        const visited = new Set([start]);
        const path = [start];
        const dfs = (u) => {
            steps += 1;
            if ((steps & 255) === 0) {
                checkAborted(options.signal, 'solveHamilton');
            }
            if (steps > maxSteps) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.LIMIT_EXCEEDED, 'solveHamilton', `Exceeded maxSteps (${maxSteps}) while searching for Hamiltonian ${wantCycle ? 'cycle' : 'path'}.`);
            }
            if (path.length === n) {
                if (!wantCycle)
                    return true;
                return adj.get(u).has(start);
            }
            for (const v of adj.get(u)) {
                if (!visited.has(v)) {
                    visited.add(v);
                    path.push(v);
                    if (dfs(v))
                        return true;
                    path.pop();
                    visited.delete(v);
                }
            }
            return false;
        };
        if (dfs(start)) {
            return deepFreeze({
                kind: 'hamilton-solution',
                graphId: graph.id,
                exists: true,
                type: wantCycle ? 'cycle' : 'path',
                path: wantCycle ? [...path, start] : path,
                closed: wantCycle,
            });
        }
    }
    return deepFreeze({
        kind: 'hamilton-solution',
        graphId: graph.id,
        exists: false,
        type: 'none',
        path: [],
        closed: false,
    });
}
/* ============================================================================
 * 16. solveMST (Kruskal / Prim)
 * ========================================================================== */
export function solveMST(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'solveMST');
    assertPlainObject(options, 'solveMST');
    rejectUnknownKeys(options, ['algorithm'], 'solveMST');
    if (graph.directed) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'solveMST', 'MST requires an undirected graph.');
    }
    const algorithm = options.algorithm ?? 'kruskal';
    const mstEdges = [];
    let totalWeight = 0;
    if (algorithm === 'kruskal') {
        const dsu = new DisjointSet(graph.vertices);
        const sorted = [...graph.edges].sort((a, b) => a.weight - b.weight);
        for (const e of sorted) {
            if (dsu.union(e.from, e.to)) {
                mstEdges.push(e);
                totalWeight += e.weight;
            }
        }
        return deepFreeze({
            kind: 'mst-solution',
            graphId: graph.id,
            algorithm: 'kruskal',
            totalWeight,
            edges: mstEdges,
            isSpanningTree: graph.vertices.length <= 1 || mstEdges.length === graph.vertices.length - 1,
            componentCount: dsu.count,
        });
    }
    // Prim's algorithm using MinHeap
    const visited = new Set();
    const adj = getDirectedNeighbors(graph);
    const pq = new MinHeap((a, b) => a.edge.weight - b.edge.weight);
    let componentCount = 0;
    for (const root of graph.vertices) {
        if (visited.has(root))
            continue;
        componentCount += 1;
        visited.add(root);
        for (const e of adj.get(root) ?? []) {
            if (!visited.has(e.to))
                pq.push({ edge: e, to: e.to });
        }
        while (!pq.isEmpty()) {
            const top = pq.pop();
            if (visited.has(top.to))
                continue;
            visited.add(top.to);
            mstEdges.push(top.edge);
            totalWeight += top.edge.weight;
            for (const e of adj.get(top.to) ?? []) {
                if (!visited.has(e.to))
                    pq.push({ edge: e, to: e.to });
            }
        }
    }
    return deepFreeze({
        kind: 'mst-solution',
        graphId: graph.id,
        algorithm: 'prim',
        totalWeight,
        edges: mstEdges,
        isSpanningTree: graph.vertices.length <= 1 || mstEdges.length === graph.vertices.length - 1,
        componentCount,
    });
}
/* ============================================================================
 * 17. traverseGraph (BFS / DFS)
 * ========================================================================== */
export function traverseGraph(graph, start, options = {}) {
    validateEntityKind(graph, ['graph'], 'traverseGraph');
    assertPlainObject(options, 'traverseGraph');
    rejectUnknownKeys(options, ['order'], 'traverseGraph');
    if (!graph.vertices.includes(start)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'traverseGraph', `Start vertex "${start}" not found.`);
    }
    const order = options.order ?? 'bfs';
    const dirAdj = getDirectedNeighbors(graph);
    const visited = [];
    const seen = new Set();
    const parent = { [start]: null };
    const depth = { [start]: 0 };
    if (order === 'bfs') {
        seen.add(start);
        const q = [start];
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            visited.push(u);
            const du = depth[u] ?? 0;
            for (const e of dirAdj.get(u) ?? []) {
                if (!seen.has(e.to)) {
                    seen.add(e.to);
                    parent[e.to] = u;
                    depth[e.to] = du + 1;
                    q.push(e.to);
                }
            }
        }
    }
    else {
        const dfs = (u, d) => {
            seen.add(u);
            visited.push(u);
            depth[u] = d;
            for (const e of dirAdj.get(u) ?? []) {
                if (!seen.has(e.to)) {
                    parent[e.to] = u;
                    dfs(e.to, d + 1);
                }
            }
        };
        dfs(start, 0);
    }
    return deepFreeze({
        kind: 'traversal',
        graphId: graph.id,
        order,
        start,
        visited,
        parent,
        depth,
    });
}
/* ============================================================================
 * 18. checkDegreeSequence (Havel-Hakimi)
 * ========================================================================== */
export function checkGraphIsomorphism(graphA, graphB, options = {}) {
    validateEntityKind(graphA, ['graph'], 'checkGraphIsomorphism');
    validateEntityKind(graphB, ['graph'], 'checkGraphIsomorphism');
    assertPlainObject(options, 'checkGraphIsomorphism');
    rejectUnknownKeys(options, ['countAutomorphisms'], 'checkGraphIsomorphism');
    const countAutomorphisms = Boolean(options.countAutomorphisms);
    if (countAutomorphisms) {
        enforceLimit(graphA.vertices.length, 12, 'checkGraphIsomorphism', 'countAutomorphisms vertices');
    }
    else {
        enforceLimit(graphA.vertices.length, 60, 'checkGraphIsomorphism', 'isomorphism vertices');
    }
    const res = solveIsomorphismInternal(graphA, graphB, countAutomorphisms);
    return deepFreeze({
        kind: 'graph-isomorphism',
        graphAId: graphA.id,
        graphBId: graphB.id,
        ...res,
    });
}
/* ============================================================================
 * 16. solveArborescence, analyzeTreeDecomposition & analyzeGraphDecomposition
 * ========================================================================== */
export function solveArborescence(graph, root) {
    validateEntityKind(graph, ['graph'], 'solveArborescence');
    if (!graph.vertices.includes(root)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'solveArborescence', `Root vertex "${root}" not found in graph "${graph.id}".`);
    }
    const res = edmondsArborescence(graph.vertices, graph.edges, root);
    return deepFreeze({
        kind: 'arborescence-solution',
        graphId: graph.id,
        root,
        ...res,
    });
}
export function analyzeTreeDecomposition(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'analyzeTreeDecomposition');
    assertPlainObject(options, 'analyzeTreeDecomposition');
    rejectUnknownKeys(options, ['root', 'virtualVertices'], 'analyzeTreeDecomposition');
    const n = graph.vertices.length;
    if (n === 0) {
        return deepFreeze({
            kind: 'tree-decomposition-analysis',
            graphId: graph.id,
            isTree: false,
            root: null,
            hld: null,
            centroidTree: null,
            virtualTree: null,
        });
    }
    const root = options.root ?? graph.vertices[0];
    const pairs = [];
    const treeInfo = analyzeTree(graph, { root });
    if (!treeInfo.isTree) {
        return deepFreeze({
            kind: 'tree-decomposition-analysis',
            graphId: graph.id,
            isTree: false,
            root,
            hld: null,
            centroidTree: null,
            virtualTree: null,
        });
    }
    const hld = buildHld(root, treeInfo.children, treeInfo.subtreeSize, treeInfo.parent, treeInfo.depth);
    const centroidTree = buildCentroidTree(graph.vertices, graph.edges);
    let virtualTree = null;
    if (options.virtualVertices !== undefined) {
        for (const vv of options.virtualVertices) {
            if (!graph.vertices.includes(vv)) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'analyzeTreeDecomposition', `Virtual vertex "${vv}" not found in graph "${graph.id}".`);
            }
        }
        const LOG = Math.max(1, Math.ceil(Math.log2(n + 1)) + 1);
        const up = new Map();
        for (const v of graph.vertices) {
            const arr = new Array(LOG).fill(null);
            arr[0] = treeInfo.parent[v] ?? null;
            up.set(v, arr);
        }
        for (let k = 1; k < LOG; k += 1) {
            for (const v of treeInfo.levelOrder) {
                const mid = up.get(v)[k - 1];
                up.get(v)[k] = mid ? (up.get(mid)[k - 1] ?? null) : null;
            }
        }
        const lcaFn = (a0, b0) => {
            let a = a0;
            let b = b0;
            if ((treeInfo.depth[a] ?? 0) < (treeInfo.depth[b] ?? 0))
                [a, b] = [b, a];
            const diff = (treeInfo.depth[a] ?? 0) - (treeInfo.depth[b] ?? 0);
            for (let k = 0; k < LOG; k += 1) {
                if ((diff & (1 << k)) !== 0)
                    a = up.get(a)[k];
            }
            if (a === b)
                return a;
            for (let k = LOG - 1; k >= 0; k -= 1) {
                const pa = up.get(a)[k] ?? null;
                const pb = up.get(b)[k] ?? null;
                if (pa !== pb) {
                    a = pa;
                    b = pb;
                }
            }
            return up.get(a)[0] ?? root;
        };
        virtualTree = buildVirtualTree(root, options.virtualVertices, treeInfo.tin, lcaFn);
    }
    void pairs;
    return deepFreeze({
        kind: 'tree-decomposition-analysis',
        graphId: graph.id,
        isTree: true,
        root,
        hld,
        centroidTree,
        virtualTree,
    });
}
export function analyzeGraphDecomposition(graph, options = {}) {
    validateEntityKind(graph, ['graph'], 'analyzeGraphDecomposition');
    assertPlainObject(options, 'analyzeGraphDecomposition');
    rejectUnknownKeys(options, ['root', 'includeGomoryHu', 'includeTreewidth'], 'analyzeGraphDecomposition');
    const root = options.root ?? graph.vertices[0] ?? '';
    if (graph.vertices.length > 0 && !graph.vertices.includes(root)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'analyzeGraphDecomposition', `Root vertex "${root}" not found in graph "${graph.id}".`);
    }
    const blockCutTree = buildBlockCutTree(graph.vertices, graph.edges);
    const dominatorTree = graph.vertices.length > 0
        ? buildDominatorTree(graph.vertices, graph.edges, root)
        : { root: null, idom: {}, treeEdges: [] };
    const includeGomoryHu = options.includeGomoryHu ?? true;
    let gomoryHuTree = null;
    if (includeGomoryHu && !graph.directed && graph.vertices.length <= 60) {
        gomoryHuTree = buildGomoryHuTree(graph, (g, s, t) => computeMaxFlow(g, s, t));
    }
    const includeTreewidth = options.includeTreewidth ?? true;
    let treewidthDecomposition = null;
    if (includeTreewidth && graph.vertices.length <= 100) {
        treewidthDecomposition = buildTreewidthDecomposition(graph.vertices, graph.edges);
    }
    return deepFreeze({
        kind: 'graph-decomposition-analysis',
        graphId: graph.id,
        blockCutTree,
        dominatorTree,
        gomoryHuTree,
        treewidthDecomposition,
    });
}
export function checkDegreeSequence(sequence) {
    if (!Array.isArray(sequence)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'checkDegreeSequence', 'Sequence must be an array of integers.');
    }
    const curr = [];
    for (let i = 0; i < sequence.length; i += 1) {
        const v = sequence[i];
        if (typeof v !== 'number' || !Number.isInteger(v) || v < 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'checkDegreeSequence', `Sequence entry at index ${i} must be a non-negative integer.`);
        }
        curr.push(v);
    }
    const steps = [[...curr].sort((a, b) => b - a)];
    let work = [...steps[0]];
    while (work.length > 0) {
        work.sort((a, b) => b - a);
        while (work.length > 0 && work[work.length - 1] === 0) {
            work.pop();
        }
        if (work.length === 0) {
            return deepFreeze({
                kind: 'degree-sequence-check',
                graphical: true,
                sequence: [...sequence],
                steps,
                reason: 'Havel-Hakimi reduced all degrees to 0; sequence is graphical.',
            });
        }
        const d = work.shift();
        if (d > work.length) {
            return deepFreeze({
                kind: 'degree-sequence-check',
                graphical: false,
                sequence: [...sequence],
                steps,
                reason: `Degree ${d} exceeds remaining vertex count (${work.length}).`,
            });
        }
        for (let i = 0; i < d; i += 1) {
            work[i] = work[i] - 1;
            if (work[i] < 0) {
                return deepFreeze({
                    kind: 'degree-sequence-check',
                    graphical: false,
                    sequence: [...sequence],
                    steps,
                    reason: 'Havel-Hakimi produced a negative degree.',
                });
            }
        }
        steps.push([...work].sort((a, b) => b - a));
    }
    return deepFreeze({
        kind: 'degree-sequence-check',
        graphical: true,
        sequence: [...sequence],
        steps,
        reason: 'Sequence is graphical.',
    });
}
/* ============================================================================
 * 19. checkLandauSequence (Landau's Theorem for Tournaments)
 * ========================================================================== */
export function checkLandauSequence(scores) {
    if (!Array.isArray(scores)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'checkLandauSequence', 'Scores must be an array of integers.');
    }
    const sorted = [...scores].map((s, idx) => {
        if (typeof s !== 'number' || !Number.isInteger(s) || s < 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'checkLandauSequence', `Score at index ${idx} must be a non-negative integer.`);
        }
        return s;
    }).sort((a, b) => a - b);
    const n = sorted.length;
    const prefixSums = [];
    const requiredBounds = [];
    let sum = 0;
    let failingIndex = null;
    for (let i = 0; i < n; i += 1) {
        sum += sorted[i];
        const k = i + 1;
        const req = (k * (k - 1)) / 2;
        prefixSums.push(sum);
        requiredBounds.push(req);
        if (sum < req && failingIndex === null) {
            failingIndex = i;
        }
    }
    const totalReq = (n * (n - 1)) / 2;
    if (failingIndex !== null) {
        return deepFreeze({
            kind: 'landau-sequence-check',
            valid: false,
            sortedScores: sorted,
            prefixSums,
            requiredBounds,
            failingIndex,
            reason: `Prefix sum at k=${failingIndex + 1} (${prefixSums[failingIndex]}) < C(${failingIndex + 1}, 2) (${requiredBounds[failingIndex]}).`,
        });
    }
    if (sum !== totalReq) {
        return deepFreeze({
            kind: 'landau-sequence-check',
            valid: false,
            sortedScores: sorted,
            prefixSums,
            requiredBounds,
            failingIndex: n > 0 ? n - 1 : 0,
            reason: `Total score sum (${sum}) != C(${n}, 2) (${totalReq}).`,
        });
    }
    return deepFreeze({
        kind: 'landau-sequence-check',
        valid: true,
        sortedScores: sorted,
        prefixSums,
        requiredBounds,
        failingIndex: null,
        reason: 'Sequence satisfies Landau conditions.',
    });
}
/* ============================================================================
 * 20. verifyResultGraph
 * ========================================================================== */
export function verifyResultGraph(graph, expected = {}) {
    validateEntityKind(graph, ['graph'], 'verifyResultGraph');
    assertPlainObject(expected, 'verifyResultGraph');
    rejectUnknownKeys(expected, ['directed', 'connected', 'tree', 'bipartite', 'eulerian', 'vertexCount', 'edgeCount'], 'verifyResultGraph');
    const errors = [];
    const vertexSet = new Set(graph.vertices);
    for (const e of graph.edges) {
        if (!vertexSet.has(e.from))
            errors.push(`Edge ${e.id} references unknown source "${e.from}".`);
        if (!vertexSet.has(e.to))
            errors.push(`Edge ${e.id} references unknown target "${e.to}".`);
    }
    const analysis = analyzeGraph(graph);
    if (expected.directed !== undefined && graph.directed !== expected.directed) {
        errors.push(`Expected directed=${expected.directed}, got ${graph.directed}.`);
    }
    if (expected.vertexCount !== undefined && analysis.vertexCount !== expected.vertexCount) {
        errors.push(`Expected vertexCount=${expected.vertexCount}, got ${analysis.vertexCount}.`);
    }
    if (expected.edgeCount !== undefined && analysis.edgeCount !== expected.edgeCount) {
        errors.push(`Expected edgeCount=${expected.edgeCount}, got ${analysis.edgeCount}.`);
    }
    if (expected.connected !== undefined && analysis.isConnected !== expected.connected) {
        errors.push(`Expected connected=${expected.connected}, got ${analysis.isConnected}.`);
    }
    if (expected.tree !== undefined && analysis.isTree !== expected.tree) {
        errors.push(`Expected tree=${expected.tree}, got ${analysis.isTree}.`);
    }
    if (expected.bipartite !== undefined && analysis.isBipartite !== expected.bipartite) {
        errors.push(`Expected bipartite=${expected.bipartite}, got ${analysis.isBipartite}.`);
    }
    if (expected.eulerian !== undefined) {
        const euler = solveEuler(graph);
        const hasCircuit = euler.exists && euler.type === 'circuit';
        if (hasCircuit !== expected.eulerian) {
            errors.push(`Expected eulerian=${expected.eulerian}, got ${hasCircuit}.`);
        }
    }
    return deepFreeze({
        kind: 'graph-verification',
        graphId: graph.id,
        valid: errors.length === 0,
        errors,
        summary: {
            vertices: graph.vertices.length,
            edges: graph.edges.length,
            directed: graph.directed,
        },
    });
}
