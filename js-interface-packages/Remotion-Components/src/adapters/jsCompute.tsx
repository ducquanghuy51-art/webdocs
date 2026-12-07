import React from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import type {
  AsymptoteLineProps,
  FlowEdgeData,
  GeoBoundableInput,
  GraphAlgorithmStep,
  GraphEdgeData,
  GraphNodeData,
  IntervalSetInput,
  NumberInterval,
  NumberLineTick,
  ProbabilityNode,
  SequencePoint,
  SignIntervalValue,
  SignMark,
  SignTableRow,
  VariationColumnNode,
  VariationInterval as UiVariationInterval,
  VariationYPosition,
} from '@lib/math';
import type {
  BoxPlotGroup,
  ConfidenceIntervalItem,
  ContingencyTableViewProps,
  HypothesisTestStageProps,
  ScatterPoint,
  StatSummaryMetricItem,
} from '@lib/charts';
import type {
  AsymptotesResult,
  FourierSeriesResult,
  InfiniteSeriesResult,
  LinearFeasibleRegionResult,
  OdeResult,
  Table,
  VariationModel,
  VariationTableResult,
} from 'fastcalc';
import {
  statOutliers,
  statSummary,
  statRegression,
  type BivariateDataset,
  type RawDataset,
} from 'faststats';
import type {Point2D, SceneIR, ScenePrimitive, Viewport} from 'fastgeo/types';

function formatVariationScalar(raw: string): string {
  if (raw === '-inf' || raw === '-Infinity' || raw === '-∞') return '-\\infty';
  if (raw === '+inf' || raw === 'inf' || raw === 'Infinity' || raw === '+∞' || raw === '∞') {
    return '+\\infty';
  }
  return raw;
}

function inferPositionFromTrends(
  idx: number,
  trends: ReadonlyArray<'increasing' | 'decreasing' | 'constant' | 'undefined'>,
  rawVal: string
): VariationYPosition {
  if (rawVal === '+inf' || rawVal === 'Infinity' || rawVal === '+∞' || rawVal === '∞') {
    return 'top';
  }
  if (rawVal === '-inf' || rawVal === '-Infinity' || rawVal === '-∞') {
    return 'bottom';
  }
  const prev = idx > 0 ? trends[idx - 1] : undefined;
  const next = idx < trends.length ? trends[idx] : undefined;
  if (prev === 'increasing' && next === 'decreasing') return 'top';
  if (prev === 'decreasing' && next === 'increasing') return 'bottom';
  if (prev === 'increasing' || next === 'decreasing') return 'top';
  if (prev === 'decreasing' || next === 'increasing') return 'bottom';
  return 'middle';
}

/**
 * Convert a `fastcalc` `VariationTableResult` or `VariationModel` (`buildVariationModel`)
 * into `@lib/math` `<VariationTable />` props.
 */
export function fromFastCalcVariation(vtOrModel: VariationTableResult | VariationModel): {
  nodes: VariationColumnNode[];
  intervals: UiVariationInterval[];
} {
  if ('columns' in vtOrModel && vtOrModel.kind === 'variation-model') {
    const nodes: VariationColumnNode[] = vtOrModel.columns.map((col, idx) => ({
      x: formatVariationScalar(col.x),
      derivativeMark: col.doubleBar
        ? 'double-bar'
        : col.kind === 'boundary'
          ? 'none'
          : '0',
      yValue: formatVariationScalar(col.y),
      yPosition: inferPositionFromTrends(idx, vtOrModel.trends, col.y),
      ...(col.leftLimit !== undefined
        ? {
            yLeft: formatVariationScalar(col.leftLimit),
            yLeftPosition: inferPositionFromTrends(idx, vtOrModel.trends, col.leftLimit),
          }
        : {}),
      ...(col.rightLimit !== undefined
        ? {
            yRight: formatVariationScalar(col.rightLimit),
            yRightPosition: inferPositionFromTrends(idx, vtOrModel.trends, col.rightLimit),
          }
        : {}),
      yDoubleBar: col.doubleBar,
    }));

    const intervals: UiVariationInterval[] = vtOrModel.trends.map((tr, i) => {
      const signRaw = vtOrModel.derivativeSigns[i] ?? '';
      return {
        sign: signRaw === '+' ? '+' : signRaw === '-' ? '-' : 'none',
        trend: tr === 'increasing' ? 'up' : tr === 'decreasing' ? 'down' : 'flat',
        shadeForbidden: tr === 'undefined',
      };
    });

    return {nodes, intervals};
  }

  const vt = vtOrModel as VariationTableResult;
  const fmt = (n: number): string => {
    const rounded = Number(n.toFixed(3));
    return Object.is(rounded, -0) ? '0' : String(rounded);
  };

  const yVals = vt.points.map((p) => p.y).filter((y): y is number => y !== null && Number.isFinite(y));
  const yMin = yVals.length > 0 ? Math.min(...yVals) : 0;
  const yMax = yVals.length > 0 ? Math.max(...yVals) : 0;
  const posOf = (y: number | null): VariationYPosition => {
    if (y === null || !Number.isFinite(y) || yMax === yMin) return 'middle';
    const ratio = (y - yMin) / (yMax - yMin);
    if (ratio >= 0.66) return 'top';
    if (ratio <= 0.34) return 'bottom';
    return 'middle';
  };

  const nodes: VariationColumnNode[] = vt.points.map((pt, idx) => {
    const isBoundary = idx === 0 || idx === vt.points.length - 1;
    return {
      x: fmt(pt.x),
      derivativeMark: isBoundary ? 'none' : pt.kind === 'discontinuity' ? 'double-bar' : '0',
      yValue: pt.y !== null ? fmt(pt.y) : '\\text{undef}',
      yPosition: posOf(pt.y),
      yDoubleBar: pt.kind === 'discontinuity',
    };
  });

  const intervals: UiVariationInterval[] = vt.intervals.map((iv) => ({
    sign: iv.derivativeSign === '+' ? '+' : iv.derivativeSign === '-' ? '-' : 'none',
    trend: iv.trend === 'increasing' ? 'up' : iv.trend === 'decreasing' ? 'down' : 'flat',
  }));

  return {nodes, intervals};
}

/**
 * Extract vertical asymptote x-coordinates from `fastcalc` `computeAsymptotes`.
 */
export function fromFastCalcAsymptotes(asym: AsymptotesResult): number[] {
  return [...asym.vertical];
}

/**
 * Convert `fastcalc` `AsymptotesResult` (vertical, horizontal, oblique) into `<AsymptoteLine />` props.
 */
export function fromFastCalcAsymptoteLines(asym: AsymptotesResult): AsymptoteLineProps[] {
  const lines: AsymptoteLineProps[] = [];
  for (const x of asym.vertical) {
    lines.push({type: 'vertical', value: x, label: `x = ${Number(x.toFixed(2))}`});
  }
  for (const y of asym.horizontal) {
    lines.push({type: 'horizontal', value: y, label: `y = ${Number(y.toFixed(2))}`});
  }
  for (const ob of asym.oblique) {
    lines.push({type: 'oblique', slope: ob.slope, intercept: ob.intercept});
  }
  return lines;
}

/**
 * Convert a `fastcalc` `IntervalSetEntity` (`computeDomain`, `solveInequality`, `createIntervalSet`)
 * into `@lib/math` `<NumberLine />` props.
 */
export function fromFastCalcDomain(
  intervalSet:
    | IntervalSetInput
    | {readonly intervals: ReadonlyArray<readonly [number, number]>},
  domainRange?: [number, number]
): {
  domain: [number, number];
  ticks: NumberLineTick[];
  intervals: NumberInterval[];
} {
  const intervals: NumberInterval[] = intervalSet.intervals.map((iv) => {
    if (Array.isArray(iv)) {
      return {
        from: iv[0] === -Infinity ? '-inf' : iv[0],
        to: iv[1] === Infinity ? '+inf' : iv[1],
        leftBracket: iv[0] === -Infinity ? '(' : '[',
        rightBracket: iv[1] === Infinity ? ')' : ']',
      };
    }
    const obj = iv as {
      readonly start: number;
      readonly end: number;
      readonly startOpen?: boolean;
      readonly endOpen?: boolean;
    };
    return {
      from: obj.start === -Infinity ? '-inf' : obj.start,
      to: obj.end === Infinity ? '+inf' : obj.end,
      leftBracket: obj.startOpen ? '(' : '[',
      rightBracket: obj.endOpen ? ')' : ']',
    };
  });

  const finitePts = Array.from(
    new Set(
      intervals
        .flatMap((iv) => [iv.from, iv.to])
        .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
    )
  ).sort((a, b) => a - b);

  const ticks: NumberLineTick[] = finitePts.map((v) => ({
    value: v,
    latex: String(Object.is(Number(v.toFixed(3)), -0) ? 0 : Number(v.toFixed(3))),
  }));

  const domain: [number, number] =
    domainRange ??
    (finitePts.length >= 2
      ? [
          finitePts[0] - Math.max(1, (finitePts[finitePts.length - 1] - finitePts[0]) * 0.25),
          finitePts[finitePts.length - 1] +
            Math.max(1, (finitePts[finitePts.length - 1] - finitePts[0]) * 0.25),
        ]
      : finitePts.length === 1
        ? [finitePts[0] - 4, finitePts[0] + 4]
        : [-5, 5]);

  return {domain, ticks, intervals};
}

/**
 * Convert `fastcalc` `buildSignTable` `Table` into `@lib/math` `<SignTable />` props.
 */
export function fromFastCalcSignTable(
  table: Table,
  rowLabel = 'f(x)'
): {xValues: string[]; rows: SignTableRow[]} {
  const xValues: string[] = [];
  const signs: SignIntervalValue[] = [];
  const marks: SignMark[] = [];

  for (let i = 0; i < table.rows.length; i++) {
    const row = table.rows[i];
    const intervalStr = String(row[0] ?? '');
    const signStr = String(row[1] ?? '');
    const parts = intervalStr.replace(/[\[\]()]/g, '').split(',');
    const left = (parts[0] ?? '').trim();
    const right = (parts[1] ?? '').trim();
    if (i === 0 && left) {
      xValues.push(formatVariationScalar(left));
      marks.push('none');
    }
    if (right) {
      xValues.push(formatVariationScalar(right));
      if (i < table.rows.length - 1) {
        const nextSign = String(table.rows[i + 1]?.[1] ?? '');
        const isUndefPoint =
          signStr.includes('undef') ||
          signStr.includes('||') ||
          nextSign.includes('undef') ||
          nextSign.includes('||');
        marks.push(isUndefPoint ? 'double-bar' : '0');
      } else {
        marks.push('none');
      }
    }
    signs.push(
      signStr.includes('forbidden') || signStr.includes('undef')
        ? 'forbidden'
        : signStr.includes('+')
          ? '+'
          : signStr.includes('-')
            ? '-'
            : 'none'
    );
  }

  return {
    xValues,
    rows: [{label: rowLabel, marks, signs}],
  };
}

/**
 * Convert `fastcalc` `computeLinearFeasibleRegion` result into polygon vertices & plot bounds.
 */
export function fromFastCalcFeasibleRegion(region: LinearFeasibleRegionResult): {
  vertices: Array<[number, number]>;
  bounds: {xDomain: [number, number]; yDomain: [number, number]};
} {
  const vertices: Array<[number, number]> = region.vertices.map((v) => [
    Number(v.x),
    Number(v.y),
  ]);
  const xs = vertices.map((v) => v[0]);
  const ys = vertices.map((v) => v[1]);
  const minX = xs.length > 0 ? Math.min(...xs) : -5;
  const maxX = xs.length > 0 ? Math.max(...xs) : 5;
  const minY = ys.length > 0 ? Math.min(...ys) : -5;
  const maxY = ys.length > 0 ? Math.max(...ys) : 5;
  const padX = Math.max(1, (maxX - minX) * 0.2);
  const padY = Math.max(1, (maxY - minY) * 0.2);
  return {
    vertices,
    bounds: {
      xDomain: [minX - padX, maxX + padX],
      yDomain: [minY - padY, maxY + padY],
    },
  };
}

/**
 * Extract `[x, y]` trajectory points from `fastcalc` `solveOde` / `solveOdeRk4`.
 */
export function fromFastCalcOdeTrajectory(ode: OdeResult): Array<[number, number]> {
  return ode.points.map((pt) => [pt[0], pt[1]]);
}

/**
 * Extract partial sum curve points `(n, S_n)` from `fastcalc` `computeInfiniteSeries`
 * and evaluation function from `computeFourierSeries`.
 */
export function fromFastCalcSeries(series: InfiniteSeriesResult): {
  points: Array<[number, number]>;
  partialSum: number;
  acceleratedEstimate: number | null;
  convergence: InfiniteSeriesResult['convergence'];
} {
  return {
    points: series.partialSums.map((s, idx) => [series.startIndex + idx, s]),
    partialSum: series.partialSum,
    acceleratedEstimate: series.acceleratedEstimate,
    convergence: series.convergence,
  };
}

export function fromFastCalcFourier(fourier: FourierSeriesResult): {
  evaluate: (x: number) => number;
  range: readonly [number, number];
  a0: number;
  an: readonly number[];
  bn: readonly number[];
} {
  return {
    evaluate: fourier.evaluate,
    range: fourier.range,
    a0: fourier.a0,
    an: fourier.an,
    bn: fourier.bn,
  };
}

/**
 * Convert a `faststats` `RawDataset` into a `@lib/charts` `BoxPlotGroup`
 * using `statSummary` and `statOutliers` (no duplicated math in UI).
 */
export function fromFastStatsBoxGroup(id: string, label: string, ds: RawDataset): BoxPlotGroup {
  const s = statSummary(ds);
  const out = statOutliers(ds);
  return {
    id,
    label,
    stats: {
      min: s.min,
      q1: s.q1,
      median: s.median,
      q3: s.q3,
      max: s.max,
      mean: s.mean,
      outliers: [...out.outliers],
    },
  };
}

/**
 * Convert a `faststats` `BivariateDataset` into `@lib/charts` `ScatterRegressionChart` data + OLS metrics.
 */
export function fromFastStatsRegression(ds: BivariateDataset): {
  points: ScatterPoint[];
  slope: number;
  intercept: number;
  rSquared: number;
} {
  const reg = statRegression(ds);
  const points: ScatterPoint[] = ds.points.map((p) => ({
    x: p.x,
    y: p.y,
  }));
  return {
    points,
    slope: reg.slope,
    intercept: reg.intercept,
    rSquared: reg.rSquared,
  };
}

function mapPoint(vp: Viewport, pt: Point2D): [number, number] {
  const [xMin, xMax] = vp.bounds.x;
  const [yMin, yMax] = vp.bounds.y;
  const innerW = vp.width - 2 * vp.padding;
  const innerH = vp.height - 2 * vp.padding;
  const px = vp.padding + ((pt[0] - xMin) / (xMax - xMin)) * innerW;
  const py = vp.padding + ((yMax - pt[1]) / (yMax - yMin)) * innerH;
  return [Number(px.toFixed(2)), Number(py.toFixed(2))];
}

function renderScenePrimitive(
  prim: ScenePrimitive,
  vp: Viewport,
  progress: number,
  key: string,
): React.ReactNode {
  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = mapPoint(vp, prim.from);
      const [x2, y2] = mapPoint(vp, prim.to);
      const lx = x1 + (x2 - x1) * progress;
      const ly = y1 + (y2 - y1) * progress;
      return (
        <line
          key={key}
          x1={x1}
          y1={y1}
          x2={lx}
          y2={ly}
          stroke={prim.stroke ?? '#0f172a'}
          strokeWidth={prim.width ?? 1.5}
          strokeDasharray={prim.dash?.join(' ')}
          strokeOpacity={prim.opacity ?? 1}
        />
      );
    }
    case 'polyline': {
      const mapped = prim.points.map((p) => mapPoint(vp, p));
      if (mapped.length === 0) return null;
      const visibleCount = Math.max(1, Math.ceil(mapped.length * progress));
      const ptsStr = mapped
        .slice(0, visibleCount)
        .map((p) => `${p[0]},${p[1]}`)
        .join(' ');
      if (prim.closed && progress >= 0.99) {
        return (
          <polygon
            key={key}
            points={ptsStr}
            fill={prim.fill ?? 'none'}
            stroke={prim.stroke ?? '#1d4ed8'}
            strokeWidth={prim.width ?? 1.8}
          />
        );
      }
      return (
        <polyline
          key={key}
          points={ptsStr}
          fill={prim.fill ?? 'none'}
          stroke={prim.stroke ?? '#1d4ed8'}
          strokeWidth={prim.width ?? 1.8}
        />
      );
    }
    case 'circle': {
      const [cx, cy] = mapPoint(vp, prim.center);
      return (
        <circle
          key={key}
          cx={cx}
          cy={cy}
          r={prim.radiusPx * progress}
          fill={prim.fill ?? 'none'}
          stroke={prim.stroke ?? '#0f172a'}
          strokeWidth={prim.width ?? 1.5}
          opacity={progress}
        />
      );
    }
    case 'rect': {
      const rx = prim.isPixelSpace ? prim.x : mapPoint(vp, [prim.x, prim.y])[0];
      const ry = prim.isPixelSpace ? prim.y : mapPoint(vp, [prim.x, prim.y])[1];
      return (
        <rect
          key={key}
          x={rx}
          y={ry}
          width={prim.width}
          height={prim.height}
          fill={prim.fill ?? 'none'}
          stroke={prim.stroke ?? 'none'}
          strokeWidth={prim.strokeWidth ?? 1}
          opacity={(prim.opacity ?? 1) * progress}
        />
      );
    }
    case 'text': {
      const [tx, ty] = mapPoint(vp, prim.at);
      return (
        <text
          key={key}
          x={tx + (prim.dx ?? 0)}
          y={ty + (prim.dy ?? 0)}
          fill={prim.fill ?? '#0f172a'}
          fontSize={prim.fontSize ?? 12}
          fontFamily="sans-serif"
          textAnchor={prim.align ?? 'start'}
          opacity={progress}
        >
          {prim.text}
        </text>
      );
    }
  }
}

export interface SceneIRCanvasProps {
  scene: SceneIR;
  delayFrames?: number;
  durationFrames?: number;
  progressOverride?: number;
  background?: string;
  style?: React.CSSProperties;
}

/**
 * Universal Remotion SVG renderer for any `SceneIR` produced by
 * `fastcalc/ir`, `fastgeo/ir`, `fastgraph/ir`, or `faststats/ir`.
 */
export const SceneIRCanvas: React.FC<SceneIRCanvasProps> = ({
  scene,
  delayFrames = 0,
  durationFrames = 30,
  progressOverride,
  background,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedBg = background ?? theme.colors.background;
  const frame = useSafeFrame();
  const autoProgress =
    durationFrames <= 0
      ? frame >= delayFrames
        ? 1
        : 0
      : interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
  const progress = Math.max(0, Math.min(1, progressOverride ?? autoProgress));

  return (
    <svg
      viewBox={`0 0 ${scene.width} ${scene.height}`}
      width={scene.width}
      height={scene.height}
      role="img"
      aria-label={scene.title ?? 'JS-Compute SceneIR'}
      style={{display: 'block', background: resolvedBg, borderRadius: 12, ...style}}
    >
      <rect x={0} y={0} width={scene.width} height={scene.height} fill={resolvedBg} />
      {scene.layers.map((layer) => {
        const layerProg = layer.id === 'axes' ? 1 : progress;
        return (
          <g key={layer.id} data-layer={layer.id}>
            {layer.primitives.map((prim, idx) =>
              renderScenePrimitive(prim, scene.viewport, layerProg, `${layer.id}-${idx}`),
            )}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Convert a dictionary or array of `fastgeo` points into `GeoBoundableInput[]`
 * for `GeometryCanvas` (`entities` prop / `computeGeoDomains`).
 */
export function fromFastGeoPoints(
  points: Record<string, Point2D> | ReadonlyArray<Point2D>,
): GeoBoundableInput[] {
  return Array.isArray(points) ? [...points] : Object.values(points);
}

/** Convert an array of sequence terms into `<SequencePlot points={...} />` props. */
export function fromFastCalcSequencePoints(
  values: ReadonlyArray<number>,
  startIndex = 1,
): SequencePoint[] {
  return values.map((value, idx) => ({n: startIndex + idx, value}));
}

/** Normalize complex `(re, im)` tuples or objects for `<ComplexVector />`. */
export function fromFastCalcComplexList(
  items: ReadonlyArray<{re: number; im: number} | readonly [number, number]>,
): Array<{re: number; im: number}> {
  return items.map((item) =>
    Array.isArray(item)
      ? {re: item[0], im: item[1]}
      : {re: (item as {re: number; im: number}).re, im: (item as {re: number; im: number}).im},
  );
}

/** Convert `fastcalc` interval sets into `<IntervalSetVisualizer />` props. */
export function fromFastCalcIntervalOperation(
  setA: IntervalSetInput,
  setB: IntervalSetInput,
  result: IntervalSetInput,
): {
  intervalsA: NumberInterval[];
  intervalsB: NumberInterval[];
  resultIntervals: NumberInterval[];
} {
  return {
    intervalsA: fromFastCalcDomain(setA).intervals,
    intervalsB: fromFastCalcDomain(setB).intervals,
    resultIntervals: fromFastCalcDomain(result).intervals,
  };
}

/** Convert a `LinearFeasibleRegionResult` + objective into `<LinearProgramSweep />` props. */
export function fromFastCalcLinearProgramProps(
  region: LinearFeasibleRegionResult,
  objective: {a: number; b: number},
  goal: 'max' | 'min' = 'max',
) {
  const {vertices} = fromFastCalcFeasibleRegion(region);
  return {vertices, objective, goal};
}

/** Build props for `<DistributionCurve />` from distribution parameters. */
export function fromFastCalcDistributionProps(
  mean = 0,
  stdDev = 1,
  shadeRange?: [number, number],
) {
  return {mean, stdDev, shadeRange};
}

/** Convert raw graph vertex/edge records into `<GraphCanvas />` props. */
export function fromFastGraphEntity(
  nodes: ReadonlyArray<{id: string; x?: number; y?: number; label?: string}>,
  edges: ReadonlyArray<{
    from: string;
    to: string;
    weight?: number | string;
    directed?: boolean;
  }>,
): {nodes: GraphNodeData[]; edges: GraphEdgeData[]} {
  return {
    nodes: nodes.map((n) => ({...n})),
    edges: edges.map((e) => ({...e, id: `${e.from}-${e.to}`})),
  };
}

/** Convert shortest-path relaxation history into `<GraphAlgorithmPlayer />` steps. */
export function fromFastGraphShortestPath(
  steps: ReadonlyArray<{
    activeNode?: string;
    visitedNodes?: string[];
    relaxedEdges?: string[];
    distances?: Record<string, number | string>;
    caption?: string;
  }>,
): GraphAlgorithmStep[] {
  return steps.map((s) => ({
    activeNodeIds: s.activeNode ? [s.activeNode] : [],
    visitedNodeIds: s.visitedNodes ?? [],
    activeEdgeIds: s.relaxedEdges ?? [],
    nodeBadges: s.distances
      ? Object.fromEntries(
          Object.entries(s.distances).map(([k, v]) => [k, String(v)]),
        )
      : undefined,
    caption: s.caption,
  }));
}

/** Convert MST (Kruskal/Prim) edge selection steps into `<GraphAlgorithmPlayer />` steps. */
export function fromFastGraphMst(
  steps: ReadonlyArray<{
    candidateEdge?: string;
    selectedEdges?: string[];
    rejectedEdges?: string[];
    caption?: string;
  }>,
): GraphAlgorithmStep[] {
  return steps.map((s) => ({
    activeEdgeIds: s.candidateEdge ? [s.candidateEdge] : [],
    selectedEdgeIds: s.selectedEdges ?? [],
    rejectedEdgeIds: s.rejectedEdges ?? [],
    caption: s.caption,
  }));
}

/** Convert max-flow edges into `<FlowNetworkView />` `FlowEdgeData[]`. */
export function fromFastGraphMaxFlow(
  edges: ReadonlyArray<{
    from: string;
    to: string;
    flow: number;
    capacity: number;
  }>,
): FlowEdgeData[] {
  return edges.map((e) => ({...e, id: `${e.from}-${e.to}`}));
}

/** Convert an adjacency/weight matrix into `<HeatmapMatrix />` cells. */
export function fromFastGraphMatrix(
  matrix: ReadonlyArray<ReadonlyArray<number>>,
  labels?: ReadonlyArray<string>,
): {
  xLabels: string[];
  yLabels: string[];
  values: number[][];
} {
  const n = matrix.length;
  const resolvedLabels = labels
    ? [...labels]
    : Array.from({length: n}, (_, i) => String(i + 1));
  return {
    xLabels: resolvedLabels,
    yLabels: resolvedLabels,
    values: matrix.map((row) => [...row]),
  };
}

/** Convert algorithm trace rows into `<TraceTruthTable />` compatible rows. */
export function fromFastGraphTrace(
  rows: ReadonlyArray<Record<string, string | number | boolean>>,
): Array<Record<string, string>> {
  return rows.map((row) =>
    Object.fromEntries(
      Object.entries(row).map(([k, v]) => [k, String(v)]),
    ),
  );
}

/** Convert `faststats` `statSummary` output into `<StatSummaryPanel />` metrics. */
export function fromFastStatsSummary(summary: {
  mean: number;
  median: number;
  variance: number;
  stdDev: number;
  iqr?: number;
  n?: number;
}): StatSummaryMetricItem[] {
  const items: StatSummaryMetricItem[] = [
    {label: 'Trung bình', symbolLatex: '\\bar{x}', value: summary.mean.toFixed(2), tone: 'accent'},
    {label: 'Trung vị', symbolLatex: 'M_e', value: summary.median.toFixed(2), tone: 'success'},
    {label: 'Độ lệch chuẩn', symbolLatex: 's', value: summary.stdDev.toFixed(2), tone: 'warning'},
    {label: 'Phương sai', symbolLatex: 's^2', value: summary.variance.toFixed(2)},
  ];
  if (summary.iqr !== undefined) {
    items.push({label: 'IQR', symbolLatex: '\\text{IQR}', value: summary.iqr.toFixed(2)});
  }
  if (summary.n !== undefined) {
    items.push({label: 'Cỡ mẫu', symbolLatex: 'n', value: String(summary.n)});
  }
  return items;
}

/** Convert grouped histogram bins into `<HistogramChart />` bin entries. */
export function fromFastStatsHistogram(
  bins: ReadonlyArray<{from: number; to: number; count: number}>,
) {
  return bins.map((b) => ({
    label: `[${b.from}; ${b.to})`,
    from: b.from,
    to: b.to,
    count: b.count,
  }));
}

/** Normalize a recursive tree into `<ProbabilityTree />` `ProbabilityNode`. */
export function fromFastStatsProbabilityTree(
  node: ProbabilityNode,
): ProbabilityNode {
  return node;
}

/** Convert contingency counts & optional expected counts into `<ContingencyTableView />` props. */
export function fromFastStatsContingency(
  rowLabels: string[],
  colLabels: string[],
  observed: number[][],
  expected?: number[][],
): ContingencyTableViewProps {
  return {rowLabels, colLabels, observed, expected};
}

/** Convert hypothesis test result into `<HypothesisTestStage />` props. */
export function fromFastStatsHypothesis(res: {
  observedStat: number;
  criticalValue?: number;
  pValue?: number;
  alpha?: number;
  tailMode?: 'two-tailed' | 'right-tailed' | 'left-tailed';
}): HypothesisTestStageProps {
  return {
    observedStat: res.observedStat,
    criticalValue: res.criticalValue,
    pValue: res.pValue,
    alpha: res.alpha,
    tailMode: res.tailMode,
  };
}

/** Convert confidence interval results into `<ConfidenceIntervalPlot />` items. */
export function fromFastStatsInference(
  items: ReadonlyArray<{
    label: string;
    estimate: number;
    lower: number;
    upper: number;
  }>,
): ConfidenceIntervalItem[] {
  return items.map((i) => ({...i}));
}
