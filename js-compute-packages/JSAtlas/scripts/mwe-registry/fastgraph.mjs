export const FASTGRAPH_MWES = {
  dijkstra: {
    title: 'Tìm đường đi ngắn nhất Dijkstra',
    summary: 'Tính đường đi ngắn nhất trên đồ thị có trọng số hữu tỷ chính xác.',
    signature: 'dijkstra(graph: Graph, options: DijkstraOptions): DijkstraResult',
    exampleCode: `import { createGraph, dijkstra } from 'fastgraph';
import { renderSvg } from 'fastgraph/svg';

const road = createGraph('CityRoutes', {
  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],
  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],
});
const res = dijkstra(road, 'Start', 'Goal');
return {
  distance: res.distance,
  path: res.path,
  svg: renderSvg(road),
};`,
    scenarios: [
      {
        id: 'compute',
        label: 'Đường đi ngắn nhất 4 đỉnh',
        kind: 'compute',
        code: `import { createGraph, dijkstra } from 'fastgraph';

const road = createGraph('CityRoutes', {
  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],
  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],
});
const res = dijkstra(road, 'Start', 'Goal');
return { distance: res.distance, path: res.path };`,
        expectedOutput: 'distance: 4, path: ["Start", "Mid1", "Mid2", "Goal"]',
      },
      {
        id: 'visual',
        label: 'Xuất sơ đồ đồ thị SVG',
        kind: 'visual',
        code: `import { createGraph } from 'fastgraph';
import { renderSvg } from 'fastgraph/svg';

const road = createGraph('CityRoutes', {
  vertices: ['Start', 'Mid1', 'Mid2', 'Goal'],
  edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'],
});
const svg = renderSvg(road);
return { svg };`,
        expectedOutput: 'Chuỗi SVG đồ thị 4 đỉnh 5 cạnh có trọng số',
      },
      {
        id: 'edge',
        label: 'Đỉnh nguồn trùng đỉnh đích',
        kind: 'edge',
        code: `import { createGraph, dijkstra } from 'fastgraph';

const g = createGraph('SelfLoopCheck', { vertices: ['A', 'B'], edges: ['A--B/3'] });
const res = dijkstra(g, 'A', 'A');
return { distance: res.distance, path: res.path };`,
        expectedOutput: 'distance: 0, path: ["A"]',
      },
    ],
  },
  colorGraph: {
    title: 'Tô màu đồ thị (Graph Coloring)',
    summary: 'Tìm phép tô màu đỉnh hợp lệ với số màu tối thiểu.',
    signature: 'colorGraph(graph: Graph, options?: ColoringOptions): ColoringResult',
    exampleCode: `import { createGraph, colorGraph } from 'fastgraph';

const g = createGraph('Wheel4', {
  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],
  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],
});
const res = colorGraph(g, { algorithm: 'dsatur' });
return { chromaticNumber: res.chromaticNumber, colors: res.colors };`,
    scenarios: [
      {
        id: 'compute',
        label: 'Tô màu bánh xe Wheel4 (DSATUR)',
        kind: 'compute',
        code: `import { createGraph, colorGraph } from 'fastgraph';

const g = createGraph('Wheel4', {
  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],
  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],
});
const res = colorGraph(g, { algorithm: 'dsatur' });
return { chromaticNumber: res.chromaticNumber, colors: res.colors };`,
        expectedOutput: 'chromaticNumber: 3 (1 màu tâm H + 2 màu xen kẽ vành R1..R4)',
      },
      {
        id: 'visual',
        label: 'Vẽ đồ thị Wheel4 ra SVG',
        kind: 'visual',
        code: `import { createGraph } from 'fastgraph';
import { renderSvg } from 'fastgraph/svg';

const g = createGraph('Wheel4', {
  vertices: ['H', 'R1', 'R2', 'R3', 'R4'],
  edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'],
});
const svg = renderSvg(g);
return { svg };`,
        expectedOutput: 'Chuỗi SVG đồ thị bánh xe Wheel4',
      },
    ],
  },
};
