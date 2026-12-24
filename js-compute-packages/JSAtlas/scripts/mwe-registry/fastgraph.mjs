export const FASTGRAPH_MWES = {
  "createSceneBuilder": {
    "exampleCode": "import { createSceneBuilder } from 'fastgraph/ir';\nreturn createSceneBuilder({ title: 'Tam giác', width: 480, height: 320 })\n  .setViewport({ x: [-1, 5], y: [-1, 5] })\n  .addPolyline({ id: 'triangle', points: [[0, 0], [4, 0], [2, 3.5], [0, 0]], stroke: '#1d4ed8' })\n  .addText({ id: 'apex', at: [2, 3.9], text: 'Đỉnh' })\n  .build();",
  },
  "buildScene": {
    "exampleCode": "import { buildScene } from 'fastgraph/ir';\nconst ring = { kind: 'layer', id: 'ring', primitives: Array.from({ length: 5 }, (_, i) => {\n  const at = (k) => [3 * Math.cos((2 * Math.PI * k) / 5), 3 * Math.sin((2 * Math.PI * k) / 5)];\n  return { kind: 'line', id: 'e' + i, from: at(i), to: at(i + 1) };\n}) };\nreturn buildScene(ring, { theme: 'ams-classic', title: 'Chu trình C5', showAxes: false });",
  },
  createGraph: {
    summary: "Tạo đồ thị có trọng số và xem hình.",
    exampleCode: "import { createGraph } from 'fastgraph';\nconst bridge = createGraph('BridgeNet', { vertices: ['S', 'A', 'B', 'T'], edges: ['S--A/3', 'A--B/2', 'B--T/4', 'S--B/6'] });\nreturn bridge;",
  },
  createContext: {
    summary: "Đăng ký đồ thị vào context riêng và vẽ lại.",
    exampleCode: "import { createContext, createGraph } from 'fastgraph';\nconst workspace = createContext({ locale: 'vi' });\ncreateGraph('Diamond', { vertices: ['N1', 'N2', 'N3', 'N4'], edges: ['N1--N2/2', 'N2--N3/3', 'N3--N4/1', 'N1--N4/4'] }, workspace);\nreturn { registered: workspace.list() };",
  },
  CanvasDriver: {
    summary: "Dùng CanvasDriver vẽ SceneIR.",
    exampleCode: "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { CanvasDriver } from 'fastgraph/canvas';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
  },
  renderCanvas: {
    summary: "Vẽ SceneIR lên Canvas 2D.",
    exampleCode: "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderCanvas } from 'fastgraph/canvas';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nreturn { summary: renderCanvas(scene, ctx, { themeId: 'nordic-textbook' }), scene };",
  },
  SvgDriver: {
    summary: "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
    exampleCode: "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { SvgDriver } from 'fastgraph/svg';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(scene, { description: 'Kết xuất từ SvgDriver' });",
  },
  renderSvg: {
    summary: "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
    exampleCode: "import { createGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderSvg } from 'fastgraph/svg';\nconst graph = createGraph('Delta', { vertices: ['A', 'B', 'C', 'D'], edges: ['A--B', 'B--C', 'C--A', 'C--D'] });\nconst place = Object.fromEntries(graph.vertices.map((v, i) => [v, [Math.cos((2 * Math.PI * i) / graph.vertices.length), Math.sin((2 * Math.PI * i) / graph.vertices.length)]]));\nconst builder = createSceneBuilder({ title: 'Đồ thị Delta', width: 420, height: 420, showAxes: false })\n  .setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of graph.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to], stroke: '#475569' });\nfor (const v of graph.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 12, fill: '#dbeafe', stroke: '#1d4ed8' });\nconst scene = builder.build();\nreturn renderSvg(scene, { themeId: 'swiss-editorial' });",
  },
  dijkstra: {
    title: 'Tìm đường đi ngắn nhất Dijkstra',
    summary: "Đường đi ngắn nhất trên mạng đường.",
    exampleCode: "import { createGraph, dijkstra } from 'fastgraph';\nconst road = createGraph('CityRoutes', { vertices: ['Start', 'Mid1', 'Mid2', 'Goal'], edges: ['Start--Mid1/2', 'Mid1--Goal/5', 'Start--Mid2/4', 'Mid2--Goal/1', 'Mid1--Mid2/1'] });\nreturn dijkstra(road, 'Start', 'Goal');",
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
        code: "import { createGraph, colorGraph } from 'fastgraph';\nimport { createSceneBuilder } from 'fastgraph/ir';\nimport { renderSvg } from 'fastgraph/svg';\nconst wheel = createGraph('Wheel4', { vertices: ['H', 'R1', 'R2', 'R3', 'R4'], edges: ['H--R1', 'H--R2', 'H--R3', 'H--R4', 'R1--R2', 'R2--R3', 'R3--R4', 'R4--R1'] });\nconst coloring = colorGraph(wheel);\nconst place = { H: [0, 0], R1: [1, 0], R2: [0, 1], R3: [-1, 0], R4: [0, -1] };\nconst palette = ['#fca5a5', '#93c5fd', '#86efac', '#fde047'];\nconst builder = createSceneBuilder({ width: 400, height: 400, showAxes: false }).setViewport({ x: [-1.4, 1.4], y: [-1.4, 1.4] });\nfor (const edge of wheel.edges) builder.addLine({ id: edge.id, from: place[edge.from], to: place[edge.to] });\nfor (const v of wheel.vertices) builder.addCircle({ id: v, center: place[v], radiusPx: 14, fill: palette[coloring.colors[v]] });\nreturn { svg: renderSvg(builder.build()), coloring };",
        expectedOutput: 'Chuỗi SVG đồ thị bánh xe Wheel4',
      },
    ],
  },
};
