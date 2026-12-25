import { isCanonicalSceneIR } from '../internal/scene-viewport.js';
export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import { resolveTheme } from '../themes/index.js';
import {
  type Dataset,
  isValidDataset,
  rebinDataset,
} from '../core/factories.js';
import { statOutliers, statQuantile } from '../compute/index.js';
import type {
  BaseEntity,
  Bounds,
  CirclePrimitive,
  CoreEntityKind,
  HitTestResult,
  LatexLabel,
  Layer,
  LegendItem,
  LinePrimitive,
  Point2D,
  PolylinePrimitive,
  RectPrimitive,
  SceneIR,
  SceneViewport,
  SceneOptions,
  ScenePrimitive,
  TextPrimitive,
  ThemeSpec,
  TickSet,
  Viewport,
  ViewportOptions,
} from '../types/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateRange,
} from '../internal/validation/index.js';

function niceStep(rawStep: number): number {
  if (rawStep <= 0 || !Number.isFinite(rawStep)) return 1;
  const exp = Math.floor(Math.log10(rawStep));
  const pow = 10 ** exp;
  const frac = rawStep / pow;
  let niceFrac = 1;
  if (frac <= 1) niceFrac = 1;
  else if (frac <= 2) niceFrac = 2;
  else if (frac <= 5) niceFrac = 5;
  else niceFrac = 10;
  return niceFrac * pow;
}

/** Generate clean human-readable axis ticks for a numeric interval. */
export function niceTicks(span: readonly [number, number], count = 6): TickSet {
  const [min, max] = validateRange(span, 'niceTicks');
  const targetCount = Math.max(2, Math.floor(validateFinite(count, 'niceTicks', 'count')));
  const step = niceStep((max - min) / (targetCount - 1));
  const start = Math.ceil(min / step - 1e-9) * step;
  const values: number[] = [];
  for (let v = start; v <= max + step * 1e-9; v += step) {
    const rounded = Number(v.toFixed(10));
    values.push(Object.is(rounded, -0) ? 0 : rounded);
    if (values.length > 64) break;
  }
  return deepFreeze({ step, values });
}

function isBounds(input: Bounds | readonly Point2D[]): input is Bounds {
  return !Array.isArray(input) && typeof input === 'object' && input !== null && 'x' in input && 'y' in input;
}

/** Compute an immutable Viewport with ticks and padding from bounds or 2D points. */
export function fitViewport(
  boundsOrPoints: Bounds | readonly Point2D[],
  options: ViewportOptions = {},
): Viewport {
  assertPlainObject(options, 'fitViewport');
  rejectUnknownKeys(
    options,
    ['width', 'height', 'padding', 'xMin', 'xMax', 'yMin', 'yMax', 'grid'],
    'fitViewport',
  );

  let xMin = -5;
  let xMax = 5;
  let yMin = -5;
  let yMax = 5;

  if (!Array.isArray(boundsOrPoints) && (typeof boundsOrPoints !== 'object' || boundsOrPoints === null || !('x' in boundsOrPoints) || !('y' in boundsOrPoints))) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'fitViewport',
      'Expected bounds { x: [min, max], y: [min, max] } or an array of points.',
      { reason: 'invalid-bounds' },
    );
  }

  if (isBounds(boundsOrPoints)) {
    const [bx0, bx1] = validateRange(boundsOrPoints.x, 'fitViewport');
    const [by0, by1] = validateRange(boundsOrPoints.y, 'fitViewport');
    xMin = bx0;
    xMax = bx1;
    yMin = by0;
    yMax = by1;
  } else if (Array.isArray(boundsOrPoints) && boundsOrPoints.length > 0) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < boundsOrPoints.length; i += 1) {
      const pt = boundsOrPoints[i];
      if (!pt) continue;
      const px = validateFinite(pt[0], 'fitViewport', 'pt[0]');
      const py = validateFinite(pt[1], 'fitViewport', 'pt[1]');
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const dx = maxX - minX || 2;
    const dy = maxY - minY || 2;
    xMin = minX - dx * 0.1;
    xMax = maxX + dx * 0.1;
    yMin = minY - dy * 0.1;
    yMax = maxY + dy * 0.1;
  }

  if (options.xMin !== undefined) xMin = validateFinite(options.xMin, 'fitViewport', 'xMin');
  if (options.xMax !== undefined) xMax = validateFinite(options.xMax, 'fitViewport', 'xMax');
  if (options.yMin !== undefined) yMin = validateFinite(options.yMin, 'fitViewport', 'yMin');
  if (options.yMax !== undefined) yMax = validateFinite(options.yMax, 'fitViewport', 'yMax');
  if (xMin >= xMax || yMin >= yMax) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'fitViewport',
      'Viewport bounds must satisfy xMin < xMax and yMin < yMax.',
      { reason: 'degenerate-bounds', xMin, xMax, yMin, yMax },
    );
  }

  const width = options.width !== undefined ? validateFinite(options.width, 'fitViewport', 'width') : 640;
  const height = options.height !== undefined ? validateFinite(options.height, 'fitViewport', 'height') : 400;
  const padding = options.padding !== undefined ? validateFinite(options.padding, 'fitViewport', 'padding') : 36;
  if (width <= 0 || height <= 0 || padding < 0 || padding * 2 >= Math.min(width, height)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'fitViewport',
      'Invalid viewport dimensions or padding.',
      { reason: 'invalid-viewport-size', width, height, padding },
    );
  }

  return deepFreeze({
    width,
    height,
    padding,
    bounds: { x: [xMin, xMax], y: [yMin, yMax] },
    grid: options.grid ?? true,
    xTicks: niceTicks([xMin, xMax]),
    yTicks: niceTicks([yMin, yMax]),
  });
}

function normalizeViewportPadding(padding: unknown): { top: number; right: number; bottom: number; left: number } {
  if (typeof padding === 'number' && Number.isFinite(padding)) {
    const p = Math.max(0, padding);
    return { top: p, right: p, bottom: p, left: p };
  }
  if (padding && typeof padding === 'object') {
    const obj = padding as Record<string, unknown>;
    const top = typeof obj.top === 'number' && Number.isFinite(obj.top) ? Math.max(0, obj.top) : 0;
    const right = typeof obj.right === 'number' && Number.isFinite(obj.right) ? Math.max(0, obj.right) : 0;
    const bottom = typeof obj.bottom === 'number' && Number.isFinite(obj.bottom) ? Math.max(0, obj.bottom) : 0;
    const left = typeof obj.left === 'number' && Number.isFinite(obj.left) ? Math.max(0, obj.left) : 0;
    return { top, right, bottom, left };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}

/** Map mathematical 2D coordinates to SVG/Canvas pixel coordinates. */
export function toViewportPoint(viewport: Viewport, pt: Point2D): Point2D {
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const pad = normalizeViewportPadding(viewport.padding as unknown);
  const innerW = Math.max(1, viewport.width - pad.left - pad.right);
  const innerH = Math.max(1, viewport.height - pad.top - pad.bottom);
  const x = Array.isArray(pt) ? pt[0] : (pt as unknown as { x: number; y: number }).x;
  const y = Array.isArray(pt) ? pt[1] : (pt as unknown as { x: number; y: number }).y;
  const dx = xMax - xMin;
  const dy = yMax - yMin;
  const px = pad.left + (dx !== 0 ? ((x - xMin) / dx) * innerW : innerW / 2);
  const py = pad.top + (dy !== 0 ? ((yMax - y) / dy) * innerH : innerH / 2);
  return Object.freeze([Number(px.toFixed(3)), Number(py.toFixed(3))]);
}

/** Build standard grid + coordinate axes + tick labels layer. */
export function axesLayer(viewport: Viewport, themeOrId: string | ThemeSpec = 'sgk-vietnam'): Layer {
  const theme = resolveTheme(themeOrId);
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const primitives: ScenePrimitive[] = [];

  if (viewport.grid) {
    for (const tx of viewport.xTicks.values) {
      primitives.push({
        kind: 'line',
        from: [tx, yMin],
        to: [tx, yMax],
        stroke: theme.slots.grid,
        width: 0.75,
      });
    }
    for (const ty of viewport.yTicks.values) {
      primitives.push({
        kind: 'line',
        from: [xMin, ty],
        to: [xMax, ty],
        stroke: theme.slots.grid,
        width: 0.75,
      });
    }
  }

  const yAxisX = xMin <= 0 && xMax >= 0 ? 0 : xMin;
  const xAxisY = yMin <= 0 && yMax >= 0 ? 0 : yMin;

  primitives.push(
    { kind: 'line', id: 'axis-x', from: [xMin, xAxisY], to: [xMax, xAxisY], stroke: theme.slots.axis, width: 1.5 },
    { kind: 'line', id: 'axis-y', from: [yAxisX, yMin], to: [yAxisX, yMax], stroke: theme.slots.axis, width: 1.5 },
  );

  for (const tx of viewport.xTicks.values) {
    if (tx === 0) continue;
    primitives.push({
      kind: 'text',
      at: [tx, xAxisY],
      text: String(tx),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'middle',
      dy: 14,
    });
  }
  for (const ty of viewport.yTicks.values) {
    if (ty === 0) continue;
    primitives.push({
      kind: 'text',
      at: [yAxisX, ty],
      text: String(ty),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'end',
      dx: -6,
      dy: 3,
    });
  }

  return deepFreeze({ kind: 'layer', id: 'axes', primitives });
}

/** Build a legend layer anchored at the top-right corner of the viewport. */
export function legendLayer(
  items: readonly LegendItem[],
  viewport: Viewport,
  themeOrId: string | ThemeSpec = 'sgk-vietnam',
): Layer {
  const theme = resolveTheme(themeOrId);
  const boxW = 150;
  const rowH = 20;
  const boxH = Math.max(28, items.length * rowH + 12);
  const x0 = viewport.width - viewport.padding - boxW - 8;
  const y0 = viewport.padding + 8;

  const primitives: ScenePrimitive[] = [
    {
      kind: 'rect',
      id: 'legend-box',
      x: x0,
      y: y0,
      width: boxW,
      height: boxH,
      isPixelSpace: true,
      fill: theme.slots.canvas,
      stroke: theme.slots.grid,
      strokeWidth: 1,
      opacity: 0.92,
    },
  ];

  // Reverse-map pixel anchors for legend entries
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const innerW = viewport.width - 2 * viewport.padding;
  const innerH = viewport.height - 2 * viewport.padding;
  const toMath = (px: number, py: number): Point2D => [
    xMin + ((px - viewport.padding) / innerW) * (xMax - xMin),
    yMax - ((py - viewport.padding) / innerH) * (yMax - yMin),
  ];

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (!item) continue;
    const rowY = y0 + 18 + i * rowH;
    primitives.push({
      kind: 'line',
      id: `legend-swatch-${i}`,
      from: toMath(x0 + 10, rowY - 4),
      to: toMath(x0 + 30, rowY - 4),
      stroke: item.color,
      width: 2.2,
      dash: item.dash,
    });
    primitives.push({
      kind: 'text',
      id: `legend-label-${i}`,
      at: toMath(x0 + 38, rowY),
      text: item.label,
      fill: theme.slots.ink,
      fontSize: 11,
      align: 'start',
    });
  }

  return deepFreeze({ kind: 'layer', id: 'legend', primitives });
}

function getSceneViewport(scene: SceneIR): Viewport {
  const padding = scene.viewport.padding;
  return { width: scene.width, height: scene.height,
    padding: { top: padding[0], right: padding[1], bottom: padding[2], left: padding[3] } as unknown as number,
    bounds: { x: scene.viewport.x, y: scene.viewport.y }, grid: true,
    xTicks: niceTicks(scene.viewport.x), yTicks: niceTicks(scene.viewport.y) };
}

function canonicalViewport(viewport: Viewport): SceneViewport {
  const p = viewport.padding as unknown;
  const sides = typeof p === 'number' ? [p, p, p, p] as const :
    [Number((p as { top?: number }).top ?? 0), Number((p as { right?: number }).right ?? 0), Number((p as { bottom?: number }).bottom ?? 0), Number((p as { left?: number }).left ?? 0)] as const;
  return { x: viewport.bounds.x, y: viewport.bounds.y, padding: sides };
}

function createSceneEnvelope(themeId: string, title: string | null, viewport: Viewport, layers: readonly Layer[]): SceneIR {
  return deepFreeze({ kind: 'scene-ir', schemaVersion: 1, packageId: 'faststats', width: viewport.width, height: viewport.height,
    themeId, viewport: canonicalViewport(viewport), layers: layers.map((layer) => ({ ...layer, visible: (layer as Layer & { visible?: boolean }).visible ?? true })), title, metadata: {} });
}

function isLayer(val: unknown): val is Layer {
  return val !== null && typeof val === 'object' && !Array.isArray(val) && (val as { kind?: unknown }).kind === 'layer';
}

const DEFAULT_CHART: Readonly<Record<CoreEntityKind, ChartKind>> = {
  raw: 'histogram',
  freq: 'bar',
  grouped: 'histogram',
  categorical: 'bar',
  bivariate: 'scatter',
  contingency: 'bar',
  series: 'line',
  'multi-series': 'line',
  rv: 'pmf',
};

/** Charts laid out on category slots: axis ticks would collide with the category names. */
function hasCategoryAxis(dataset: BaseEntity<CoreEntityKind>): boolean {
  return dataset.kind === 'categorical' || dataset.kind === 'freq' || dataset.kind === 'contingency';
}

function primitivePoints(primitive: ScenePrimitive): readonly Point2D[] {
  switch (primitive.kind) {
    case 'line':
      return [primitive.from, primitive.to];
    case 'polyline':
      return primitive.points;
    case 'circle':
      return [primitive.center];
    case 'text':
      return [primitive.at];
    default:
      return [];
  }
}

/** Draw each dataset with the chart that suits its kind and report the data extent. */
function datasetLayers(datasets: readonly BaseEntity<CoreEntityKind>[], theme: ThemeSpec): { layers: Layer[]; bounds: Bounds } {
  // The default charts do not read the viewport, so any placeholder works here.
  const placeholder = fitViewport({ x: [0, 1], y: [0, 1] });
  const layers = datasets.map((dataset, index): Layer => {
    const chart = chartLayer(dataset as Dataset, DEFAULT_CHART[dataset.kind], placeholder, theme);
    const values: ScenePrimitive[] = [];
    if (hasCategoryAxis(dataset)) {
      for (const bar of chart.primitives) {
        if (bar.kind !== 'polyline' || bar.closed !== true) continue;
        const left = bar.points[3]!;
        const right = bar.points[2]!;
        values.push({ kind: 'text', id: `${bar.id}-value`, at: [(left[0] + right[0]) / 2, right[1]], text: String(right[1]), fill: theme.slots.ink, fontSize: 10, align: 'middle', dy: -4 });
      }
    }
    return deepFreeze({ kind: 'layer', id: `entity-${index}-${dataset.id}`, primitives: [...chart.primitives, ...values] });
  });

  const points = layers.flatMap((layer) => layer.primitives.flatMap(primitivePoints));
  const fromZero = datasets.some((dataset) => ['histogram', 'bar', 'pmf'].includes(DEFAULT_CHART[dataset.kind]));
  const range = (values: number[]): [number, number] => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const pad = (max - min || 2) * 0.12;
    return [min - pad, max + pad];
  };
  const ys = points.map(([, y]) => y);
  if (fromZero) ys.push(0);
  const bounds: Bounds = points.length > 0
    ? { x: range(points.map(([x]) => x)), y: range(ys) }
    : { x: [-5, 5], y: [-5, 5] };
  return { layers, bounds };
}

export type BuildSceneInput =
  | SceneIR
  | Layer
  | readonly Layer[]
  | BaseEntity<CoreEntityKind>
  | readonly BaseEntity<CoreEntityKind>[];

/** Build an immutable SceneIR from layers, entities, or an existing SceneIR. */
export function buildScene(input: BuildSceneInput = [], options: SceneOptions = {}): SceneIR {
  assertPlainObject(options, 'buildScene');
  rejectUnknownKeys(
    options,
    ['theme', 'title', 'width', 'height', 'bounds', 'grid', 'showAxes'],
    'buildScene',
  );

  if (isCanonicalSceneIR(input)) {
    const theme = resolveTheme(options.theme ?? input.themeId);
    return deepFreeze({ ...input, themeId: theme.id, title: options.title ?? input.title });
  }
  if (input !== null && typeof input === 'object' && !Array.isArray(input) && !isLayer(input) && !('kind' in input && 'id' in input)) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_SCENE, 'buildScene', 'Expected a canonical SceneIR, layer or entity.');
  }

  const theme = resolveTheme(options.theme ?? 'sgk-vietnam');
  const items: readonly unknown[] = Array.isArray(input) ? input : [input];
  const given = items.filter(isLayer);
  const datasets = items.filter((item) => !isLayer(item)) as BaseEntity<CoreEntityKind>[];
  if (datasets.some((dataset) => !isValidDataset(dataset))) {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_SCENE, 'buildScene', 'Expected a canonical SceneIR, layer or dataset.');
  }
  const drawn = datasetLayers(datasets, theme);
  const viewport = fitViewport(options.bounds ?? drawn.bounds, {
    width: options.width,
    height: options.height,
    grid: options.grid,
  });

  const layers: Layer[] = [];
  if (options.showAxes ?? !datasets.some(hasCategoryAxis)) {
    layers.push(axesLayer(viewport, theme));
  }
  layers.push(...given, ...drawn.layers);

  return createSceneEnvelope(theme.id, options.title ?? null, viewport, layers);
}

export interface SceneBuilder {
  setViewport(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions): SceneBuilder;
  addLayer(layer: Layer): SceneBuilder;
  addLine(line: Omit<LinePrimitive, 'kind'>): SceneBuilder;
  addPolyline(polyline: Omit<PolylinePrimitive, 'kind'>): SceneBuilder;
  addCircle(circle: Omit<CirclePrimitive, 'kind'>): SceneBuilder;
  addRect(rect: Omit<RectPrimitive, 'kind'>): SceneBuilder;
  addText(text: Omit<TextPrimitive, 'kind'>): SceneBuilder;
  addLegend(items: readonly LegendItem[]): SceneBuilder;
  build(): SceneIR;
}

/** Unified fluent SceneIR builder shared across all 4 packages. */
export function createSceneBuilder(options: SceneOptions = {}): SceneBuilder {
  assertPlainObject(options, 'createSceneBuilder');
  rejectUnknownKeys(
    options,
    ['theme', 'title', 'width', 'height', 'bounds', 'grid', 'showAxes'],
    'createSceneBuilder',
  );
  const theme = resolveTheme(options.theme ?? 'sgk-vietnam');
  let viewport = fitViewport(options.bounds ?? { x: [-5, 5], y: [-5, 5] }, {
    width: options.width,
    height: options.height,
    grid: options.grid,
  });
  const customLayers: Layer[] = [];
  const draftPrimitives: ScenePrimitive[] = [];
  let legendItems: readonly LegendItem[] | undefined;

  const builder: SceneBuilder = {
    setViewport(boundsOrPoints, vpOpts = {}) {
      viewport = fitViewport(boundsOrPoints, {
        width: options.width,
        height: options.height,
        grid: options.grid,
        ...vpOpts,
      });
      return builder;
    },
    addLayer(layer) {
      customLayers.push(layer);
      return builder;
    },
    addLine(line) {
      draftPrimitives.push({ kind: 'line', ...line });
      return builder;
    },
    addPolyline(polyline) {
      draftPrimitives.push({ kind: 'polyline', ...polyline });
      return builder;
    },
    addCircle(circle) {
      draftPrimitives.push({ kind: 'circle', ...circle });
      return builder;
    },
    addRect(rect) {
      draftPrimitives.push({ kind: 'rect', ...rect });
      return builder;
    },
    addText(text) {
      draftPrimitives.push({ kind: 'text', ...text });
      return builder;
    },
    addLegend(items) {
      legendItems = items;
      return builder;
    },
    build() {
      const layers: Layer[] = [...customLayers];
      if (draftPrimitives.length > 0) {
        layers.push(deepFreeze({ kind: 'layer', id: 'builder', primitives: [...draftPrimitives] }));
      }
      if (legendItems && legendItems.length > 0) {
        layers.push(legendLayer(legendItems, viewport, theme));
      }
      return buildScene(layers, {
        theme,
        title: options.title,
        width: viewport.width,
        height: viewport.height,
        bounds: viewport.bounds,
        grid: viewport.grid,
        showAxes: options.showAxes,
      });
    },
  };
  return builder;
}

function distPointToSegment(p: Point2D, a: Point2D, b: Point2D): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function primitiveDistancePx(scene: SceneIR, prim: ScenePrimitive, pxPt: Point2D): number {
  const vp = getSceneViewport(scene);
  switch (prim.kind) {
    case 'circle': {
      const c = toViewportPoint(vp, prim.center);
      const d = Math.hypot(pxPt[0] - c[0], pxPt[1] - c[1]);
      return Math.max(0, d - prim.radiusPx);
    }
    case 'line': {
      return distPointToSegment(pxPt, toViewportPoint(vp, prim.from), toViewportPoint(vp, prim.to));
    }
    case 'polyline': {
      let best = Infinity;
      for (let i = 1; i < prim.points.length; i += 1) {
        const p0 = prim.points[i - 1];
        const p1 = prim.points[i];
        if (!p0 || !p1) continue;
        const d = distPointToSegment(pxPt, toViewportPoint(vp, p0), toViewportPoint(vp, p1));
        if (d < best) best = d;
      }
      return best;
    }
    case 'rect': {
      const rx = prim.isPixelSpace ? prim.x : toViewportPoint(vp, [prim.x, prim.y])[0];
      const ry = prim.isPixelSpace ? prim.y : toViewportPoint(vp, [prim.x, prim.y])[1];
      const dx = Math.max(rx - pxPt[0], 0, pxPt[0] - (rx + prim.width));
      const dy = Math.max(ry - pxPt[1], 0, pxPt[1] - (ry + prim.height));
      return Math.hypot(dx, dy);
    }
    case 'text': {
      const p = toViewportPoint(vp, prim.at);
      return Math.hypot(pxPt[0] - (p[0] + (prim.dx ?? 0)), pxPt[1] - (p[1] + (prim.dy ?? 0)));
    }
  }
}

/** Hit-test interactive SceneIR primitives in pixel coordinates. */
export function hitTestScene(
  scene: SceneIR,
  pixelPoint: Point2D,
  tolerance = 8,
): HitTestResult {
  const tol = validateFinite(tolerance, 'hitTestScene', 'tolerance');
  let bestDist = Infinity;
  let bestHit: HitTestResult = { hit: false, distance: Infinity };

  for (const layer of scene.layers) {
    if (layer.id === 'axes') continue;
    for (const prim of layer.primitives) {
      const d = primitiveDistancePx(scene, prim, pixelPoint);
      if (d <= tol && d < bestDist) {
        bestDist = d;
        bestHit = {
          hit: true,
          layerId: layer.id,
          targetId: prim.id,
          primitiveKind: prim.kind,
          distance: Number(d.toFixed(3)),
        };
      }
    }
  }
  return deepFreeze(bestHit);
}

/** Extract all LaTeX labels from a SceneIR with resolved pixel coordinates. */
export function getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[] {
  const labels: LatexLabel[] = [];
  for (const layer of scene.layers) {
    for (const prim of layer.primitives) {
      if (prim.kind === 'text' && prim.latex !== undefined) {
        const basePx = toViewportPoint(getSceneViewport(scene), prim.at);
        labels.push({
          id: prim.id,
          layerId: layer.id,
          latex: prim.latex,
          text: prim.text,
          pixel: [basePx[0] + (prim.dx ?? 0), basePx[1] + (prim.dy ?? 0)],
        });
      }
    }
  }
  return deepFreeze(labels);
}

export type ChartKind =
  | 'histogram'
  | 'boxplot'
  | 'scatter'
  | 'bar'
  | 'pie'
  | 'line'
  | 'ogive'
  | 'pmf';

const CHART_KINDS: readonly ChartKind[] = [
  'histogram',
  'boxplot',
  'scatter',
  'bar',
  'pie',
  'line',
  'ogive',
  'pmf',
];

/** Build an immutable SceneIR Layer for a statistical chart from a Dataset. */
export function chartLayer(
  ds: Dataset,
  kind: ChartKind,
  viewport: Viewport,
  themeOrId: string | ThemeSpec = 'sgk-vietnam',
): Layer {
  if (!isValidDataset(ds)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'chartLayer',
      'Expected a valid faststats Dataset.',
    );
  }
  if (!CHART_KINDS.includes(kind)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_OPTION,
      'chartLayer',
      `Unsupported chart kind "${String(kind)}".`,
      { reason: 'unsupported-chart-kind', kind, allowed: CHART_KINDS },
    );
  }
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = [];
  const layerId = `chart-${kind}-${ds.id}`;

  switch (kind) {
    case 'histogram': {
      const grouped =
        ds.kind === 'grouped'
          ? ds
          : ds.kind === 'raw' || ds.kind === 'freq'
            ? rebinDataset(ds, ds.kind === 'raw' ? Math.max(1, Math.ceil(Math.log2(Math.max(1, ds.values.length)) + 1)) : Math.max(1, Math.min(12, ds.entries.length)))
            : null;
      if (!grouped) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `histogram does not support "${ds.kind}".`);
      }
      for (let i = 0; i < grouped.bins.length; i += 1) {
        const b = grouped.bins[i];
        if (!b) continue;
        primitives.push({
          kind: 'polyline',
          id: `${ds.id}-bin-${i}`,
          points: [
            [b.min, 0],
            [b.max, 0],
            [b.max, b.freq],
            [b.min, b.freq],
          ],
          closed: true,
          fill: theme.slots.primary,
          stroke: theme.slots.ink,
          width: 1.2,
          opacity: 0.85,
        });
      }
      break;
    }
    case 'boxplot': {
      if (ds.kind !== 'raw' && ds.kind !== 'freq' && ds.kind !== 'grouped' && ds.kind !== 'series') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `boxplot does not support "${ds.kind}".`);
      }
      const q1 = statQuantile(ds, 0.25);
      const med = statQuantile(ds, 0.5);
      const q3 = statQuantile(ds, 0.75);
      const out = statOutliers(ds, { method: 'iqr' });
      const inliers = out.inliers.length > 0 ? out.inliers : [statQuantile(ds, 0), statQuantile(ds, 1)];
      let wLow = Infinity;
      let wHigh = -Infinity;
      for (const v of inliers) {
        if (v < wLow) wLow = v;
        if (v > wHigh) wHigh = v;
      }
      const [yMin, yMax] = viewport.bounds.y;
      const yMid = (yMin + yMax) / 2;
      const halfH = (yMax - yMin) * 0.18;

      primitives.push(
        { kind: 'line', id: `${ds.id}-whisker-lo`, from: [wLow, yMid], to: [q1, yMid], stroke: theme.slots.ink, width: 1.5 },
        { kind: 'line', id: `${ds.id}-whisker-hi`, from: [q3, yMid], to: [wHigh, yMid], stroke: theme.slots.ink, width: 1.5 },
        { kind: 'line', id: `${ds.id}-cap-lo`, from: [wLow, yMid - halfH * 0.5], to: [wLow, yMid + halfH * 0.5], stroke: theme.slots.ink, width: 1.5 },
        { kind: 'line', id: `${ds.id}-cap-hi`, from: [wHigh, yMid - halfH * 0.5], to: [wHigh, yMid + halfH * 0.5], stroke: theme.slots.ink, width: 1.5 },
        {
          kind: 'polyline',
          id: `${ds.id}-box`,
          points: [
            [q1, yMid - halfH],
            [q3, yMid - halfH],
            [q3, yMid + halfH],
            [q1, yMid + halfH],
          ],
          closed: true,
          fill: theme.slots.primary,
          stroke: theme.slots.ink,
          width: 1.5,
          opacity: 0.75,
        },
        { kind: 'line', id: `${ds.id}-median`, from: [med, yMid - halfH], to: [med, yMid + halfH], stroke: theme.slots.secondary, width: 2.2 },
      );
      for (let i = 0; i < out.outliers.length; i += 1) {
        const ov = out.outliers[i];
        if (ov === undefined) continue;
        primitives.push({
          kind: 'circle',
          id: `${ds.id}-outlier-${i}`,
          center: [ov, yMid],
          radiusPx: 4,
          fill: theme.slots.accent,
          stroke: theme.slots.ink,
          width: 1,
        });
      }
      break;
    }
    case 'scatter': {
      const pts: Point2D[] =
        ds.kind === 'bivariate'
          ? ds.points.map((p) => [p.x, p.y])
          : ds.kind === 'series'
            ? ds.points.map((p) => [p.t, p.y])
            : [];
      if (ds.kind !== 'bivariate' && ds.kind !== 'series') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `scatter does not support "${ds.kind}".`);
      }
      for (let i = 0; i < pts.length; i += 1) {
        const pt = pts[i];
        if (!pt) continue;
        primitives.push({
          kind: 'circle',
          id: `${ds.id}-pt-${i}`,
          center: pt,
          radiusPx: 4,
          fill: theme.slots.primary,
          stroke: theme.slots.ink,
          width: 1,
        });
      }
      break;
    }
    case 'bar': {
      if (ds.kind === 'contingency') {
        const numGroups = ds.rowLabels.length;
        const numSeries = ds.colLabels.length;
        if (numGroups === 0 || numSeries === 0) break;
        const groupWidth = 0.8;
        const barWidth = groupWidth / numSeries;
        for (let gi = 0; gi < numGroups; gi += 1) {
          const row = ds.matrix[gi] ?? [];
          for (let si = 0; si < numSeries; si += 1) {
            const val = row[si] ?? 0;
            const x0 = gi + 0.1 + si * barWidth;
            const x1 = x0 + barWidth * 0.92;
            const color = theme.slots.series[si % theme.slots.series.length] ?? theme.slots.primary;
            primitives.push({
              kind: 'polyline',
              id: `${ds.id}-bar-${gi}-${si}`,
              points: [
                [x0, 0],
                [x1, 0],
                [x1, val],
                [x0, val],
              ],
              closed: true,
              fill: color,
              stroke: theme.slots.ink,
              width: 1,
            });
          }
          primitives.push({
            kind: 'text',
            id: `${ds.id}-bar-label-${gi}`,
            at: [gi + 0.5, 0],
            text: ds.rowLabels[gi] ?? String(gi),
            fill: theme.slots.ink,
            fontSize: 10,
            align: 'middle',
            dy: 14,
          });
        }
        break;
      }
      if (ds.kind === 'multi-series') {
        const numSeries = ds.series.length;
        const numGroups = ds.series[0]?.points.length ?? 0;
        if (numGroups === 0 || numSeries === 0) break;
        const groupWidth = 0.8;
        const barWidth = groupWidth / numSeries;
        for (let gi = 0; gi < numGroups; gi += 1) {
          for (let si = 0; si < numSeries; si += 1) {
            const pt = ds.series[si]?.points[gi];
            if (!pt) continue;
            const x0 = gi + 0.1 + si * barWidth;
            const x1 = x0 + barWidth * 0.92;
            const color = theme.slots.series[si % theme.slots.series.length] ?? theme.slots.primary;
            primitives.push({
              kind: 'polyline',
              id: `${ds.id}-bar-${gi}-${si}`,
              points: [
                [x0, 0],
                [x1, 0],
                [x1, pt.y],
                [x0, pt.y],
              ],
              closed: true,
              fill: color,
              stroke: theme.slots.ink,
              width: 1,
            });
          }
          const pt0 = ds.series[0]?.points[gi];
          const xLabel = pt0?.label ?? pt0?.t ?? gi;
          primitives.push({
            kind: 'text',
            id: `${ds.id}-bar-label-${gi}`,
            at: [gi + 0.5, 0],
            text: String(xLabel),
            fill: theme.slots.ink,
            fontSize: 10,
            align: 'middle',
            dy: 14,
          });
        }
        break;
      }
      const bars: { label: string; value: number }[] =
        ds.kind === 'categorical'
          ? ds.categories.map((c) => ({ label: c.label, value: c.count }))
          : ds.kind === 'freq'
            ? ds.entries.map((e) => ({ label: String(e.value), value: e.freq }))
            : ds.kind === 'grouped'
              ? ds.bins.map((b) => ({ label: b.label ?? `${b.min}-${b.max}`, value: b.freq }))
              : [];
      if (ds.kind !== 'categorical' && ds.kind !== 'freq' && ds.kind !== 'grouped') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `bar does not support "${ds.kind}".`);
      }
      for (let i = 0; i < bars.length; i += 1) {
        const bar = bars[i];
        if (!bar) continue;
        const x0 = i + 0.15;
        const x1 = i + 0.85;
        const color = theme.slots.series[i % theme.slots.series.length] ?? theme.slots.primary;
        primitives.push({
          kind: 'polyline',
          id: `${ds.id}-bar-${i}`,
          points: [
            [x0, 0],
            [x1, 0],
            [x1, bar.value],
            [x0, bar.value],
          ],
          closed: true,
          fill: color,
          stroke: theme.slots.ink,
          width: 1.2,
        });
        primitives.push({
          kind: 'text',
          id: `${ds.id}-bar-label-${i}`,
          at: [(x0 + x1) / 2, 0],
          text: bar.label,
          fill: theme.slots.ink,
          fontSize: 10,
          align: 'middle',
          dy: 14,
        });
      }
      break;
    }
    case 'pie': {
      const slices: { label: string; value: number }[] =
        ds.kind === 'categorical'
          ? ds.categories.map((c) => ({ label: c.label, value: c.count }))
          : ds.kind === 'rv'
            ? ds.outcomes.map((o) => ({ label: String(o.x), value: o.p }))
            : ds.kind === 'freq'
              ? ds.entries.map((e) => ({ label: String(e.value), value: e.freq }))
              : [];
      if (ds.kind !== 'categorical' && ds.kind !== 'rv' && ds.kind !== 'freq') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `pie does not support "${ds.kind}".`);
      }
      const total = slices.reduce((s, item) => s + item.value, 0);
      if (total <= 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.COMPUTATION_FAILED, 'chartLayer', 'Pie total must be > 0.');
      }
      const [xMin, xMax] = viewport.bounds.x;
      const [yMin, yMax] = viewport.bounds.y;
      const cx = (xMin + xMax) / 2;
      const cy = (yMin + yMax) / 2;
      const rx = (xMax - xMin) * 0.35;
      const ry = (yMax - yMin) * 0.35;
      let angle = 0;
      for (let i = 0; i < slices.length; i += 1) {
        const s = slices[i];
        if (!s || s.value <= 0) continue;
        const sweep = (s.value / total) * Math.PI * 2;
        const steps = Math.max(4, Math.ceil((sweep / (Math.PI * 2)) * 36));
        const pts: Point2D[] = [[cx, cy]];
        for (let k = 0; k <= steps; k += 1) {
          const a = angle + (sweep * k) / steps;
          pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
        }
        const midA = angle + sweep / 2;
        const color = theme.slots.series[i % theme.slots.series.length] ?? theme.slots.primary;
        primitives.push({
          kind: 'polyline',
          id: `${ds.id}-slice-${i}`,
          points: pts,
          closed: true,
          fill: color,
          stroke: theme.slots.canvas,
          width: 1.5,
        });
        primitives.push({
          kind: 'text',
          id: `${ds.id}-slice-label-${i}`,
          at: [cx + rx * 0.6 * Math.cos(midA), cy + ry * 0.6 * Math.sin(midA)],
          text: s.label,
          fill: theme.slots.ink,
          fontSize: 10,
          align: 'middle',
        });
        angle += sweep;
      }
      break;
    }
    case 'line': {
      if (ds.kind === 'series' || ds.kind === 'bivariate') {
        const pts: Point2D[] =
          ds.kind === 'series' ? ds.points.map((p) => [p.t, p.y]) : ds.points.map((p) => [p.x, p.y]);
        primitives.push({
          kind: 'polyline',
          id: `${ds.id}-line`,
          points: pts,
          stroke: theme.slots.primary,
          width: 2,
        });
        for (let i = 0; i < pts.length; i += 1) {
          const pt = pts[i];
          if (!pt) continue;
          primitives.push({
            kind: 'circle',
            id: `${ds.id}-pt-${i}`,
            center: pt,
            radiusPx: 3.5,
            fill: theme.slots.primary,
            stroke: theme.slots.canvas,
            width: 1,
          });
        }
      } else if (ds.kind === 'multi-series') {
        for (let sIdx = 0; sIdx < ds.series.length; sIdx += 1) {
          const s = ds.series[sIdx];
          if (!s) continue;
          const color = theme.slots.series[sIdx % theme.slots.series.length] ?? theme.slots.primary;
          const pts: Point2D[] = s.points.map((p) => [p.t, p.y]);
          primitives.push({
            kind: 'polyline',
            id: `${ds.id}-series-${sIdx}`,
            points: pts,
            stroke: color,
            width: 2,
          });
        }
      } else {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `line does not support "${ds.kind}".`);
      }
      break;
    }
    case 'ogive': {
      const grouped =
        ds.kind === 'grouped'
          ? ds
          : ds.kind === 'raw' || ds.kind === 'freq'
            ? rebinDataset(ds, ds.kind === 'raw' ? Math.max(1, Math.ceil(Math.log2(Math.max(1, ds.values.length)) + 1)) : Math.max(1, Math.min(12, ds.entries.length)))
            : null;
      if (!grouped || grouped.bins.length === 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `ogive does not support "${ds.kind}".`);
      }
      const firstBin = grouped.bins[0];
      const pts: Point2D[] = firstBin ? [[firstBin.min, 0]] : [];
      let cum = 0;
      for (const b of grouped.bins) {
        cum += b.freq;
        pts.push([b.max, cum]);
      }
      primitives.push({
        kind: 'polyline',
        id: `${ds.id}-ogive`,
        points: pts,
        stroke: theme.slots.primary,
        width: 2,
      });
      for (let i = 0; i < pts.length; i += 1) {
        const pt = pts[i];
        if (!pt) continue;
        primitives.push({
          kind: 'circle',
          id: `${ds.id}-ogive-pt-${i}`,
          center: pt,
          radiusPx: 3.5,
          fill: theme.slots.accent,
          stroke: theme.slots.ink,
          width: 1,
        });
      }
      break;
    }
    case 'pmf': {
      const stems: { x: number; y: number }[] =
        ds.kind === 'rv'
          ? ds.outcomes.map((o) => ({ x: o.x, y: o.p }))
          : ds.kind === 'freq'
            ? ds.entries.map((e) => ({ x: e.value, y: e.freq }))
            : [];
      if (ds.kind !== 'rv' && ds.kind !== 'freq') {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'chartLayer', `pmf does not support "${ds.kind}".`);
      }
      for (let i = 0; i < stems.length; i += 1) {
        const s = stems[i];
        if (!s) continue;
        primitives.push({
          kind: 'line',
          id: `${ds.id}-stem-${i}`,
          from: [s.x, 0],
          to: [s.x, s.y],
          stroke: theme.slots.primary,
          width: 2,
        });
        primitives.push({
          kind: 'circle',
          id: `${ds.id}-dot-${i}`,
          center: [s.x, s.y],
          radiusPx: 4.5,
          fill: theme.slots.primary,
          stroke: theme.slots.ink,
          width: 1,
        });
      }
      break;
    }
  }

  return deepFreeze({ kind: 'layer', id: layerId, primitives });
}

