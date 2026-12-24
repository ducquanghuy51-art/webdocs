import type {
  FlowEdgeData,
  GraphAlgorithmStep,
  GraphEdgeData,
  GraphNodeData,
} from '@lib/math';
import type {SceneIR} from 'fastgeo/types';
import {createGraph, dijkstra} from 'fastgraph';
import {buildScene as buildFastGraphScene} from 'fastgraph/ir';

// ============================================================================
// 1. Data Adapters (fromFastGraph*)
// ============================================================================

/** Convert raw graph vertex/edge records into `<GraphCanvas />` props. */
export function fromFastGraphEntity(
  nodes: ReadonlyArray<{id: string; x?: number; y?: number; label?: string}>,
  edges: ReadonlyArray<{
    from: string;
    to: string;
    weight?: number | string;
    directed?: boolean;
  }>,
): {nodes: GraphNodeData[]; edges: GraphEdgeData[]} {
  return {
    nodes: nodes.map((n) => ({...n})),
    edges: edges.map((e) => ({...e, id: `${e.from}-${e.to}`})),
  };
}

/** Convert shortest-path relaxation history into `<GraphAlgorithmView />` steps. */
export function fromFastGraphShortestPath(
  steps: ReadonlyArray<{
    activeNode?: string;
    visitedNodes?: string[];
    relaxedEdges?: string[];
    distances?: Record<string, number | string>;
    caption?: string;
  }>,
): GraphAlgorithmStep[] {
  return steps.map((s) => ({
    activeNodeIds: s.activeNode ? [s.activeNode] : [],
    visitedNodeIds: s.visitedNodes ?? [],
    activeEdgeIds: s.relaxedEdges ?? [],
    nodeBadges: s.distances
      ? Object.fromEntries(
          Object.entries(s.distances).map(([k, v]) => [k, String(v)]),
        )
      : undefined,
    caption: s.caption,
  }));
}

/** Convert MST (Kruskal/Prim) edge selection steps into `<GraphAlgorithmView />` steps. */
export function fromFastGraphMst(
  steps: ReadonlyArray<{
    candidateEdge?: string;
    selectedEdges?: string[];
    rejectedEdges?: string[];
    caption?: string;
  }>,
): GraphAlgorithmStep[] {
  return steps.map((s) => ({
    activeEdgeIds: s.candidateEdge ? [s.candidateEdge] : [],
    selectedEdgeIds: s.selectedEdges ?? [],
    rejectedEdgeIds: s.rejectedEdges ?? [],
    caption: s.caption,
  }));
}

/** Convert max-flow edges into `<GraphFlowNetworkView />` `FlowEdgeData[]`. */
export function fromFastGraphMaxFlow(
  edges: ReadonlyArray<{
    from: string;
    to: string;
    flow: number;
    capacity: number;
  }>,
): FlowEdgeData[] {
  return edges.map((e) => ({...e, id: `${e.from}-${e.to}`}));
}

/** Convert an adjacency/weight matrix into `<HeatmapMatrix />` cells. */
export function fromFastGraphMatrix(
  matrix: ReadonlyArray<ReadonlyArray<number>>,
  labels?: ReadonlyArray<string>,
): {
  xLabels: string[];
  yLabels: string[];
  values: number[][];
} {
  const n = matrix.length;
  const resolvedLabels = labels
    ? [...labels]
    : Array.from({length: n}, (_, i) => String(i + 1));
  return {
    xLabels: resolvedLabels,
    yLabels: resolvedLabels,
    values: matrix.map((row) => [...row]),
  };
}

// ============================================================================
// 2. SceneIR Builders (buildFastGraph*Scene)
// ============================================================================

/** Build `SceneIR` for a shortest-path graph via `fastgraph` for `<FastSceneView />`. */
export function buildFastGraphDijkstraScene(options?: {theme?: string}): SceneIR {
  const graph = createGraph('G_remotion', {
    vertices: ['A', 'B', 'C', 'D'],
    edges: ['A--B/2', 'B--D/3', 'A--C/4', 'C--D/2'],
  });
  dijkstra(graph, 'A', 'D');
  return buildFastGraphScene(graph, {
    theme: (options?.theme ?? 'cinema-dark') as never,
    title: 'Dijkstra A → D',
  }) as unknown as SceneIR;
}
