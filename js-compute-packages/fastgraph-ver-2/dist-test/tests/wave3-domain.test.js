import test from 'node:test';
import assert from 'node:assert/strict';
import { RESERVED_KEYWORDS, DisjointSet, LinkCutTree, MinHeap, MinstdPrng, createContext, createGraph, createGraphFromPoints, createGraphFromPrufer, transformGraph, toPruferCode, BigRatMath, computeDeterminant, computeCyclotomic, getValue, readProp, formatProp, analyzeGraph, analyzeConnectivity, analyzeDag, analyzeExtremal, analyzeGraphClass, analyzeGraphDecomposition, analyzeGraphicMatroid, analyzeTournament, analyzeTree, analyzeTreeDecomposition, analyzeLatticePolygon, computeGraphAlgebra, computeConvexHull, computeFarey, computeMaxFlow, colorGraph, bellmanFord, dijkstra, floydWarshall, solveArborescence, solveBipartiteMatching, solveEuler, solveGeneralMatching, solveGraphCover, solveGridTiling, solveHamilton, solveMST, solveTwoSat, traverseGraph, checkDegreeSequence, checkGraphIsomorphism, checkLandauSequence, verifyResultGraph, renderDegreeTable, renderMatrix, renderTraceTable, renderProofBox, explainEuler, buildTrueFalseItems, } from '../src/index.js';
import { isFastGraphError } from '../src/errors/index.js';
test('wave3 data structures: DisjointSet, MinHeap, MinstdPrng', () => {
    const dsu = new DisjointSet(['A', 'B', 'C', 'D']);
    assert.equal(dsu.count, 4);
    assert.equal(dsu.union('A', 'B'), true);
    assert.equal(dsu.union('A', 'B'), false);
    assert.equal(dsu.connected('A', 'B'), true);
    assert.equal(dsu.size('A'), 2);
    assert.equal(dsu.count, 3);
    const heap = new MinHeap((a, b) => a - b);
    heap.push(5);
    heap.push(1);
    heap.push(3);
    assert.equal(heap.pop(), 1);
    assert.equal(heap.pop(), 3);
    assert.equal(heap.pop(), 5);
    assert.equal(heap.isEmpty(), true);
    const p1 = new MinstdPrng(42);
    const p2 = new MinstdPrng(42);
    assert.equal(p1.nextInt(), p2.nextInt());
    assert.equal(p1.next(), p2.next());
    assert.deepEqual(p1.shuffle([1, 2, 3, 4]), p2.shuffle([1, 2, 3, 4]));
});
test('wave3 createGraph DSL, 7 presets, points, transform & deepFreeze', () => {
    assert.ok(RESERVED_KEYWORDS.includes('complete'));
    assert.throws(() => createGraph('complete', 'path:3'), isFastGraphError);
    const ctx = createContext();
    const gDsl = createGraph('G_dsl', 'A--B/2, B--C/3, A->C/5', ctx);
    assert.equal(ctx.has('G_dsl'), true);
    assert.equal(gDsl.directed, true);
    assert.equal(gDsl.weighted, true);
    assert.ok(Object.isFrozen(gDsl));
    assert.ok(Object.isFrozen(gDsl.edges));
    assert.ok(Object.isFrozen(gDsl.edges[0]));
    const k4 = createGraph('K4', 'complete:4');
    assert.equal(k4.vertices.length, 4);
    assert.equal(k4.edges.length, 6);
    const c5 = createGraph('C5', 'cycle:5');
    assert.equal(c5.edges.length, 5);
    const p4 = createGraph('P4', 'path:4');
    assert.equal(p4.edges.length, 3);
    const w5 = createGraph('W5', 'wheel:5');
    assert.equal(w5.vertices.length, 5);
    assert.equal(w5.edges.length, 8);
    const s5 = createGraph('S5', 'star:5');
    assert.equal(s5.vertices.length, 5);
    assert.equal(s5.edges.length, 4);
    const grid23 = createGraph('Grid23', 'grid:2,3');
    assert.equal(grid23.vertices.length, 6);
    assert.equal(grid23.edges.length, 7);
    const k23 = createGraph('K23', 'bipartite:2,3');
    assert.equal(k23.vertices.length, 5);
    assert.equal(k23.edges.length, 6);
    const pts = createGraphFromPoints('Pts', [
        [0, 0],
        [3, 0],
        [0, 4],
    ]);
    assert.equal(pts.edges.length, 3);
    const comp = transformGraph('C5_comp', c5, 'complement');
    assert.equal(comp.edges.length, 5);
});
test('wave3 Prufer bijection: createGraphFromPrufer <-> toPruferCode', () => {
    const code = [4, 4, 4, 5];
    const tree = createGraphFromPrufer('T_prufer', code);
    assert.equal(tree.vertices.length, 6);
    assert.equal(tree.edges.length, 5);
    const back = toPruferCode(tree);
    assert.deepEqual(back.code, code);
    assert.ok(Object.isFrozen(back));
});
test('wave3 BigRatMath, computeDeterminant, computeCyclotomic, prop helpers', () => {
    const r = BigRatMath.add(BigRatMath.parse('1/3'), BigRatMath.parse('1/6'));
    assert.equal(BigRatMath.toString(r), '1/2');
    const det = computeDeterminant([
        [1, 2, 3],
        [0, 4, 5],
        [1, 0, 6],
    ]);
    assert.equal(det.value, 22);
    assert.equal(det.display, '22');
    const phi6 = computeCyclotomic(6);
    // Phi_6(x) = x^2 - x + 1
    assert.deepEqual(phi6.coefficients, [1, -1, 1]);
    assert.equal(phi6.degree, 2);
    assert.equal(getValue({ a: { b: 42 } }, 'a.b'), 42);
    assert.equal(readProp({ x: 'ok' }, 'x'), 'ok');
    assert.throws(() => readProp({}, 'missing'), isFastGraphError);
    assert.equal(formatProp(r), '1/2');
});
test('wave3 shortest paths, MST, matching, coloring, max flow, traversal', () => {
    const g = createGraph('W_net', 'A--B/4, A--C/2, C--B/1, B--D/5, C--D/8, D--E/2');
    const sp = dijkstra(g, 'A', 'E');
    assert.equal(sp.distance, 10);
    assert.deepEqual(sp.path, ['A', 'C', 'B', 'D', 'E']);
    const fw = floydWarshall(g);
    assert.equal(fw.hasNegativeCycle, false);
    const idxA = fw.vertices.indexOf('A');
    const idxE = fw.vertices.indexOf('E');
    assert.equal(fw.matrix[idxA]?.[idxE], 10);
    const mstK = solveMST(g, { algorithm: 'kruskal' });
    const mstP = solveMST(g, { algorithm: 'prim' });
    assert.equal(mstK.totalWeight, 10);
    assert.equal(mstP.totalWeight, 10);
    assert.equal(mstK.isSpanningTree, true);
    const flowG = createGraph('FlowNet', 'S->A/10, S->C/10, A->B/4, A->C/2, A->D/8, C->D/9, D->B/6, B->T/10, D->T/10');
    const mf = computeMaxFlow(flowG, 'S', 'T');
    assert.equal(mf.maxFlow, 19);
    const k4 = createGraph('K4_col', 'complete:4');
    const col = colorGraph(k4, { algorithm: 'dsatur' });
    assert.equal(col.chromaticNumber, 4);
    assert.equal(col.valid, true);
    const bip = createGraph('Bip33', 'u1--v1, u1--v2, u2--v2, u3--v3');
    const match = solveBipartiteMatching(bip);
    assert.equal(match.size, 3);
    assert.equal(match.isPerfect, true);
    const bfs = traverseGraph(g, 'A', { order: 'bfs' });
    assert.equal(bfs.visited[0], 'A');
    assert.equal(bfs.visited.length, 5);
});
test('wave3 Euler, Hamilton, GridTiling & AbortSignalLike', () => {
    const c4 = createGraph('C4_eh', 'cycle:4');
    const euler = solveEuler(c4);
    assert.equal(euler.exists, true);
    assert.equal(euler.type, 'circuit');
    assert.equal(euler.trail.length, 5);
    const ham = solveHamilton(c4, { cycle: true });
    assert.equal(ham.exists, true);
    assert.equal(ham.closed, true);
    assert.equal(ham.path.length, 5);
    const tiling = solveGridTiling(2, 3, { maxSolutions: 10 });
    assert.equal(tiling.solvable, true);
    assert.equal(tiling.count, 3); // 2x3 grid has 3 domino tilings
    assert.throws(() => solveGridTiling(4, 4, { signal: { aborted: true } }), (err) => isFastGraphError(err) && err.code === 'ABORTED');
    assert.throws(() => solveHamilton(c4, { signal: { aborted: true } }), (err) => isFastGraphError(err) && err.code === 'ABORTED');
});
test('wave3 geometry, combinatorics, algebra & sequence verifiers', () => {
    // Convex hull of unit square + interior point
    const hull = computeConvexHull([
        [0, 0],
        [2, 0],
        [2, 2],
        [0, 2],
        [1, 1],
    ]);
    assert.equal(hull.vertexCount, 4);
    assert.equal(hull.area, 4);
    assert.equal(hull.interiorCount, 1);
    // Pick's theorem on 2x2 square: A = 4, B = 8, I = 1 => 1 + 8/2 - 1 = 4
    const pick = analyzeLatticePolygon([
        [0, 0],
        [2, 0],
        [2, 2],
        [0, 2],
    ]);
    assert.equal(pick.area, 4);
    assert.equal(pick.boundaryPoints, 8);
    assert.equal(pick.interiorPoints, 1);
    // Farey F_4: 0/1, 1/4, 1/3, 1/2, 2/3, 3/4, 1/1 (7 terms)
    const f4 = computeFarey(4);
    assert.equal(f4.length, 7);
    assert.deepEqual(f4.strings, ['0/1', '1/4', '1/3', '1/2', '2/3', '3/4', '1/1']);
    // Turan's theorem: ex(6, K_3) = 9
    const turan = analyzeExtremal(6, { forbiddenClique: 3 });
    assert.equal(turan.turanEdges, 9);
    // Tournament
    const t3 = createGraph('T3', 'A->B, B->C, C->A');
    const ta = analyzeTournament(t3);
    assert.equal(ta.isTournament, true);
    assert.equal(ta.threeCycleCount, 1);
    assert.equal(ta.hamiltonianPath.length, 3);
    // Graph algebra: K_4 has 4 triangles and 4^(4-2) = 16 spanning trees
    const k4 = createGraph('K4_alg', 'complete:4');
    const alg = computeGraphAlgebra(k4);
    assert.equal(alg.triangleCount, 4);
    assert.equal(alg.spanningTreeCount, 16);
    assert.equal(alg.incidenceMatrix.length, 4);
    assert.equal(alg.incidenceMatrix[0]?.length, 6);
    assert.equal(alg.edgeIds.length, 6);
    // Directed incidence matrix: A->B has +1 at A, -1 at B
    const dirInc = computeGraphAlgebra(createGraph('Dir_inc', 'A->B'));
    assert.deepEqual(dirInc.incidenceMatrix, [[1], [-1]]);
    // Walk counting A^k: in K_4, A^2 has 3 on diagonal (degree) and 2 off-diagonal
    const k4Walks = computeGraphAlgebra(k4, { walkLength: 2 });
    assert.equal(k4Walks.walkLength, 2);
    assert.deepEqual(k4Walks.walkMatrix?.[0], [3, 2, 2, 2]);
    // Hypercube Q_3: 8 vertices, 12 edges, 3-regular, bipartite, planar
    const q3 = createGraph('Q3_hc', 'hypercube:3');
    const q3a = analyzeGraph(q3);
    assert.equal(q3a.vertexCount, 8);
    assert.equal(q3a.edgeCount, 12);
    assert.equal(q3a.minDegree, 3);
    assert.equal(q3a.maxDegree, 3);
    assert.equal(q3a.isBipartite, true);
    assert.equal(q3a.isPlanar, true);
    // Havel-Hakimi & Landau & verifyResultGraph
    assert.equal(checkDegreeSequence([3, 3, 2, 2, 2]).graphical, true);
    assert.equal(checkDegreeSequence([3, 3, 1]).graphical, false);
    assert.equal(checkLandauSequence([1, 1, 1]).valid, true);
    assert.equal(checkLandauSequence([0, 0, 3]).valid, false);
    assert.equal(verifyResultGraph(k4, { connected: true, vertexCount: 4, edgeCount: 6 }).valid, true);
});
test('wave3 serialization renderers & pedagogical helpers', () => {
    const c4 = createGraph('C4_ser', 'cycle:4');
    const degTable = renderDegreeTable(c4);
    assert.ok(degTable.includes('Vertex'));
    assert.ok(degTable.includes('v1'));
    const matStr = renderMatrix([
        [1, 0],
        [0, 1],
    ]);
    assert.ok(matStr.includes('[ 1  0 ]'));
    const traceStr = renderTraceTable([{ step: 1, node: 'A', dist: 0 }]);
    assert.ok(traceStr.includes('step'));
    const box = renderProofBox('Theorem', ['A = I + B/2 - 1']);
    assert.ok(box.includes('Theorem'));
    assert.ok(box.includes('A = I + B/2 - 1'));
    const explanation = explainEuler(c4);
    assert.ok(explanation.includes('CIRCUIT'));
    const tf = buildTrueFalseItems([
        { statement: 'Every tree is bipartite.', answer: true, explanation: 'Trees have no odd cycles.' },
    ]);
    assert.equal(tf.length, 1);
    assert.equal(tf[0]?.id, 'tf_1');
    assert.ok(Object.isFrozen(tf));
    assert.ok(Object.isFrozen(tf[0]));
});
test('wave3 THCS graph properties: multigraph, loops, parity, leaves, bridges, planarity & local edits', () => {
    // 1. Multigraph & self-loop detection + simplify
    const multi = createGraph('Multi_thcs', {
        vertices: ['A', 'B', 'C', 'D'],
        edges: ['A--B', 'A--B', 'A--A', 'B--C'],
    });
    const ma = analyzeGraph(multi);
    assert.equal(ma.isSimple, false);
    assert.equal(ma.selfLoopCount, 1);
    assert.deepEqual(ma.selfLoopVertices, ['A']);
    assert.equal(ma.parallelEdgeCount, 1);
    assert.deepEqual(ma.isolatedVertices, ['D']);
    assert.deepEqual(ma.leafVertices, ['C']);
    // deg(A)=4 (2 from A--B, 2 from A--A), deg(B)=3, deg(C)=1, deg(D)=0
    assert.deepEqual(ma.evenDegreeVertices, ['A', 'D']);
    assert.deepEqual(ma.oddDegreeVertices, ['B', 'C']);
    const simplified = transformGraph('Multi_simple', multi, 'simplify');
    const sa = analyzeGraph(simplified);
    assert.equal(sa.isSimple, true);
    assert.equal(sa.selfLoopCount, 0);
    assert.equal(sa.parallelEdgeCount, 0);
    assert.equal(sa.edgeCount, 2);
    // 2. Bridges (cut edges): A--B--C--D with A--C cycle => only C--D is a bridge
    const bridgeGraph = createGraph('Bridge_thcs', 'A--B, B--C, C--A, C--D');
    const ba = analyzeGraph(bridgeGraph);
    assert.equal(ba.bridges.length, 1);
    assert.equal(ba.bridges[0]?.from, 'C');
    assert.equal(ba.bridges[0]?.to, 'D');
    // Parallel edge is never a bridge
    assert.equal(ma.bridges.length, 1);
    assert.equal(ma.bridges[0]?.from, 'B');
    assert.equal(ma.bridges[0]?.to, 'C');
    // 3. Planarity & Euler face count
    const k4 = analyzeGraph(createGraph('K4_pl', 'complete:4'));
    assert.equal(k4.isPlanar, true);
    assert.equal(k4.faceCount, 4); // 6 - 4 + 1 + 1 = 4
    const c4 = analyzeGraph(createGraph('C4_pl', 'cycle:4'));
    assert.equal(c4.isPlanar, true);
    assert.equal(c4.faceCount, 2);
    const k5 = analyzeGraph(createGraph('K5_pl', 'complete:5'));
    assert.equal(k5.isPlanar, false);
    assert.equal(k5.faceCount, null);
    const k33 = analyzeGraph(createGraph('K33_pl', 'u1--v1, u1--v2, u1--v3, u2--v1, u2--v2, u2--v3, u3--v1, u3--v2, u3--v3'));
    assert.equal(k33.isPlanar, false);
    assert.equal(k33.faceCount, null);
    // 4. Local graph edits: add-vertex, add-edge, remove-edge, remove-vertex
    const g1 = transformGraph('G_v', createGraph('G_base', 'A--B'), 'add-vertex', { vertex: 'C' });
    assert.deepEqual(g1.vertices, ['A', 'B', 'C']);
    const g2 = transformGraph('G_e', g1, 'add-edge', { u: 'B', v: 'C', weight: 5 });
    assert.equal(g2.edges.length, 2);
    const g3 = transformGraph('G_re', g2, 'remove-edge', { u: 'A', v: 'B' });
    assert.equal(g3.edges.length, 1);
    const g4 = transformGraph('G_rv', g3, 'remove-vertex', { vertex: 'A' });
    assert.deepEqual(g4.vertices, ['B', 'C']);
    assert.equal(g4.edges.length, 1);
});
test('wave3 THPT rooted, binary & k-ary trees: presets & analyzeTree', () => {
    const bt7 = createGraph('BT7', 'binary-tree:7');
    const ta7 = analyzeTree(bt7, { root: 'v1' });
    assert.equal(ta7.isTree, true);
    assert.equal(ta7.root, 'v1');
    assert.equal(ta7.height, 2);
    assert.equal(ta7.maxBranchingFactor, 2);
    assert.equal(ta7.isBinaryTree, true);
    assert.equal(ta7.isFullBinaryTree, true);
    assert.equal(ta7.fitsArity, true);
    assert.deepEqual(ta7.children.v1, ['v2', 'v3']);
    assert.equal(ta7.subtreeSize.v1, 7);
    assert.equal(ta7.subtreeSize.v2, 3);
    assert.deepEqual(ta7.leaves, ['v4', 'v5', 'v6', 'v7']);
    assert.equal(ta7.preorder[0], 'v1');
    assert.equal(ta7.postorder[6], 'v1');
    assert.deepEqual(ta7.levelOrder, ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7']);
    // k-ary tree: ternary (k=3) with 10 vertices => not binary, fits arity=3
    const kt = createGraph('K3_10', 'kary:3,10');
    const taK = analyzeTree(kt, { root: 'v1', arity: 3 });
    assert.equal(taK.isTree, true);
    assert.equal(taK.maxBranchingFactor, 3);
    assert.equal(taK.isBinaryTree, false);
    assert.equal(taK.fitsArity, true);
    assert.deepEqual(taK.children.v1, ['v2', 'v3', 'v4']);
    // Non-tree (cycle)
    const c4 = analyzeTree(createGraph('C4_nt', 'cycle:4'));
    assert.equal(c4.isTree, false);
    assert.equal(c4.height, null);
});
test('wave3 HSG special graphs & invariants: DAG, regular/Petersen, planar dual & subdivision', () => {
    // 1. DAG & Topological Sort + Longest Path
    const dag = createGraph('DAG_hsg', 'A->B, A->C, B->D, C->D, D->E');
    const da = analyzeDag(dag);
    assert.equal(da.isDag, true);
    assert.deepEqual(da.sources, ['A']);
    assert.deepEqual(da.sinks, ['E']);
    assert.equal(da.topologicalOrder[0], 'A');
    assert.equal(da.topologicalOrder[4], 'E');
    assert.equal(da.longestPathLength, 3);
    assert.equal(da.longestPath.length, 4);
    assert.equal(analyzeGraph(dag).isDag, true);
    const cyclic = createGraph('Cyc_hsg', 'A->B, B->C, C->A');
    assert.equal(analyzeDag(cyclic).isDag, false);
    // 2. Regular & Petersen graphs
    const pet = createGraph('Petersen', 'petersen');
    const pa = analyzeGraph(pet);
    assert.equal(pa.vertexCount, 10);
    assert.equal(pa.edgeCount, 15);
    assert.equal(pa.isRegular, true);
    assert.equal(pa.regularityDegree, 3);
    assert.equal(pa.girth, 5);
    assert.equal(pa.isPlanar, false);
    const reg = createGraph('Reg_6_3', 'regular:6,3');
    const ra = analyzeGraph(reg);
    assert.equal(ra.vertexCount, 6);
    assert.equal(ra.edgeCount, 9);
    assert.equal(ra.isRegular, true);
    assert.equal(ra.regularityDegree, 3);
    // 3. Planar Dual Graph G*: K4* is 4-vertex, 6-edge, 3-regular; C4* has 2 vertices, 4 edges
    const k4Dual = transformGraph('K4_dual', createGraph('K4_d', 'complete:4'), 'dual');
    const k4da = analyzeGraph(k4Dual);
    assert.equal(k4da.vertexCount, 4);
    assert.equal(k4da.edgeCount, 6);
    assert.equal(k4da.isRegular, true);
    assert.equal(k4da.regularityDegree, 3);
    const c4Dual = transformGraph('C4_dual', createGraph('C4_d', 'cycle:4'), 'dual');
    assert.equal(c4Dual.vertices.length, 2);
    assert.equal(c4Dual.edges.length, 4);
    assert.throws(() => transformGraph('K5_dual', createGraph('K5_d', 'complete:5'), 'dual'));
    // 4. Graph Subdivision
    const k3 = createGraph('K3_sub', 'cycle:3');
    const sub = transformGraph('K3_subdivided', k3, 'subdivide');
    assert.equal(sub.vertices.length, 6);
    assert.equal(sub.edges.length, 6);
    const sub2 = transformGraph('K3_sub2', k3, 'subdivide', { times: 2 });
    assert.equal(sub2.vertices.length, 9);
    assert.equal(sub2.edges.length, 9);
});
test('wave3 HSG connectivity & DFS: articulation, BCC, 2-ECC/BridgeTree, SCC/Condensation, DFS edges & 2-SAT', () => {
    // 1. Undirected: two triangles A-B-C and D-E-F joined by bridge C-D
    const gUndir = createGraph('Bowtie_bridge', 'A--B, B--C, C--A, C--D, D--E, E--F, F--D');
    const cu = analyzeConnectivity(gUndir, { start: 'A' });
    assert.deepEqual(cu.articulationPoints, ['C', 'D']);
    assert.equal(cu.bridges.length, 1);
    assert.equal(cu.biconnectedComponents.length, 3);
    assert.equal(cu.twoEdgeConnectedComponents.length, 2);
    assert.equal(cu.bridgeTree.vertices.length, 2);
    assert.equal(cu.bridgeTree.edges.length, 1);
    assert.ok(cu.edgeClassification.some((e) => e.type === 'tree'));
    assert.ok(cu.edgeClassification.some((e) => e.type === 'back'));
    // 2. Directed: SCC + Condensation DAG + forward/cross/back edges
    const gDir = createGraph('SCC_dir', 'A->B, B->C, C->A, C->D, A->C, B->D, E->B');
    const cd = analyzeConnectivity(gDir, { start: 'A' });
    assert.equal(cd.isStronglyConnected, false);
    assert.equal(cd.stronglyConnectedComponents.length, 3); // {E}, {A,B,C}, {D}
    assert.equal(cd.condensationDag.vertices.length, 3);
    assert.equal(cd.condensationDag.edges.length, 2);
    assert.ok(cd.edgeClassification.some((e) => e.type === 'back'));
    assert.ok(cd.edgeClassification.some((e) => e.type === 'forward'));
    assert.ok(cd.edgeClassification.some((e) => e.type === 'cross'));
    // 3. 2-SAT satisfiable & unsatisfiable
    const sat = solveTwoSat([
        ['x', 'y'],
        ['!x', 'z'],
        ['!y', '!z'],
    ]);
    assert.equal(sat.satisfiable, true);
    const { x, y, z } = sat.assignment;
    assert.ok((x || y) && (!x || z) && (!y || !z));
    const unsat = solveTwoSat([
        ['x', 'x'],
        ['!x', '!x'],
    ]);
    assert.equal(unsat.satisfiable, false);
    assert.deepEqual(unsat.assignment, {});
});
test('wave3 HSG tree advanced & Bellman-Ford: LCA, diameter/center, centroids, Euler tour & negative cycle', () => {
    // 1. Tree: path 1-2-3-4-5 plus branch 3-6
    const tree = createGraph('Tree_adv', 'v1--v2, v2--v3, v3--v4, v4--v5, v3--v6');
    const ta = analyzeTree(tree, {
        root: 'v1',
        lcaQueries: [
            ['v5', 'v6'],
            ['v2', 'v5'],
        ],
    });
    assert.equal(ta.diameter, 4);
    assert.equal(ta.diameterPath.length, 5);
    assert.deepEqual(ta.centers, ['v3']);
    assert.deepEqual(ta.centroids, ['v3']);
    assert.equal(ta.eulerTour.length, 6);
    assert.ok(ta.tin.v3 <= ta.tin.v5 && ta.tin.v5 <= ta.tout.v3);
    assert.equal(ta.lcaResults[0]?.lca, 'v3');
    assert.equal(ta.lcaResults[0]?.distance, 3);
    assert.equal(ta.lcaResults[1]?.lca, 'v2');
    assert.equal(ta.lcaResults[1]?.distance, 3);
    // 2. Bellman-Ford with negative edge weights (no cycle)
    const bfPos = bellmanFord(createGraph('BF_ok', 'A->B/4, A->C/5, B->C/-2, C->D/3'), 'A', { target: 'D' });
    assert.equal(bfPos.hasNegativeCycle, false);
    assert.equal(bfPos.distance, 5);
    assert.deepEqual(bfPos.path, ['A', 'B', 'C', 'D']);
    // 3. Bellman-Ford with negative cycle
    const bfNeg = bellmanFord(createGraph('BF_neg', 'A->B/1, B->C/-3, C->A/1'), 'A');
    assert.equal(bfNeg.hasNegativeCycle, true);
    assert.ok(bfNeg.negativeCycle.length >= 4);
});
test('wave3 HSG covering, clique & Hungarian weighted matching', () => {
    // 1. Bipartite König MVC, MIS, Edge Cover
    const bp = createGraph('BP_cov', 'u1--v1, u1--v2, u2--v1');
    const bpc = solveGraphCover(bp);
    assert.equal(bpc.isBipartite, true);
    assert.equal(bpc.minimumVertexCover.length, 2); // {u1, v1} or {u1, u2}
    assert.equal(bpc.maximumIndependentSet.length, 2);
    assert.equal(bpc.cliqueNumber, 2);
    assert.equal(bpc.hasEdgeCover, true);
    assert.equal(bpc.minimumEdgeCover.length, 2);
    // 2. General graph: K_4 has cliqueNumber = 4, MIS = 1, MVC = 3
    const k4c = solveGraphCover(createGraph('K4_cov', 'complete:4'));
    assert.equal(k4c.isBipartite, false);
    assert.equal(k4c.cliqueNumber, 4);
    assert.equal(k4c.maximumIndependentSet.length, 1);
    assert.equal(k4c.minimumVertexCover.length, 3);
    // 3. DAG Minimum Path Cover: A->B, B->C, D->E => 2 paths ([A,B,C], [D,E])
    const dag = createGraph('DAG_pc', 'A->B, B->C, D->E');
    const dcov = solveGraphCover(dag);
    assert.equal(dcov.isDag, true);
    assert.equal(dcov.dagPathCover?.length, 2);
    // 4. Hungarian weighted bipartite matching (min & max)
    const wbp = createGraph('WBP_hun', {
        weighted: true,
        edges: [
            { from: 'u1', to: 'v1', weight: 10 },
            { from: 'u1', to: 'v2', weight: 1 },
            { from: 'u2', to: 'v1', weight: 2 },
            { from: 'u2', to: 'v2', weight: 10 },
        ],
    });
    const minMatch = solveBipartiteMatching(wbp, {
        left: ['u1', 'u2'],
        right: ['v1', 'v2'],
        weighted: true,
        objective: 'min',
    });
    assert.equal(minMatch.size, 2);
    assert.equal(minMatch.totalWeight, 3); // u1-v2 (1) + u2-v1 (2)
    const maxMatch = solveBipartiteMatching(wbp, {
        left: ['u1', 'u2'],
        right: ['v1', 'v2'],
        weighted: true,
        objective: 'max',
    });
    assert.equal(maxMatch.size, 2);
    assert.equal(maxMatch.totalWeight, 20); // u1-v1 (10) + u2-v2 (10)
});
test('wave3 Olympiad coloring, chromatic poly, Ramsey, Turan & graph classes', () => {
    // 1. Edge coloring (chromaticIndex): K_3 has chromaticIndex = 3
    const k3 = createGraph('K3_ec', 'complete:3');
    const ec = colorGraph(k3, { target: 'edges', algorithm: 'exact' });
    assert.equal(ec.target, 'edges');
    assert.equal(ec.chromaticIndex, 3);
    assert.equal(ec.valid, true);
    // 2. Chromatic polynomial: P(K_3, k) = k(k-1)(k-2) = k^3 - 3k^2 + 2k => [0, 2, -3, 1]
    const algK3 = computeGraphAlgebra(k3, { chromaticPolynomial: true });
    assert.deepEqual(algK3.chromaticPolynomialCoefficients, [0, 2, -3, 1]);
    assert.equal(algK3.chromaticPolynomialExpression, 'k^3 - 3k^2 + 2k');
    // 3. Ramsey R(3, 3) = 6 & C_5 is a witness avoiding K_3 and independent set of size 3
    const c5 = createGraph('C5_ram', 'cycle:5');
    const ram = analyzeExtremal(c5, { ramsey: [3, 3] });
    assert.equal(ram.ramseyResult?.exact, 6);
    assert.equal(ram.ramseyResult?.isRamseyWitness, true);
    // 4. Turán graph T(6, 2) = K_{3,3} has 9 edges
    const tur = createGraph('T6_2', 'turan:6,2');
    const ta = analyzeGraph(tur);
    assert.equal(ta.vertexCount, 6);
    assert.equal(ta.edgeCount, 9);
    assert.equal(ta.isBipartite, true);
    // 5. Chordal, Interval & Perfect graph recognition
    const path4 = createGraph('P4_cls', 'path:4');
    const pc = analyzeGraphClass(path4);
    assert.equal(pc.isChordal, true);
    assert.equal(pc.isIntervalGraph, true);
    assert.equal(pc.isPerfect, true);
    assert.ok(pc.intervals !== null);
    // C_5 is neither chordal, interval, nor perfect
    const c5c = analyzeGraphClass(c5);
    assert.equal(c5c.isChordal, false);
    assert.equal(c5c.isIntervalGraph, false);
    assert.equal(c5c.isPerfect, false);
});
test('wave3 Olympiad isomorphism, automorphisms, spectrum & expander invariants', () => {
    // 1. Isomorphism & Automorphisms
    const c4a = createGraph('C4_iso_a', 'cycle:4');
    const c4b = createGraph('C4_iso_b', 'x1--x2, x2--x3, x3--x4, x4--x1');
    const iso = checkGraphIsomorphism(c4a, c4b);
    assert.equal(iso.isomorphic, true);
    assert.ok(iso.mapping !== null);
    const autC4 = checkGraphIsomorphism(c4a, c4a, { countAutomorphisms: true });
    assert.equal(autC4.automorphismCount, 8); // Dihedral group D_4
    assert.equal(autC4.isVertexTransitive, true);
    const p4 = createGraph('P4_iso', 'path:4');
    assert.equal(checkGraphIsomorphism(c4a, p4).isomorphic, false);
    // 2. Graph Spectrum & Expander (K_4: adj spec [3, -1, -1, -1], laplacian [0, 4, 4, 4])
    const k4 = createGraph('K4_spec', 'complete:4');
    const spec = computeGraphAlgebra(k4, { spectrum: true });
    assert.deepEqual(spec.adjacencySpectrum, [3, -1, -1, -1]);
    assert.deepEqual(spec.laplacianSpectrum, [0, 4, 4, 4]);
    assert.equal(spec.algebraicConnectivity, 4);
    assert.equal(spec.spectralGap, 4); // 3 - (-1) = 4
    assert.equal(spec.cheegerConstant, 2); // min cut/size for K_4 is 4/2 = 2
});
test('wave3 Olympiad decompositions & dynamic trees: LCT, Arborescence, HLD/Centroid/Virtual, Block-Cut, Dominator, Gomory-Hu & Treewidth', () => {
    // 1. Link-Cut Tree: dynamic link, cut, connected, pathSum
    const lct = new LinkCutTree(['A', 'B', 'C', 'D'], { A: 2, B: 3, C: 5, D: 7 });
    assert.equal(lct.connected('A', 'C'), false);
    lct.link('A', 'B');
    lct.link('B', 'C');
    lct.link('B', 'D');
    assert.equal(lct.connected('A', 'C'), true);
    assert.equal(lct.pathSum('A', 'C'), 10); // 2 + 3 + 5
    assert.equal(lct.cut('B', 'C'), true);
    assert.equal(lct.connected('A', 'C'), false);
    // 2. Edmonds Arborescence (Directed MST)
    const dirTree = createGraph('Arb', 'R->A/5, R->B/1, B->A/2, A->C/3, B->C/10');
    const arb = solveArborescence(dirTree, 'R');
    assert.equal(arb.exists, true);
    assert.equal(arb.totalWeight, 6); // R->B (1) + B->A (2) + A->C (3) = 6
    assert.equal(arb.edges.length, 3);
    // 3. Tree Decomposition: HLD, Centroid Tree, Virtual Tree
    const tree = createGraph('Tree_dec', 'v1--v2, v2--v3, v3--v4, v4--v5, v3--v6');
    const td = analyzeTreeDecomposition(tree, { root: 'v1', virtualVertices: ['v5', 'v6'] });
    assert.equal(td.isTree, true);
    assert.ok(td.hld !== null);
    assert.ok(td.hld.pathIntervals('v5', 'v6').length >= 1);
    assert.equal(td.centroidTree?.root, 'v3');
    assert.ok(td.virtualTree !== null);
    assert.ok(td.virtualTree.vertices.includes('v3')); // LCA(v5, v6) = v3
    // 4. Graph Decomposition: Block-Cut Tree, Dominator Tree, Gomory-Hu Tree, Treewidth
    const bowtie = createGraph('Bowtie_dec', 'A--B, B--C, C--A, C--D, D--E, E--F, F--D');
    const gd = analyzeGraphDecomposition(bowtie, { root: 'A' });
    assert.equal(gd.blockCutTree.vertices.length, 5); // 2 articulation points + 3 blocks
    assert.equal(gd.blockCutTree.edges.length, 4);
    assert.equal(gd.dominatorTree.idom.E, 'D');
    assert.equal(gd.gomoryHuTree?.edges.length, 5); // n - 1 = 5
    assert.equal(gd.treewidthDecomposition?.treewidth, 2); // outerplanar / triangles => tw = 2
});
test('wave3 Olympiad MCMF, lower-bound flow, Blossom, Graphic Matroid, Cayley & Erdos-Renyi', () => {
    // 1. Min-Cost Max-Flow + Residual Graph
    const fn = createGraph('MCMF_g', {
        directed: true,
        weighted: true,
        edges: [
            { id: 'e1', from: 'S', to: 'A', weight: 2 },
            { id: 'e2', from: 'S', to: 'B', weight: 2 },
            { id: 'e3', from: 'A', to: 'T', weight: 2 },
            { id: 'e4', from: 'B', to: 'T', weight: 2 },
            { id: 'e5', from: 'A', to: 'B', weight: 1 },
        ],
    });
    const mcmf = computeMaxFlow(fn, 'S', 'T', {
        mode: 'min-cost-max-flow',
        costs: { e1: 1, e2: 5, e3: 5, e4: 1, e5: 1 },
    });
    assert.equal(mcmf.maxFlow, 4);
    // 2 units via S->A->T (cost 12) + 2 units via S->B->T (cost 12) => total 24
    assert.equal(mcmf.totalCost, 24);
    assert.equal(mcmf.residualGraph.kind, 'graph');
    // 2. Lower-Bound Flow & Circulation
    const lb = computeMaxFlow(fn, 'S', 'T', {
        mode: 'lower-bound',
        lowerBounds: { e1: 1, e4: 1 },
    });
    assert.equal(lb.feasible, true);
    assert.equal(lb.maxFlow, 4);
    const circ = createGraph('Circ_g', {
        directed: true,
        weighted: true,
        edges: [
            { id: 'c1', from: 'A', to: 'B', weight: 3 },
            { id: 'c2', from: 'B', to: 'A', weight: 3 },
        ],
    });
    const circOk = computeMaxFlow(circ, 'A', 'A', {
        mode: 'circulation',
        lowerBounds: { c1: 2, c2: 2 },
    });
    assert.equal(circOk.feasible, true);
    // 3. Edmonds' Blossom General Matching: Petersen graph (10 vertices, 5-cycles) has perfect matching of size 5
    const pet = createGraph('Pet_blossom', 'petersen');
    const gm = solveGeneralMatching(pet);
    assert.equal(gm.size, 5);
    assert.equal(gm.isPerfect, true);
    // 4. Graphic Matroid M(K_4): rank = 3, nullity = 3, 3 fundamental cycles
    const k4 = createGraph('K4_mat', 'complete:4');
    const mat = analyzeGraphicMatroid(k4);
    assert.equal(mat.rank, 3);
    assert.equal(mat.nullity, 3);
    assert.equal(mat.basisEdgeIds.length, 3);
    assert.equal(mat.fundamentalCycles.length, 3);
    assert.equal(analyzeGraphicMatroid(k4, { edgeSubset: mat.basisEdgeIds }).isIndependent, true);
    assert.equal(analyzeGraphicMatroid(k4).isIndependent, false);
    // 5. Cayley Z_8 with generators {1, 3} (4-regular? 1,-1,3,-3 mod 8 => 4-regular) & Erdos-Renyi G(10, 50%)
    const cay = createGraph('Cay_8', 'cayley:8,1,3');
    const caya = analyzeGraph(cay);
    assert.equal(caya.vertexCount, 8);
    assert.equal(caya.isRegular, true);
    assert.equal(caya.regularityDegree, 4);
    const er = createGraph('ER_10', 'erdos-renyi:10,50,123');
    assert.equal(er.vertices.length, 10);
});
