var e=`import React, {createContext, useContext} from 'react';\r
import {\r
  AsymptotesInput,\r
  getParametricRange,\r
  getScalarFnDomain,\r
  normalizeParametricFn,\r
  normalizePoint2D,\r
  normalizeScalarFn,\r
  normalizeVerticalAsymptotes,\r
  ParametricFnInput,\r
  Point2DInput,\r
  ScalarFnInput,\r
} from './fastcalcTypes';\r
\r
export interface CoordinateContextValue {\r
  xDomain: [number, number];\r
  yDomain: [number, number];\r
  viewBoxWidth: number;\r
  viewBoxHeight: number;\r
  aspectRatio: 'auto' | 'equal';\r
  plotClipId?: string;\r
  plotBounds: {\r
    left: number;\r
    right: number;\r
    top: number;\r
    bottom: number;\r
  };\r
  toSvgX: (x: number) => number;\r
  toSvgY: (y: number) => number;\r
}\r
\r
export type MathBoundTarget =\r
  | ScalarFnInput\r
  | Point2DInput\r
  | {\r
      readonly fn: ScalarFnInput;\r
      readonly fromX?: number | undefined;\r
      readonly toX?: number | undefined;\r
      readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;\r
    }\r
  | {\r
      readonly parametric: ParametricFnInput;\r
      readonly tDomain?: readonly [number, number] | undefined;\r
    }\r
  | {readonly vertices: ReadonlyArray<Point2DInput>}\r
  | {readonly points: ReadonlyArray<Point2DInput>};\r
\r
export interface ComputeMathDomainsOptions {\r
  readonly xDomain?: readonly [number, number] | undefined;\r
  readonly samples?: number | undefined;\r
  readonly asymptotes?: readonly number[] | AsymptotesInput | undefined;\r
  readonly asymptoteExclusion?: number | undefined;\r
  readonly maxAbsY?: number | undefined;\r
  readonly paddingRatio?: number | undefined;\r
  readonly includeOrigin?: boolean | undefined;\r
}\r
\r
function isScalarFnLike(t: unknown): t is ScalarFnInput {\r
  return (\r
    typeof t === 'function' ||\r
    (typeof t === 'object' &&\r
      t !== null &&\r
      typeof (t as {evaluate?: unknown}).evaluate === 'function' &&\r
      !('parametric' in t))\r
  );\r
}\r
\r
function isPoint2DLike(t: unknown): t is Point2DInput {\r
  if (Array.isArray(t) && t.length >= 2 && typeof t[0] === 'number' && typeof t[1] === 'number') {\r
    return true;\r
  }\r
  return (\r
    typeof t === 'object' &&\r
    t !== null &&\r
    typeof (t as {x?: unknown}).x === 'number' &&\r
    typeof (t as {y?: unknown}).y === 'number'\r
  );\r
}\r
\r
/**\r
 * Compute deterministic \`[xDomain, yDomain]\` bounds for functions, parametric curves,\r
 * points, feasible region vertices, or ODE trajectories while filtering asymptote spikes.\r
 */\r
export function computeMathDomains(\r
  targets: MathBoundTarget | ReadonlyArray<MathBoundTarget>,\r
  options: ComputeMathDomainsOptions = {}\r
): {xDomain: [number, number]; yDomain: [number, number]} {\r
  const list: ReadonlyArray<MathBoundTarget> =\r
    Array.isArray(targets) && !isPoint2DLike(targets)\r
      ? (targets as ReadonlyArray<MathBoundTarget>)\r
      : [targets as MathBoundTarget];\r
\r
  const samples = Math.max(16, options.samples ?? 120);\r
  const maxAbsY = options.maxAbsY ?? 50;\r
  const paddingRatio = options.paddingRatio ?? 0.12;\r
  const globalAsymptotes = normalizeVerticalAsymptotes(options.asymptotes) ?? [];\r
\r
  const xs: number[] = [];\r
  const ys: number[] = [];\r
  const allYs: number[] = [];\r
\r
  if (options.includeOrigin) {\r
    xs.push(0);\r
    ys.push(0);\r
  }\r
\r
  let inferredMinX = options.xDomain ? options.xDomain[0] : Infinity;\r
  let inferredMaxX = options.xDomain ? options.xDomain[1] : -Infinity;\r
\r
  // First pass: gather explicit x bounds from points, vertices, fn.domain\r
  for (const item of list) {\r
    if (isPoint2DLike(item)) {\r
      const [px, py] = normalizePoint2D(item);\r
      if (Number.isFinite(px) && Number.isFinite(py)) {\r
        xs.push(px);\r
        ys.push(py);\r
        inferredMinX = Math.min(inferredMinX, px);\r
        inferredMaxX = Math.max(inferredMaxX, px);\r
      }\r
    } else if (typeof item === 'object' && item !== null && 'vertices' in item) {\r
      for (const v of item.vertices) {\r
        const [px, py] = normalizePoint2D(v);\r
        if (Number.isFinite(px) && Number.isFinite(py)) {\r
          xs.push(px);\r
          ys.push(py);\r
          inferredMinX = Math.min(inferredMinX, px);\r
          inferredMaxX = Math.max(inferredMaxX, px);\r
        }\r
      }\r
    } else if (typeof item === 'object' && item !== null && 'points' in item) {\r
      for (const p of item.points) {\r
        const [px, py] = normalizePoint2D(p);\r
        if (Number.isFinite(px) && Number.isFinite(py)) {\r
          xs.push(px);\r
          ys.push(py);\r
          inferredMinX = Math.min(inferredMinX, px);\r
          inferredMaxX = Math.max(inferredMaxX, px);\r
        }\r
      }\r
    } else if (typeof item === 'object' && item !== null && 'fn' in item) {\r
      const d = getScalarFnDomain(item.fn);\r
      const a = item.fromX ?? d?.[0];\r
      const b = item.toX ?? d?.[1];\r
      if (a !== undefined && Number.isFinite(a)) inferredMinX = Math.min(inferredMinX, a);\r
      if (b !== undefined && Number.isFinite(b)) inferredMaxX = Math.max(inferredMaxX, b);\r
    } else if (isScalarFnLike(item)) {\r
      const d = getScalarFnDomain(item);\r
      if (d && Number.isFinite(d[0]) && Number.isFinite(d[1])) {\r
        inferredMinX = Math.min(inferredMinX, d[0]);\r
        inferredMaxX = Math.max(inferredMaxX, d[1]);\r
      }\r
    }\r
  }\r
\r
  const baseMinX = options.xDomain\r
    ? options.xDomain[0]\r
    : Number.isFinite(inferredMinX)\r
      ? inferredMinX\r
      : -5;\r
  const baseMaxX = options.xDomain\r
    ? options.xDomain[1]\r
    : Number.isFinite(inferredMaxX)\r
      ? inferredMaxX\r
      : 5;\r
  const safeSpanX = Math.max(1e-6, baseMaxX - baseMinX);\r
  const excl = options.asymptoteExclusion ?? safeSpanX * 0.03;\r
\r
  // Second pass: sample scalar functions & parametric curves\r
  for (const item of list) {\r
    if (typeof item === 'object' && item !== null && 'parametric' in item) {\r
      const pFn = normalizeParametricFn(item.parametric);\r
      const range = item.tDomain ?? getParametricRange(item.parametric) ?? [0, 1];\r
      const [t0, t1] = range;\r
      for (let i = 0; i <= samples; i++) {\r
        const t = t0 + ((t1 - t0) * i) / samples;\r
        const [px, py] = pFn(t);\r
        if (Number.isFinite(px) && Number.isFinite(py)) {\r
          xs.push(px);\r
          allYs.push(py);\r
          if (Math.abs(py) <= maxAbsY) ys.push(py);\r
        }\r
      }\r
    } else if (isScalarFnLike(item) || (typeof item === 'object' && item !== null && 'fn' in item)) {\r
      const targetFn = isScalarFnLike(item) ? item : item.fn;\r
      const fn = normalizeScalarFn(targetFn);\r
      const d = getScalarFnDomain(targetFn);\r
      const fromX =\r
        !isScalarFnLike(item) && item.fromX !== undefined\r
          ? item.fromX\r
          : options.xDomain\r
            ? options.xDomain[0]\r
            : d?.[0] ?? baseMinX;\r
      const toX =\r
        !isScalarFnLike(item) && item.toX !== undefined\r
          ? item.toX\r
          : options.xDomain\r
            ? options.xDomain[1]\r
            : d?.[1] ?? baseMaxX;\r
      const itemAsym =\r
        !isScalarFnLike(item) && item.asymptotes\r
          ? normalizeVerticalAsymptotes(item.asymptotes) ?? []\r
          : globalAsymptotes;\r
\r
      xs.push(fromX, toX);\r
      for (let i = 0; i <= samples; i++) {\r
        const x = fromX + ((toX - fromX) * i) / samples;\r
        if (itemAsym.some((a) => Math.abs(x - a) < excl)) {\r
          continue;\r
        }\r
        const y = fn(x);\r
        if (Number.isFinite(y)) {\r
          allYs.push(y);\r
          if (Math.abs(y) <= maxAbsY) {\r
            ys.push(y);\r
          }\r
        }\r
      }\r
    }\r
  }\r
\r
  const finalYs = ys.length > 0 ? ys : allYs;\r
  const xMinRaw = xs.length > 0 ? Math.min(...xs) : baseMinX;\r
  const xMaxRaw = xs.length > 0 ? Math.max(...xs) : baseMaxX;\r
  const yMinRaw = finalYs.length > 0 ? Math.min(...finalYs) : -5;\r
  const yMaxRaw = finalYs.length > 0 ? Math.max(...finalYs) : 5;\r
\r
  const padRange = (minV: number, maxV: number): [number, number] => {\r
    if (minV === maxV) {\r
      return [minV - 1, maxV + 1];\r
    }\r
    const pad = (maxV - minV) * paddingRatio;\r
    return [minV - pad, maxV + pad];\r
  };\r
\r
  const xDomain: [number, number] = options.xDomain\r
    ? [options.xDomain[0], options.xDomain[1]]\r
    : padRange(xMinRaw, xMaxRaw);\r
  const yDomain: [number, number] = padRange(yMinRaw, yMaxRaw);\r
\r
  return {xDomain, yDomain};\r
}\r
\r
export const CoordinateContext = createContext<CoordinateContextValue | null>(null);\r
\r
export const useCoordinateSystem = (): CoordinateContextValue => {\r
  const ctx = useContext(CoordinateContext);\r
  if (!ctx) {\r
    throw new Error('useCoordinateSystem must be used inside <CoordinatePlane>.');\r
  }\r
  return ctx;\r
};\r
`;export{e as default};