import { computeDomain, computeIntegral, computeValueTable, createFunction } from 'fastcalc';
import { createSceneBuilder as createCalcSceneBuilder } from 'fastcalc/ir';
import type { SceneIR } from '@webdocs/scene-renderer';
import type { Point2D } from 'fastcalc/types';
import { renderSvg as renderCalcSvg } from 'fastcalc/svg';
import { createCircleFromPoints, createLine, createPoint, createTriangle, createTriangleCenter } from 'fastgeo';
import { createProjector3D, createSceneBuilder, fitViewport as fitGeoViewport, project3D, shapeLayer as geoShapeLayer } from 'fastgeo/ir';
import { renderSvg as renderGeoSvg } from 'fastgeo/svg';
import { createGraph, dijkstra } from 'fastgraph';
import { buildScene as buildGraphScene } from 'fastgraph/ir';
import { renderSvg as renderGraphSvg } from 'fastgraph/svg';
import { createCategorical, createRaw, statMean, statMedian, statStdDev } from 'faststats';
import { axesLayer as statsAxesLayer, buildScene as buildStatsScene, chartLayer as statsChartLayer, fitViewport as fitStatsViewport } from 'faststats/ir';
import { renderSvg as renderStatsSvg } from 'faststats/svg';
import type { AlgorithmTraceFrame } from '../../core/types';
import { getSlideFastThemeSpec, resolveFastThemeId, type SlideComputeStyleId } from '../theme/theme-mapper';
export interface FastCalcPlotOptions {
  expression: string;
  width?: number;
  height?: number;
  bounds?: { xMin: number; xMax: number; yMin: number; yMax: number };
  integralRange?: [number, number];
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastCalcPlotOutput {
  svg: string;
  scene: SceneIR;
  domainSummary: string;
  integralValue: number | null;
}

export function computeFastCalcPlot(options: FastCalcPlotOptions): FastCalcPlotOutput {
  const fn = createFunction(options.expression);
  const domain = computeDomain(fn);
  const integralValue = options.integralRange
    ? computeIntegral(fn, { range: options.integralRange }).value
    : null;
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const rawBounds = options.bounds ?? { xMin: -3, xMax: 4, yMin: -4, yMax: 4 };
  const table = computeValueTable(fn, {
    range: [rawBounds.xMin, rawBounds.xMax],
    steps: 96,
  });
  const segments: Point2D[][] = [];
  let current: Point2D[] = [];
  for (const row of table.rows) {
    if (
      typeof row.y === 'number' &&
      Number.isFinite(row.y) &&
      row.y >= rawBounds.yMin &&
      row.y <= rawBounds.yMax
    ) {
      current.push([row.x, row.y]);
    } else if (current.length > 0) {
      if (current.length >= 2) segments.push(current);
      current = [];
    }
  }
  if (current.length >= 2) segments.push(current);

  const builder = createCalcSceneBuilder({
    width: options.width ?? 560,
    height: options.height ?? 360,
    theme,
    grid: true,
    showAxes: true,
  }).setViewport({
    x: [rawBounds.xMin, rawBounds.xMax],
    y: [rawBounds.yMin, rawBounds.yMax],
  });

  if (options.integralRange) {
    const [a, b] = options.integralRange;
    const areaTable = computeValueTable(fn, { range: [a, b], steps: 48 });
    const areaPts: Point2D[] = areaTable.rows
      .filter((r) => typeof r.y === 'number' && Number.isFinite(r.y))
      .map((r) => [
        r.x,
        Math.max(rawBounds.yMin, Math.min(rawBounds.yMax, r.y as number)),
      ]);
    if (areaPts.length >= 2) {
      builder.addPolyline({
        id: 'fn-integral-area',
        points: [[a, 0], ...areaPts, [b, 0]],
        closed: true,
        fill: 'rgba(30, 64, 175, 0.16)',
        stroke: 'none',
      });
    }
  }

  segments.forEach((pts, idx) => {
    builder.addPolyline({
      id: `fn-curve-${idx}`,
      points: pts,
      width: 2.6,
    });
  });

  const scene = builder.build();
  const svg = renderCalcSvg(scene, {
    themeId: theme,
    background: options.includeBackground ? undefined : null,
  });
  return {
    svg,
    scene,
    domainSummary: 'text' in domain && typeof domain.text === 'string' ? domain.text : 'ℝ',
    integralValue: typeof integralValue === 'number' && Number.isFinite(integralValue) ? integralValue : null,
  };
}

export type IntegralVisualPreset =
  | 'riemann-rectangles'
  | 'signed-area-sine'
  | 'two-curves-area';

export function computeFastCalcIntegralVisual(options: {
  preset: IntegralVisualPreset;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
}): { scene: SceneIR; svg: string } {
  const width = options.width ?? 480;
  const height = options.height ?? 300;
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const spec = getSlideFastThemeSpec(options.style ?? 'academic-editorial');

  if (options.preset === 'riemann-rectangles') {
    const fn = createFunction('0.4 * x^2 + 0.8');
    const [a, b] = [0.5, 3.0];
    const n = 6;
    const dx = (b - a) / n;
    const tbl = computeValueTable(fn, { range: [0, 3.4], steps: 68 });
    const builder = createCalcSceneBuilder({
      width,
      height,
      theme,
      grid: true,
      showAxes: true,
    }).setViewport({ x: [0, 3.5], y: [0, 5.2] });

    for (let i = 0; i < n; i += 1) {
      const xLeft = a + i * dx;
      const midVal = computeValueTable(fn, { xValues: [xLeft + dx / 2] }).rows[0]?.y ?? 0;
      const h = typeof midVal === 'number' && Number.isFinite(midVal) ? Math.max(0, midVal) : 0;
      builder.addRect({
        id: `riemann-${i}`,
        x: xLeft,
        y: 0,
        width: dx,
        height: h,
        fill: 'rgba(30, 64, 175, 0.18)',
        stroke: spec.slots.primary,
        strokeWidth: 1.2,
      });
    }

    const pts: Point2D[] = tbl.rows
      .filter((r) => typeof r.y === 'number' && Number.isFinite(r.y))
      .map((r) => [r.x, r.y as number]);
    builder.addPolyline({ id: 'riemann-curve', points: pts, stroke: spec.slots.accent, width: 2.6 });
    const scene = builder.build();
    return { scene, svg: renderCalcSvg(scene, { themeId: theme, background: null }) };
  }

  if (options.preset === 'signed-area-sine') {
    const fn = createFunction('sin(x)');
    const posTbl = computeValueTable(fn, { range: [0, Math.PI], steps: 40 });
    const negTbl = computeValueTable(fn, { range: [Math.PI, 2 * Math.PI], steps: 40 });
    const builder = createCalcSceneBuilder({
      width,
      height,
      theme,
      grid: true,
      showAxes: true,
    }).setViewport({ x: [-0.2, 6.5], y: [-1.4, 1.4] });

    const posPoly: Point2D[] = [
      [0, 0],
      ...posTbl.rows.map((r) => [r.x, Number(r.y ?? 0)] as Point2D),
      [Math.PI, 0],
    ];
    const negPoly: Point2D[] = [
      [Math.PI, 0],
      ...negTbl.rows.map((r) => [r.x, Number(r.y ?? 0)] as Point2D),
      [2 * Math.PI, 0],
    ];
    builder.addPolyline({
      id: 'sine-pos',
      points: posPoly,
      closed: true,
      fill: 'rgba(30, 64, 175, 0.22)',
      stroke: spec.slots.primary,
      width: 2.2,
    });
    builder.addPolyline({
      id: 'sine-neg',
      points: negPoly,
      closed: true,
      fill: 'rgba(159, 18, 57, 0.20)',
      stroke: spec.slots.secondary,
      width: 2.2,
    });
    builder.addText({ id: 'lbl-pos', at: [Math.PI / 2, 0.45], text: '+2', align: 'middle', fontSize: 13 });
    builder.addText({ id: 'lbl-neg', at: [1.5 * Math.PI, -0.45], text: '-2', align: 'middle', fontSize: 13 });
    const scene = builder.build();
    return { scene, svg: renderCalcSvg(scene, { themeId: theme, background: null }) };
  }

  // 'two-curves-area': y = 2x and y = x^2
  const lineFn = createFunction('2 * x');
  const paraFn = createFunction('x^2');
  const lineTbl = computeValueTable(lineFn, { range: [-0.2, 2.3], steps: 32 });
  const paraTbl = computeValueTable(paraFn, { range: [-0.2, 2.3], steps: 48 });
  const builder = createCalcSceneBuilder({
    width,
    height,
    theme,
    grid: true,
    showAxes: true,
  }).setViewport({ x: [-0.3, 2.5], y: [-0.3, 4.8] });

  builder.addPolyline({
    id: 'curve-2x',
    points: lineTbl.rows.map((r) => [r.x, Number(r.y ?? 0)] as Point2D),
    stroke: spec.slots.primary,
    width: 2.4,
  });
  builder.addPolyline({
    id: 'curve-x2',
    points: paraTbl.rows.map((r) => [r.x, Number(r.y ?? 0)] as Point2D),
    stroke: spec.slots.secondary,
    width: 2.4,
  });
  builder.addCircle({ id: 'pt-0', center: [0, 0], radiusPx: 5, fill: spec.slots.canvas, stroke: spec.slots.ink, width: 2 });
  builder.addCircle({ id: 'pt-2', center: [2, 4], radiusPx: 5, fill: spec.slots.canvas, stroke: spec.slots.ink, width: 2 });
  builder.addText({ id: 'lbl-2x', at: [1.5, 3.4], text: 'y = 2x', align: 'end', fontSize: 12 });
  builder.addText({ id: 'lbl-x2', at: [1.7, 2.2], text: 'y = x^2', align: 'start', fontSize: 12 });
  const scene = builder.build();
  return { scene, svg: renderCalcSvg(scene, { themeId: theme, background: null }) };
}

export interface FastGeoTheoremOptions {
  preset?: 'euler-line' | 'circumcircle';
  stepIndex?: number;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastGeoTheoremOutput {
  svg: string;
  scene: SceneIR;
  stepLabels: string[];
}

export function computeFastGeoFigure(options: FastGeoTheoremOptions = {}): FastGeoTheoremOutput {
  const A = createPoint('A', 0, 0);
  const B = createPoint('B', 6, 0);
  const C = createPoint('C', 2.2, 4.2);
  const tri = createTriangle('ABC', A, B, C);
  const O = createTriangleCenter('O', tri, 'circumcenter');
  const G = createTriangleCenter('G', tri, 'centroid');
  const H = createTriangleCenter('H', tri, 'orthocenter');
  const circumcircle = createCircleFromPoints('cABC', A, B, C);
  const eulerLine = createLine('Euler', O, H);

  const stepIndex = options.stepIndex ?? 3;
  const entities: unknown[] = [A, B, C, tri];
  if (stepIndex >= 1) entities.push(O, circumcircle);
  if (stepIndex >= 2) entities.push(G, H);
  if (stepIndex >= 3) entities.push(eulerLine);

  const width = options.width ?? 420;
  const height = options.height ?? 280;
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const bounds = { x: [-1.5, 7.5] as const, y: [-2.2, 5.5] as const };
  const vp = fitGeoViewport(bounds, { width, height, padding: 24, grid: false });
  const layer = geoShapeLayer(entities as Parameters<typeof geoShapeLayer>[0], theme);
  const scene = createSceneBuilder({
    width,
    height,
    theme,
    grid: false,
    showAxes: false,
  })
    .setViewport(bounds, { padding: 24, grid: false })
    .addLayer(layer)
    .build();
  void vp;
  const svg = renderGeoSvg(scene, {
    themeId: theme,
    background: options.includeBackground ? undefined : null,
  });

  return {
    svg,
    scene,
    stepLabels: [
      'Tam giác ABC gốc',
      'Tâm ngoại tiếp O & đường tròn (ABC)',
      'Trọng tâm G & trực tâm H',
      'Đường thẳng Euler đi qua O, G, H',
    ],
  };
}

export function computeFastGeo3dCube(options: {
  width?: number;
  height?: number;
  yaw?: number;
  pitch?: number;
  style?: SlideComputeStyleId;
} = {}): { scene: SceneIR; svg: string } {
  const projector = createProjector3D({
    yaw: options.yaw ?? 0.6,
    pitch: options.pitch ?? 0.4,
  });
  const corners3d: Array<[number, number, number]> = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];
  const projected = corners3d.map((c) => project3D(c, projector));
  const edges: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const builder = createSceneBuilder({
    width: options.width ?? 480,
    height: options.height ?? 300,
    theme,
    grid: false,
    showAxes: false,
  }).setViewport(projected, { padding: 36 });

  edges.forEach(([i, j], idx) => {
    builder.addLine({
      id: `cube-edge-${idx}`,
      from: projected[i]!,
      to: projected[j]!,
      width: 2,
      dash: idx < 4 ? [5, 4] : undefined,
    });
  });

  const scene = builder.build();
  const svg = renderGeoSvg(scene, { themeId: theme, background: null });
  return { scene, svg };
}

export interface FastGraphDijkstraOptions {
  nodes?: Array<{ id: string; label?: string }>;
  edges?: Array<{ from: string; to: string; weight: number }>;
  source?: string;
  target?: string;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastGraphTraceOutput {
  svg: string;
  scene: SceneIR;
  distance: number;
  path: string[];
  frames: AlgorithmTraceFrame[];
}

export function computeFastGraphTrace(options: FastGraphDijkstraOptions = {}): FastGraphTraceOutput {
  const nodes = options.nodes ?? [
    { id: 'A' },
    { id: 'B' },
    { id: 'C' },
    { id: 'D' },
    { id: 'E' },
  ];
  const edges = options.edges ?? [
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'C', to: 'B', weight: 1 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'C', to: 'D', weight: 8 },
    { from: 'C', to: 'E', weight: 10 },
    { from: 'D', to: 'E', weight: 2 },
  ];
  const source = options.source ?? 'A';
  const target = options.target ?? 'E';

  const graph = createGraph('G1', {
    directed: false,
    weighted: true,
    vertices: nodes.map((n) => n.id),
    edges,
  });
  const result = dijkstra(graph, source, target);
  const path = result.path ? [...result.path] : [];
  const distValues = nodes.map((n) => {
    const d = result.distances[n.id];
    return typeof d === 'number' && Number.isFinite(d) ? d : -1;
  });

  const frames: AlgorithmTraceFrame[] = [
    {
      id: 'fg-1',
      stepLabel: `Bước 1 · Khởi tạo nguồn ${source}`,
      codeLines: '1-3',
      explanation: `Đặt dist[${source}] = 0, các đỉnh còn lại bằng ∞ trong hàng đợi ưu tiên.`,
      values: nodes.map((_, idx) => (idx === 0 ? 0 : 999)),
      pointers: [{ index: 0, label: source, tone: 'accent' }],
      cellStates: nodes.map((_, idx) => (idx === 0 ? 'active' : 'default')),
      invariantNote: `fastgraph.dijkstra: bắt đầu lan truyền nhãn từ đỉnh ${source}.`,
    },
    {
      id: 'fg-2',
      stepLabel: `Bước 2 · Thư giãn cạnh tối ưu`,
      codeLines: '4-7',
      explanation: `Cập nhật khoảng cách ngắn nhất qua các đỉnh trung gian: ${path.join(' → ')}.`,
      values: distValues,
      pointers: path.slice(0, -1).map((id) => ({
        index: Math.max(0, nodes.findIndex((n) => n.id === id)),
        label: id,
        tone: 'positive' as const,
      })),
      cellStates: nodes.map((n) => (path.includes(n.id) ? 'active' : 'default')),
      invariantNote: `Độ dài đường đi ngắn nhất ${source} → ${target} đang hội tụ về ${result.distance}.`,
    },
    {
      id: 'fg-3',
      stepLabel: `Bước 3 · Kết quả Dijkstra`,
      codeLines: '8-9',
      explanation: `Đường đi ngắn nhất ${source} → ${target} là ${path.join(' → ')} với tổng trọng số ${result.distance}.`,
      values: distValues,
      pointers: [
        {
          index: Math.max(0, nodes.findIndex((n) => n.id === target)),
          label: `dist=${result.distance}`,
          tone: 'positive',
        },
      ],
      cellStates: nodes.map((n) => (path.includes(n.id) ? 'sorted' : 'eliminated')),
      invariantNote: `Kết luận từ fastgraph: tổng chi phí tối ưu = ${result.distance}.`,
    },
  ];

  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildGraphScene(graph, {
    width: options.width ?? 480,
    height: options.height ?? 280,
    theme,
  });
  const svg = renderGraphSvg(scene, {
    themeId: theme,
    background: options.includeBackground ? undefined : null,
  });

  return {
    svg,
    scene,
    distance: result.distance ?? Infinity,
    path,
    frames,
  };
}

export interface FastStatsChartOptions {
  values: number[];
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastStatsChartOutput {
  svg: string;
  scene: SceneIR;
  mean: number;
  median: number;
  sd: number;
  count: number;
}

export function computeFastStatsSummary(options: FastStatsChartOptions): FastStatsChartOutput {
  const raw = createRaw(options.values);
  const mean = statMean(raw);
  const median = statMedian(raw);
  const sd = statStdDev(raw);

  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const width = options.width ?? 520;
  const height = options.height ?? 300;
  const cat = createCategorical(
    options.values.map((v, i) => ({ label: `#${i + 1}`, count: Math.max(0, v) })),
  );
  const maxVal = Math.max(1, ...options.values) * 1.15;
  const vp = fitStatsViewport(
    { x: [0, Math.max(1, options.values.length)], y: [0, maxVal] },
    { width, height },
  );
  const scene = buildStatsScene(
    [statsAxesLayer(vp, theme), statsChartLayer(cat, 'bar', vp, theme)],
    { width, height, theme, bounds: vp.bounds },
  );
  const svg = renderStatsSvg(scene, {
    themeId: theme,
    background: options.includeBackground ? undefined : null,
  });

  return {
    svg,
    scene,
    mean: mean ?? 0,
    median: median ?? 0,
    sd: sd ?? 0,
    count: options.values.length,
  };
}
