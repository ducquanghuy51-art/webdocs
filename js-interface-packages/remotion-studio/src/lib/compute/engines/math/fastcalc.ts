import type {
  CalcAsymptoteLineProps,
  IntervalSetInput,
  NumberInterval,
  SequencePoint,
  SignIntervalValue,
  SignMark,
  SignTableRow,
  VariationColumnNode,
  VariationInterval as UiVariationInterval,
  VariationYPosition,
} from '@lib/math';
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
import {adaptVariationModelToProps} from '@webdocs/domain-visuals/adapters';
import type {VariationTableViewProps} from '@webdocs/domain-visuals';

// ============================================================================
// 1. Data Adapters (fromFastCalc*)
// ============================================================================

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
 * into `@lib/math` `<CalcVariationTable />` props.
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
 * Convert `fastcalc` `AsymptotesResult` (vertical, horizontal, oblique) into `<CalcAsymptoteLine />` props.
 */
export function fromFastCalcAsymptoteLines(asym: AsymptotesResult): CalcAsymptoteLineProps[] {
  const lines: CalcAsymptoteLineProps[] = [];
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

/** Convert a `fastcalc` `Table` into `@lib/math` `<CalcSignTable />` props. */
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
 * Extract partial sum curve points `(n, S_n)` from `fastcalc` `computeInfiniteSeries`.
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

/** Extract evaluation function and coefficients from `fastcalc` `computeFourierSeries`. */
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

/** Convert an array of sequence terms into `<CalcSequencePlot points={...} />` props. */
export function fromFastCalcSequencePoints(
  values: ReadonlyArray<number>,
  startIndex = 1,
): SequencePoint[] {
  return values.map((value, idx) => ({n: startIndex + idx, value}));
}

/** Normalize complex `(re, im)` tuples or objects for `<CalcComplexVector />`. */
export function fromFastCalcComplexList(
  items: ReadonlyArray<{re: number; im: number} | readonly [number, number]>,
): Array<{re: number; im: number}> {
  return items.map((item) =>
    Array.isArray(item)
      ? {re: item[0], im: item[1]}
      : {re: (item as {re: number; im: number}).re, im: (item as {re: number; im: number}).im},
  );
}

function toNumberIntervals(intervalSet: IntervalSetInput): NumberInterval[] {
  return intervalSet.intervals.map((iv) => {
    const leftClosed = iv.leftClosed ?? !iv.startOpen;
    const rightClosed = iv.rightClosed ?? !iv.endOpen;
    return {
      from: Number.isFinite(iv.start) ? iv.start : '-inf',
      to: Number.isFinite(iv.end) ? iv.end : '+inf',
      leftBracket: leftClosed ? '[' : '(',
      rightBracket: rightClosed ? ']' : ')',
    };
  });
}

/** Convert `fastcalc` interval sets into `<CalcIntervalSetVisualizer />` props. */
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
    intervalsA: toNumberIntervals(setA),
    intervalsB: toNumberIntervals(setB),
    resultIntervals: toNumberIntervals(result),
  };
}

/** Convert a `LinearFeasibleRegionResult` + objective into `<CalcLinearProgramSweep />` props. */
export function fromFastCalcLinearProgramProps(
  region: LinearFeasibleRegionResult,
  objective: {a: number; b: number},
  goal: 'max' | 'min' = 'max',
) {
  const {vertices} = fromFastCalcFeasibleRegion(region);
  return {vertices, objective, goal};
}

/** Build props for `<CalcDistributionCurve />` from distribution parameters. */
export function fromFastCalcDistributionProps(
  mean = 0,
  stdDev = 1,
  shadeRange?: [number, number],
) {
  return {mean, stdDev, shadeRange};
}

// ============================================================================
// 2. Domain Visual Adapters (fromFastCalc*ToDomain)
// ============================================================================

/** Convert fastcalc VariationModel into @webdocs/domain-visuals VariationTableViewProps. */
export function fromFastCalcVariationToDomain(model: VariationModel): VariationTableViewProps {
  return adaptVariationModelToProps(model);
}
