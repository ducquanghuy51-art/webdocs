export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { computeElectricField } from '../compute/electrostatics.js';
import { computeLorentzForce } from '../compute/magnetism.js';
import { VERSION } from '../core/config.js';
import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { toInternalViewport } from '../internal/scene-ir.js';
import { validateIdentifier, validatePositive } from '../internal/validation/index.js';
import { resolveTheme } from '../themes/index.js';
import type {
  ArcPrimitive,
  ArrowPrimitive,
  Bounds,
  ChargedParticle,
  CirclePrimitive,
  EmWaveResult,
  HitTestResult,
  Identifier,
  LatexLabel,
  LinePrimitive,
  MagneticField,
  Padding,
  PointCharge,
  PolygonPrimitive,
  PolylinePrimitive,
  RectPrimitive,
  RlcSeriesResult,
  SceneBuilderOptions,
  SceneIR,
  SceneLayer,
  ScenePrimitive,
  SymbolPrimitive,
  TextPrimitive,
  ThemeId,
  ThemeSpec,
  Vector2D,
  Viewport,
} from '../types/index.js';

const DEFAULT_PADDING: Padding = deepFreeze({ top: 36, right: 28, bottom: 42, left: 50 });

export function fitViewport(
  bounds: Bounds,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Padding> | undefined },
): Viewport {
  const width = options?.width !== undefined ? validatePositive(options.width, 'fitViewport', 'width') : 560;
  const height = options?.height !== undefined ? validatePositive(options.height, 'fitViewport', 'height') : 340;
  const padding: Padding = {
    top: options?.padding?.top ?? DEFAULT_PADDING.top,
    right: options?.padding?.right ?? DEFAULT_PADDING.right,
    bottom: options?.padding?.bottom ?? DEFAULT_PADDING.bottom,
    left: options?.padding?.left ?? DEFAULT_PADDING.left,
  };

  let [xMin, xMax] = bounds.x;
  let [yMin, yMax] = bounds.y;
  if (Math.abs(xMax - xMin) < 1e-12) {
    xMin -= 1;
    xMax += 1;
  }
  if (Math.abs(yMax - yMin) < 1e-12) {
    yMin -= 1;
    yMax += 1;
  }
  if (xMin > xMax) {
    [xMin, xMax] = [xMax, xMin];
  }
  if (yMin > yMax) {
    [yMin, yMax] = [yMax, yMin];
  }

  return deepFreeze({
    width,
    height,
    bounds: { x: [xMin, xMax] as const, y: [yMin, yMax] as const },
    padding,
  });
}

export function toViewportPoint(worldPoint: Vector2D, viewport: Viewport): Vector2D {
  const innerW = Math.max(1, viewport.width - viewport.padding.left - viewport.padding.right);
  const innerH = Math.max(1, viewport.height - viewport.padding.top - viewport.padding.bottom);
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const sx = viewport.padding.left + ((worldPoint[0] - xMin) / (xMax - xMin)) * innerW;
  const sy = viewport.height - viewport.padding.bottom - ((worldPoint[1] - yMin) / (yMax - yMin)) * innerH;
  return deepFreeze([sx, sy] as const);
}

export function niceTicks(min: number, max: number, targetCount = 6): readonly number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || targetCount <= 0) {
    return deepFreeze([]);
  }
  let lo = Math.min(min, max);
  let hi = Math.max(min, max);
  const span = hi - lo;
  if (span <= 1e-12) {
    return deepFreeze([lo]);
  }
  const rawStep = span / Math.max(2, targetCount);
  const pow10 = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const fraction = rawStep / pow10;
  let niceFraction: number;
  if (fraction <= 1.2) niceFraction = 1;
  else if (fraction <= 2.5) niceFraction = 2;
  else if (fraction <= 6) niceFraction = 5;
  else niceFraction = 10;

  const step = niceFraction * pow10;
  const start = Math.ceil(lo / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = start; v <= hi + step * 1e-6; v += step) {
    const cleaned = Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(10));
    ticks.push(cleaned);
    if (ticks.length > 50) break;
  }
  return deepFreeze(ticks);
}

function formatTickValue(val: number): string {
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e4 || abs < 1e-2) {
    return val.toExponential(1);
  }
  return Number(val.toPrecision(3)).toString();
}

export function axesLayer(
  viewport: Viewport,
  themeOrId?: ThemeId | ThemeSpec,
  options?: {
    readonly grid?: boolean | undefined;
    readonly showAxes?: boolean | undefined;
    readonly xLabel?: string | undefined;
    readonly yLabel?: string | undefined;
  },
): SceneLayer {
  const theme = resolveTheme(themeOrId);
  const showGrid = options?.grid ?? true;
  const showAxes = options?.showAxes ?? true;
  const primitives: ScenePrimitive[] = [];
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const xTicks = niceTicks(xMin, xMax, 6);
  const yTicks = niceTicks(yMin, yMax, 5);

  if (showGrid) {
    xTicks.forEach((tx, idx) => {
      primitives.push({
        kind: 'line',
        id: `grid_x_${idx}`,
        from: [tx, yMin] as const,
        to: [tx, yMax] as const,
        stroke: theme.slots.grid,
        role: 'grid',
        width: 1,
        opacity: 0.75,
      });
    });
    yTicks.forEach((ty, idx) => {
      primitives.push({
        kind: 'line',
        id: `grid_y_${idx}`,
        from: [xMin, ty] as const,
        to: [xMax, ty] as const,
        stroke: theme.slots.grid,
        role: 'grid',
        width: 1,
        opacity: 0.75,
      });
    });
  }

  if (showAxes) {
    const axisY = yMin <= 0 && yMax >= 0 ? 0 : yMin;
    const axisX = xMin <= 0 && xMax >= 0 ? 0 : xMin;

    primitives.push({
      kind: 'arrow',
      id: 'axis_x',
      from: [xMin, axisY] as const,
      to: [xMax, axisY] as const,
      stroke: theme.slots.axis,
      role: 'axis',
      width: 1.5,
      headSize: 7,
    });
    primitives.push({
      kind: 'arrow',
      id: 'axis_y',
      from: [axisX, yMin] as const,
      to: [axisX, yMax] as const,
      stroke: theme.slots.axis,
      role: 'axis',
      width: 1.5,
      headSize: 7,
    });

    xTicks.forEach((tx, idx) => {
      const sp = toViewportPoint([tx, axisY], viewport);
      primitives.push({
        kind: 'text',
        id: `xtick_${idx}`,
        at: [sp[0], Math.min(viewport.height - 14, sp[1] + 15)] as const,
        text: formatTickValue(tx),
        fill: theme.slots.muted,
        fontSize: 10,
        align: 'middle',
        coordinateSpace: 'screen',
      });
    });

    yTicks.forEach((ty, idx) => {
      if (Math.abs(ty - axisY) < 1e-12 && axisX === 0 && axisY === 0) return;
      const sp = toViewportPoint([axisX, ty], viewport);
      primitives.push({
        kind: 'text',
        id: `ytick_${idx}`,
        at: [Math.max(36, sp[0] - 8), sp[1] + 3] as const,
        text: formatTickValue(ty),
        fill: theme.slots.muted,
        fontSize: 10,
        align: 'end',
        coordinateSpace: 'screen',
      });
    });

    if (options?.xLabel) {
      primitives.push({
        kind: 'text',
        id: 'axis_x_label',
        at: [viewport.width - viewport.padding.right, viewport.height - 10] as const,
        text: options.xLabel,
        latex: options.xLabel,
        fill: theme.slots.ink,
        fontSize: 11,
        fontWeight: 'semibold',
        align: 'end',
        coordinateSpace: 'screen',
      });
    }
    if (options?.yLabel) {
      primitives.push({
        kind: 'text',
        id: 'axis_y_label',
        at: [viewport.padding.left + 4, 18] as const,
        text: options.yLabel,
        latex: options.yLabel,
        fill: theme.slots.ink,
        fontSize: 11,
        fontWeight: 'semibold',
        align: 'start',
        coordinateSpace: 'screen',
      });
    }
  }

  return deepFreeze({ kind: 'primitives', 
    id: 'axes',
    label: 'Hệ trục tọa độ & lưới',
    visible: true,
    primitives,
  });
}

export function legendLayer(
  entries: readonly { readonly label: string; readonly color: string; readonly latex?: string | undefined }[],
  viewport: Viewport,
  themeOrId?: ThemeId | ThemeSpec,
): SceneLayer {
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = [];
  const boxWidth = 148;
  const rowH = 18;
  const boxHeight = Math.max(24, entries.length * rowH + 12);
  const x0 = viewport.width - boxWidth - 12;
  const y0 = 12;

  primitives.push({
    kind: 'rect',
    id: 'legend_bg',
    at: [x0, y0] as const,
    rectWidth: boxWidth,
    rectHeight: boxHeight,
    rx: 5,
    fill: theme.slots.canvas,
    stroke: theme.slots.grid,
    width: 1,
    opacity: 0.92,
    coordinateSpace: 'screen',
  });

  entries.forEach((entry, idx) => {
    const y = y0 + 14 + idx * rowH;
    primitives.push({
      kind: 'line',
      id: `legend_swatch_${idx}`,
      from: [x0 + 10, y] as const,
      to: [x0 + 26, y] as const,
      stroke: entry.color,
      width: 2.5,
      coordinateSpace: 'screen',
    });
    primitives.push({
      kind: 'text',
      id: `legend_label_${idx}`,
      at: [x0 + 32, y + 3.5] as const,
      text: entry.label,
      latex: entry.latex,
      fill: theme.slots.ink,
      fontSize: 10.5,
      align: 'start',
      coordinateSpace: 'screen',
    });
  });

  return deepFreeze({ kind: 'primitives', 
    id: 'legend',
    label: 'Chú giải',
    visible: true,
    primitives,
  });
}

export function getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[] {
  return deepFreeze(scene.layers.flatMap((layer) => layer.labels ?? []));
}

export function hitTestScene(
  scene: SceneIR,
  screenPoint: Vector2D,
  tolerancePx = 12,
): HitTestResult {
  const [px, py] = screenPoint;
  const viewport = toInternalViewport(scene);
  let bestDist = tolerancePx;
  let bestLayer: Identifier | null = null;
  let bestPrim: ScenePrimitive | null = null;

  const toScreen = (pt: Vector2D, space?: 'world' | 'screen'): Vector2D =>
    space === 'screen' ? pt : toViewportPoint(pt, viewport);

  const distToSegment = (a: Vector2D, b: Vector2D): number => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    if (len2 <= 1e-12) return Math.hypot(px - a[0], py - a[1]);
    const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / len2));
    return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
  };

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    for (const prim of layer.primitives) {
      let d = Number.POSITIVE_INFINITY;
      if (prim.kind === 'line' || prim.kind === 'arrow') {
        d = distToSegment(toScreen(prim.from, prim.coordinateSpace), toScreen(prim.to, prim.coordinateSpace));
      } else if (prim.kind === 'circle' || prim.kind === 'arc') {
        const c = toScreen(prim.center, prim.coordinateSpace);
        const rPx = prim.radiusSpace === 'screen'
          ? prim.radius
          : Math.abs(toViewportPoint([prim.center[0] + prim.radius, prim.center[1]], viewport)[0] - c[0]);
        d = Math.abs(Math.hypot(px - c[0], py - c[1]) - rPx);
        if (prim.kind === 'circle' && prim.fill && Math.hypot(px - c[0], py - c[1]) <= rPx) {
          d = 0;
        }
      } else if (prim.kind === 'symbol' || prim.kind === 'text') {
        const p = toScreen(prim.at, prim.coordinateSpace);
        d = Math.hypot(px - p[0], py - p[1]);
      } else if (prim.kind === 'polyline' || prim.kind === 'polygon') {
        for (let i = 0; i < prim.points.length - 1; i += 1) {
          const p0 = prim.points[i];
          const p1 = prim.points[i + 1];
          if (p0 && p1) {
            d = Math.min(d, distToSegment(toScreen(p0, prim.coordinateSpace), toScreen(p1, prim.coordinateSpace)));
          }
        }
      } else if (prim.kind === 'rect') {
        const p = toScreen(prim.at, prim.coordinateSpace);
        if (px >= p[0] && px <= p[0] + prim.rectWidth && py >= p[1] && py <= p[1] + prim.rectHeight) {
          d = 0;
        }
      }

      if (d <= bestDist) {
        bestDist = d;
        bestLayer = layer.id;
        bestPrim = prim;
      }
    }
  }

  if (bestPrim === null || bestLayer === null) {
    return deepFreeze({
      hit: false,
      layerId: null,
      primitiveId: null,
      primitiveKind: null,
      distancePx: null,
    });
  }

  return deepFreeze({
    hit: true,
    layerId: bestLayer,
    primitiveId: bestPrim.id,
    primitiveKind: bestPrim.kind,
    distancePx: Number(bestDist.toFixed(2)),
  });
}

function collectLatexLabels(layers: readonly SceneLayer[], viewport: Viewport): readonly LatexLabel[] {
  const labels: LatexLabel[] = [];
  for (const layer of layers) {
    for (const prim of layer.primitives) {
      if (prim.kind === 'text' && prim.latex !== undefined && prim.latex.length > 0) {
        const screenPoint = prim.coordinateSpace === 'screen' ? prim.at : toViewportPoint(prim.at, viewport);
        labels.push({
          id: prim.id,
          layerId: layer.id,
          text: prim.text,
          latex: prim.latex,
          at: prim.at,
          screenPoint,
        });
      }
    }
  }
  return deepFreeze(labels);
}

export interface SceneBuilder {
  setViewport(bounds: Bounds, padding?: Partial<Padding>): SceneBuilder;
  addLayer(layer: SceneLayer): SceneBuilder;
  addLine(primitive: Omit<LinePrimitive, 'kind'>): SceneBuilder;
  addArrow(primitive: Omit<ArrowPrimitive, 'kind'>): SceneBuilder;
  addPolyline(primitive: Omit<PolylinePrimitive, 'kind'>): SceneBuilder;
  addPolygon(primitive: Omit<PolygonPrimitive, 'kind'>): SceneBuilder;
  addCircle(primitive: Omit<CirclePrimitive, 'kind'>): SceneBuilder;
  addArc(primitive: Omit<ArcPrimitive, 'kind'>): SceneBuilder;
  addRect(primitive: Omit<RectPrimitive, 'kind'>): SceneBuilder;
  addText(primitive: Omit<TextPrimitive, 'kind'>): SceneBuilder;
  addSymbol(primitive: Omit<SymbolPrimitive, 'kind'>): SceneBuilder;
  build(): SceneIR;
}

export function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder {
  const width = options?.width ?? 560;
  const height = options?.height ?? 340;
  const themeSpec = resolveTheme(options?.theme ?? 'sgk-vietnam');
  let bounds: Bounds = options?.bounds ?? { x: [-5, 5], y: [-3, 3] };
  let padding: Partial<Padding> | undefined = options?.padding;
  const grid = options?.grid ?? false;
  const showAxes = options?.showAxes ?? false;
  const layers: SceneLayer[] = [];
  const defaultPrimitives: ScenePrimitive[] = [];

  const builder: SceneBuilder = {
    setViewport(nextBounds: Bounds, nextPadding?: Partial<Padding>): SceneBuilder {
      bounds = nextBounds;
      if (nextPadding !== undefined) padding = nextPadding;
      return builder;
    },
    addLayer(layer: SceneLayer): SceneBuilder {
      validateIdentifier(layer.id, 'SceneBuilder.addLayer', 'layer.id');
      layers.push(layer);
      return builder;
    },
    addLine(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'line' });
      return builder;
    },
    addArrow(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'arrow' });
      return builder;
    },
    addPolyline(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'polyline' });
      return builder;
    },
    addPolygon(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'polygon' });
      return builder;
    },
    addCircle(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'circle' });
      return builder;
    },
    addArc(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'arc' });
      return builder;
    },
    addRect(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'rect' });
      return builder;
    },
    addText(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'text' });
      return builder;
    },
    addSymbol(p): SceneBuilder {
      defaultPrimitives.push({ ...p, kind: 'symbol' });
      return builder;
    },
    build(): SceneIR {
      const viewport = fitViewport(bounds, { width, height, padding });
      const finalLayers: SceneLayer[] = [];
      if (grid || showAxes) {
        finalLayers.push(
          axesLayer(viewport, themeSpec, {
            grid,
            showAxes,
            xLabel: options?.xLabel,
            yLabel: options?.yLabel,
          }),
        );
      }
      for (const l of layers) {
        finalLayers.push(l);
      }
      if (defaultPrimitives.length > 0) {
        finalLayers.push({ kind: 'primitives', 
          id: 'main',
          label: 'Đối tượng chính',
          visible: true,
          primitives: [...defaultPrimitives],
        });
      }
      if (options?.title) {
        finalLayers.push({ kind: 'primitives', 
          id: 'title',
          label: 'Tiêu đề',
          visible: true,
          primitives: [
            {
              kind: 'text',
              id: 'scene_title',
              at: [viewport.width / 2, 18] as const,
              text: options.title,
              fill: themeSpec.slots.ink,
              fontSize: 12.5,
              fontWeight: 'bold',
              align: 'middle',
              coordinateSpace: 'screen',
            },
          ],
        });
      }

      const latexLabels = collectLatexLabels(finalLayers, viewport);
      const canonicalLayers = [...finalLayers];
      if (latexLabels.length > 0) {
        canonicalLayers.push({ id: 'latex-labels', kind: 'latex-labels', visible: true, label: 'LaTeX labels', primitives: [], labels: latexLabels });
      }
      return deepFreeze({
        kind: 'scene-ir',
        schemaVersion: 1,
        packageId: 'fastelectromagnetics',
        width,
        height,
        themeId: themeSpec.id,
        viewport: { x: viewport.bounds.x, y: viewport.bounds.y, padding: [viewport.padding.top, viewport.padding.right, viewport.padding.bottom, viewport.padding.left] as const },
        layers: canonicalLayers,
        title: options?.title ?? null,
        metadata: {},
      });
    },
  };

  return builder;
}

export function buildScene(
  layers: readonly SceneLayer[],
  options?: SceneBuilderOptions,
): SceneIR {
  if (!Array.isArray(layers)) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'buildScene', 'Expected an array of SceneLayer objects.');
  }
  const builder = createSceneBuilder(options);
  for (const layer of layers) {
    builder.addLayer(layer);
  }
  return builder.build();
}

// ─── Domain-Specific Multi-Layer Scene Builders ─────────────────────────────

/**
 * Builds a multi-layer SceneIR for a PointCharge system:
 * layers = [axes, equipotentials, field-lines, vector-field, charges, annotations]
 */
export function buildElectricFieldScene(
  charges: readonly PointCharge[],
  options?: {
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly theme?: ThemeId | undefined;
    readonly bounds?: Bounds | undefined;
    readonly gridDensity?: number | undefined;
  },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 560;
  const height = options?.height ?? 360;

  let xMin = -0.35;
  let xMax = 0.35;
  let yMin = -0.22;
  let yMax = 0.22;
  if (options?.bounds !== undefined) {
    [xMin, xMax] = options.bounds.x;
    [yMin, yMax] = options.bounds.y;
  } else if (charges.length > 0) {
    const xs = charges.map((c) => c.position[0]);
    const ys = charges.map((c) => c.position[1]);
    const spanX = Math.max(0.25, Math.max(...xs) - Math.min(...xs));
    const spanY = Math.max(0.2, Math.max(...ys) - Math.min(...ys));
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const halfX = Math.max(spanX * 0.9, spanY * 1.15);
    const halfY = halfX * (height / width);
    xMin = cx - halfX;
    xMax = cx + halfX;
    yMin = cy - halfY;
    yMax = cy + halfY;
  }

  const viewport = fitViewport({ x: [xMin, xMax], y: [yMin, yMax] }, { width, height });
  const cols = options?.gridDensity ?? 13;
  const rows = Math.max(6, Math.round(cols * (height / width)));
  const dxStep = (xMax - xMin) / cols;
  const dyStep = (yMax - yMin) / rows;
  const arrowLen = Math.min(dxStep, dyStep) * 0.62;

  // Layer: Equipotential rings around each charge (approximate local contours)
  const equipPrimitives: ScenePrimitive[] = [];
  charges.forEach((ch, cIdx) => {
    const baseR = Math.min(xMax - xMin, yMax - yMin) * 0.08;
    [1, 1.7, 2.5].forEach((mult, rIdx) => {
      equipPrimitives.push({
        kind: 'circle',
        id: `eq_${cIdx}_${rIdx}`,
        center: ch.position,
        radius: baseR * mult,
        radiusSpace: 'world',
        stroke: theme.slots.accent,
        width: 1,
        opacity: 0.45,
        dash: [4, 4],
      });
    });
  });

  // Layer: Streamlined electric field lines traced via RK2 from positive charges (or toward negative)
  const linePrimitives: ScenePrimitive[] = [];
  const stepSize = Math.min(xMax - xMin, yMax - yMin) * 0.018;
  const minDist = stepSize * 1.15;
  charges.forEach((ch, cIdx) => {
    if (ch.q === 0) return;
    const sign = ch.q > 0 ? 1 : -1;
    const rays = 8;
    for (let r = 0; r < rays; r += 1) {
      const ang = (2 * Math.PI * r) / rays + 0.15;
      let px = ch.position[0] + minDist * 1.4 * Math.cos(ang);
      let py = ch.position[1] + minDist * 1.4 * Math.sin(ang);
      const pts: Vector2D[] = [[px, py]];
      for (let step = 0; step < 52; step += 1) {
        if (px < xMin || px > xMax || py < yMin || py > yMax) break;
        const tooClose = charges.some(
          (other) => Math.hypot(px - other.position[0], py - other.position[1]) < minDist,
        );
        if (tooClose) break;
        const ef = computeElectricField(charges, [px, py]);
        if (ef.magnitude <= 1e-12) break;
        const ux = (sign * ef.vector[0]) / ef.magnitude;
        const uy = (sign * ef.vector[1]) / ef.magnitude;
        px += ux * stepSize;
        py += uy * stepSize;
        pts.push([px, py]);
      }
      if (pts.length >= 3) {
        linePrimitives.push({
          kind: 'polyline',
          id: `fline_${cIdx}_${r}`,
          points: pts,
          stroke: theme.slots.primary,
          width: 1.35,
          opacity: 0.72,
        });
      }
    }
  });

  // Layer: Vector field grid
  const vecPrimitives: ScenePrimitive[] = [];
  for (let ix = 1; ix < cols; ix += 1) {
    for (let iy = 1; iy < rows; iy += 1) {
      const wx = xMin + ix * dxStep;
      const wy = yMin + iy * dyStep;
      const nearCharge = charges.some((c) => Math.hypot(wx - c.position[0], wy - c.position[1]) < minDist * 2.2);
      if (nearCharge) continue;
      const ef = computeElectricField(charges, [wx, wy]);
      if (ef.magnitude <= 1e-12) continue;
      const ux = ef.vector[0] / ef.magnitude;
      const uy = ef.vector[1] / ef.magnitude;
      vecPrimitives.push({
        kind: 'arrow',
        id: `evec_${ix}_${iy}`,
        from: [wx - ux * arrowLen * 0.45, wy - uy * arrowLen * 0.45] as const,
        to: [wx + ux * arrowLen * 0.55, wy + uy * arrowLen * 0.55] as const,
        stroke: theme.slots.highlight,
        width: 1.15,
        headSize: 4.5,
        opacity: 0.85,
      });
    }
  }

  // Layer: Point charges & KaTeX annotations
  const chargePrimitives: ScenePrimitive[] = [];
  charges.forEach((ch, idx) => {
    const isPos = ch.q >= 0;
    chargePrimitives.push({
      kind: 'symbol',
      id: `charge_${ch.id}`,
      symbol: isPos ? 'charge-plus' : 'charge-minus',
      at: ch.position,
      size: 13,
      fill: isPos ? theme.slots.secondary : theme.slots.primary,
      stroke: theme.slots.canvas,
      width: 2,
    });
    const sp = toViewportPoint(ch.position, viewport);
    const uC = (ch.q * 1e6).toFixed(1);
    chargePrimitives.push({
      kind: 'text',
      id: `charge_lbl_${idx}`,
      at: [sp[0], sp[1] - 18] as const,
      text: `${ch.label ?? ch.id} (${isPos ? '+' : ''}${uC} μC)`,
      latex: `${ch.id} = ${isPos ? '+' : ''}${uC}\\,\\mu\\text{C}`,
      fill: theme.slots.ink,
      fontSize: 11,
      fontWeight: 'semibold',
      align: 'middle',
      coordinateSpace: 'screen',
    });
  });

  const layers: SceneLayer[] = [
    axesLayer(viewport, theme, { grid: true, showAxes: true, xLabel: 'x (m)', yLabel: 'y (m)' }),
    { kind: 'primitives',  id: 'equipotentials', label: 'Mặt đẳng thế V = const', visible: true, primitives: equipPrimitives },
    { kind: 'primitives',  id: 'field-lines', label: 'Đường sức điện trường', visible: true, primitives: linePrimitives },
    { kind: 'primitives',  id: 'vector-field', label: 'Lưới vector cường độ điện trường E', visible: true, primitives: vecPrimitives },
    { kind: 'primitives',  id: 'charges', label: 'Điện tích điểm & nhãn', visible: true, primitives: chargePrimitives },
    legendLayer(
      [
        { label: 'Đường sức E', color: theme.slots.primary, latex: '\\vec{E}' },
        { label: 'Vector trường', color: theme.slots.highlight },
        { label: 'Đẳng thế V', color: theme.slots.accent, latex: 'V = \\text{const}' },
      ],
      viewport,
      theme,
    ),
  ];

  return buildScene(layers, { width, height, theme: theme.id, bounds: viewport.bounds });
}

/**
 * Builds a multi-layer SceneIR for Lorentz circular/helical orbit in a uniform magnetic field
 * with ⊗ (into page) or ⊙ (out of page) symbols, orbit circle, velocity & Lorentz force vectors.
 */
export function buildLorentzOrbitScene(
  particle: ChargedParticle,
  magneticField: MagneticField,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 560;
  const height = options?.height ?? 350;
  const res = computeLorentzForce(particle, magneticField, { sampleCount: 72 });

  const xs = res.samplePoints.map((p) => p[0]);
  const ys = res.samplePoints.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const span = Math.max(1e-3, maxX - minX, maxY - minY);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const halfX = span * 0.95;
  const halfY = halfX * (height / width);
  const viewport = fitViewport({ x: [cx - halfX, cx + halfX], y: [cy - halfY, cy + halfY] }, { width, height });

  // Layer 1: Uniform Magnetic Field Symbols (⊗ or ⊙)
  const bSymbol = magneticField.vector[2] >= 0 ? 'b-out' : 'b-into';
  const bPrimitives: ScenePrimitive[] = [];
  const cols = 7;
  const rows = 4;
  for (let i = 1; i <= cols; i += 1) {
    for (let j = 1; j <= rows; j += 1) {
      const wx = cx - halfX + ((2 * halfX) * i) / (cols + 1);
      const wy = cy - halfY + ((2 * halfY) * j) / (rows + 1);
      bPrimitives.push({
        kind: 'symbol',
        id: `b_sym_${i}_${j}`,
        symbol: bSymbol,
        at: [wx, wy] as const,
        size: 8,
        stroke: theme.slots.muted,
        width: 1.3,
        opacity: 0.65,
      });
    }
  }

  // Layer 2: Orbit trajectory
  const orbitPrimitives: ScenePrimitive[] = [
    {
      kind: 'polyline',
      id: 'lorentz_orbit',
      points: res.samplePoints,
      stroke: theme.slots.primary,
      width: 2.3,
    },
  ];
  if (res.orbitRadius !== null) {
    orbitPrimitives.push({
      kind: 'line',
      id: 'radius_line',
      from: [cx, cy] as const,
      to: [particle.position[0], particle.position[1]] as const,
      stroke: theme.slots.muted,
      width: 1.3,
      dash: [5, 4],
    });
    orbitPrimitives.push({
      kind: 'circle',
      id: 'orbit_center',
      center: [cx, cy] as const,
      radius: 3.5,
      radiusSpace: 'screen',
      fill: theme.slots.ink,
    });
  }

  // Layer 3: Particle + velocity v + Lorentz force f_L vectors
  const vecScale = span * 0.32;
  const vMag = Math.max(1e-12, Math.hypot(particle.velocity[0], particle.velocity[1]));
  const fMag = Math.max(1e-30, Math.hypot(res.force[0], res.force[1]));
  const p0: Vector2D = [particle.position[0], particle.position[1]];
  const vEnd: Vector2D = [
    p0[0] + (particle.velocity[0] / vMag) * vecScale,
    p0[1] + (particle.velocity[1] / vMag) * vecScale,
  ];
  const fEnd: Vector2D = [
    p0[0] + (res.force[0] / fMag) * vecScale * 0.85,
    p0[1] + (res.force[1] / fMag) * vecScale * 0.85,
  ];

  const vecPrimitives: ScenePrimitive[] = [
    {
      kind: 'arrow',
      id: 'vel_vec',
      from: p0,
      to: vEnd,
      stroke: theme.slots.accent,
      width: 2.4,
      headSize: 8,
    },
    {
      kind: 'arrow',
      id: 'lorentz_vec',
      from: p0,
      to: fEnd,
      stroke: theme.slots.secondary,
      width: 2.4,
      headSize: 8,
    },
    {
      kind: 'symbol',
      id: 'particle_dot',
      symbol: particle.charge >= 0 ? 'charge-plus' : 'charge-minus',
      at: p0,
      size: 10,
      fill: particle.charge >= 0 ? theme.slots.secondary : theme.slots.primary,
      stroke: theme.slots.canvas,
      width: 1.8,
    },
  ];

  // Layer 4: KaTeX Annotations
  const vEndScr = toViewportPoint(vEnd, viewport);
  const fEndScr = toViewportPoint(fEnd, viewport);
  const rText = res.orbitRadius !== null ? `R = ${res.orbitRadius.toExponential(2)} m` : 'Quỹ đạo thẳng';
  const annotPrimitives: ScenePrimitive[] = [
    {
      kind: 'text',
      id: 'lbl_v',
      at: [vEndScr[0] + 8, vEndScr[1] - 4] as const,
      text: 'v',
      latex: '\\vec{v}',
      fill: theme.slots.accent,
      fontSize: 12,
      fontWeight: 'bold',
      coordinateSpace: 'screen',
    },
    {
      kind: 'text',
      id: 'lbl_fL',
      at: [fEndScr[0] + 8, fEndScr[1] + 4] as const,
      text: 'f_L',
      latex: '\\vec{f}_L = q\\vec{v}\\times\\vec{B}',
      fill: theme.slots.secondary,
      fontSize: 12,
      fontWeight: 'bold',
      coordinateSpace: 'screen',
    },
    {
      kind: 'text',
      id: 'lbl_formula',
      at: [viewport.width - viewport.padding.right, 18] as const,
      text: `${rText}  ·  B = ${magneticField.magnitude.toFixed(3)} T (${bSymbol === 'b-into' ? '⊗' : '⊙'})`,
      latex: 'R = \\frac{mv}{|q|B}',
      fill: theme.slots.ink,
      fontSize: 11,
      fontWeight: 'semibold',
      align: 'end',
      coordinateSpace: 'screen',
    },
  ];

  const layers: SceneLayer[] = [
    axesLayer(viewport, theme, { grid: true, showAxes: true, xLabel: 'x (m)', yLabel: 'y (m)' }),
    { kind: 'primitives',  id: 'magnetic-field', label: 'Từ trường đều B (⊗ / ⊙)', visible: true, primitives: bPrimitives },
    { kind: 'primitives',  id: 'orbit', label: 'Quỹ đạo chuyển động', visible: true, primitives: orbitPrimitives },
    { kind: 'primitives',  id: 'vectors', label: 'Vector vận tốc v & lực Lorentz f_L', visible: true, primitives: vecPrimitives },
    { kind: 'primitives',  id: 'annotations', label: 'Nhãn công thức KaTeX', visible: true, primitives: annotPrimitives },
  ];

  return buildScene(layers, { width, height, theme: theme.id, bounds: viewport.bounds });
}

/**
 * Builds a multi-layer Fresnel phasor diagram for series RLC AC circuit.
 */
export function buildRlcFresnelScene(
  rlc: RlcSeriesResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 560;
  const height = options?.height ?? 350;
  const maxVal = Math.max(10, rlc.uR, rlc.uL, rlc.uC, Math.hypot(rlc.uR, rlc.uL - rlc.uC));
  const xMin = -maxVal * 0.25;
  const xMax = maxVal * 1.45;
  const yMin = -Math.max(rlc.uC, maxVal * 0.5) * 1.25;
  const yMax = Math.max(rlc.uL, maxVal * 0.5) * 1.25;
  const viewport = fitViewport({ x: [xMin, xMax], y: [yMin, yMax] }, { width, height });

  const phasorLayer: SceneLayer = { kind: 'primitives', 
    id: 'phasors',
    label: 'Các vector điện áp thành phần (U_R, U_L, U_C)',
    visible: true,
    primitives: [
      {
        kind: 'arrow',
        id: 'vec_UR',
        from: [0, 0] as const,
        to: rlc.phasors.uR,
        stroke: theme.slots.primary,
        width: 2.5,
        headSize: 8,
      },
      {
        kind: 'arrow',
        id: 'vec_UL',
        from: [0, 0] as const,
        to: rlc.phasors.uL,
        stroke: theme.slots.accent,
        width: 2.2,
        headSize: 8,
      },
      {
        kind: 'arrow',
        id: 'vec_UC',
        from: [0, 0] as const,
        to: rlc.phasors.uC,
        stroke: theme.slots.highlight,
        width: 2.2,
        headSize: 8,
      },
      {
        kind: 'arrow',
        id: 'vec_ULC',
        from: [0, 0] as const,
        to: rlc.phasors.uLC,
        stroke: theme.slots.muted,
        width: 1.8,
        dash: [4, 3],
        headSize: 7,
      },
    ],
  };

  const resultantLayer: SceneLayer = { kind: 'primitives', 
    id: 'resultant',
    label: 'Điện áp tổng U & góc lệch pha φ',
    visible: true,
    primitives: [
      {
        kind: 'line',
        id: 'proj_v',
        from: rlc.phasors.uR,
        to: rlc.phasors.uTotal,
        stroke: theme.slots.muted,
        width: 1.2,
        dash: [4, 4],
      },
      {
        kind: 'line',
        id: 'proj_h',
        from: rlc.phasors.uLC,
        to: rlc.phasors.uTotal,
        stroke: theme.slots.muted,
        width: 1.2,
        dash: [4, 4],
      },
      {
        kind: 'arrow',
        id: 'vec_U',
        from: [0, 0] as const,
        to: rlc.phasors.uTotal,
        stroke: theme.slots.secondary,
        width: 3,
        headSize: 9,
      },
      {
        kind: 'arc',
        id: 'phase_arc',
        center: [0, 0] as const,
        radius: Math.max(18, Math.min(44, maxVal * 0.25)),
        radiusSpace: 'screen',
        startAngle: Math.min(0, rlc.phaseAngleRad),
        endAngle: Math.max(0, rlc.phaseAngleRad),
        stroke: theme.slots.secondary,
        width: 1.8,
      },
    ],
  };

  const spUR = toViewportPoint(rlc.phasors.uR, viewport);
  const spUL = toViewportPoint(rlc.phasors.uL, viewport);
  const spUC = toViewportPoint(rlc.phasors.uC, viewport);
  const spU = toViewportPoint(rlc.phasors.uTotal, viewport);

  const labelLayer: SceneLayer = { kind: 'primitives', 
    id: 'labels',
    label: 'Nhãn Fresnel KaTeX',
    visible: true,
    primitives: [
      {
        kind: 'text',
        id: 'lbl_UR',
        at: [spUR[0] + 6, spUR[1] + 14] as const,
        text: `U_R = ${rlc.uR.toFixed(1)} V`,
        latex: `U_R = ${rlc.uR.toFixed(1)}\\,\\text{V}`,
        fill: theme.slots.primary,
        fontSize: 11,
        fontWeight: 'semibold',
        coordinateSpace: 'screen',
      },
      {
        kind: 'text',
        id: 'lbl_UL',
        at: [spUL[0] + 8, spUL[1] + 4] as const,
        text: `U_L = ${rlc.uL.toFixed(1)} V`,
        latex: `U_L = ${rlc.uL.toFixed(1)}\\,\\text{V}`,
        fill: theme.slots.accent,
        fontSize: 11,
        fontWeight: 'semibold',
        coordinateSpace: 'screen',
      },
      {
        kind: 'text',
        id: 'lbl_UC',
        at: [spUC[0] + 8, spUC[1] + 4] as const,
        text: `U_C = ${rlc.uC.toFixed(1)} V`,
        latex: `U_C = ${rlc.uC.toFixed(1)}\\,\\text{V}`,
        fill: theme.slots.highlight,
        fontSize: 11,
        fontWeight: 'semibold',
        coordinateSpace: 'screen',
      },
      {
        kind: 'text',
        id: 'lbl_U',
        at: [spU[0] + 8, spU[1] - 4] as const,
        text: `U = ${Math.hypot(rlc.uR, rlc.uL - rlc.uC).toFixed(1)} V (φ = ${rlc.phaseAngleDeg.toFixed(1)}°)`,
        latex: `\\varphi = ${rlc.phaseAngleDeg.toFixed(1)}^\\circ,\\;\\cos\\varphi = ${rlc.powerFactor.toFixed(2)}`,
        fill: theme.slots.secondary,
        fontSize: 11.5,
        fontWeight: 'bold',
        coordinateSpace: 'screen',
      },
    ],
  };

  return buildScene(
    [
      axesLayer(viewport, theme, { grid: true, showAxes: true, xLabel: 'Trục dòng điện I (V)', yLabel: 'Trục phản kháng (V)' }),
      phasorLayer,
      resultantLayer,
      labelLayer,
    ],
    { width, height, theme: theme.id, bounds: viewport.bounds },
  );
}

/**
 * Builds an isometric transverse Electromagnetic Wave propagation SceneIR (E ⊥ B ⊥ v).
 */
export function buildEmWaveScene(
  wave: EmWaveResult,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 580;
  const height = options?.height ?? 340;
  const viewport = fitViewport({ x: [-0.5, 11.5], y: [-3.2, 3.2] }, { width, height });

  // Isometric projection: x along propagation (+x), E along +y, B along z projected at (-0.55, -0.45)
  const samples = 90;
  const ePts: Vector2D[] = [];
  const bPts: Vector2D[] = [];
  const eArrows: ScenePrimitive[] = [];
  const bArrows: ScenePrimitive[] = [];
  const cycles = 2.0;

  for (let i = 0; i <= samples; i += 1) {
    const x = (10 * i) / samples;
    const phase = (2 * Math.PI * cycles * x) / 10;
    const amp = 1.9 * Math.sin(phase);
    ePts.push([x, amp] as const);
    const bx = x - 0.55 * amp;
    const by = -0.48 * amp;
    bPts.push([bx, by] as const);

    if (i % 5 === 0 && Math.abs(amp) > 0.25) {
      eArrows.push({
        kind: 'arrow',
        id: `e_arr_${i}`,
        from: [x, 0] as const,
        to: [x, amp] as const,
        stroke: theme.slots.secondary,
        width: 1.35,
        headSize: 5,
        opacity: 0.85,
      });
      bArrows.push({
        kind: 'arrow',
        id: `b_arr_${i}`,
        from: [x, 0] as const,
        to: [bx, by] as const,
        stroke: theme.slots.primary,
        width: 1.35,
        headSize: 5,
        opacity: 0.85,
      });
    }
  }

  const axisPrimitives: ScenePrimitive[] = [
    { kind: 'arrow', id: 'prop_x', from: [0, 0] as const, to: [10.8, 0] as const, stroke: theme.slots.axis, width: 1.8, headSize: 8 },
    { kind: 'arrow', id: 'axis_e', from: [0, -2.5] as const, to: [0, 2.7] as const, stroke: theme.slots.secondary, width: 1.5, headSize: 7 },
    { kind: 'arrow', id: 'axis_b', from: [1.1, 0.96] as const, to: [-1.1, -0.96] as const, stroke: theme.slots.primary, width: 1.5, headSize: 7 },
    // Wavelength bracket
    { kind: 'line', id: 'lam_l', from: [1.25, 2.3] as const, to: [6.25, 2.3] as const, stroke: theme.slots.accent, width: 1.5 },
    { kind: 'line', id: 'lam_t1', from: [1.25, 2.0] as const, to: [1.25, 2.45] as const, stroke: theme.slots.accent, width: 1.3 },
    { kind: 'line', id: 'lam_t2', from: [6.25, 2.0] as const, to: [6.25, 2.45] as const, stroke: theme.slots.accent, width: 1.3 },
  ];

  const labelPrimitives: ScenePrimitive[] = [
    {
      kind: 'text',
      id: 'lbl_E',
      at: [0.25, 2.65] as const,
      text: `E (E₀ = ${wave.electricAmplitude.toFixed(1)} V/m)`,
      latex: '\\vec{E}',
      fill: theme.slots.secondary,
      fontSize: 11.5,
      fontWeight: 'bold',
    },
    {
      kind: 'text',
      id: 'lbl_B',
      at: [-0.45, -1.6] as const,
      text: `B (B₀ = ${wave.magneticAmplitude.toExponential(2)} T)`,
      latex: '\\vec{B}',
      fill: theme.slots.primary,
      fontSize: 11,
      fontWeight: 'bold',
    },
    {
      kind: 'text',
      id: 'lbl_v',
      at: [10.6, -0.45] as const,
      text: `v (${wave.band})`,
      latex: '\\vec{v} \\perp \\vec{E} \\perp \\vec{B}',
      fill: theme.slots.ink,
      fontSize: 11,
      fontWeight: 'bold',
      align: 'end',
    },
    {
      kind: 'text',
      id: 'lbl_lambda',
      at: [3.75, 2.62] as const,
      text: `λ = ${wave.wavelength.toExponential(2)} m`,
      latex: `\\lambda = \\frac{c}{n f}`,
      fill: theme.slots.accent,
      fontSize: 11,
      fontWeight: 'semibold',
      align: 'middle',
    },
  ];

  return buildScene(
    [
      { kind: 'primitives',  id: 'propagation-axes', label: 'Trục truyền sóng v & trực giao E ⊥ B', visible: true, primitives: axisPrimitives },
      { kind: 'primitives', 
        id: 'electric-wave',
        label: 'Thành phần điện trường E(x,t)',
        visible: true,
        primitives: [
          ...eArrows,
          { kind: 'polyline', id: 'e_curve', points: ePts, stroke: theme.slots.secondary, width: 2.3 },
        ],
      },
      { kind: 'primitives', 
        id: 'magnetic-wave',
        label: 'Thành phần từ trường B(x,t)',
        visible: true,
        primitives: [
          ...bArrows,
          { kind: 'polyline', id: 'b_curve', points: bPts, stroke: theme.slots.primary, width: 2.3 },
        ],
      },
      { kind: 'primitives',  id: 'annotations', label: 'Nhãn bước sóng & cường độ', visible: true, primitives: labelPrimitives },
    ],
    { width, height, theme: theme.id, bounds: viewport.bounds },
  );
}

/**
 * Builds a clean multi-layer electrical circuit schematic SceneIR (DC, RLC, LC, or Transformer).
 */
export function buildCircuitSchematicScene(
  topology: 'dc' | 'rlc' | 'lc' | 'transformer',
  labels?: Readonly<Record<string, string>>,
  options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 560;
  const height = options?.height ?? 320;
  const viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width, height, padding: { top: 24, right: 24, bottom: 24, left: 24 } });

  const wirePrims: ScenePrimitive[] = [];
  const compPrims: ScenePrimitive[] = [];
  const textPrims: ScenePrimitive[] = [];

  if (topology === 'transformer') {
    // Primary loop
    wirePrims.push(
      { kind: 'polyline', id: 'p_loop', points: [[1.4, 4.5], [3.8, 4.5], [3.8, 1.5], [1.4, 1.5], [1.4, 4.5]], stroke: theme.slots.ink, width: 2 },
      // Magnetic core (double vertical bars)
      { kind: 'line', id: 'core_1', from: [4.75, 4.7], to: [4.75, 1.3], stroke: theme.slots.axis, width: 3 },
      { kind: 'line', id: 'core_2', from: [5.25, 4.7], to: [5.25, 1.3], stroke: theme.slots.axis, width: 3 },
      // Secondary loop
      { kind: 'polyline', id: 's_loop', points: [[6.2, 4.5], [8.6, 4.5], [8.6, 1.5], [6.2, 1.5], [6.2, 4.5]], stroke: theme.slots.ink, width: 2 },
    );
    compPrims.push(
      { kind: 'symbol', id: 'ac_in', symbol: 'ac-source', at: [1.4, 3.0], size: 22, stroke: theme.slots.primary, fill: theme.slots.canvas, width: 2 },
      { kind: 'symbol', id: 'coil_1', symbol: 'inductor', at: [3.8, 3.0], size: 28, angleRad: Math.PI / 2, stroke: theme.slots.primary, width: 2.2 },
      { kind: 'symbol', id: 'coil_2', symbol: 'inductor', at: [6.2, 3.0], size: 28, angleRad: Math.PI / 2, stroke: theme.slots.secondary, width: 2.2 },
      { kind: 'symbol', id: 'load_r', symbol: 'resistor', at: [8.6, 3.0], size: 26, angleRad: Math.PI / 2, stroke: theme.slots.accent, fill: theme.slots.canvas, width: 2 },
    );
    textPrims.push(
      { kind: 'text', id: 't_u1', at: [0.55, 3.0], text: labels?.['U1'] ?? 'U₁', latex: 'U_1', fill: theme.slots.primary, fontSize: 12, fontWeight: 'bold', align: 'end' },
      { kind: 'text', id: 't_n1', at: [3.2, 4.95], text: labels?.['N1'] ?? 'N₁ vòng', latex: 'N_1', fill: theme.slots.primary, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
      { kind: 'text', id: 't_n2', at: [6.8, 4.95], text: labels?.['N2'] ?? 'N₂ vòng', latex: 'N_2', fill: theme.slots.secondary, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
      { kind: 'text', id: 't_u2', at: [9.45, 3.0], text: labels?.['U2'] ?? 'U₂ / R_tải', latex: 'U_2', fill: theme.slots.accent, fontSize: 12, fontWeight: 'bold', align: 'start' },
      { kind: 'text', id: 't_eq', at: [5.0, 0.65], text: labels?.['title'] ?? 'U₁ / U₂ = N₁ / N₂', latex: '\\frac{U_1}{U_2} = \\frac{N_1}{N_2}', fill: theme.slots.ink, fontSize: 12, fontWeight: 'bold', align: 'middle' },
    );
  } else if (topology === 'rlc') {
    wirePrims.push(
      { kind: 'polyline', id: 'rlc_loop', points: [[1.6, 4.4], [8.4, 4.4], [8.4, 1.6], [1.6, 1.6], [1.6, 4.4]], stroke: theme.slots.ink, width: 2 },
      { kind: 'arrow', id: 'curr_arr', from: [2.2, 4.85], to: [3.4, 4.85], stroke: theme.slots.secondary, width: 2, headSize: 7 },
    );
    compPrims.push(
      { kind: 'symbol', id: 'ac_src', symbol: 'ac-source', at: [5.0, 1.6], size: 22, stroke: theme.slots.secondary, fill: theme.slots.canvas, width: 2 },
      { kind: 'symbol', id: 'elem_R', symbol: 'resistor', at: [3.0, 4.4], size: 26, stroke: theme.slots.primary, fill: theme.slots.canvas, width: 2 },
      { kind: 'symbol', id: 'elem_L', symbol: 'inductor', at: [5.2, 4.4], size: 26, stroke: theme.slots.accent, width: 2.2 },
      { kind: 'symbol', id: 'elem_C', symbol: 'capacitor', at: [7.2, 4.4], size: 22, stroke: theme.slots.highlight, width: 2.2 },
    );
    textPrims.push(
      { kind: 'text', id: 't_R', at: [3.0, 5.15], text: labels?.['R'] ?? 'R', latex: 'R', fill: theme.slots.primary, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 't_L', at: [5.2, 5.15], text: labels?.['L'] ?? 'L', latex: 'L', fill: theme.slots.accent, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 't_C', at: [7.2, 5.15], text: labels?.['C'] ?? 'C', latex: 'C', fill: theme.slots.highlight, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 't_U', at: [5.0, 0.72], text: labels?.['U'] ?? 'u(t) = U₀ cos(ωt)', latex: 'u(t) = U\\sqrt{2}\\cos(\\omega t)', fill: theme.slots.secondary, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
      { kind: 'text', id: 't_I', at: [2.8, 5.2], text: labels?.['I'] ?? 'i(t)', latex: 'i(t)', fill: theme.slots.secondary, fontSize: 11, align: 'middle' },
    );
  } else if (topology === 'lc') {
    wirePrims.push(
      { kind: 'polyline', id: 'lc_loop', points: [[2.5, 4.4], [7.5, 4.4], [7.5, 1.6], [2.5, 1.6], [2.5, 4.4]], stroke: theme.slots.ink, width: 2 },
      { kind: 'arrow', id: 'lc_curr', from: [4.2, 4.85], to: [5.8, 4.85], stroke: theme.slots.secondary, width: 2, headSize: 7 },
    );
    compPrims.push(
      { kind: 'symbol', id: 'lc_L', symbol: 'inductor', at: [2.5, 3.0], size: 28, angleRad: Math.PI / 2, stroke: theme.slots.accent, width: 2.2 },
      { kind: 'symbol', id: 'lc_C', symbol: 'capacitor', at: [7.5, 3.0], size: 24, angleRad: Math.PI / 2, stroke: theme.slots.primary, width: 2.2 },
    );
    textPrims.push(
      { kind: 'text', id: 't_lc_L', at: [1.65, 3.0], text: labels?.['L'] ?? 'L', latex: 'L', fill: theme.slots.accent, fontSize: 12, fontWeight: 'bold', align: 'end' },
      { kind: 'text', id: 't_lc_C', at: [8.35, 3.0], text: labels?.['C'] ?? 'C', latex: 'C', fill: theme.slots.primary, fontSize: 12, fontWeight: 'bold', align: 'start' },
      { kind: 'text', id: 't_lc_w', at: [5.0, 0.85], text: labels?.['title'] ?? 'Mạch dao động LC · ω = 1/√(LC)', latex: '\\omega = \\frac{1}{\\sqrt{LC}}', fill: theme.slots.ink, fontSize: 12, fontWeight: 'bold', align: 'middle' },
    );
  } else {
    // DC closed circuit
    wirePrims.push(
      { kind: 'polyline', id: 'dc_loop', points: [[2.0, 4.4], [8.0, 4.4], [8.0, 1.6], [2.0, 1.6], [2.0, 4.4]], stroke: theme.slots.ink, width: 2 },
      { kind: 'arrow', id: 'dc_curr', from: [2.6, 4.85], to: [4.0, 4.85], stroke: theme.slots.secondary, width: 2, headSize: 7 },
    );
    compPrims.push(
      { kind: 'symbol', id: 'dc_src', symbol: 'dc-source', at: [5.0, 1.6], size: 24, stroke: theme.slots.secondary, width: 2.2 },
      { kind: 'symbol', id: 'dc_res', symbol: 'resistor', at: [5.0, 4.4], size: 28, stroke: theme.slots.primary, fill: theme.slots.canvas, width: 2 },
    );
    textPrims.push(
      { kind: 'text', id: 't_dc_R', at: [5.0, 5.15], text: labels?.['R'] ?? 'R_N', latex: 'R_N', fill: theme.slots.primary, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 't_dc_E', at: [5.0, 0.78], text: labels?.['E'] ?? 'Nguồn (E, r)', latex: '\\mathcal{E},\\,r', fill: theme.slots.secondary, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 't_dc_I', at: [3.3, 5.2], text: labels?.['I'] ?? 'I = E / (R + r)', latex: 'I = \\frac{\\mathcal{E}}{R+r}', fill: theme.slots.ink, fontSize: 11, align: 'middle' },
    );
  }

  return buildScene(
    [
      { kind: 'primitives',  id: 'wires', label: 'Dây dẫn & chiều dòng điện', visible: true, primitives: wirePrims },
      { kind: 'primitives',  id: 'components', label: 'Linh kiện mạch điện', visible: true, primitives: compPrims },
      { kind: 'primitives',  id: 'labels', label: 'Ký hiệu & công thức KaTeX', visible: true, primitives: textPrims },
    ],
    { width, height, theme: theme.id, bounds: viewport.bounds, padding: viewport.padding },
  );
}

/**
 * Builds a multi-series waveform or physics curve plot (u-t/i-t, Phi-t/ec-t, P-R, P-omega, WC/WL).
 */
export function buildWaveformPlotScene(
  series: readonly {
    readonly id: Identifier;
    readonly label: string;
    readonly latex?: string | undefined;
    readonly points: readonly Vector2D[];
    readonly color?: string | undefined;
    readonly dash?: readonly number[] | undefined;
  }[],
  options?: {
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly theme?: ThemeId | undefined;
    readonly xLabel?: string | undefined;
    readonly yLabel?: string | undefined;
    readonly title?: string | undefined;
  },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 560;
  const height = options?.height ?? 330;

  let xMin = Number.POSITIVE_INFINITY;
  let xMax = Number.NEGATIVE_INFINITY;
  let yMin = Number.POSITIVE_INFINITY;
  let yMax = Number.NEGATIVE_INFINITY;

  for (const s of series) {
    for (const [x, y] of s.points) {
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
  }
  if (!Number.isFinite(xMin) || !Number.isFinite(yMin)) {
    xMin = 0;
    xMax = 1;
    yMin = -1;
    yMax = 1;
  }
  const yPad = Math.max(1e-6, (yMax - yMin) * 0.14);
  const viewport = fitViewport(
    { x: [xMin, xMax], y: [yMin - yPad, yMax + yPad] },
    { width, height },
  );

  const legendEntries: { readonly label: string; readonly color: string; readonly latex?: string | undefined }[] = [];
  const curveLayers: SceneLayer[] = series.map((s, idx) => {
    const color = s.color ?? theme.slots.series[idx % theme.slots.series.length] ?? theme.slots.primary;
    legendEntries.push({ label: s.label, color, latex: s.latex });
    return { kind: 'primitives', 
      id: `series_${s.id}`,
      label: s.label,
      visible: true,
      primitives: [
        {
          kind: 'polyline',
          id: `curve_${s.id}`,
          points: s.points,
          stroke: color,
          width: 2.2,
          dash: s.dash,
        },
      ],
    };
  });

  const layers: SceneLayer[] = [
    axesLayer(viewport, theme, {
      grid: true,
      showAxes: true,
      xLabel: options?.xLabel ?? 't (s)',
      yLabel: options?.yLabel ?? 'Biên độ',
    }),
    ...curveLayers,
    legendLayer(legendEntries, viewport, theme),
  ];

  return buildScene(layers, {
    width,
    height,
    theme: theme.id,
    bounds: viewport.bounds,
    title: options?.title,
  });
}
