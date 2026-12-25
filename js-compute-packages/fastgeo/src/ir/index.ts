import { isCanonicalSceneIR } from '../internal/scene-viewport.js';
export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { FastGeoError, FASTGEO_ERROR_CODES } from '../errors/index.js';
import { resolveTheme } from '../themes/index.js';
import type {
  ArcEntity,
  BaseEntity,
  Bounds,
  CircleEntity,
  CirclePrimitive,
  ConicEntity,
  CoreEntityKind,
  GeoEntity,
  HitTestResult,
  LatexLabel,
  Layer,
  LegendItem,
  LineEntity,
  LinePrimitive,
  PlaneEntity,
  Point2D,
  Point3D,
  PointEntity,
  PolylinePrimitive,
  Projector3D,
  Projector3DOptions,
  RectPrimitive,
  SceneIR,
  SceneViewport,
  SceneOptions,
  ScenePrimitive,
  SectorEntity,
  SphereEntity,
  TextPrimitive,
  ThemeSpec,
  TickSet,
  TriangleEntity,
  VectorEntity,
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
    throw new FastGeoError(
      FASTGEO_ERROR_CODES.INVALID_INPUT,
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
    throw new FastGeoError(
      FASTGEO_ERROR_CODES.INVALID_INPUT,
      'fitViewport',
      'Viewport bounds must satisfy xMin < xMax and yMin < yMax.',
      { reason: 'degenerate-bounds', xMin, xMax, yMin, yMax },
    );
  }

  const width = options.width !== undefined ? validateFinite(options.width, 'fitViewport', 'width') : 640;
  const height = options.height !== undefined ? validateFinite(options.height, 'fitViewport', 'height') : 400;
  const padding = options.padding !== undefined ? validateFinite(options.padding, 'fitViewport', 'padding') : 36;
  if (width <= 0 || height <= 0 || padding < 0 || padding * 2 >= Math.min(width, height)) {
    throw new FastGeoError(
      FASTGEO_ERROR_CODES.INVALID_INPUT,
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
  return deepFreeze({ kind: 'scene-ir', schemaVersion: 1, packageId: 'fastgeo', width: viewport.width, height: viewport.height,
    themeId, viewport: canonicalViewport(viewport), layers: layers.map((layer) => ({ ...layer, visible: (layer as Layer & { visible?: boolean }).visible ?? true })), title, metadata: {} });
}

function isLayer(val: unknown): val is Layer {
  return val !== null && typeof val === 'object' && !Array.isArray(val) && (val as { kind?: unknown }).kind === 'layer';
}

function computeEntityBounds(entities: readonly BaseEntity<CoreEntityKind>[]): Bounds {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const includePt = (x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  };

  for (const raw of entities) {
    const e = raw as GeoEntity;
    switch (e.kind) {
      case 'point': {
        const p = e as PointEntity;
        includePt(p.x, p.y);
        break;
      }
      case 'line': {
        const l = e as LineEntity;
        includePt(l.p1.x, l.p1.y);
        includePt(l.p2.x, l.p2.y);
        break;
      }
      case 'circle':
      case 'sphere': {
        const c = e as CircleEntity | SphereEntity;
        if (Number.isFinite(c.radius) && c.radius >= 0) {
          includePt(c.center.x - c.radius, c.center.y - c.radius);
          includePt(c.center.x + c.radius, c.center.y + c.radius);
        } else {
          includePt(c.center.x, c.center.y);
        }
        break;
      }
      case 'arc':
      case 'sector': {
        const a = e as ArcEntity | SectorEntity;
        includePt(a.center.x, a.center.y);
        if (Number.isFinite(a.radius) && a.radius >= 0) {
          const steps = 16;
          const span = a.endAngle - a.startAngle;
          for (let i = 0; i <= steps; i += 1) {
            const ang = a.startAngle + (span * i) / steps;
            includePt(a.center.x + a.radius * Math.cos(ang), a.center.y + a.radius * Math.sin(ang));
          }
        }
        break;
      }
      case 'triangle': {
        const t = e as TriangleEntity;
        for (const v of t.vertices) includePt(v.x, v.y);
        break;
      }
      case 'vector': {
        const v = e as VectorEntity;
        const ox = v.origin?.x ?? 0;
        const oy = v.origin?.y ?? 0;
        includePt(ox, oy);
        includePt(ox + v.dx, oy + v.dy);
        break;
      }
      case 'conic': {
        const k = e as ConicEntity;
        const rx = Math.max(k.semiMajor ?? 3, 2);
        const ry = Math.max(k.semiMinor ?? 3, 2);
        includePt(k.center.x - rx, k.center.y - ry);
        includePt(k.center.x + rx, k.center.y + ry);
        break;
      }
      case 'plane': {
        const pl = e as PlaneEntity;
        includePt(pl.point.x, pl.point.y);
        break;
      }
    }
  }

  if (!Number.isFinite(minX) || !Number.isFinite(maxX) || !Number.isFinite(minY) || !Number.isFinite(maxY)) {
    return { x: [-5, 5], y: [-5, 5] };
  }

  const dx = maxX - minX || 2;
  const dy = maxY - minY || 2;
  const padX = dx * 0.15;
  const padY = dy * 0.15;
  return {
    x: [minX - padX, maxX + padX],
    y: [minY - padY, maxY + padY],
  };
}

function equalizeAspectBounds(bounds: Bounds, width: number, height: number, padding = 36): Bounds {
  const innerW = Math.max(1, width - 2 * padding);
  const innerH = Math.max(1, height - 2 * padding);
  const targetAspect = innerW / innerH;
  const [x0, x1] = bounds.x;
  const [y0, y1] = bounds.y;
  const dx = x1 - x0;
  const dy = y1 - y0;
  if (dx <= 0 || dy <= 0) return bounds;

  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const currentAspect = dx / dy;

  if (currentAspect < targetAspect) {
    const newDx = dy * targetAspect;
    return { x: [cx - newDx / 2, cx + newDx / 2], y: [y0, y1] };
  }
  const newDy = dx / targetAspect;
  return { x: [x0, x1], y: [cy - newDy / 2, cy + newDy / 2] };
}

function clipLineToBounds(
  a: number,
  b: number,
  c: number,
  bounds: Bounds,
): readonly [Point2D, Point2D] | null {
  const [xMin, xMax] = bounds.x;
  const [yMin, yMax] = bounds.y;
  const eps = 1e-9;
  const hits: Point2D[] = [];

  const addUnique = (x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < xMin - eps || x > xMax + eps || y < yMin - eps || y > yMax + eps) return;
    for (const [hx, hy] of hits) {
      if (Math.hypot(hx - x, hy - y) < 1e-6) return;
    }
    hits.push([x, y]);
  };

  // Line equation: a*x + b*y + c = 0
  if (Math.abs(b) > eps) {
    addUnique(xMin, -(a * xMin + c) / b);
    addUnique(xMax, -(a * xMax + c) / b);
  }
  if (Math.abs(a) > eps) {
    addUnique(-(b * yMin + c) / a, yMin);
    addUnique(-(b * yMax + c) / a, yMax);
  }

  if (hits.length < 2) return null;
  return [hits[0]!, hits[1]!];
}

function sampleCirclePoints(cx: number, cy: number, r: number, segments = 128): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i < segments; i += 1) {
    const theta = (2 * Math.PI * i) / segments;
    pts.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
  }
  return pts;
}

function sampleArcPoints(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  anticlockwise = false,
  segments = 64,
): Point2D[] {
  let start = startAngle;
  let end = endAngle;
  if (!anticlockwise && end < start) end += 2 * Math.PI;
  if (anticlockwise && end > start) end -= 2 * Math.PI;
  const pts: Point2D[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const ang = start + (end - start) * t;
    pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
  }
  return pts;
}

function rotatePt(x: number, y: number, cx: number, cy: number, rot: number): Point2D {
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  return [cx + x * cos - y * sin, cy + x * sin + y * cos];
}

function entitiesToLayer(
  entities: readonly BaseEntity<CoreEntityKind>[],
  viewport: Viewport,
  theme: ThemeSpec,
): Layer {
  const shapes: ScenePrimitive[] = [];
  const pointPrims: ScenePrimitive[] = [];
  const labelPrims: ScenePrimitive[] = [];
  const bounds = viewport.bounds;
  const span = Math.max(bounds.x[1] - bounds.x[0], bounds.y[1] - bounds.y[0]);
  const innerW = Math.max(1, viewport.width - 2 * viewport.padding);
  const scaleX = innerW / Math.max(1e-9, bounds.x[1] - bounds.x[0]);

  for (let idx = 0; idx < entities.length; idx += 1) {
    const raw = entities[idx];
    if (!raw) continue;
    const e = raw as GeoEntity;
    const color = theme.slots.series[idx % theme.slots.series.length] ?? theme.slots.primary;

    switch (e.kind) {
      case 'triangle': {
        const tri = e as TriangleEntity;
        const pts: Point2D[] = tri.vertices.map((v) => [v.x, v.y]);
        shapes.push({
          kind: 'polyline',
          id: tri.id,
          points: pts,
          closed: true,
          stroke: color,
          fill: color,
          opacity: 0.08,
          width: 1.8,
        });
        break;
      }

      case 'circle': {
        const c = e as CircleEntity;
        if (Number.isFinite(c.radius) && c.radius > 0) {
          shapes.push({
            kind: 'circle',
            id: c.id,
            center: [c.center.x, c.center.y],
            radiusPx: c.radius * scaleX,
            stroke: color,
            fill: 'none',
            width: 1.8,
          });
          labelPrims.push({
            kind: 'text',
            id: `${c.id}-label`,
            at: [c.center.x + c.radius * 0.707, c.center.y + c.radius * 0.707],
            text: c.id,
            fill: color,
            fontSize: 11,
            align: 'start',
            dx: 4,
            dy: -4,
          });
        }
        break;
      }

      case 'arc': {
        const arc = e as ArcEntity;
        if (Number.isFinite(arc.radius) && arc.radius > 0) {
          const pts = sampleArcPoints(
            arc.center.x,
            arc.center.y,
            arc.radius,
            arc.startAngle,
            arc.endAngle,
            Boolean(arc.anticlockwise),
          );
          shapes.push({
            kind: 'polyline',
            id: arc.id,
            points: pts,
            closed: false,
            stroke: color,
            fill: 'none',
            width: 2,
          });
        }
        break;
      }

      case 'sector': {
        const sec = e as SectorEntity;
        if (Number.isFinite(sec.radius) && sec.radius > 0) {
          const outer = sampleArcPoints(
            sec.center.x,
            sec.center.y,
            sec.radius,
            sec.startAngle,
            sec.endAngle,
            Boolean(sec.anticlockwise),
          );
          const pts: Point2D[] =
            sec.sectorType === 'annulus' && sec.innerRadius && sec.innerRadius > 0
              ? [
                  ...outer,
                  ...sampleArcPoints(
                    sec.center.x,
                    sec.center.y,
                    sec.innerRadius,
                    sec.startAngle,
                    sec.endAngle,
                    Boolean(sec.anticlockwise),
                  ).reverse(),
                ]
              : [[sec.center.x, sec.center.y], ...outer];
          shapes.push({
            kind: 'polyline',
            id: sec.id,
            points: pts,
            closed: true,
            stroke: color,
            fill: color,
            opacity: 0.16,
            width: 1.8,
          });
        }
        break;
      }

      case 'line': {
        const l = e as LineEntity;
        const clipped = l.segment
          ? ([[l.p1.x, l.p1.y], [l.p2.x, l.p2.y]] as const)
          : clipLineToBounds(l.a, l.b, l.c, bounds);
        if (clipped) {
          shapes.push({
            kind: 'line',
            id: l.id,
            from: clipped[0],
            to: clipped[1],
            stroke: color,
            width: l.segment ? 2 : 1.5,
          });
          const mx = (clipped[0][0] * 0.25 + clipped[1][0] * 0.75);
          const my = (clipped[0][1] * 0.25 + clipped[1][1] * 0.75);
          labelPrims.push({
            kind: 'text',
            id: `${l.id}-label`,
            at: [mx, my],
            text: l.id,
            fill: color,
            fontSize: 11,
            align: 'start',
            dx: 4,
            dy: -6,
          });
        }
        break;
      }

      case 'vector': {
        const v = e as VectorEntity;
        const ox = v.origin?.x ?? 0;
        const oy = v.origin?.y ?? 0;
        const tx = ox + v.dx;
        const ty = oy + v.dy;
        shapes.push({
          kind: 'line',
          id: v.id,
          from: [ox, oy],
          to: [tx, ty],
          stroke: color,
          width: 2,
        });
        const len = Math.hypot(v.dx, v.dy);
        if (len > 1e-9) {
          const headLen = Math.min(len * 0.25, span * 0.035);
          const ux = v.dx / len;
          const uy = v.dy / len;
          const angle = Math.PI / 6;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          shapes.push({
            kind: 'line',
            id: `${v.id}-head-1`,
            from: [tx, ty],
            to: [tx - headLen * (ux * cos - uy * sin), ty - headLen * (ux * sin + uy * cos)],
            stroke: color,
            width: 2,
          });
          shapes.push({
            kind: 'line',
            id: `${v.id}-head-2`,
            from: [tx, ty],
            to: [tx - headLen * (ux * cos + uy * sin), ty - headLen * (-ux * sin + uy * cos)],
            stroke: color,
            width: 2,
          });
        }
        labelPrims.push({
          kind: 'text',
          id: `${v.id}-label`,
          at: [(ox + tx) / 2, (oy + ty) / 2],
          text: v.id,
          fill: color,
          fontSize: 11,
          align: 'start',
          dx: 5,
          dy: -6,
        });
        break;
      }

      case 'conic': {
        const k = e as ConicEntity;
        const cx = k.center.x;
        const cy = k.center.y;
        const rot = k.rotation ?? 0;
        const a = k.semiMajor ?? 2;
        const b = k.semiMinor ?? 1.5;

        if (k.conicType === 'ellipse') {
          const pts: Point2D[] = [];
          for (let i = 0; i < 128; i += 1) {
            const t = (2 * Math.PI * i) / 128;
            pts.push(rotatePt(a * Math.cos(t), b * Math.sin(t), cx, cy, rot));
          }
          shapes.push({
            kind: 'polyline',
            id: k.id,
            points: pts,
            closed: true,
            stroke: color,
            fill: 'none',
            width: 1.8,
          });
        } else if (k.conicType === 'parabola') {
          const p = k.focalLength ?? 1;
          const pts: Point2D[] = [];
          const tMax = Math.sqrt(Math.max(1, span * Math.abs(p)));
          for (let i = -40; i <= 40; i += 1) {
            const t = (i / 40) * tMax;
            const x = (t * t) / (2 * (p || 1));
            pts.push(rotatePt(x, t, cx, cy, rot));
          }
          shapes.push({
            kind: 'polyline',
            id: k.id,
            points: pts,
            closed: false,
            stroke: color,
            fill: 'none',
            width: 1.8,
          });
        } else if (k.conicType === 'hyperbola') {
          for (const sign of [1, -1] as const) {
            const pts: Point2D[] = [];
            for (let i = -30; i <= 30; i += 1) {
              const t = (i / 30) * 1.8;
              pts.push(rotatePt(sign * a * Math.cosh(t), b * Math.sinh(t), cx, cy, rot));
            }
            shapes.push({
              kind: 'polyline',
              id: `${k.id}-${sign > 0 ? 'pos' : 'neg'}`,
              points: pts,
              closed: false,
              stroke: color,
              fill: 'none',
              width: 1.8,
            });
          }
        } else if (k.coefficients) {
          const [A, B, C, D, E, F] = k.coefficients;
          const evalQ = (x: number, y: number) => A * x * x + B * x * y + C * y * y + D * x + E * y + F;
          const nx = 44;
          const ny = 44;
          const dxStep = (bounds.x[1] - bounds.x[0]) / nx;
          const dyStep = (bounds.y[1] - bounds.y[0]) / ny;
          let segIdx = 0;
          for (let ix = 0; ix < nx; ix += 1) {
            for (let iy = 0; iy < ny; iy += 1) {
              const x0 = bounds.x[0] + ix * dxStep;
              const x1 = x0 + dxStep;
              const y0 = bounds.y[0] + iy * dyStep;
              const y1 = y0 + dyStep;
              const v00 = evalQ(x0, y0);
              const v10 = evalQ(x1, y0);
              const v11 = evalQ(x1, y1);
              const v01 = evalQ(x0, y1);
              const crossings: Point2D[] = [];
              const interp = (p1: Point2D, p2: Point2D, va: number, vb: number) => {
                if ((va <= 0 && vb > 0) || (va >= 0 && vb < 0)) {
                  const t = va / (va - vb);
                  crossings.push([p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])]);
                }
              };
              interp([x0, y0], [x1, y0], v00, v10);
              interp([x1, y0], [x1, y1], v10, v11);
              interp([x1, y1], [x0, y1], v11, v01);
              interp([x0, y1], [x0, y0], v01, v00);
              if (crossings.length >= 2) {
                shapes.push({
                  kind: 'line',
                  id: `${k.id}-seg-${segIdx++}`,
                  from: crossings[0]!,
                  to: crossings[1]!,
                  stroke: color,
                  width: 1.6,
                });
              }
            }
          }
        }
        break;
      }

      case 'sphere': {
        const s = e as SphereEntity;
        if (Number.isFinite(s.radius) && s.radius > 0) {
          shapes.push({
            kind: 'polyline',
            id: s.id,
            points: sampleCirclePoints(s.center.x, s.center.y, s.radius),
            closed: true,
            stroke: color,
            fill: color,
            opacity: 0.06,
            width: 1.8,
          });
          const eqPts: Point2D[] = [];
          for (let i = 0; i <= 64; i += 1) {
            const t = (2 * Math.PI * i) / 64;
            eqPts.push([s.center.x + s.radius * Math.cos(t), s.center.y + s.radius * 0.3 * Math.sin(t)]);
          }
          shapes.push({
            kind: 'polyline',
            id: `${s.id}-equator`,
            points: eqPts,
            closed: true,
            stroke: color,
            dash: [4, 4],
            width: 1.2,
          });
        }
        break;
      }

      case 'plane': {
        const pl = e as PlaneEntity;
        const px = pl.point.x;
        const py = pl.point.y;
        const s = span * 0.14;
        shapes.push({
          kind: 'polyline',
          id: pl.id,
          points: [
            [px - s, py - s * 0.5],
            [px + s * 0.6, py - s * 0.5],
            [px + s, py + s * 0.5],
            [px - s * 0.6, py + s * 0.5],
          ],
          closed: true,
          stroke: color,
          fill: color,
          opacity: 0.08,
          width: 1.5,
        });
        labelPrims.push({
          kind: 'text',
          id: `${pl.id}-label`,
          at: [px, py],
          text: pl.id,
          fill: color,
          fontSize: 11,
          align: 'middle',
        });
        break;
      }

      case 'point': {
        const p = e as PointEntity;
        if (Number.isFinite(p.x) && Number.isFinite(p.y)) {
          pointPrims.push({
            kind: 'circle',
            id: p.id,
            center: [p.x, p.y],
            radiusPx: 4,
            fill: color,
            stroke: theme.slots.canvas,
            width: 1.5,
          });
          labelPrims.push({
            kind: 'text',
            id: `${p.id}-label`,
            at: [p.x, p.y],
            text: p.id,
            fill: theme.slots.ink,
            fontSize: 12,
            align: 'start',
            dx: 6,
            dy: -6,
          });
        }
        break;
      }

      default: {
        pointPrims.push({
          kind: 'circle',
          id: raw.id,
          center: [(idx - (entities.length - 1) / 2) * 1.5, 0],
          radiusPx: 6,
          fill: color,
          stroke: theme.slots.ink,
          width: 1.5,
        });
        labelPrims.push({
          kind: 'text',
          id: `${raw.id}-label`,
          at: [(idx - (entities.length - 1) / 2) * 1.5, 0],
          text: `${raw.id} (${raw.kind})`,
          fill: theme.slots.ink,
          fontSize: 11,
          align: 'middle',
          dy: -12,
        });
        break;
      }
    }
  }

  return deepFreeze({
    kind: 'layer',
    id: 'geometry',
    primitives: [...shapes, ...pointPrims, ...labelPrims],
  });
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
    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_SCENE, 'buildScene', 'Expected a canonical SceneIR, layer or entity.');
  }

  const theme = resolveTheme(options.theme ?? 'sgk-vietnam');
  const vpWidth = options.width ?? 640;
  const vpHeight = options.height ?? 400;

  let entityList: readonly BaseEntity<CoreEntityKind>[] | undefined;
  if (Array.isArray(input) && input.length > 0 && !isLayer(input[0])) {
    entityList = input as readonly BaseEntity<CoreEntityKind>[];
  } else if (!Array.isArray(input) && !isLayer(input) && input !== null && typeof input === 'object' && 'kind' in input && 'id' in input) {
    entityList = [input as BaseEntity<CoreEntityKind>];
  }

  const resolvedBounds =
    options.bounds ??
    (entityList
      ? equalizeAspectBounds(computeEntityBounds(entityList), vpWidth, vpHeight, 36)
      : { x: [-5, 5], y: [-5, 5] });

  const viewport = fitViewport(resolvedBounds, {
    width: options.width,
    height: options.height,
    grid: options.grid,
  });

  const layers: Layer[] = [];
  if (options.showAxes ?? true) {
    layers.push(axesLayer(viewport, theme));
  }

  if (isLayer(input)) {
    layers.push(input);
  } else if (Array.isArray(input)) {
    if (input.length > 0) {
      const first = input[0];
      if (isLayer(first)) {
        for (const l of input) {
          if (isLayer(l)) layers.push(l);
        }
      } else if (entityList) {
        layers.push(entitiesToLayer(entityList, viewport, theme));
      }
    }
  } else if (entityList) {
    layers.push(entitiesToLayer(entityList, viewport, theme));
  }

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

/** Domain alias for fluent geometry scene construction. */
export const createFigure = createSceneBuilder;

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

// ============================================================================
// Wave 3 IR Extensions: 3D Projection & Domain Layers
// ============================================================================

/** Create an immutable 3D-to-2D orthographic/perspective projector. */
export function createProjector3D(options: Projector3DOptions = {}): Projector3D {
  const op = 'createProjector3D';
  assertPlainObject(options, op);
  rejectUnknownKeys(options, ['yaw', 'pitch', 'zoom', 'distance', 'perspective', 'center'], op);
  const yaw = options.yaw !== undefined ? validateFinite(options.yaw, op, 'yaw') : Math.PI / 6;
  const pitch = options.pitch !== undefined ? validateFinite(options.pitch, op, 'pitch') : Math.PI / 8;
  const zoom = options.zoom !== undefined ? validateFinite(options.zoom, op, 'zoom') : 1;
  const distance = options.distance !== undefined ? validateFinite(options.distance, op, 'distance') : 10;
  if (zoom <= 0 || distance <= 0) {
    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, op, 'zoom and distance must be > 0.');
  }
  const center: Point3D = options.center
    ? [
        validateFinite(options.center[0], op, 'center[0]'),
        validateFinite(options.center[1], op, 'center[1]'),
        validateFinite(options.center[2], op, 'center[2]'),
      ]
    : [0, 0, 0];

  return deepFreeze({
    kind: 'projector-3d',
    yaw,
    pitch,
    zoom,
    distance,
    perspective: options.perspective ?? false,
    center,
  });
}

/** Project a 3D point or PointEntity into 2D coordinates using a Projector3D. */
export function project3D(
  point: Point3D | PointEntity,
  projector: Projector3D = createProjector3D(),
): Point2D {
  const op = 'project3D';
  let x: number;
  let y: number;
  let z: number;
  if (Array.isArray(point)) {
    x = validateFinite(point[0], op, 'x');
    y = validateFinite(point[1], op, 'y');
    z = validateFinite(point[2], op, 'z');
  } else {
    const p = point as PointEntity;
    x = validateFinite(p.x, op, 'x');
    y = validateFinite(p.y, op, 'y');
    z = validateFinite(p.z ?? 0, op, 'z');
  }

  const dx = x - projector.center[0];
  const dy = y - projector.center[1];
  const dz = z - projector.center[2];

  const cy = Math.cos(projector.yaw);
  const sy = Math.sin(projector.yaw);
  const cp = Math.cos(projector.pitch);
  const sp = Math.sin(projector.pitch);

  // Rotate around Y (yaw) then X (pitch)
  const x1 = dx * cy - dz * sy;
  const z1 = dx * sy + dz * cy;
  const y2 = dy * cp - z1 * sp;
  const z2 = dy * sp + z1 * cp;

  const scale = projector.perspective
    ? (projector.distance / Math.max(0.1, projector.distance - z2)) * projector.zoom
    : projector.zoom;

  return Object.freeze([x1 * scale, y2 * scale] as const);
}

/** Build a scene layer rendering geometric entities (points, lines, circles, triangles, etc.). */
export function shapeLayer(
  entities: readonly GeoEntity[],
  themeOrId: string | ThemeSpec = 'sgk-vietnam',
): Layer {
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = [];

  for (let i = 0; i < entities.length; i += 1) {
    const e = entities[i];
    if (!e) continue;
    const color = theme.slots.series[i % theme.slots.series.length] ?? theme.slots.primary;
    switch (e.kind) {
      case 'point':
        primitives.push({
          kind: 'circle',
          id: e.id,
          center: [e.x, e.y],
          radiusPx: 4,
          fill: color,
          stroke: theme.slots.ink,
          width: 1.5,
        });
        break;
      case 'line':
        primitives.push({
          kind: 'line',
          id: e.id,
          from: [e.p1.x, e.p1.y],
          to: [e.p2.x, e.p2.y],
          stroke: color,
          width: 1.8,
        });
        break;
      case 'circle':
        primitives.push({
          kind: 'circle',
          id: e.id,
          center: [e.center.x, e.center.y],
          radiusPx: e.radius * 24,
          stroke: color,
          width: 1.8,
        });
        break;
      case 'triangle': {
        const [A, B, C] = e.vertices;
        primitives.push({
          kind: 'polyline',
          id: e.id,
          points: [[A.x, A.y], [B.x, B.y], [C.x, C.y]],
          closed: true,
          stroke: color,
          width: 1.8,
        });
        break;
      }
      case 'vector': {
        const ox = e.origin?.x ?? 0;
        const oy = e.origin?.y ?? 0;
        primitives.push({
          kind: 'line',
          id: e.id,
          from: [ox, oy],
          to: [ox + e.dx, oy + e.dy],
          stroke: color,
          width: 2,
        });
        break;
      }
      default:
        break;
    }
  }

  return deepFreeze({ kind: 'layer', id: 'shapes', primitives });
}

export interface MarkSpec {
  readonly id?: string | undefined;
  readonly at: Point2D;
  readonly radiusPx?: number | undefined;
  readonly color?: string | undefined;
}

/** Build a scene layer for geometric markers (vertices, intersections, right-angle ticks). */
export function markLayer(
  marks: readonly (MarkSpec | PointEntity)[],
  themeOrId: string | ThemeSpec = 'sgk-vietnam',
): Layer {
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = marks.map((m, idx) => {
    if ('kind' in m && m.kind === 'point') {
      return {
        kind: 'circle',
        id: m.id,
        center: [m.x, m.y],
        radiusPx: 4,
        fill: theme.slots.accent,
        stroke: theme.slots.ink,
        width: 1.2,
      };
    }
    const spec = m as MarkSpec;
    return {
      kind: 'circle',
      id: spec.id ?? `mark-${idx}`,
      center: spec.at,
      radiusPx: spec.radiusPx ?? 4,
      fill: spec.color ?? theme.slots.accent,
      stroke: theme.slots.ink,
      width: 1.2,
    };
  });
  return deepFreeze({ kind: 'layer', id: 'marks', primitives });
}

export interface LabelSpec {
  readonly id?: string | undefined;
  readonly at: Point2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly dx?: number | undefined;
  readonly dy?: number | undefined;
}

/** Build a scene layer for text and LaTeX annotations. */
export function labelLayer(
  labels: readonly LabelSpec[],
  themeOrId: string | ThemeSpec = 'sgk-vietnam',
): Layer {
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = labels.map((l, idx) => ({
    kind: 'text',
    id: l.id ?? `label-${idx}`,
    at: l.at,
    text: l.text,
    latex: l.latex,
    fill: theme.slots.ink,
    fontSize: 12,
    align: 'middle',
    dx: l.dx ?? 0,
    dy: l.dy ?? -10,
  }));
  return deepFreeze({ kind: 'layer', id: 'labels', primitives });
}

