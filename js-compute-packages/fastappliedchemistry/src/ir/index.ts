export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { createSceneIR, getSceneLabels } from '../internal/scene-ir.js';
import { resolveTheme } from '../themes/index.js';
import type {
  Bounds2D,
  ComplexCFTResult,
  FireTriangleResult,
  FractionalDistillationResult,
  HitTestMatch,
  OrganicMechanismResult,
  Point2D,
  PrimitiveStyle,
  SceneBuilderOptions,
  SceneIR,
  SceneLatexLabel,
  SceneLayer,
  ScenePrimitive,
  ThemeId,
  TitrationCurveResult,
  Viewport2D,
} from '../types/index.js';

const DEFAULT_PADDING: Viewport2D['padding'] = {
  top: 40,
  right: 28,
  bottom: 44,
  left: 52,
};

/**
 * Fits world bounds into a pixel Viewport2D with configurable padding.
 */
export function fitViewport(
  bounds: Bounds2D,
  options?: {
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly padding?: Partial<Viewport2D['padding']> | undefined;
  }
): Viewport2D {
  const width = options?.width ?? 640;
  const height = options?.height ?? 380;
  if (width <= 0 || height <= 0) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'fitViewport',
      'width và height phải lớn hơn 0.',
      { received: { width, height } }
    );
  }
  const [xMin, xMax] = bounds.x;
  const [yMin, yMax] = bounds.y;
  if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMin === xMax) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'fitViewport',
      'Giới hạn trục x không hợp lệ.',
      { field: 'bounds.x', received: bounds.x }
    );
  }
  if (!Number.isFinite(yMin) || !Number.isFinite(yMax) || yMin === yMax) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'fitViewport',
      'Giới hạn trục y không hợp lệ.',
      { field: 'bounds.y', received: bounds.y }
    );
  }

  return deepFreeze({
    width,
    height,
    padding: {
      top: options?.padding?.top ?? DEFAULT_PADDING.top,
      right: options?.padding?.right ?? DEFAULT_PADDING.right,
      bottom: options?.padding?.bottom ?? DEFAULT_PADDING.bottom,
      left: options?.padding?.left ?? DEFAULT_PADDING.left,
    },
    bounds: {
      x: [xMin, xMax] as const,
      y: [yMin, yMax] as const,
    },
  });
}

/**
 * Maps a world-space point [x, y] into SVG/Canvas pixel space [px, py].
 */
export function toViewportPoint(point: Point2D, viewport: Viewport2D): Point2D {
  const [x, y] = point;
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const plotW = Math.max(1, viewport.width - viewport.padding.left - viewport.padding.right);
  const plotH = Math.max(1, viewport.height - viewport.padding.top - viewport.padding.bottom);
  const px = viewport.padding.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const py = viewport.padding.top + (1 - (y - yMin) / (yMax - yMin)) * plotH;
  return [Number(px.toFixed(2)), Number(py.toFixed(2))];
}

/**
 * Generates aesthetically spaced tick marks between min and max.
 */
export function niceTicks(min: number, max: number, maxTicks = 6): readonly number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) {
    return deepFreeze([min]);
  }
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const span = hi - lo;
  const rawStep = span / Math.max(2, maxTicks - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const niceStep =
    norm <= 1.2 ? 1 * mag : norm <= 2.5 ? 2 * mag : norm <= 5.5 ? 5 * mag : 10 * mag;

  const start = Math.ceil(lo / niceStep) * niceStep;
  const ticks: number[] = [];
  for (let v = start; v <= hi + niceStep * 1e-6; v += niceStep) {
    ticks.push(Number(v.toFixed(6)));
    if (ticks.length > 40) break;
  }
  return deepFreeze(ticks);
}

/**
 * Generates coordinate grid and axes SceneLayer for a given viewport and theme.
 */
export function axesLayer(
  viewport: Viewport2D,
  themeId: ThemeId = 'sgk-vietnam',
  options?: {
    readonly id?: string | undefined;
    readonly label?: string | undefined;
    readonly grid?: boolean | undefined;
    readonly xLabel?: string | undefined;
    readonly yLabel?: string | undefined;
  }
): SceneLayer {
  const theme = resolveTheme(themeId);
  const showGrid = options?.grid ?? true;
  const primitives: ScenePrimitive[] = [];

  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const xTicks = niceTicks(xMin, xMax, 6);
  const yTicks = niceTicks(yMin, yMax, 6);

  const leftPx = viewport.padding.left;
  const rightPx = viewport.width - viewport.padding.right;
  const topPx = viewport.padding.top;
  const bottomPx = viewport.height - viewport.padding.bottom;

  if (showGrid) {
    for (let i = 0; i < xTicks.length; i += 1) {
      const tx = xTicks[i]!;
      const [px] = toViewportPoint([tx, yMin], viewport);
      primitives.push({
        kind: 'line',
        id: `grid_x_${i}`,
        from: [px, topPx],
        to: [px, bottomPx],
        stroke: theme.slots.grid,
        strokeWidth: 1,
      });
    }
    for (let i = 0; i < yTicks.length; i += 1) {
      const ty = yTicks[i]!;
      const [, py] = toViewportPoint([xMin, ty], viewport);
      primitives.push({
        kind: 'line',
        id: `grid_y_${i}`,
        from: [leftPx, py],
        to: [rightPx, py],
        stroke: theme.slots.grid,
        strokeWidth: 1,
      });
    }
  }

  // Axis frame lines
  primitives.push(
    {
      kind: 'arrow',
      id: 'axis_x',
      from: [leftPx, bottomPx],
      to: [rightPx + 8, bottomPx],
      stroke: theme.slots.axis,
      strokeWidth: 1.6,
      headSize: 7,
    },
    {
      kind: 'arrow',
      id: 'axis_y',
      from: [leftPx, bottomPx],
      to: [leftPx, topPx - 8],
      stroke: theme.slots.axis,
      strokeWidth: 1.6,
      headSize: 7,
    }
  );

  // Tick labels
  for (let i = 0; i < xTicks.length; i += 1) {
    const tx = xTicks[i]!;
    const [px] = toViewportPoint([tx, yMin], viewport);
    primitives.push({
      kind: 'line',
      id: `tick_x_${i}`,
      from: [px, bottomPx],
      to: [px, bottomPx + 4],
      stroke: theme.slots.axis,
      strokeWidth: 1.2,
    });
    primitives.push({
      kind: 'text',
      id: `tick_x_lbl_${i}`,
      at: [px, bottomPx + 16],
      text: `${Number(tx.toFixed(2))}`,
      fill: theme.slots.muted,
      fontSize: 10.5,
      textAnchor: 'middle',
    });
  }
  for (let i = 0; i < yTicks.length; i += 1) {
    const ty = yTicks[i]!;
    const [, py] = toViewportPoint([xMin, ty], viewport);
    primitives.push({
      kind: 'line',
      id: `tick_y_${i}`,
      from: [leftPx - 4, py],
      to: [leftPx, py],
      stroke: theme.slots.axis,
      strokeWidth: 1.2,
    });
    primitives.push({
      kind: 'text',
      id: `tick_y_lbl_${i}`,
      at: [leftPx - 8, py + 3.5],
      text: `${Number(ty.toFixed(2))}`,
      fill: theme.slots.muted,
      fontSize: 10.5,
      textAnchor: 'end',
    });
  }

  if (options?.xLabel) {
    primitives.push({
      kind: 'text',
      id: 'axis_x_title',
      at: [(leftPx + rightPx) / 2, viewport.height - 10],
      text: options.xLabel,
      fill: theme.slots.ink,
      fontSize: 11.5,
      fontWeight: 600,
      textAnchor: 'middle',
    });
  }
  if (options?.yLabel) {
    primitives.push({
      kind: 'text',
      id: 'axis_y_title',
      at: [15, (topPx + bottomPx) / 2],
      text: options.yLabel,
      fill: theme.slots.ink,
      fontSize: 11.5,
      fontWeight: 600,
      textAnchor: 'middle',
      rotationDeg: -90,
    });
  }

  return deepFreeze({ kind: 'primitives', 
    id: options?.id ?? 'axes',
    label: options?.label ?? 'Hệ trục & lưới tọa độ',
    visible: true,
    primitives,
  });
}

/**
 * Generates a clean legend SceneLayer at the requested pixel position.
 */
export function legendLayer(
  entries: readonly { readonly label: string; readonly color: string }[],
  options?: {
    readonly id?: string | undefined;
    readonly x?: number | undefined;
    readonly y?: number | undefined;
    readonly theme?: ThemeId | undefined;
  }
): SceneLayer {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const x = options?.x ?? 420;
  const y = options?.y ?? 20;
  const rowH = 18;
  const boxW = 195;
  const boxH = entries.length * rowH + 14;
  const primitives: ScenePrimitive[] = [
    {
      kind: 'rect',
      id: 'legend_bg',
      x,
      y,
      width: boxW,
      height: boxH,
      fill: theme.slots.canvas,
      stroke: theme.slots.grid,
      strokeWidth: 1,
      cornerRadius: 6,
      opacity: 0.94,
    },
  ];

  entries.forEach((entry, idx) => {
    const ry = y + 14 + idx * rowH;
    primitives.push(
      {
        kind: 'rect',
        id: `legend_swatch_${idx}`,
        x: x + 10,
        y: ry - 6,
        width: 12,
        height: 8,
        fill: entry.color,
        cornerRadius: 2,
      },
      {
        kind: 'text',
        id: `legend_text_${idx}`,
        at: [x + 28, ry + 1.5],
        text: entry.label,
        fill: theme.slots.ink,
        fontSize: 10.5,
        textAnchor: 'start',
      }
    );
  });

  return deepFreeze({ kind: 'primitives', 
    id: options?.id ?? 'legend',
    label: 'Chú giải',
    visible: true,
    primitives,
  });
}

function extractLatexLabels(layers: readonly SceneLayer[]): readonly SceneLatexLabel[] {
  const out: SceneLatexLabel[] = [];
  for (const layer of layers) {
    for (const p of layer.primitives) {
      if (p.kind === 'text' && p.latex) {
        out.push({
          id: p.id,
          at: p.at,
          text: p.text,
          latex: p.latex,
          layerId: layer.id,
        });
      }
    }
  }
  return deepFreeze(out);
}

/**
 * Returns all KaTeX/LaTeX-annotated labels present in a SceneIR.
 */
export function getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[] {
  return getSceneLabels(scene) as unknown as readonly SceneLatexLabel[];
}

function pointToSegmentDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/**
 * Performs geometric hit-testing against all visible SceneIR primitives at pixel (x, y).
 */
export function hitTestScene(scene: SceneIR, point: readonly [number, number], tolerancePx?: number): readonly HitTestMatch[];
export function hitTestScene(scene: SceneIR, x: number, y: number, tolerancePx?: number): readonly HitTestMatch[];
export function hitTestScene(
  scene: SceneIR,
  pointOrX: readonly [number, number] | number,
  yOrTolerance?: number,
  toleranceArg = 12
): readonly HitTestMatch[] {
  const x = Array.isArray(pointOrX) ? pointOrX[0] : pointOrX;
  const y = Array.isArray(pointOrX) ? pointOrX[1] : (yOrTolerance ?? 0);
  const tolerancePx = Array.isArray(pointOrX) ? (yOrTolerance ?? 12) : toleranceArg;
  if (!scene || scene.kind !== 'scene-ir') {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      'hitTestScene',
      'Tham số phải là SceneIR hợp lệ.'
    );
  }
  const matches: HitTestMatch[] = [];

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    for (const p of layer.primitives) {
      let dist = Number.POSITIVE_INFINITY;
      if (p.kind === 'circle') {
        dist = Math.max(0, Math.hypot(x - p.center[0], y - p.center[1]) - p.radius);
      } else if (p.kind === 'ellipse') {
        const dx = (x - p.center[0]) / Math.max(1, p.rx);
        const dy = (y - p.center[1]) / Math.max(1, p.ry);
        dist = Math.hypot(dx, dy) <= 1 ? 0 : Math.hypot(x - p.center[0], y - p.center[1]) - Math.max(p.rx, p.ry);
      } else if (p.kind === 'rect') {
        const cx = Math.max(p.x, Math.min(x, p.x + p.width));
        const cy = Math.max(p.y, Math.min(y, p.y + p.height));
        dist = Math.hypot(x - cx, y - cy);
      } else if (p.kind === 'line' || p.kind === 'arrow') {
        dist = pointToSegmentDist(x, y, p.from[0], p.from[1], p.to[0], p.to[1]);
      } else if (p.kind === 'curved-arrow') {
        dist = Math.min(
          pointToSegmentDist(x, y, p.from[0], p.from[1], p.control[0], p.control[1]),
          pointToSegmentDist(x, y, p.control[0], p.control[1], p.to[0], p.to[1])
        );
      } else if (p.kind === 'polyline' || p.kind === 'polygon') {
        for (let i = 0; i < p.points.length - 1; i += 1) {
          const a = p.points[i]!;
          const b = p.points[i + 1]!;
          dist = Math.min(dist, pointToSegmentDist(x, y, a[0], a[1], b[0], b[1]));
        }
      } else if (p.kind === 'text') {
        dist = Math.hypot(x - p.at[0], y - p.at[1]);
      }

      if (dist <= tolerancePx) {
        matches.push({
          layerId: layer.id,
          primitiveId: p.id,
          kind: p.kind,
          distance: Number(dist.toFixed(2)),
        });
      }
    }
  }

  matches.sort((a, b) => a.distance - b.distance);
  return deepFreeze(matches);
}

/**
 * Fluent immutable SceneIR builder supporting both world-space (via setViewport)
 * and direct pixel-space primitives, multi-layer staging, and KaTeX annotations.
 */
export interface SceneBuilder {
  setViewport(bounds: Bounds2D): SceneBuilder;
  addLayer(layer: SceneLayer): SceneBuilder;
  addLine(spec: {
    readonly id: string;
    readonly from: Point2D;
    readonly to: Point2D;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addPolyline(spec: {
    readonly id: string;
    readonly points: readonly Point2D[];
    readonly width?: number | undefined;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addRect(spec: {
    readonly id: string;
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addCircle(spec: {
    readonly id: string;
    readonly center: Point2D;
    readonly radius: number;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addArrow(spec: {
    readonly id: string;
    readonly from: Point2D;
    readonly to: Point2D;
    readonly headSize?: number | undefined;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addCurvedArrow(spec: {
    readonly id: string;
    readonly from: Point2D;
    readonly control: Point2D;
    readonly to: Point2D;
    readonly headSize?: number | undefined;
    readonly doubleBarbed?: boolean | undefined;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  addText(spec: {
    readonly id: string;
    readonly at: Point2D;
    readonly text: string;
    readonly latex?: string | undefined;
    readonly rotationDeg?: number | undefined;
    readonly layerId?: string | undefined;
  } & PrimitiveStyle): SceneBuilder;
  build(): SceneIR;
}

export function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder {
  const width = options?.width ?? 640;
  const height = options?.height ?? 380;
  const themeId: ThemeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const title = options?.title;
  const showAxes = options?.showAxes ?? false;
  const showGrid = options?.grid ?? false;

  let hasCustomWorldBounds = options?.bounds !== undefined;
  let viewport = fitViewport(options?.bounds ?? { x: [0, width], y: [0, height] }, {
    width,
    height,
    padding: options?.padding ?? (hasCustomWorldBounds ? DEFAULT_PADDING : { top: 0, right: 0, bottom: 0, left: 0 }),
  });

  const explicitLayers: SceneLayer[] = [];
  const defaultPrimitives = new Map<string, ScenePrimitive[]>();

  const pushPrimitive = (layerId: string, prim: ScenePrimitive): void => {
    const arr = defaultPrimitives.get(layerId);
    if (arr) {
      arr.push(prim);
    } else {
      defaultPrimitives.set(layerId, [prim]);
    }
  };

  const mapPt = (pt: Point2D): Point2D =>
    hasCustomWorldBounds ? toViewportPoint(pt, viewport) : pt;

  const builder: SceneBuilder = {
    setViewport(bounds: Bounds2D): SceneBuilder {
      hasCustomWorldBounds = true;
      viewport = fitViewport(bounds, {
        width,
        height,
        padding: options?.padding ?? DEFAULT_PADDING,
      });
      return builder;
    },
    addLayer(layer: SceneLayer): SceneBuilder {
      explicitLayers.push(layer);
      return builder;
    },
    addLine(spec): SceneBuilder {
      const { layerId = 'main', from, to, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'line',
        from: mapPt(from),
        to: mapPt(to),
        stroke: theme.slots.primary,
        strokeWidth: 1.8,
        ...rest,
      });
      return builder;
    },
    addPolyline(spec): SceneBuilder {
      const { layerId = 'main', points, width: strokeW, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'polyline',
        points: points.map(mapPt),
        stroke: theme.slots.primary,
        strokeWidth: strokeW ?? rest.strokeWidth ?? 2.2,
        ...rest,
      });
      return builder;
    },
    addRect(spec): SceneBuilder {
      const { layerId = 'main', ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'rect',
        stroke: theme.slots.axis,
        fill: 'none',
        strokeWidth: 1.5,
        ...rest,
      });
      return builder;
    },
    addCircle(spec): SceneBuilder {
      const { layerId = 'main', center, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'circle',
        center: mapPt(center),
        stroke: theme.slots.primary,
        fill: theme.slots.canvas,
        strokeWidth: 1.8,
        ...rest,
      });
      return builder;
    },
    addArrow(spec): SceneBuilder {
      const { layerId = 'main', from, to, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'arrow',
        from: mapPt(from),
        to: mapPt(to),
        stroke: theme.slots.accent,
        strokeWidth: 2,
        headSize: 8,
        ...rest,
      });
      return builder;
    },
    addCurvedArrow(spec): SceneBuilder {
      const { layerId = 'main', from, control, to, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'curved-arrow',
        from: mapPt(from),
        control: mapPt(control),
        to: mapPt(to),
        stroke: theme.slots.accent,
        strokeWidth: 2,
        headSize: 8,
        doubleBarbed: true,
        ...rest,
      });
      return builder;
    },
    addText(spec): SceneBuilder {
      const { layerId = 'annotations', at, ...rest } = spec;
      pushPrimitive(layerId, {
        kind: 'text',
        at: mapPt(at),
        fill: theme.slots.ink,
        fontSize: 12,
        ...rest,
      });
      return builder;
    },
    build(): SceneIR {
      const layers: SceneLayer[] = [];
      if (showAxes && hasCustomWorldBounds) {
        layers.push(axesLayer(viewport, themeId, { grid: showGrid }));
      }
      for (const layer of explicitLayers) {
        layers.push(layer);
      }
      for (const [lid, prims] of defaultPrimitives.entries()) {
        layers.push({ kind: 'primitives',  id: lid, label: lid, visible: true, primitives: prims });
      }
      const latexLabels = extractLatexLabels(layers);
      return createSceneIR({ width, height, themeId, viewport, layers, title: title ?? null, labels: latexLabels });
    },
  };

  return builder;
}

// ============================================================================
// Domain SceneIR Builders (Multi-layer for Slidekit / Remotion / MDX-Book)
// ============================================================================

/**
 * 1. Builds multi-layer Fire Triangle & LEL–UEL Flammability Band SceneIR.
 */
export function buildFireTriangleScene(
  analysis: FireTriangleResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined }
): SceneIR {
  const width = options?.width ?? 680;
  const height = options?.height ?? 380;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  // Left half: Fire Triangle centered at (185, 195)
  const top: Point2D = [185, 76];
  const left: Point2D = [76, 266];
  const right: Point2D = [294, 266];

  const triangleLayer: SceneLayer = { kind: 'primitives', 
    id: 'fire-triangle',
    label: 'Tam giác cháy (Nhiên liệu – Oxi – Nhiệt)',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'scene_title',
        at: [24, 28],
        text: `Tam giác Cháy nổ & Dải LEL–UEL: ${analysis.fuelName}`,
        fill: s.ink,
        fontSize: 14,
        fontWeight: 700,
      },
      {
        kind: 'polygon',
        id: 'triangle_fill',
        points: [top, right, left],
        fill: analysis.explosionRisk ? s.accent : s.primary,
        opacity: 0.14,
        stroke: analysis.explosionRisk ? s.accent : s.primary,
        strokeWidth: 2.5,
      },
      // Edge 1: Heat (top-right)
      {
        kind: 'line',
        id: 'edge_heat',
        from: top,
        to: right,
        stroke: analysis.hasHeat ? s.accent : s.muted,
        strokeWidth: 4,
      },
      // Edge 2: Fuel (bottom)
      {
        kind: 'line',
        id: 'edge_fuel',
        from: left,
        to: right,
        stroke: analysis.hasFuel ? s.highlight : s.muted,
        strokeWidth: 4,
      },
      // Edge 3: Oxidizer (top-left)
      {
        kind: 'line',
        id: 'edge_oxidizer',
        from: left,
        to: top,
        stroke: analysis.hasOxidizer ? s.primary : s.muted,
        strokeWidth: 4,
      },
      // Vertices
      { kind: 'circle', id: 'v_top', center: top, radius: 18, fill: s.canvas, stroke: s.accent, strokeWidth: 2.2 },
      { kind: 'circle', id: 'v_left', center: left, radius: 18, fill: s.canvas, stroke: s.primary, strokeWidth: 2.2 },
      { kind: 'circle', id: 'v_right', center: right, radius: 18, fill: s.canvas, stroke: s.highlight, strokeWidth: 2.2 },
      { kind: 'text', id: 'v_top_txt', at: [top[0], top[1] + 4], text: 't°', fill: s.accent, fontSize: 12, fontWeight: 700, textAnchor: 'middle', latex: 'T \\ge T_{\\text{chớp}}' },
      { kind: 'text', id: 'v_left_txt', at: [left[0], left[1] + 4], text: 'O₂', fill: s.primary, fontSize: 12, fontWeight: 700, textAnchor: 'middle', latex: '\\mathrm{O_2}' },
      { kind: 'text', id: 'v_right_txt', at: [right[0], right[1] + 4], text: 'Fuel', fill: s.highlight, fontSize: 11, fontWeight: 700, textAnchor: 'middle' },
      // Center status
      {
        kind: 'text',
        id: 'tri_center_1',
        at: [185, 185],
        text: analysis.explosionRisk ? 'NGUY CƠ NỔ' : analysis.ignitionPossible ? 'CÓ THỂ CHÁY' : 'AN TOÀN',
        fill: analysis.explosionRisk ? s.accent : s.secondary,
        fontSize: 13,
        fontWeight: 700,
        textAnchor: 'middle',
      },
      {
        kind: 'text',
        id: 'tri_center_2',
        at: [185, 206],
        text: `O₂ = ${analysis.oxygenPct}%`,
        fill: s.muted,
        fontSize: 11,
        textAnchor: 'middle',
      },
      { kind: 'text', id: 'lbl_heat', at: [185, 50], text: `Nguồn nhiệt (T_chớp = ${analysis.flashPointC}°C)`, fill: s.ink, fontSize: 11, fontWeight: 600, textAnchor: 'middle' },
      { kind: 'text', id: 'lbl_o2', at: [62, 298], text: `Chất oxi hóa (${analysis.hasOxidizer ? 'Đủ' : 'Thiếu'})`, fill: s.primary, fontSize: 11, fontWeight: 600, textAnchor: 'start' },
      { kind: 'text', id: 'lbl_fuel', at: [306, 298], text: `Chất cháy (${analysis.fuelConcentrationPct}%)`, fill: s.highlight, fontSize: 11, fontWeight: 600, textAnchor: 'end' },
    ],
  };

  // Right half: LEL–UEL Flammability Band Chart
  const barX = 365;
  const barY = 148;
  const barW = 280;
  const barH = 38;
  const maxAxisPct = Math.max(25, Math.ceil(Math.max(analysis.uelPct, analysis.fuelConcentrationPct) * 1.25));
  const mapPct = (p: number): number => barX + (Math.min(maxAxisPct, Math.max(0, p)) / maxAxisPct) * barW;

  const lelX = mapPct(analysis.lelPct);
  const uelX = mapPct(analysis.uelPct);
  const curX = mapPct(analysis.fuelConcentrationPct);

  const lelLayer: SceneLayer = { kind: 'primitives', 
    id: 'lel-uel-band',
    label: 'Biểu đồ dải giới hạn nổ LEL–UEL',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'lel_header',
        at: [barX, 92],
        text: 'Dải nồng độ giới hạn cháy nổ (% thể tích)',
        fill: s.ink,
        fontSize: 12.5,
        fontWeight: 700,
      },
      // Lean zone (0 -> LEL)
      {
        kind: 'rect',
        id: 'zone_lean',
        x: barX,
        y: barY,
        width: Math.max(2, lelX - barX),
        height: barH,
        fill: s.secondary,
        opacity: 0.28,
        stroke: s.secondary,
        strokeWidth: 1.2,
      },
      // Explosive zone (LEL -> UEL)
      {
        kind: 'rect',
        id: 'zone_explosive',
        x: lelX,
        y: barY,
        width: Math.max(4, uelX - lelX),
        height: barH,
        fill: s.accent,
        opacity: 0.45,
        stroke: s.accent,
        strokeWidth: 1.8,
      },
      // Rich zone (UEL -> max)
      {
        kind: 'rect',
        id: 'zone_rich',
        x: uelX,
        y: barY,
        width: Math.max(2, barX + barW - uelX),
        height: barH,
        fill: s.highlight,
        opacity: 0.25,
        stroke: s.highlight,
        strokeWidth: 1.2,
      },
      // LEL & UEL markers
      { kind: 'line', id: 'lel_line', from: [lelX, barY - 12], to: [lelX, barY + barH + 14], stroke: s.accent, strokeWidth: 1.6, strokeDasharray: '4 3' },
      { kind: 'line', id: 'uel_line', from: [uelX, barY - 12], to: [uelX, barY + barH + 14], stroke: s.accent, strokeWidth: 1.6, strokeDasharray: '4 3' },
      { kind: 'text', id: 'lel_lbl', at: [lelX, barY + barH + 28], text: `LEL ${analysis.lelPct}%`, fill: s.accent, fontSize: 10.5, fontWeight: 700, textAnchor: 'middle', latex: `\\mathrm{LEL}=${analysis.lelPct}\\%` },
      { kind: 'text', id: 'uel_lbl', at: [uelX, barY + barH + 28], text: `UEL ${analysis.uelPct}%`, fill: s.accent, fontSize: 10.5, fontWeight: 700, textAnchor: 'middle', latex: `\\mathrm{UEL}=${analysis.uelPct}\\%` },
      { kind: 'text', id: 'zero_lbl', at: [barX, barY + barH + 14], text: '0%', fill: s.muted, fontSize: 10, textAnchor: 'middle' },
      { kind: 'text', id: 'max_lbl', at: [barX + barW, barY + barH + 14], text: `${maxAxisPct}%`, fill: s.muted, fontSize: 10, textAnchor: 'middle' },
      // Current concentration needle
      { kind: 'arrow', id: 'cur_marker', from: [curX, barY - 30], to: [curX, barY - 2], stroke: s.ink, strokeWidth: 2.2, headSize: 7 },
      { kind: 'text', id: 'cur_lbl', at: [curX, barY - 36], text: `Hiện tại: ${analysis.fuelConcentrationPct}%`, fill: s.ink, fontSize: 11, fontWeight: 700, textAnchor: 'middle' },
    ],
  };

  const annotationLayer: SceneLayer = { kind: 'primitives', 
    id: 'annotations',
    label: 'Thông số nhiệt & cảnh báo',
    visible: true,
    primitives: [
      { kind: 'rect', id: 'info_box', x: 365, y: 242, width: 280, height: 100, fill: s.canvas, stroke: s.grid, strokeWidth: 1.2, cornerRadius: 8 },
      { kind: 'text', id: 'info_1', at: [378, 265], text: `• Điểm chớp cháy: ${analysis.flashPointC} °C`, fill: s.ink, fontSize: 11.5 },
      { kind: 'text', id: 'info_2', at: [378, 286], text: `• Tự bốc cháy: ${analysis.autoIgnitionC} °C`, fill: s.ink, fontSize: 11.5 },
      { kind: 'text', id: 'info_3', at: [378, 307], text: `• Vùng nồng độ: ${analysis.zone}`, fill: analysis.explosionRisk ? s.accent : s.secondary, fontSize: 11.5, fontWeight: 600 },
      { kind: 'text', id: 'info_4', at: [378, 328], text: `• Cách LEL: ${analysis.safetyMarginToLelPct}%`, fill: s.muted, fontSize: 11 },
    ],
  };

  return buildScene([triangleLayer, lelLayer, annotationLayer], {
    width,
    height,
    theme: themeId,
    title: `Tam giác cháy nổ — ${analysis.fuelName}`,
  });
}

/**
 * 2. Builds multi-layer Fractional Distillation Column SceneIR.
 */
export function buildDistillationColumnScene(
  result: FractionalDistillationResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined }
): SceneIR {
  const width = options?.width ?? 700;
  const height = options?.height ?? 420;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  const colX = 195;
  const colW = 115;
  const colTop = 58;
  const colH = 324;

  const towerLayer: SceneLayer = { kind: 'primitives', 
    id: 'tower-body',
    label: 'Tháp chưng cất & lò gia nhiệt',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'col_title',
        at: [24, 28],
        text: `Tháp Chưng cất Phân đoạn: ${result.feedName} (API ${result.apiGravity}°)`,
        fill: s.ink,
        fontSize: 14,
        fontWeight: 700,
      },
      // Furnace box on left bottom
      {
        kind: 'rect',
        id: 'furnace',
        x: 24,
        y: 312,
        width: 108,
        height: 58,
        fill: s.accent,
        opacity: 0.16,
        stroke: s.accent,
        strokeWidth: 2,
        cornerRadius: 6,
      },
      { kind: 'text', id: 'furnace_lbl1', at: [78, 336], text: 'Lò đun dầu thô', fill: s.accent, fontSize: 11, fontWeight: 700, textAnchor: 'middle' },
      { kind: 'text', id: 'furnace_lbl2', at: [78, 355], text: `${result.furnaceTempC}°C`, fill: s.ink, fontSize: 12, fontWeight: 700, textAnchor: 'middle', latex: `T=${result.furnaceTempC}^\\circ\\mathrm{C}` },
      // Feed pipe
      { kind: 'arrow', id: 'feed_pipe', from: [132, 341], to: [colX, 341], stroke: s.accent, strokeWidth: 3, headSize: 8 },
      // Main tower cylinder
      {
        kind: 'rect',
        id: 'tower_shell',
        x: colX,
        y: colTop,
        width: colW,
        height: colH,
        fill: s.canvas,
        stroke: s.axis,
        strokeWidth: 2.2,
        cornerRadius: 14,
      },
      // Thermal gradient indicator arrow on left of tower
      { kind: 'arrow', id: 'temp_grad', from: [176, colTop + colH - 16], to: [176, colTop + 16], stroke: s.primary, strokeWidth: 2, headSize: 7 },
      { kind: 'text', id: 'temp_top', at: [166, colTop + 26], text: 'Mát (<40°C)', fill: s.primary, fontSize: 10, textAnchor: 'end' },
      { kind: 'text', id: 'temp_bot', at: [166, 292], text: 'Nóng (>500°C)', fill: s.accent, fontSize: 10, textAnchor: 'end' },
    ],
  };

  const trayPrimitives: ScenePrimitive[] = [];
  const labelPrimitives: ScenePrimitive[] = [];

  // Sort fractions top (trayLevel 7) to bottom (trayLevel 1)
  const sorted = [...result.fractions].sort((a, b) => b.trayLevel - a.trayLevel);
  const bandH = colH / sorted.length;

  sorted.forEach((frac, idx) => {
    const y0 = colTop + idx * bandH;
    const midY = y0 + bandH / 2;
    const bandColor = s.series[idx % s.series.length]!;

    trayPrimitives.push({
      kind: 'rect',
      id: `tray_band_${frac.id}`,
      x: colX + 3,
      y: y0 + 2,
      width: colW - 6,
      height: bandH - 4,
      fill: bandColor,
      opacity: 0.22,
      cornerRadius: 4,
    });
    if (idx > 0) {
      trayPrimitives.push({
        kind: 'line',
        id: `tray_plate_${frac.id}`,
        from: [colX + 8, y0],
        to: [colX + colW - 8, y0],
        stroke: s.axis,
        strokeWidth: 1.4,
        strokeDasharray: '6 4',
      });
    }
    trayPrimitives.push({
      kind: 'text',
      id: `tray_range_${frac.id}`,
      at: [colX + colW / 2, midY + 4],
      text: `${frac.boilingRangeC[0]}–${frac.boilingRangeC[1]}°C`,
      fill: s.ink,
      fontSize: 10.5,
      fontWeight: 700,
      textAnchor: 'middle',
    });

    // Outlet arrow & product yield bar on right
    const outletStart: Point2D = [colX + colW, midY];
    const outletEnd: Point2D = [colX + colW + 46, midY];
    const barW = Math.max(12, frac.yieldPct * 2.4);

    labelPrimitives.push(
      {
        kind: 'arrow',
        id: `out_arrow_${frac.id}`,
        from: outletStart,
        to: outletEnd,
        stroke: bandColor,
        strokeWidth: 2,
        headSize: 7,
      },
      {
        kind: 'text',
        id: `out_name_${frac.id}`,
        at: [outletEnd[0] + 8, midY - 4],
        text: `${frac.name} (${frac.carbonRange})`,
        fill: s.ink,
        fontSize: 11.2,
        fontWeight: 600,
      },
      {
        kind: 'rect',
        id: `yield_bar_${frac.id}`,
        x: outletEnd[0] + 8,
        y: midY + 4,
        width: barW,
        height: 8,
        fill: bandColor,
        opacity: 0.8,
        cornerRadius: 2,
      },
      {
        kind: 'text',
        id: `yield_txt_${frac.id}`,
        at: [outletEnd[0] + 14 + barW, midY + 11.5],
        text: `${frac.yieldPct}% (${frac.massTonnes} tấn)`,
        fill: s.muted,
        fontSize: 10,
      }
    );
  });

  const traysLayer: SceneLayer = { kind: 'primitives', 
    id: 'trays',
    label: 'Các đĩa phân đoạn & dải nhiệt độ sôi',
    visible: true,
    primitives: trayPrimitives,
  };
  const productsLayer: SceneLayer = { kind: 'primitives', 
    id: 'product-labels',
    label: 'Sản phẩm & hiệu suất từng tầng',
    visible: true,
    primitives: labelPrimitives,
  };

  return buildScene([towerLayer, traysLayer, productsLayer], {
    width,
    height,
    theme: themeId,
    title: `Tháp chưng cất dầu mỏ — ${result.feedName}`,
  });
}

/**
 * 3. Builds multi-layer Organic Mechanism Curved-Arrow Diagram SceneIR.
 */
export function buildMechanismScene(
  mechanism: OrganicMechanismResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined }
): SceneIR {
  const width = options?.width ?? 700;
  const height = options?.height ?? 380;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  const stepCount = mechanism.steps.length;
  const cardW = Math.min(200, Math.floor((width - 80 - (stepCount - 1) * 28) / Math.max(1, stepCount)));
  const startX = Math.floor((width - (stepCount * cardW + (stepCount - 1) * 28)) / 2);

  const headerLayer: SceneLayer = { kind: 'primitives', 
    id: 'mechanism-header',
    label: 'Tiêu đề & phương trình động học',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'mech_title',
        at: [24, 28],
        text: `Cơ chế ${mechanism.mechanism}: ${mechanism.mechanismName}`,
        fill: s.ink,
        fontSize: 14,
        fontWeight: 700,
        latex: `\\mathrm{${mechanism.mechanism}}`,
      },
      {
        kind: 'text',
        id: 'mech_rate',
        at: [24, 48],
        text: `Tốc độ: ${mechanism.rateLaw}  |  Quy tắc: ${mechanism.selectivityRule.slice(0, 68)}`,
        fill: s.muted,
        fontSize: 10.8,
      },
    ],
  };

  const stepBoxes: ScenePrimitive[] = [];
  const curvedArrows: ScenePrimitive[] = [];

  mechanism.steps.forEach((st, idx) => {
    const x = startX + idx * (cardW + 28);
    const y = 78;
    const h = 162;
    const accentColor = st.rateDetermining ? s.accent : s.primary;

    stepBoxes.push(
      {
        kind: 'rect',
        id: `step_box_${st.stepNumber}`,
        x,
        y,
        width: cardW,
        height: h,
        fill: s.canvas,
        stroke: accentColor,
        strokeWidth: st.rateDetermining ? 2.2 : 1.5,
        cornerRadius: 8,
      },
      {
        kind: 'rect',
        id: `step_hdr_${st.stepNumber}`,
        x: x + 1,
        y: y + 1,
        width: cardW - 2,
        height: 28,
        fill: accentColor,
        opacity: 0.14,
        cornerRadius: 7,
      },
      {
        kind: 'text',
        id: `step_num_${st.stepNumber}`,
        at: [x + 10, y + 19],
        text: `Bước ${st.stepNumber}${st.rateDetermining ? ' (Chậm / RDS)' : ''}`,
        fill: accentColor,
        fontSize: 11,
        fontWeight: 700,
      },
      {
        kind: 'text',
        id: `step_title_${st.stepNumber}`,
        at: [x + 10, y + 48],
        text: st.title.slice(0, 28),
        fill: s.ink,
        fontSize: 11,
        fontWeight: 600,
      },
      {
        kind: 'text',
        id: `step_eq_${st.stepNumber}`,
        at: [x + cardW / 2, y + 114],
        text: st.equation.slice(0, 30),
        fill: s.ink,
        fontSize: 10.5,
        fontWeight: 700,
        textAnchor: 'middle',
      },
      {
        kind: 'text',
        id: `step_int_${st.stepNumber}`,
        at: [x + cardW / 2, y + 144],
        text: `TG: ${st.intermediate.slice(0, 26)}`,
        fill: s.secondary,
        fontSize: 10,
        textAnchor: 'middle',
      }
    );

    // Electron-pair curved arrow motif inside each step box
    curvedArrows.push({
      kind: 'curved-arrow',
      id: `e_curve_${st.stepNumber}`,
      from: [x + 34, y + 92],
      control: [x + cardW / 2, y + 54],
      to: [x + cardW - 34, y + 92],
      stroke: s.accent,
      strokeWidth: 2,
      headSize: 7,
      doubleBarbed: mechanism.mechanism !== 'S_R',
    });

    // Connector arrow to next step
    if (idx < stepCount - 1) {
      curvedArrows.push({
        kind: 'arrow',
        id: `next_step_${st.stepNumber}`,
        from: [x + cardW + 4, y + h / 2],
        to: [x + cardW + 24, y + h / 2],
        stroke: s.axis,
        strokeWidth: 2,
        headSize: 7,
      });
    }
  });

  const footerLayer: SceneLayer = { kind: 'primitives', 
    id: 'mechanism-summary',
    label: 'Sản phẩm chính & hóa học lập thể',
    visible: true,
    primitives: [
      { kind: 'rect', id: 'prod_box', x: 24, y: 266, width: width - 48, height: 86, fill: s.canvas, stroke: s.grid, strokeWidth: 1.4, cornerRadius: 8 },
      { kind: 'text', id: 'prod_1', at: [38, 290], text: `Sản phẩm chính: ${mechanism.majorProduct}`, fill: s.primary, fontSize: 12, fontWeight: 700 },
      { kind: 'text', id: 'prod_2', at: [38, 314], text: `Lập thể: ${mechanism.stereochemistry}`, fill: s.ink, fontSize: 11 },
      { kind: 'text', id: 'prod_3', at: [38, 336], text: `Mũi tên cong: ${mechanism.steps[0]?.arrowFlow ?? ''}`, fill: s.muted, fontSize: 10.5 },
    ],
  };

  return buildScene(
    [
      headerLayer,
      { kind: 'primitives',  id: 'steps', label: 'Các bước sơ cấp & chất trung gian', visible: true, primitives: stepBoxes },
      { kind: 'primitives',  id: 'curved-arrows', label: 'Mũi tên cong dịch chuyển cặp electron', visible: true, primitives: curvedArrows },
      footerLayer,
    ],
    {
      width,
      height,
      theme: themeId,
      title: `Cơ chế phản ứng ${mechanism.mechanism}`,
    }
  );
}

function drawOrbitalSlot(
  primitives: ScenePrimitive[],
  idPrefix: string,
  cx: number,
  y: number,
  width: number,
  electrons: number,
  strokeColor: string,
  electronColor: string
): void {
  primitives.push({
    kind: 'line',
    id: `${idPrefix}_bar`,
    from: [cx - width / 2, y],
    to: [cx + width / 2, y],
    stroke: strokeColor,
    strokeWidth: 2.6,
  });
  if (electrons >= 1) {
    // Spin-up arrow
    primitives.push({
      kind: 'arrow',
      id: `${idPrefix}_up`,
      from: [cx - 6, y + 10],
      to: [cx - 6, y - 14],
      stroke: electronColor,
      strokeWidth: 1.9,
      headSize: 5.5,
    });
  }
  if (electrons >= 2) {
    // Spin-down arrow
    primitives.push({
      kind: 'arrow',
      id: `${idPrefix}_down`,
      from: [cx + 6, y - 14],
      to: [cx + 6, y + 10],
      stroke: electronColor,
      strokeWidth: 1.9,
      headSize: 5.5,
    });
  }
}

/**
 * 4. Builds Crystal Field Theory (CFT) d-orbital Splitting Diagram SceneIR
 * showing free ion -> spherical field -> t2g / eg (or e / t2) with electrons, Δ, CFSE & color swatch.
 */
export function buildCrystalFieldScene(
  cft: ComplexCFTResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined }
): SceneIR {
  const width = options?.width ?? 720;
  const height = options?.height ?? 390;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  const isTet = cft.geometry === 'tetrahedral';
  const baryY = 200;
  const upperY = isTet ? 148 : 122; // +0.4 Δ_t or +0.6 Δ_o
  const lowerY = isTet ? 268 : 254; // -0.6 Δ_t or -0.4 Δ_o

  const axisLayer: SceneLayer = { kind: 'primitives', 
    id: 'energy-axis',
    label: 'Trục năng lượng & mức trung tâm',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'cft_title',
        at: [24, 28],
        text: `Giản đồ Trường Tinh thể (CFT): ${cft.formula} (${cft.configuration})`,
        fill: s.ink,
        fontSize: 14,
        fontWeight: 700,
      },
      { kind: 'arrow', id: 'e_axis', from: [44, 336], to: [44, 62], stroke: s.axis, strokeWidth: 2, headSize: 8 },
      { kind: 'text', id: 'e_axis_lbl', at: [30, 198], text: 'Năng lượng E', fill: s.ink, fontSize: 11.5, fontWeight: 600, textAnchor: 'middle', rotationDeg: -90 },
      // Barycenter dashed line
      { kind: 'line', id: 'bary_line', from: [176, baryY], to: [414, baryY], stroke: s.muted, strokeWidth: 1.2, strokeDasharray: '5 4' },
      { kind: 'text', id: 'bary_lbl', at: [232, baryY - 8], text: 'Mức cầu trung bình', fill: s.muted, fontSize: 10, textAnchor: 'middle' },
      // Connector lines from spherical field to split levels
      { kind: 'line', id: 'split_up_conn', from: [232, baryY], to: [278, upperY], stroke: s.grid, strokeWidth: 1.3, strokeDasharray: '3 3' },
      { kind: 'line', id: 'split_dn_conn', from: [232, baryY], to: [278, lowerY], stroke: s.grid, strokeWidth: 1.3, strokeDasharray: '3 3' },
    ],
  };

  const orbitalPrims: ScenePrimitive[] = [];
  // Free ion 5 degenerate orbitals at y=290
  for (let i = 0; i < 5; i += 1) {
    const cx = 76 + i * 19;
    orbitalPrims.push({
      kind: 'line',
      id: `free_d_${i}`,
      from: [cx - 6.5, 290],
      to: [cx + 6.5, 290],
      stroke: s.muted,
      strokeWidth: 2.2,
    });
  }
  orbitalPrims.push({ kind: 'text', id: 'free_lbl', at: [114, 314], text: `Ion tự do (d^${cft.dElectrons})`, fill: s.muted, fontSize: 10.5, textAnchor: 'middle' });
  orbitalPrims.push({ kind: 'line', id: 'free_to_sph', from: [158, 290], to: [184, baryY], stroke: s.grid, strokeWidth: 1.2, strokeDasharray: '3 3' });

  // Distribute electrons across lower & upper orbital boxes by Hund's rule
  const lowerSlotsCount = isTet ? 2 : 3;
  const upperSlotsCount = isTet ? 3 : 2;
  const lowerOcc = Array.from({ length: lowerSlotsCount }, () => 0);
  const upperOcc = Array.from({ length: upperSlotsCount }, () => 0);

  for (let e = 0; e < cft.lowerOrbitalsElectrons; e += 1) {
    lowerOcc[e % lowerSlotsCount] = (lowerOcc[e % lowerSlotsCount] ?? 0) + 1;
  }
  for (let e = 0; e < cft.upperOrbitalsElectrons; e += 1) {
    upperOcc[e % upperSlotsCount] = (upperOcc[e % upperSlotsCount] ?? 0) + 1;
  }

  for (let i = 0; i < upperSlotsCount; i += 1) {
    const cx = (isTet ? 296 : 314) + i * 42;
    drawOrbitalSlot(orbitalPrims, `upper_${i}`, cx, upperY, 30, upperOcc[i] ?? 0, s.accent, s.primary);
  }
  for (let i = 0; i < lowerSlotsCount; i += 1) {
    const cx = (isTet ? 314 : 296) + i * 42;
    drawOrbitalSlot(orbitalPrims, `lower_${i}`, cx, lowerY, 30, lowerOcc[i] ?? 0, s.secondary, s.primary);
  }

  const gapSymbol = isTet ? 'Δ_t' : 'Δ_o';
  const upperName = isTet ? 't₂ (d_xy, d_xz, d_yz)' : 'e_g (d_z², d_x²-y²)';
  const lowerName = isTet ? 'e (d_z², d_x²-y²)' : 't₂g (d_xy, d_xz, d_yz)';

  const gapLayer: SceneLayer = { kind: 'primitives', 
    id: 'splitting-gap',
    label: 'Năng lượng tách Δ, CFSE & màu sắc hấp thụ',
    visible: true,
    primitives: [
      { kind: 'text', id: 'upper_lbl', at: [338, upperY - 24], text: upperName, fill: s.accent, fontSize: 11, fontWeight: 700, textAnchor: 'middle', latex: isTet ? 't_2' : 'e_g' },
      { kind: 'text', id: 'lower_lbl', at: [338, lowerY + 28], text: lowerName, fill: s.secondary, fontSize: 11, fontWeight: 700, textAnchor: 'middle', latex: isTet ? 'e' : 't_{2g}' },
      // Vertical splitting bracket arrow with dedicated label clearance
      { kind: 'arrow', id: 'delta_up', from: [420, baryY], to: [420, upperY], stroke: s.ink, strokeWidth: 1.6, headSize: 6 },
      { kind: 'arrow', id: 'delta_dn', from: [420, baryY], to: [420, lowerY], stroke: s.ink, strokeWidth: 1.6, headSize: 6 },
      {
        kind: 'text',
        id: 'delta_txt',
        at: [429, baryY - 5],
        text: `${gapSymbol} =`,
        fill: s.ink,
        fontSize: 11,
        fontWeight: 700,
        // The value has its own line below; repeating it here ran into the summary card.
        latex: isTet ? '\\Delta_t' : '\\Delta_o',
      },
      {
        kind: 'text',
        id: 'delta_val',
        at: [429, baryY + 11],
        text: cft.deltaCm1.display,
        fill: s.primary,
        fontSize: 10.5,
        fontWeight: 700,
      },
      // Right summary panel with observed color swatch (comfortable width & bottom padding)
      { kind: 'rect', id: 'cft_card', x: 516, y: 66, width: 184, height: 266, fill: s.canvas, stroke: s.grid, strokeWidth: 1.3, cornerRadius: 8 },
      { kind: 'text', id: 'cft_c1', at: [528, 92], text: `Trạng thái: ${cft.spinState}`, fill: s.ink, fontSize: 11, fontWeight: 700 },
      { kind: 'text', id: 'cft_c2', at: [528, 114], text: `e độc thân: ${cft.unpairedElectrons}`, fill: s.ink, fontSize: 11 },
      { kind: 'text', id: 'cft_c3', at: [528, 138], text: `CFSE: ${cft.cfseInDelta.display}`, fill: s.primary, fontSize: 11, fontWeight: 600 },
      { kind: 'text', id: 'cft_c4', at: [528, 158], text: `(${cft.cfseKJPerMol.display})`, fill: s.muted, fontSize: 10.5 },
      { kind: 'text', id: 'cft_c5', at: [528, 188], text: `λ hấp thụ: ${cft.absorbedWavelengthNm.display}`, fill: s.ink, fontSize: 11 },
      { kind: 'text', id: 'cft_c6', at: [528, 212], text: `Màu quan sát:`, fill: s.muted, fontSize: 10.5 },
      { kind: 'rect', id: 'cft_swatch', x: 528, y: 224, width: 160, height: 34, fill: cft.observedHex, stroke: s.axis, strokeWidth: 1.2, cornerRadius: 6 },
      { kind: 'text', id: 'cft_color_name', at: [608, 278], text: cft.observedColor, fill: s.ink, fontSize: 11, fontWeight: 700, textAnchor: 'middle' },
      { kind: 'text', id: 'cft_abs_name', at: [608, 299], text: `Hấp thụ:`, fill: s.muted, fontSize: 9.5, textAnchor: 'middle' },
      { kind: 'text', id: 'cft_abs_val', at: [608, 315], text: cft.absorbedColor, fill: s.muted, fontSize: 9.8, textAnchor: 'middle' },
    ],
  };

  return buildScene(
    [
      axisLayer,
      { kind: 'primitives',  id: 'orbitals-electrons', label: 'Orbital d & electron spin', visible: true, primitives: orbitalPrims },
      gapLayer,
    ],
    {
      width,
      height,
      theme: themeId,
      title: `Giản đồ trường tinh thể — ${cft.formula}`,
    }
  );
}

/**
 * 5. Builds multi-layer Titration Apparatus (Burette + Erlenmeyer Flask) & Titration Curve SceneIR.
 */
export function buildTitrationLabScene(
  titration: TitrationCurveResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined }
): SceneIR {
  const width = options?.width ?? 700;
  const height = options?.height ?? 390;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  // Left panel (x: 20..195): Schematic Burette & Erlenmeyer Flask
  const apparatusLayer: SceneLayer = { kind: 'primitives', 
    id: 'titration-apparatus',
    label: 'Bộ dụng cụ chuẩn độ (Burette & Bình tam giác)',
    visible: true,
    primitives: [
      { kind: 'text', id: 'tit_title', at: [24, 26], text: `Chuẩn độ & Đường cong: ${titration.yAxisLabel} theo V (mL)`, fill: s.ink, fontSize: 13.5, fontWeight: 700 },
      // Retort stand
      { kind: 'line', id: 'stand_base', from: [32, 344], to: [152, 344], stroke: s.axis, strokeWidth: 4 },
      { kind: 'line', id: 'stand_rod', from: [46, 344], to: [46, 58], stroke: s.axis, strokeWidth: 3 },
      { kind: 'line', id: 'stand_clamp', from: [46, 134], to: [100, 134], stroke: s.axis, strokeWidth: 2.5 },
      // Burette tube
      { kind: 'rect', id: 'burette_body', x: 100, y: 66, width: 16, height: 148, fill: s.canvas, stroke: s.axis, strokeWidth: 1.6, cornerRadius: 2 },
      { kind: 'rect', id: 'burette_liquid', x: 102, y: 98, width: 12, height: 114, fill: titration.kindType === 'redox-fe2-kmno4' ? '#9333EA' : s.primary, opacity: 0.32 },
      // Stopcock
      { kind: 'line', id: 'stopcock', from: [94, 224], to: [122, 224], stroke: s.accent, strokeWidth: 3 },
      { kind: 'line', id: 'burette_tip', from: [108, 214], to: [108, 240], stroke: s.axis, strokeWidth: 1.6 },
      // Droplet
      { kind: 'circle', id: 'drop', center: [108, 250], radius: 3, fill: titration.kindType === 'redox-fe2-kmno4' ? '#9333EA' : s.primary, stroke: 'none' },
      // Erlenmeyer flask
      {
        kind: 'polygon',
        id: 'flask_outline',
        points: [
          [98, 262],
          [118, 262],
          [118, 282],
          [144, 336],
          [72, 336],
          [98, 282],
        ],
        fill: s.canvas,
        stroke: s.axis,
        strokeWidth: 1.8,
      },
      {
        kind: 'polygon',
        id: 'flask_solution',
        points: [
          [86, 308],
          [130, 308],
          [142, 335],
          [74, 335],
        ],
        fill: s.secondary,
        opacity: 0.28,
        stroke: 'none',
      },
      { kind: 'text', id: 'burette_lbl', at: [124, 108], text: 'Burette', fill: s.ink, fontSize: 10.5, fontWeight: 600 },
      { kind: 'text', id: 'flask_lbl', at: [108, 362], text: 'Bình tam giác', fill: s.muted, fontSize: 10.5, textAnchor: 'middle' },
    ],
  };

  // Right panel (x: 215..680): Coordinate Titration Curve
  const maxV = titration.points[titration.points.length - 1]?.volumeMl ?? 50;
  const isRedox = titration.kindType === 'redox-fe2-kmno4';
  const yBounds: readonly [number, number] = isRedox ? [0.4, 1.7] : [0, 14];

  const curveVp = fitViewport(
    { x: [0, Math.ceil(maxV)], y: yBounds },
    {
      width,
      height,
      padding: { top: 58, right: 28, bottom: 52, left: 248 },
    }
  );

  const curveAxes = axesLayer(curveVp, themeId, {
    id: 'titration-axes',
    label: 'Hệ trục đồ thị chuẩn độ',
    grid: true,
    xLabel: 'Thể tích chất chuẩn V (mL)',
    yLabel: titration.yAxisLabel,
  });

  const curvePoints = titration.points.map((pt) => toViewportPoint([pt.volumeMl, pt.yValue], curveVp));
  const veqVal = titration.equivalenceVolumeMl.value ?? 25;
  const yeqVal = titration.equivalenceYValue.value ?? 7;
  const eqPixel = toViewportPoint([veqVal, yeqVal], curveVp);
  const xAxisBottom = toViewportPoint([veqVal, yBounds[0]], curveVp);
  const yAxisLeft = toViewportPoint([0, yeqVal], curveVp);

  const curveLayer: SceneLayer = { kind: 'primitives', 
    id: 'titration-curve',
    label: 'Đường cong chuẩn độ',
    visible: true,
    primitives: [
      {
        kind: 'polyline',
        id: 'curve_line',
        points: curvePoints,
        stroke: s.primary,
        strokeWidth: 2.6,
      },
    ],
  };

  const eqLayer: SceneLayer = { kind: 'primitives', 
    id: 'equivalence-marker',
    label: 'Điểm tương đương & chỉ thị',
    visible: true,
    primitives: [
      { kind: 'line', id: 'eq_drop_x', from: eqPixel, to: xAxisBottom, stroke: s.accent, strokeWidth: 1.4, strokeDasharray: '4 3' },
      { kind: 'line', id: 'eq_drop_y', from: eqPixel, to: yAxisLeft, stroke: s.accent, strokeWidth: 1.4, strokeDasharray: '4 3' },
      { kind: 'circle', id: 'eq_dot', center: eqPixel, radius: 5.5, fill: s.accent, stroke: s.canvas, strokeWidth: 1.8 },
      {
        kind: 'text',
        id: 'eq_lbl',
        at: [Math.min(width - 140, eqPixel[0] + 10), Math.max(76, eqPixel[1] - 12)],
        text: `TĐ (${veqVal.toFixed(1)} mL, ${yeqVal.toFixed(2)})`,
        fill: s.accent,
        fontSize: 11,
        fontWeight: 700,
        latex: `V_{\\mathrm{td}}=${veqVal.toFixed(1)}\\,\\mathrm{mL}`,
      },
    ],
  };

  const layers = [apparatusLayer, curveAxes, curveLayer, eqLayer];
  return createSceneIR({ width, height, themeId, viewport: curveVp, layers, title: `Thí nghiệm chuẩn độ (${titration.experimentId})`, labels: extractLatexLabels(layers) });
}

/**
 * 6. Builds multi-layer Esterification & Distillation Glassware Setup SceneIR.
 */
export function buildEsterApparatusScene(options?: {
  readonly esterName?: string | undefined;
  readonly boilingTempC?: number | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | undefined;
}): SceneIR {
  const width = options?.width ?? 680;
  const height = options?.height ?? 360;
  const themeId = options?.theme ?? 'sgk-vietnam';
  const esterName = options?.esterName ?? 'Ethyl Acetate (CH₃COOC₂H₅)';
  const boilingTempC = options?.boilingTempC ?? 77;
  const theme = resolveTheme(themeId);
  const s = theme.slots;

  const flaskLayer: SceneLayer = { kind: 'primitives', 
    id: 'reaction-flask',
    label: 'Bình cầu phản ứng & nguồn nhiệt',
    visible: true,
    primitives: [
      { kind: 'text', id: 'est_title', at: [24, 26], text: `Sơ đồ Lắp ráp Điều chế & Chưng cất ${esterName}`, fill: s.ink, fontSize: 13.5, fontWeight: 700 },
      // Heating mantle
      { kind: 'rect', id: 'heater', x: 76, y: 274, width: 112, height: 34, fill: s.accent, opacity: 0.2, stroke: s.accent, strokeWidth: 2, cornerRadius: 6 },
      { kind: 'text', id: 'heater_lbl', at: [132, 295], text: `Đun ${boilingTempC}–80°C`, fill: s.accent, fontSize: 10.5, fontWeight: 700, textAnchor: 'middle', latex: `T \\approx ${boilingTempC}^\\circ\\mathrm{C}` },
      // Round-bottom flask
      { kind: 'circle', id: 'rb_flask', center: [132, 232], radius: 42, fill: s.canvas, stroke: s.axis, strokeWidth: 2 },
      { kind: 'ellipse', id: 'rb_liquid', center: [132, 250], rx: 35, ry: 18, fill: s.highlight, opacity: 0.25, stroke: 'none' },
      { kind: 'rect', id: 'rb_neck', x: 122, y: 120, width: 20, height: 74, fill: s.canvas, stroke: s.axis, strokeWidth: 1.8 },
      // Thermometer
      { kind: 'line', id: 'thermo', from: [132, 76], to: [132, 166], stroke: s.accent, strokeWidth: 2.2 },
      { kind: 'circle', id: 'thermo_bulb', center: [132, 168], radius: 4, fill: s.accent, stroke: 'none' },
      { kind: 'text', id: 'flask_cap', at: [132, 330], text: 'CH₃COOH + C₂H₅OH + H₂SO₄ đặc', fill: s.ink, fontSize: 10.5, textAnchor: 'middle' },
    ],
  };

  const condenserLayer: SceneLayer = { kind: 'primitives', 
    id: 'liebig-condenser',
    label: 'Ống sinh hàn Liebig & dòng nước làm mát',
    visible: true,
    primitives: [
      // Vapor path from distillation head to condenser
      { kind: 'line', id: 'vapor_tube', from: [142, 146], to: [498, 224], stroke: s.axis, strokeWidth: 2.2 },
      // Outer cooling jacket
      {
        kind: 'polygon',
        id: 'jacket',
        points: [
          [206, 142],
          [446, 194],
          [438, 232],
          [198, 180],
        ],
        fill: s.primary,
        opacity: 0.16,
        stroke: s.primary,
        strokeWidth: 1.8,
      },
      // Counter-current cooling water arrows (in at bottom, out at top)
      { kind: 'arrow', id: 'water_in', from: [418, 272], to: [418, 226], stroke: s.primary, strokeWidth: 2, headSize: 7 },
      { kind: 'text', id: 'water_in_lbl', at: [418, 286], text: 'Nước lạnh vào', fill: s.primary, fontSize: 10, fontWeight: 600, textAnchor: 'middle' },
      { kind: 'arrow', id: 'water_out', from: [228, 146], to: [228, 102], stroke: s.secondary, strokeWidth: 2, headSize: 7 },
      { kind: 'text', id: 'water_out_lbl', at: [228, 92], text: 'Nước ấm ra', fill: s.secondary, fontSize: 10, fontWeight: 600, textAnchor: 'middle' },
      { kind: 'text', id: 'cond_lbl', at: [330, 142], text: 'Ống sinh hàn ngược dòng', fill: s.ink, fontSize: 11, fontWeight: 600, textAnchor: 'middle' },
    ],
  };

  const receiverLayer: SceneLayer = { kind: 'primitives', 
    id: 'receiver-flask',
    label: 'Bình hứng ester tinh khiết',
    visible: true,
    primitives: [
      { kind: 'line', id: 'adapter', from: [498, 224], to: [516, 258], stroke: s.axis, strokeWidth: 2 },
      {
        kind: 'polygon',
        id: 'rec_flask',
        points: [
          [506, 248],
          [526, 248],
          [526, 268],
          [556, 314],
          [476, 314],
          [506, 268],
        ],
        fill: s.canvas,
        stroke: s.axis,
        strokeWidth: 2,
      },
      {
        kind: 'polygon',
        id: 'rec_ester',
        points: [
          [490, 290],
          [542, 290],
          [554, 312],
          [478, 312],
        ],
        fill: s.secondary,
        opacity: 0.35,
        stroke: 'none',
      },
      { kind: 'text', id: 'rec_lbl', at: [516, 334], text: 'Ester ngưng tụ (tách lớp)', fill: s.secondary, fontSize: 10.5, fontWeight: 700, textAnchor: 'middle' },
    ],
  };

  return buildScene([flaskLayer, condenserLayer, receiverLayer], {
    width,
    height,
    theme: themeId,
    title: `Lắp ráp điều chế ${esterName}`,
  });
}

export type BuildSceneInput =
  | readonly SceneLayer[]
  | FireTriangleResult
  | FractionalDistillationResult
  | OrganicMechanismResult
  | ComplexCFTResult
  | TitrationCurveResult;

/**
 * Polymorphic SceneIR assembler: accepts raw SceneLayer[] or any supported
 * applied-chemistry compute result to build a deterministic immutable SceneIR.
 */
export function buildScene(
  input: BuildSceneInput,
  options?: SceneBuilderOptions
): SceneIR {
  if (Array.isArray(input)) {
    const width = options?.width ?? 680;
    const height = options?.height ?? 380;
    const themeId: ThemeId = options?.theme ?? 'sgk-vietnam';
    const viewport = fitViewport(options?.bounds ?? { x: [0, width], y: [0, height] }, {
      width,
      height,
      padding: options?.padding ?? { top: 0, right: 0, bottom: 0, left: 0 },
    });
    const latexLabels = extractLatexLabels(input);
    return createSceneIR({ width, height, themeId, viewport, layers: input, title: options?.title ?? null, labels: latexLabels, ...(options?.metadata !== undefined ? { metadata: options.metadata } : {}) });
  }

  if (input && typeof input === 'object' && 'kind' in input) {
    switch (input.kind) {
      case 'fire-triangle-analysis':
        return buildFireTriangleScene(input, options);
      case 'fractional-distillation':
        return buildDistillationColumnScene(input, options);
      case 'organic-mechanism':
        return buildMechanismScene(input, options);
      case 'complex-cft-analysis':
        return buildCrystalFieldScene(input, options);
      case 'titration-curve':
        return buildTitrationLabScene(input, options);
    }
  }

  throw new FastAppliedChemistryError(
    'WRONG_KIND',
    'buildScene',
    'Đầu vào buildScene phải là mảng SceneLayer[] hoặc kết quả compute hỗ trợ dựng hình.',
    { received: input }
  );
}
