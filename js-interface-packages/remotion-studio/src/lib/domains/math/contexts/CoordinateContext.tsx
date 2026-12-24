import React, {createContext, useContext} from 'react';
import {
  AsymptotesInput,
  getParametricRange,
  getScalarFnDomain,
  normalizeParametricFn,
  normalizePoint2D,
  normalizeScalarFn,
  normalizeVerticalAsymptotes,
  ParametricFnInput,
  Point2DInput,
  ScalarFnInput,
} from './fastcalcTypes';

export interface CoordinateContextValue {
  xDomain: [number, number];
  yDomain: [number, number];
  viewBoxWidth: number;
  viewBoxHeight: number;
  aspectRatio: 'auto' | 'equal';
  plotClipId?: string;
  plotBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
  };
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
}

export type MathBoundTarget =
  | ScalarFnInput
  | Point2DInput
  | {
      readonly fn: ScalarFnInput;
      readonly fromX?: number | undefined;
      readonly toX?: number | undefined;
      readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;
    }
  | {
      readonly parametric: ParametricFnInput;
      readonly tDomain?: readonly [number, number] | undefined;
    }
  | {readonly vertices: ReadonlyArray<Point2DInput>}
  | {readonly points: ReadonlyArray<Point2DInput>};

export interface ComputeMathDomainsOptions {
  readonly xDomain?: readonly [number, number] | undefined;
  readonly samples?: number | undefined;
  readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;
  readonly asymptoteExclusion?: number | undefined;
  readonly maxAbsY?: number | undefined;
  readonly paddingRatio?: number | undefined;
  readonly includeOrigin?: boolean | undefined;
}

function isScalarFnLike(t: unknown): t is ScalarFnInput {
  return (
    typeof t === 'function' ||
    (typeof t === 'object' &&
      t !== null &&
      typeof (t as {evaluate?: unknown}).evaluate === 'function' &&
      !('parametric' in t))
  );
}

function isPoint2DLike(t: unknown): t is Point2DInput {
  if (Array.isArray(t) && t.length >= 2 && typeof t[0] === 'number' && typeof t[1] === 'number') {
    return true;
  }
  return (
    typeof t === 'object' &&
    t !== null &&
    typeof (t as {x?: unknown}).x === 'number' &&
    typeof (t as {y?: unknown}).y === 'number'
  );
}

/**
 * Compute deterministic `[xDomain, yDomain]` bounds for functions, parametric curves,
 * points, feasible region vertices, or ODE trajectories while filtering asymptote spikes.
 */
export function computeMathDomains(
  targets: MathBoundTarget | ReadonlyArray<MathBoundTarget>,
  options: ComputeMathDomainsOptions = {}
): {xDomain: [number, number]; yDomain: [number, number]} {
  const list: ReadonlyArray<MathBoundTarget> =
    Array.isArray(targets) && !isPoint2DLike(targets)
      ? (targets as ReadonlyArray<MathBoundTarget>)
      : [targets as MathBoundTarget];

  const samples = Math.max(16, options.samples ?? 120);
  const maxAbsY = options.maxAbsY ?? 50;
  const paddingRatio = options.paddingRatio ?? 0.12;
  const globalAsymptotes = normalizeVerticalAsymptotes(options.asymptotes) ?? [];

  const xs: number[] = [];
  const ys: number[] = [];
  const allYs: number[] = [];

  if (options.includeOrigin) {
    xs.push(0);
    ys.push(0);
  }

  let inferredMinX = options.xDomain ? options.xDomain[0] : Infinity;
  let inferredMaxX = options.xDomain ? options.xDomain[1] : -Infinity;

  // First pass: gather explicit x bounds from points, vertices, fn.domain
  for (const item of list) {
    if (isPoint2DLike(item)) {
      const [px, py] = normalizePoint2D(item);
      if (Number.isFinite(px) && Number.isFinite(py)) {
        xs.push(px);
        ys.push(py);
        inferredMinX = Math.min(inferredMinX, px);
        inferredMaxX = Math.max(inferredMaxX, px);
      }
    } else if (typeof item === 'object' && item !== null && 'vertices' in item) {
      for (const v of item.vertices) {
        const [px, py] = normalizePoint2D(v);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          ys.push(py);
          inferredMinX = Math.min(inferredMinX, px);
          inferredMaxX = Math.max(inferredMaxX, px);
        }
      }
    } else if (typeof item === 'object' && item !== null && 'points' in item) {
      for (const p of item.points) {
        const [px, py] = normalizePoint2D(p);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          ys.push(py);
          inferredMinX = Math.min(inferredMinX, px);
          inferredMaxX = Math.max(inferredMaxX, px);
        }
      }
    } else if (typeof item === 'object' && item !== null && 'fn' in item) {
      const d = getScalarFnDomain(item.fn);
      const a = item.fromX ?? d?.[0];
      const b = item.toX ?? d?.[1];
      if (a !== undefined && Number.isFinite(a)) inferredMinX = Math.min(inferredMinX, a);
      if (b !== undefined && Number.isFinite(b)) inferredMaxX = Math.max(inferredMaxX, b);
    } else if (isScalarFnLike(item)) {
      const d = getScalarFnDomain(item);
      if (d && Number.isFinite(d[0]) && Number.isFinite(d[1])) {
        inferredMinX = Math.min(inferredMinX, d[0]);
        inferredMaxX = Math.max(inferredMaxX, d[1]);
      }
    }
  }

  const baseMinX = options.xDomain
    ? options.xDomain[0]
    : Number.isFinite(inferredMinX)
      ? inferredMinX
      : -5;
  const baseMaxX = options.xDomain
    ? options.xDomain[1]
    : Number.isFinite(inferredMaxX)
      ? inferredMaxX
      : 5;
  const safeSpanX = Math.max(1e-6, baseMaxX - baseMinX);
  const excl = options.asymptoteExclusion ?? safeSpanX * 0.03;

  // Second pass: sample scalar functions & parametric curves
  for (const item of list) {
    if (typeof item === 'object' && item !== null && 'parametric' in item) {
      const pFn = normalizeParametricFn(item.parametric);
      const range = item.tDomain ?? getParametricRange(item.parametric) ?? [0, 1];
      const [t0, t1] = range;
      for (let i = 0; i <= samples; i++) {
        const t = t0 + ((t1 - t0) * i) / samples;
        const [px, py] = pFn(t);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          allYs.push(py);
          if (Math.abs(py) <= maxAbsY) ys.push(py);
        }
      }
    } else if (isScalarFnLike(item) || (typeof item === 'object' && item !== null && 'fn' in item)) {
      const targetFn = isScalarFnLike(item) ? item : item.fn;
      const fn = normalizeScalarFn(targetFn);
      const d = getScalarFnDomain(targetFn);
      const fromX =
        !isScalarFnLike(item) && item.fromX !== undefined
          ? item.fromX
          : options.xDomain
            ? options.xDomain[0]
            : d?.[0] ?? baseMinX;
      const toX =
        !isScalarFnLike(item) && item.toX !== undefined
          ? item.toX
          : options.xDomain
            ? options.xDomain[1]
            : d?.[1] ?? baseMaxX;
      const itemAsym =
        !isScalarFnLike(item) && item.asymptotes
          ? normalizeVerticalAsymptotes(item.asymptotes) ?? []
          : globalAsymptotes;

      xs.push(fromX, toX);
      for (let i = 0; i <= samples; i++) {
        const x = fromX + ((toX - fromX) * i) / samples;
        if (itemAsym.some((a) => Math.abs(x - a) < excl)) {
          continue;
        }
        const y = fn(x);
        if (Number.isFinite(y)) {
          allYs.push(y);
          if (Math.abs(y) <= maxAbsY) {
            ys.push(y);
          }
        }
      }
    }
  }

  const finalYs = ys.length > 0 ? ys : allYs;
  const xMinRaw = xs.length > 0 ? Math.min(...xs) : baseMinX;
  const xMaxRaw = xs.length > 0 ? Math.max(...xs) : baseMaxX;
  const yMinRaw = finalYs.length > 0 ? Math.min(...finalYs) : -5;
  const yMaxRaw = finalYs.length > 0 ? Math.max(...finalYs) : 5;

  const padRange = (minV: number, maxV: number): [number, number] => {
    if (minV === maxV) {
      return [minV - 1, maxV + 1];
    }
    const pad = (maxV - minV) * paddingRatio;
    return [minV - pad, maxV + pad];
  };

  const xDomain: [number, number] = options.xDomain
    ? [options.xDomain[0], options.xDomain[1]]
    : padRange(xMinRaw, xMaxRaw);
  const yDomain: [number, number] = padRange(yMinRaw, yMaxRaw);

  return {xDomain, yDomain};
}

export const CoordinateContext = createContext<CoordinateContextValue | null>(null);

export const useCoordinateSystem = (): CoordinateContextValue => {
  const ctx = useContext(CoordinateContext);
  if (!ctx) {
    throw new Error('useCoordinateSystem must be used inside <CalcCoordinatePlane>.');
  }
  return ctx;
};
