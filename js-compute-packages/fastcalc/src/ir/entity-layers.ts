/** Layer builders for fastcalc entities: curves are sampled from the entity evaluators. */
import type { BaseEntity, Bounds, CoreEntityKind, Layer, Point2D, ScenePrimitive, ThemeSpec } from '../types/index.js';
import type {
  ConicEntity,
  FunctionEntity,
  ImplicitEntity,
  ParametricEntity,
  PiecewiseEntity,
  PolarEntity,
  PolylineEntity,
  SplineEntity,
} from '../core/factories.js';
import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';

type Entity = BaseEntity<CoreEntityKind>;
/** Connected runs of finite points; a gap marks a pole or an undefined interval. */
type Runs = Point2D[][];

const SAMPLES = 320;
const GRID = 96;
const DEFAULT_SPAN: readonly [number, number] = [-5, 5];

function sample(range: readonly [number, number], at: (t: number) => Point2D): Runs {
  const runs: Runs = [[]];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const [x, y] = at(range[0] + ((range[1] - range[0]) * i) / SAMPLES);
    if (Number.isFinite(x) && Number.isFinite(y)) runs[runs.length - 1]!.push([x, y]);
    else if (runs[runs.length - 1]!.length > 0) runs.push([]);
  }
  return runs.filter((run) => run.length > 0);
}

/** Join contour segments that share an end point into continuous runs. */
function chain(segments: Runs): Runs {
  const key = ([x, y]: Point2D): string => `${x.toFixed(9)},${y.toFixed(9)}`;
  const ends = new Map<string, number[]>();
  segments.forEach((segment, index) => {
    for (const point of segment) ends.set(key(point), [...(ends.get(key(point)) ?? []), index]);
  });
  const used = new Set<number>();
  const extend = (run: Point2D[]): void => {
    for (;;) {
      const tail = key(run[run.length - 1]!);
      const next = ends.get(tail)?.find((index) => !used.has(index));
      if (next === undefined) return;
      used.add(next);
      const [a, b] = segments[next]! as [Point2D, Point2D];
      run.push(key(a) === tail ? b : a);
    }
  };
  const runs: Runs = [];
  segments.forEach((segment, index) => {
    if (used.has(index)) return;
    used.add(index);
    const run = [...segment];
    extend(run);
    run.reverse();
    extend(run);
    runs.push(run);
  });
  return runs;
}

/** Split a run at the horizontal edges, ending each piece exactly on the edge. */
function clip(run: readonly Point2D[], [low, high]: readonly [number, number]): Runs {
  const parts: Runs = [[]];
  const inside = (y: number): boolean => y >= low && y <= high;
  const crossing = (a: Point2D, b: Point2D, edge: number): Point2D => [a[0] + ((edge - a[1]) / (b[1] - a[1])) * (b[0] - a[0]), edge];
  run.forEach((point, i) => {
    const before = run[i - 1];
    if (before && inside(before[1]) !== inside(point[1])) {
      const edge = before[1] > high || point[1] > high ? high : low;
      parts[parts.length - 1]!.push(crossing(before, point, edge));
      if (!inside(point[1])) parts.push([]);
    }
    if (inside(point[1])) parts[parts.length - 1]!.push(point);
  });
  return parts.filter((part) => part.length > 1);
}

/** Zero set of f(x, y) by marching squares; returns independent segments. */
function contour(f: (x: number, y: number) => number, bounds: Bounds): Runs {
  const [x0, x1] = bounds.x;
  const [y0, y1] = bounds.y;
  const dx = (x1 - x0) / GRID;
  const dy = (y1 - y0) / GRID;
  const segments: Runs = [];
  for (let i = 0; i < GRID; i += 1) {
    for (let j = 0; j < GRID; j += 1) {
      const corners: Point2D[] = [
        [x0 + i * dx, y0 + j * dy],
        [x0 + (i + 1) * dx, y0 + j * dy],
        [x0 + (i + 1) * dx, y0 + (j + 1) * dy],
        [x0 + i * dx, y0 + (j + 1) * dy],
      ];
      const values = corners.map(([x, y]) => f(x, y));
      if (!values.every(Number.isFinite)) continue;
      const crossings: Point2D[] = [];
      for (let k = 0; k < 4; k += 1) {
        const a = values[k]!;
        const b = values[(k + 1) % 4]!;
        if (a >= 0 === b >= 0) continue;
        const t = a / (a - b);
        const p = corners[k]!;
        const q = corners[(k + 1) % 4]!;
        crossings.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
      for (let k = 0; k + 1 < crossings.length; k += 2) segments.push([crossings[k]!, crossings[k + 1]!]);
    }
  }
  return chain(segments);
}

function conicBounds(conic: ConicEntity): Bounds {
  const [cx, cy] = conic.center ?? [0, 0];
  const size = conic.conicType === 'circle' ? (conic.radius ?? 1) : conic.conicType === 'ellipse' ? Math.max(conic.a ?? 2, conic.b ?? 1) : 0;
  const half = size > 0 ? size * 1.3 : 8;
  return { x: [cx - half, cx + half], y: [cy - half, cy + half] };
}

function assertDrawable(entity: Entity): void {
  const data = entity as { evaluate?: unknown; points?: unknown };
  if (entity.kind === 'polyline' ? Array.isArray(data.points) : typeof data.evaluate === 'function') return;
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.WRONG_KIND,
    'buildScene',
    `Entity "${entity.id}" of kind "${String(entity.kind)}" has nothing to draw.`,
  );
}

function runsOf(entity: Entity, bounds?: Bounds): Runs {
  assertDrawable(entity);
  switch (entity.kind) {
    case 'function': {
      const fn = entity as FunctionEntity;
      return sample(bounds?.x ?? fn.domain ?? DEFAULT_SPAN, (x) => [x, fn.evaluate(x)]);
    }
    case 'piecewise': {
      const fn = entity as PiecewiseEntity;
      const ranges = fn.branches.flatMap((branch) => (branch.range ? [...branch.range] : []));
      const span: readonly [number, number] = ranges.length > 0 ? [Math.min(...ranges), Math.max(...ranges)] : DEFAULT_SPAN;
      return sample(bounds?.x ?? span, (x) => [x, fn.evaluate(x)]);
    }
    case 'parametric': {
      const curve = entity as ParametricEntity;
      return sample(curve.tRange, (t) => curve.evaluate(t));
    }
    case 'polar': {
      const curve = entity as PolarEntity;
      return sample(curve.thetaRange, (theta) => curve.evaluate(theta));
    }
    case 'spline':
      return sample([0, 1], (t) => (entity as SplineEntity).evaluate(t));
    case 'polyline': {
      const line = entity as PolylineEntity;
      return [line.closed ? [...line.points, line.points[0]!] : [...line.points]];
    }
    case 'implicit': {
      const curve = entity as ImplicitEntity;
      return contour((x, y) => curve.evaluate(x, y), bounds ?? curve.bounds);
    }
    case 'conic': {
      const conic = entity as ConicEntity;
      return contour(conic.evaluate, bounds ?? conicBounds(conic));
    }
    default:
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.WRONG_KIND,
        'buildScene',
        `Cannot draw entity of kind "${String(entity.kind)}".`,
      );
  }
}

function padded(min: number, max: number): [number, number] {
  const span = max - min || 2;
  return [min - span * 0.08, max + span * 0.08];
}

/** Fit bounds to the curves, ignoring the far tails near a pole. */
export function entityBounds(entities: readonly Entity[]): Bounds {
  const xs: number[] = [];
  const ys: number[] = [];
  for (const entity of entities) {
    for (const run of runsOf(entity)) {
      for (const [x, y] of run) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  if (xs.length === 0) return { x: DEFAULT_SPAN, y: DEFAULT_SPAN };
  ys.sort((a, b) => a - b);
  let low = ys[0]!;
  let high = ys[ys.length - 1]!;
  const lowCore = ys[Math.floor(ys.length * 0.05)]!;
  const highCore = ys[Math.floor((ys.length - 1) * 0.95)]!;
  const core = highCore - lowCore || 2;
  if (high - low > core * 4) {
    low = Math.max(low, lowCore - core);
    high = Math.min(high, highCore + core);
  }
  return { x: padded(Math.min(...xs), Math.max(...xs)), y: padded(low, high) };
}

/** One layer per entity, clipped to the vertical bounds. */
export function entityLayers(entities: readonly Entity[], bounds: Bounds, theme: ThemeSpec): Layer[] {
  return entities.map((entity, index) => {
    const stroke = theme.slots.series[index % theme.slots.series.length] ?? theme.slots.primary;
    const primitives: ScenePrimitive[] = [];
    for (const run of runsOf(entity, bounds)) {
      for (const part of clip(run, bounds.y)) {
        primitives.push({ kind: 'polyline', id: `${entity.id}-${primitives.length}`, points: part, stroke, width: 2 });
      }
    }
    return deepFreeze({ kind: 'layer', id: `entity-${index}-${entity.id}`, primitives });
  });
}
