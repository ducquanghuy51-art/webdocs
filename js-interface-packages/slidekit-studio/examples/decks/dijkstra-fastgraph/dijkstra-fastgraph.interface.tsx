import { createElement, type ReactNode } from 'react';
import { AlgorithmTraceEditorial } from '../../../src/lib';
import { computeDijkstraDeckData } from './dijkstra-fastgraph.compute';

const DIJKSTRA_CODE = `function dijkstra(graph: Graph, source: NodeId, target: NodeId) {
  const dist = initDistances(graph, source, 0);
  const pq = new MinPriorityQueue([[source, 0]]);
  while (!pq.isEmpty()) {
    const [u, d] = pq.popMin();
    if (u === target) return { distance: d, path: reconstructPath(u) };
    for (const [v, weight] of graph.neighbors(u)) {
      if (d + weight < dist[v]) pq.push([v, d + weight]);
    }
  }
}`;

export function createDijkstraSlides(): ReactNode[] {
  const data = computeDijkstraDeckData();

  return [
    createElement(AlgorithmTraceEditorial, {
      key: 'algo-dijkstra-01',
      eyebrow: 'Tin học · Thuật toán Đồ thị (fastgraph)',
      sectionCode: 'GRAPH · DIJKSTRA',
      title: `Tìm Đường đi Ngắn nhất từ ${data.source} đến ${data.target} (Tổng = ${data.distance})`,
      filename: 'dijkstra.ts',
      language: 'typescript',
      code: DIJKSTRA_CODE,
      targetLabel: `Lộ trình tối ưu: ${data.path.join(' → ')}`,
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      fastGraphDemo: true,
      fastGraphSource: 'A',
      fastGraphTarget: 'E',
      frames: [],
      sourceCitation: 'Truy vết & dựng đồ thị thời gian thực bởi fastgraph',
      sectionTag: 'Đồ thị · Dijkstra (1 Slide)',
    }),
  ];
}
