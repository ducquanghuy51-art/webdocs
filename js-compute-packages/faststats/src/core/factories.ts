import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import { EPSILON, kahanSum } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateId,
} from '../internal/validation/index.js';
import type { BaseEntity, CoreEntityKind, Identifier } from '../types/index.js';

export { EPSILON };

export interface DatasetMeta extends Readonly<Record<string, unknown>> {
  readonly title?: string | undefined;
  readonly unit?: string | undefined;
  readonly source?: string | undefined;
  readonly locale?: 'vi' | 'en' | undefined;
  readonly precision?: number | undefined;
}

export const DEFAULT_META: Readonly<{
  title: string;
  unit: string;
  source: string;
  locale: 'vi' | 'en';
  precision: number;
}> = deepFreeze({
  title: '',
  unit: '',
  source: '',
  locale: 'vi',
  precision: 6,
});

export interface DatasetOptions {
  readonly id?: Identifier | undefined;
  readonly meta?: DatasetMeta | undefined;
}

export interface RawDataset extends BaseEntity<'raw'> {
  readonly values: readonly number[];
}

export interface FreqEntry {
  readonly value: number;
  readonly freq: number;
}

export interface FreqDataset extends BaseEntity<'freq'> {
  readonly entries: readonly FreqEntry[];
}

export interface GroupedBin {
  readonly min: number;
  readonly max: number;
  readonly freq: number;
  readonly label?: string | undefined;
}

export interface GroupedDataset extends BaseEntity<'grouped'> {
  readonly bins: readonly GroupedBin[];
}

export interface CategoryEntry {
  readonly label: string;
  readonly count: number;
}

export interface CategoricalDataset extends BaseEntity<'categorical'> {
  readonly categories: readonly CategoryEntry[];
}

export interface BivariatePoint {
  readonly x: number;
  readonly y: number;
}

export interface BivariateDataset extends BaseEntity<'bivariate'> {
  readonly points: readonly BivariatePoint[];
}

export interface ContingencyDataset extends BaseEntity<'contingency'> {
  readonly rowLabels: readonly string[];
  readonly colLabels: readonly string[];
  readonly matrix: readonly (readonly number[])[];
}

export interface SeriesPoint {
  readonly t: number;
  readonly y: number;
  readonly label?: string | undefined;
}

export interface SeriesDataset extends BaseEntity<'series'> {
  readonly points: readonly SeriesPoint[];
}

export interface NamedSeries {
  readonly name: string;
  readonly points: readonly SeriesPoint[];
}

export interface MultiSeriesDataset extends BaseEntity<'multi-series'> {
  readonly series: readonly NamedSeries[];
}

export interface RVOutcome {
  readonly x: number;
  readonly p: number;
}

export interface RVDataset extends BaseEntity<'rv'> {
  readonly outcomes: readonly RVOutcome[];
  readonly distribution?: string | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
}

export type Dataset =
  | RawDataset
  | FreqDataset
  | GroupedDataset
  | CategoricalDataset
  | BivariateDataset
  | ContingencyDataset
  | SeriesDataset
  | MultiSeriesDataset
  | RVDataset;

export type DistributionKind =
  | 'bernoulli'
  | 'binomial'
  | 'discrete-uniform'
  | 'geometric'
  | 'hypergeometric'
  | 'poisson';

const CORE_KINDS: readonly CoreEntityKind[] = [
  'raw',
  'freq',
  'grouped',
  'categorical',
  'bivariate',
  'contingency',
  'series',
  'multi-series',
  'rv',
];

let autoCounter = 0;
function nextAutoId(prefix: string): Identifier {
  autoCounter += 1;
  return `${prefix}_${autoCounter}`;
}

function validateOptions(options: unknown, operation: string): DatasetOptions {
  if (options === undefined) return {};
  assertPlainObject(options, operation);
  rejectUnknownKeys(options, ['id', 'meta'], operation);
  const opts = options as DatasetOptions;
  if (opts.id !== undefined) {
    validateId(opts.id, operation);
  }
  if (opts.meta !== undefined) {
    assertPlainObject(opts.meta, operation);
  }
  return opts;
}

function resolveIdAndOptions(
  idOrData: unknown,
  dataOrOpts: unknown,
  maybeOpts: unknown,
  prefix: string,
  operation: string,
): { id: Identifier; data: unknown; opts: DatasetOptions } {
  if (typeof idOrData === 'string') {
    const id = validateId(idOrData, operation);
    const opts = validateOptions(maybeOpts, operation);
    return { id, data: dataOrOpts, opts };
  }
  const opts = validateOptions(dataOrOpts, operation);
  const id = opts.id ?? nextAutoId(prefix);
  return { id, data: idOrData, opts };
}

function buildMeta(meta?: DatasetMeta): DatasetMeta | undefined {
  if (meta === undefined) return undefined;
  return deepFreeze({ ...DEFAULT_META, ...meta });
}

function validateNonNegativeFinite(value: unknown, operation: string, field: string): number {
  const n = validateFinite(value, operation, field);
  if (n < 0) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      operation,
      `Field "${field}" must be non-negative (received ${n}).`,
      { reason: 'negative-value', field, value: n },
    );
  }
  return n;
}

function assertArray(value: unknown, operation: string, field = 'data'): readonly unknown[] {
  if (!Array.isArray(value)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      operation,
      `Expected an array for "${field}".`,
      { reason: 'expected-array', field },
    );
  }
  return value;
}

// ---------------------------------------------------------------------------
// 2a: Dataset Constructors (10)
// ---------------------------------------------------------------------------

export function createRaw(id: Identifier, values: readonly number[], options?: DatasetOptions): RawDataset;
export function createRaw(values: readonly number[], options?: DatasetOptions): RawDataset;
export function createRaw(
  idOrValues: Identifier | readonly number[],
  valuesOrOpts?: readonly number[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): RawDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrValues, valuesOrOpts, maybeOpts, 'raw', 'createRaw');
  const arr = assertArray(data, 'createRaw', 'values');
  const values: number[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    values.push(validateFinite(arr[i], 'createRaw', `values[${i}]`));
  }
  return deepFreeze({
    kind: 'raw',
    id,
    values,
    meta: buildMeta(opts.meta),
  });
}

export function createFreq(id: Identifier, entries: readonly FreqEntry[], options?: DatasetOptions): FreqDataset;
export function createFreq(entries: readonly FreqEntry[], options?: DatasetOptions): FreqDataset;
export function createFreq(
  idOrEntries: Identifier | readonly FreqEntry[],
  entriesOrOpts?: readonly FreqEntry[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): FreqDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrEntries, entriesOrOpts, maybeOpts, 'freq', 'createFreq');
  const arr = assertArray(data, 'createFreq', 'entries');
  const entries: FreqEntry[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createFreq');
    rejectUnknownKeys(item, ['value', 'freq'], 'createFreq');
    const rec = item as { value: unknown; freq: unknown };
    const value = validateFinite(rec.value, 'createFreq', `entries[${i}].value`);
    const freq = validateNonNegativeFinite(rec.freq, 'createFreq', `entries[${i}].freq`);
    entries.push({ value, freq });
  }
  return deepFreeze({
    kind: 'freq',
    id,
    entries,
    meta: buildMeta(opts.meta),
  });
}

export function createGrouped(id: Identifier, bins: readonly GroupedBin[], options?: DatasetOptions): GroupedDataset;
export function createGrouped(bins: readonly GroupedBin[], options?: DatasetOptions): GroupedDataset;
export function createGrouped(
  idOrBins: Identifier | readonly GroupedBin[],
  binsOrOpts?: readonly GroupedBin[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): GroupedDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrBins, binsOrOpts, maybeOpts, 'grouped', 'createGrouped');
  const arr = assertArray(data, 'createGrouped', 'bins');
  const bins: GroupedBin[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createGrouped');
    rejectUnknownKeys(item, ['min', 'max', 'freq', 'label'], 'createGrouped');
    const rec = item as { min: unknown; max: unknown; freq: unknown; label?: unknown };
    const min = validateFinite(rec.min, 'createGrouped', `bins[${i}].min`);
    const max = validateFinite(rec.max, 'createGrouped', `bins[${i}].max`);
    if (min >= max) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createGrouped',
        `Bin ${i} must satisfy min < max (received [${min}, ${max}]).`,
        { reason: 'invalid-bin-bounds', index: i, min, max },
      );
    }
    const freq = validateNonNegativeFinite(rec.freq, 'createGrouped', `bins[${i}].freq`);
    const label = rec.label !== undefined ? String(rec.label) : undefined;
    bins.push(label !== undefined ? { min, max, freq, label } : { min, max, freq });
  }
  return deepFreeze({
    kind: 'grouped',
    id,
    bins,
    meta: buildMeta(opts.meta),
  });
}

export function createCategorical(
  id: Identifier,
  categories: readonly CategoryEntry[],
  options?: DatasetOptions,
): CategoricalDataset;
export function createCategorical(categories: readonly CategoryEntry[], options?: DatasetOptions): CategoricalDataset;
export function createCategorical(
  idOrCats: Identifier | readonly CategoryEntry[],
  catsOrOpts?: readonly CategoryEntry[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): CategoricalDataset {
  const { id, data, opts } = resolveIdAndOptions(
    idOrCats,
    catsOrOpts,
    maybeOpts,
    'categorical',
    'createCategorical',
  );
  const arr = assertArray(data, 'createCategorical', 'categories');
  const categories: CategoryEntry[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createCategorical');
    rejectUnknownKeys(item, ['label', 'count'], 'createCategorical');
    const rec = item as { label: unknown; count: unknown };
    if (typeof rec.label !== 'string' || rec.label.trim().length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createCategorical',
        `Category ${i} label must be a non-empty string.`,
        { reason: 'invalid-category-label', index: i },
      );
    }
    const count = validateNonNegativeFinite(rec.count, 'createCategorical', `categories[${i}].count`);
    categories.push({ label: rec.label, count });
  }
  return deepFreeze({
    kind: 'categorical',
    id,
    categories,
    meta: buildMeta(opts.meta),
  });
}

export function createBivariate(
  id: Identifier,
  points: readonly BivariatePoint[],
  options?: DatasetOptions,
): BivariateDataset;
export function createBivariate(points: readonly BivariatePoint[], options?: DatasetOptions): BivariateDataset;
export function createBivariate(
  idOrPts: Identifier | readonly BivariatePoint[],
  ptsOrOpts?: readonly BivariatePoint[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): BivariateDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrPts, ptsOrOpts, maybeOpts, 'bivariate', 'createBivariate');
  const arr = assertArray(data, 'createBivariate', 'points');
  const points: BivariatePoint[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createBivariate');
    rejectUnknownKeys(item, ['x', 'y'], 'createBivariate');
    const rec = item as { x: unknown; y: unknown };
    const x = validateFinite(rec.x, 'createBivariate', `points[${i}].x`);
    const y = validateFinite(rec.y, 'createBivariate', `points[${i}].y`);
    points.push({ x, y });
  }
  return deepFreeze({
    kind: 'bivariate',
    id,
    points,
    meta: buildMeta(opts.meta),
  });
}

export interface ContingencyInput {
  readonly rowLabels: readonly string[];
  readonly colLabels: readonly string[];
  readonly matrix: readonly (readonly number[])[];
}

export function createContingency(
  id: Identifier,
  rowLabels: readonly string[],
  colLabels: readonly string[],
  matrix: readonly (readonly number[])[],
  options?: DatasetOptions,
): ContingencyDataset;
export function createContingency(
  id: Identifier,
  input: ContingencyInput,
  options?: DatasetOptions,
): ContingencyDataset;
export function createContingency(
  input: ContingencyInput,
  options?: DatasetOptions,
): ContingencyDataset;
export function createContingency(
  arg1: Identifier | ContingencyInput,
  arg2?: readonly string[] | ContingencyInput | DatasetOptions,
  arg3?: readonly string[] | DatasetOptions,
  arg4?: readonly (readonly number[])[],
  arg5?: DatasetOptions,
): ContingencyDataset {
  let id: Identifier;
  let rowLabelsRaw: unknown;
  let colLabelsRaw: unknown;
  let matrixRaw: unknown;
  let rawOpts: unknown;

  if (typeof arg1 === 'string') {
    id = validateId(arg1, 'createContingency');
    if (Array.isArray(arg2)) {
      rowLabelsRaw = arg2;
      colLabelsRaw = arg3;
      matrixRaw = arg4;
      rawOpts = arg5;
    } else {
      assertPlainObject(arg2, 'createContingency');
      rejectUnknownKeys(arg2, ['rowLabels', 'colLabels', 'matrix'], 'createContingency');
      const inp = arg2 as ContingencyInput;
      rowLabelsRaw = inp.rowLabels;
      colLabelsRaw = inp.colLabels;
      matrixRaw = inp.matrix;
      rawOpts = arg3;
    }
  } else {
    assertPlainObject(arg1, 'createContingency');
    rejectUnknownKeys(arg1, ['rowLabels', 'colLabels', 'matrix'], 'createContingency');
    const optsPre = validateOptions(arg2, 'createContingency');
    id = optsPre.id ?? nextAutoId('contingency');
    rowLabelsRaw = arg1.rowLabels;
    colLabelsRaw = arg1.colLabels;
    matrixRaw = arg1.matrix;
    rawOpts = arg2;
  }

  const opts = validateOptions(rawOpts, 'createContingency');
  const rowArr = assertArray(rowLabelsRaw, 'createContingency', 'rowLabels');
  const colArr = assertArray(colLabelsRaw, 'createContingency', 'colLabels');
  const matArr = assertArray(matrixRaw, 'createContingency', 'matrix');

  const rowLabels = rowArr.map((r, i) => {
    if (typeof r !== 'string' || r.trim().length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createContingency',
        `rowLabels[${i}] must be a non-empty string.`,
      );
    }
    return r;
  });
  const colLabels = colArr.map((c, i) => {
    if (typeof c !== 'string' || c.trim().length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createContingency',
        `colLabels[${i}] must be a non-empty string.`,
      );
    }
    return c;
  });

  if (matArr.length !== rowLabels.length) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'createContingency',
      `Matrix row count (${matArr.length}) must match rowLabels length (${rowLabels.length}).`,
      { reason: 'matrix-row-mismatch' },
    );
  }

  const matrix: number[][] = [];
  for (let r = 0; r < matArr.length; r += 1) {
    const row = assertArray(matArr[r], 'createContingency', `matrix[${r}]`);
    if (row.length !== colLabels.length) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createContingency',
        `Matrix row ${r} length (${row.length}) must match colLabels length (${colLabels.length}).`,
        { reason: 'matrix-col-mismatch', row: r },
      );
    }
    const cleanRow: number[] = [];
    for (let c = 0; c < row.length; c += 1) {
      cleanRow.push(validateNonNegativeFinite(row[c], 'createContingency', `matrix[${r}][${c}]`));
    }
    matrix.push(cleanRow);
  }

  return deepFreeze({
    kind: 'contingency',
    id,
    rowLabels,
    colLabels,
    matrix,
    meta: buildMeta(opts.meta),
  });
}

export function createSeries(id: Identifier, points: readonly SeriesPoint[], options?: DatasetOptions): SeriesDataset;
export function createSeries(points: readonly SeriesPoint[], options?: DatasetOptions): SeriesDataset;
export function createSeries(
  idOrPts: Identifier | readonly SeriesPoint[],
  ptsOrOpts?: readonly SeriesPoint[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): SeriesDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrPts, ptsOrOpts, maybeOpts, 'series', 'createSeries');
  const arr = assertArray(data, 'createSeries', 'points');
  const points: SeriesPoint[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createSeries');
    rejectUnknownKeys(item, ['t', 'y', 'label'], 'createSeries');
    const rec = item as { t: unknown; y: unknown; label?: unknown };
    const t = validateFinite(rec.t, 'createSeries', `points[${i}].t`);
    const y = validateFinite(rec.y, 'createSeries', `points[${i}].y`);
    const label = rec.label !== undefined ? String(rec.label) : undefined;
    points.push(label !== undefined ? { t, y, label } : { t, y });
  }
  return deepFreeze({
    kind: 'series',
    id,
    points,
    meta: buildMeta(opts.meta),
  });
}

export function createMultiSeries(
  id: Identifier,
  series: readonly NamedSeries[],
  options?: DatasetOptions,
): MultiSeriesDataset;
export function createMultiSeries(series: readonly NamedSeries[], options?: DatasetOptions): MultiSeriesDataset;
export function createMultiSeries(
  idOrSeries: Identifier | readonly NamedSeries[],
  seriesOrOpts?: readonly NamedSeries[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): MultiSeriesDataset {
  const { id, data, opts } = resolveIdAndOptions(
    idOrSeries,
    seriesOrOpts,
    maybeOpts,
    'multi_series',
    'createMultiSeries',
  );
  const arr = assertArray(data, 'createMultiSeries', 'series');
  const series: NamedSeries[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const sItem = arr[i];
    assertPlainObject(sItem, 'createMultiSeries');
    rejectUnknownKeys(sItem, ['name', 'points'], 'createMultiSeries');
    const rec = sItem as { name: unknown; points: unknown };
    if (typeof rec.name !== 'string' || rec.name.trim().length === 0) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createMultiSeries',
        `series[${i}].name must be a non-empty string.`,
      );
    }
    const ptsArr = assertArray(rec.points, 'createMultiSeries', `series[${i}].points`);
    const points: SeriesPoint[] = [];
    for (let j = 0; j < ptsArr.length; j += 1) {
      const pItem = ptsArr[j];
      assertPlainObject(pItem, 'createMultiSeries');
      rejectUnknownKeys(pItem, ['t', 'y', 'label'], 'createMultiSeries');
      const pRec = pItem as { t: unknown; y: unknown; label?: unknown };
      const t = validateFinite(pRec.t, 'createMultiSeries', `series[${i}].points[${j}].t`);
      const y = validateFinite(pRec.y, 'createMultiSeries', `series[${i}].points[${j}].y`);
      const label = pRec.label !== undefined ? String(pRec.label) : undefined;
      points.push(label !== undefined ? { t, y, label } : { t, y });
    }
    series.push({ name: rec.name, points });
  }
  return deepFreeze({
    kind: 'multi-series',
    id,
    series,
    meta: buildMeta(opts.meta),
  });
}

export function createEmptyDataset(
  id: Identifier,
  kind: CoreEntityKind = 'raw',
  options?: DatasetOptions,
): Dataset {
  const validId = validateId(id, 'createEmptyDataset');
  const opts = validateOptions(options, 'createEmptyDataset');
  const meta = buildMeta(opts.meta);
  switch (kind) {
    case 'raw':
      return deepFreeze({ kind: 'raw', id: validId, values: [], meta });
    case 'freq':
      return deepFreeze({ kind: 'freq', id: validId, entries: [], meta });
    case 'grouped':
      return deepFreeze({ kind: 'grouped', id: validId, bins: [], meta });
    case 'categorical':
      return deepFreeze({ kind: 'categorical', id: validId, categories: [], meta });
    case 'bivariate':
      return deepFreeze({ kind: 'bivariate', id: validId, points: [], meta });
    case 'contingency':
      return deepFreeze({ kind: 'contingency', id: validId, rowLabels: [], colLabels: [], matrix: [], meta });
    case 'series':
      return deepFreeze({ kind: 'series', id: validId, points: [], meta });
    case 'multi-series':
      return deepFreeze({ kind: 'multi-series', id: validId, series: [], meta });
    case 'rv':
      return deepFreeze({ kind: 'rv', id: validId, outcomes: [], meta });
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'createEmptyDataset',
        `Unsupported dataset kind "${String(kind)}".`,
        { reason: 'wrong-kind', kind },
      );
  }
}

export function createDataset(
  kind: CoreEntityKind,
  id: Identifier,
  data: unknown,
  options?: DatasetOptions,
): Dataset {
  switch (kind) {
    case 'raw':
      return createRaw(id, data as readonly number[], options);
    case 'freq':
      return createFreq(id, data as readonly FreqEntry[], options);
    case 'grouped':
      return createGrouped(id, data as readonly GroupedBin[], options);
    case 'categorical':
      return createCategorical(id, data as readonly CategoryEntry[], options);
    case 'bivariate':
      return createBivariate(id, data as readonly BivariatePoint[], options);
    case 'contingency':
      return createContingency(id, data as ContingencyInput, options);
    case 'series':
      return createSeries(id, data as readonly SeriesPoint[], options);
    case 'multi-series':
      return createMultiSeries(id, data as readonly NamedSeries[], options);
    case 'rv':
      return createRV(id, data as readonly RVOutcome[], options);
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'createDataset',
        `Unsupported dataset kind "${String(kind)}".`,
        { reason: 'wrong-kind', kind },
      );
  }
}

// ---------------------------------------------------------------------------
// 2b: Random Variable & Distributions (2)
// ---------------------------------------------------------------------------

export function createRV(id: Identifier, outcomes: readonly RVOutcome[], options?: DatasetOptions): RVDataset;
export function createRV(outcomes: readonly RVOutcome[], options?: DatasetOptions): RVDataset;
export function createRV(
  idOrOutcomes: Identifier | readonly RVOutcome[],
  outcomesOrOpts?: readonly RVOutcome[] | DatasetOptions,
  maybeOpts?: DatasetOptions,
): RVDataset {
  const { id, data, opts } = resolveIdAndOptions(idOrOutcomes, outcomesOrOpts, maybeOpts, 'rv', 'createRV');
  const arr = assertArray(data, 'createRV', 'outcomes');
  if (arr.length === 0) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'createRV',
      'Random variable outcomes cannot be empty.',
      { reason: 'empty-outcomes' },
    );
  }
  const byX = new Map<number, number>();
  const probs: number[] = [];
  for (let i = 0; i < arr.length; i += 1) {
    const item = arr[i];
    assertPlainObject(item, 'createRV');
    rejectUnknownKeys(item, ['x', 'p'], 'createRV');
    const rec = item as { x: unknown; p: unknown };
    const x = validateFinite(rec.x, 'createRV', `outcomes[${i}].x`);
    const p = validateNonNegativeFinite(rec.p, 'createRV', `outcomes[${i}].p`);
    if (p > 1 + 1e-9) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'createRV',
        `Outcome probability p=${p} cannot exceed 1.`,
        { reason: 'probability-out-of-range', index: i, p },
      );
    }
    probs.push(p);
    byX.set(x, (byX.get(x) ?? 0) + p);
  }
  const totalP = kahanSum(probs);
  if (Math.abs(totalP - 1) > 1e-6) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'createRV',
      `Probabilities must sum to 1 (received ${totalP}).`,
      { reason: 'probability-sum-mismatch', totalP },
    );
  }
  const outcomes: RVOutcome[] = [...byX.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([x, p]) => ({ x, p }));

  return deepFreeze({
    kind: 'rv',
    id,
    outcomes,
    meta: buildMeta(opts.meta),
  });
}

function logFactorial(n: number): number {
  let acc = 0;
  for (let i = 2; i <= n; i += 1) {
    acc += Math.log(i);
  }
  return acc;
}

function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity;
  if (k === 0 || k === n) return 0;
  return logFactorial(n) - logFactorial(k) - logFactorial(n - k);
}

function validateInteger(value: unknown, operation: string, field: string): number {
  const n = validateFinite(value, operation, field);
  if (!Number.isInteger(n)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      operation,
      `Field "${field}" must be an integer (received ${n}).`,
      { reason: 'expected-integer', field, value: n },
    );
  }
  return n;
}

function validateProbParam(value: unknown, operation: string, field = 'p'): number {
  const p = validateFinite(value, operation, field);
  if (p < 0 || p > 1) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      operation,
      `Probability "${field}" must be in [0, 1] (received ${p}).`,
      { reason: 'probability-out-of-range', field, value: p },
    );
  }
  return p;
}

export function createDistribution(
  id: Identifier,
  dist: DistributionKind,
  params: Readonly<Record<string, number>>,
  options?: DatasetOptions,
): RVDataset;
export function createDistribution(
  dist: DistributionKind,
  params: Readonly<Record<string, number>>,
  options?: DatasetOptions,
): RVDataset;
export function createDistribution(
  arg1: Identifier | DistributionKind,
  arg2: DistributionKind | Readonly<Record<string, number>>,
  arg3?: Readonly<Record<string, number>> | DatasetOptions,
  arg4?: DatasetOptions,
): RVDataset {
  let id: Identifier;
  let dist: DistributionKind;
  let params: Readonly<Record<string, number>>;
  let opts: DatasetOptions;

  if (typeof arg2 === 'string') {
    id = validateId(arg1, 'createDistribution');
    dist = arg2;
    assertPlainObject(arg3, 'createDistribution');
    params = arg3 as Readonly<Record<string, number>>;
    opts = validateOptions(arg4, 'createDistribution');
  } else {
    dist = arg1 as DistributionKind;
    assertPlainObject(arg2, 'createDistribution');
    params = arg2 as Readonly<Record<string, number>>;
    opts = validateOptions(arg3, 'createDistribution');
    id = opts.id ?? nextAutoId(`dist_${dist.replace(/-/g, '_')}`);
  }

  let outcomes: RVOutcome[] = [];
  const cleanParams: Record<string, number> = {};

  switch (dist) {
    case 'bernoulli': {
      rejectUnknownKeys(params, ['p'], 'createDistribution');
      const p = validateProbParam(params['p'], 'createDistribution', 'p');
      cleanParams['p'] = p;
      outcomes = [
        { x: 0, p: 1 - p },
        { x: 1, p },
      ];
      break;
    }
    case 'binomial': {
      rejectUnknownKeys(params, ['n', 'p'], 'createDistribution');
      const n = validateInteger(params['n'], 'createDistribution', 'n');
      if (n < 0 || n > 10000) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'createDistribution',
          `Binomial n must be in [0, 10000] (received ${n}).`,
        );
      }
      const p = validateProbParam(params['p'], 'createDistribution', 'p');
      cleanParams['n'] = n;
      cleanParams['p'] = p;
      if (p === 0) {
        for (let k = 0; k <= n; k += 1) outcomes.push({ x: k, p: k === 0 ? 1 : 0 });
      } else if (p === 1) {
        for (let k = 0; k <= n; k += 1) outcomes.push({ x: k, p: k === n ? 1 : 0 });
      } else {
        const logP = Math.log(p);
        const logQ = Math.log(1 - p);
        for (let k = 0; k <= n; k += 1) {
          const prob = Math.exp(logChoose(n, k) + k * logP + (n - k) * logQ);
          outcomes.push({ x: k, p: prob });
        }
      }
      break;
    }
    case 'discrete-uniform': {
      rejectUnknownKeys(params, ['min', 'max'], 'createDistribution');
      const min = validateInteger(params['min'], 'createDistribution', 'min');
      const max = validateInteger(params['max'], 'createDistribution', 'max');
      if (min > max) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'createDistribution',
          `discrete-uniform requires min <= max (received [${min}, ${max}]).`,
        );
      }
      const count = max - min + 1;
      if (count > 10000) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.LIMIT_EXCEEDED,
          'createDistribution',
          `discrete-uniform support size (${count}) exceeds limit (10000).`,
        );
      }
      cleanParams['min'] = min;
      cleanParams['max'] = max;
      const p = 1 / count;
      for (let k = min; k <= max; k += 1) {
        outcomes.push({ x: k, p });
      }
      break;
    }
    case 'geometric': {
      rejectUnknownKeys(params, ['p', 'maxK'], 'createDistribution');
      const p = validateProbParam(params['p'], 'createDistribution', 'p');
      if (p <= 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'createDistribution',
          'Geometric p must be > 0.',
        );
      }
      const maxK =
        params['maxK'] !== undefined
          ? Math.max(1, validateInteger(params['maxK'], 'createDistribution', 'maxK'))
          : p === 1
            ? 1
            : Math.min(2000, Math.max(20, Math.ceil(Math.log(1e-12) / Math.log(1 - p))));
      cleanParams['p'] = p;
      cleanParams['maxK'] = maxK;
      const rawProbs: number[] = [];
      for (let k = 1; k <= maxK; k += 1) {
        rawProbs.push((1 - p) ** (k - 1) * p);
      }
      const total = kahanSum(rawProbs);
      for (let k = 1; k <= maxK; k += 1) {
        outcomes.push({ x: k, p: (rawProbs[k - 1] ?? 0) / total });
      }
      break;
    }
    case 'hypergeometric': {
      rejectUnknownKeys(params, ['N', 'K', 'n'], 'createDistribution');
      const N = validateInteger(params['N'], 'createDistribution', 'N');
      const K = validateInteger(params['K'], 'createDistribution', 'K');
      const n = validateInteger(params['n'], 'createDistribution', 'n');
      if (N < 0 || K < 0 || K > N || n < 0 || n > N) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'createDistribution',
          `Hypergeometric requires 0 <= K <= N and 0 <= n <= N (received N=${N}, K=${K}, n=${n}).`,
        );
      }
      cleanParams['N'] = N;
      cleanParams['K'] = K;
      cleanParams['n'] = n;
      const kMin = Math.max(0, n + K - N);
      const kMax = Math.min(n, K);
      const denom = logChoose(N, n);
      for (let k = kMin; k <= kMax; k += 1) {
        const prob = Math.exp(logChoose(K, k) + logChoose(N - K, n - k) - denom);
        outcomes.push({ x: k, p: prob });
      }
      break;
    }
    case 'poisson': {
      rejectUnknownKeys(params, ['lambda', 'maxK'], 'createDistribution');
      const lambda = validateFinite(params['lambda'], 'createDistribution', 'lambda');
      if (lambda <= 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'createDistribution',
          `Poisson lambda must be > 0 (received ${lambda}).`,
        );
      }
      const autoMaxK = Math.min(5000, Math.max(25, Math.ceil(lambda + 10 * Math.sqrt(lambda) + 20)));
      const maxK =
        params['maxK'] !== undefined
          ? Math.max(1, validateInteger(params['maxK'], 'createDistribution', 'maxK'))
          : autoMaxK;
      cleanParams['lambda'] = lambda;
      cleanParams['maxK'] = maxK;
      const logLambda = Math.log(lambda);
      const rawProbs: number[] = [];
      for (let k = 0; k <= maxK; k += 1) {
        rawProbs.push(Math.exp(-lambda + k * logLambda - logFactorial(k)));
      }
      const total = kahanSum(rawProbs);
      for (let k = 0; k <= maxK; k += 1) {
        outcomes.push({ x: k, p: (rawProbs[k] ?? 0) / total });
      }
      break;
    }
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_OPTION,
        'createDistribution',
        `Unsupported distribution "${String(dist)}".`,
        { reason: 'unknown-distribution', dist },
      );
  }

  return deepFreeze({
    kind: 'rv',
    id,
    outcomes,
    distribution: dist,
    params: cleanParams,
    meta: buildMeta(opts.meta),
  });
}

// ---------------------------------------------------------------------------
// 2c: Dataset Transformations (12)
// ---------------------------------------------------------------------------

function assertValidDataset(ds: unknown, operation: string): asserts ds is Dataset {
  if (!isValidDataset(ds)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      operation,
      'Expected a valid faststats Dataset.',
      { reason: 'invalid-dataset' },
    );
  }
}

export function transformDataset<T extends Dataset>(
  ds: T,
  fn: (value: number, index: number) => number,
  options?: DatasetOptions,
): T {
  assertValidDataset(ds, 'transformDataset');
  if (typeof fn !== 'function') {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'transformDataset', 'Transform fn must be a function.');
  }
  const opts = validateOptions(options, 'transformDataset');
  const id = opts.id ?? ds.id;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;

  switch (ds.kind) {
    case 'raw':
      return deepFreeze({
        kind: 'raw',
        id,
        values: ds.values.map((v, i) => validateFinite(fn(v, i), 'transformDataset', `values[${i}]`)),
        meta,
      }) as unknown as T;
    case 'freq':
      return deepFreeze({
        kind: 'freq',
        id,
        entries: ds.entries.map((e, i) => ({
          value: validateFinite(fn(e.value, i), 'transformDataset', `entries[${i}].value`),
          freq: e.freq,
        })),
        meta,
      }) as unknown as T;
    case 'bivariate':
      return deepFreeze({
        kind: 'bivariate',
        id,
        points: ds.points.map((p, i) => ({
          x: p.x,
          y: validateFinite(fn(p.y, i), 'transformDataset', `points[${i}].y`),
        })),
        meta,
      }) as unknown as T;
    case 'series':
      return deepFreeze({
        kind: 'series',
        id,
        points: ds.points.map((p, i) => ({
          ...p,
          y: validateFinite(fn(p.y, i), 'transformDataset', `points[${i}].y`),
        })),
        meta,
      }) as unknown as T;
    case 'rv': {
      const byX = new Map<number, number>();
      for (let i = 0; i < ds.outcomes.length; i += 1) {
        const o = ds.outcomes[i];
        if (!o) continue;
        const nx = validateFinite(fn(o.x, i), 'transformDataset', `outcomes[${i}].x`);
        byX.set(nx, (byX.get(nx) ?? 0) + o.p);
      }
      const outcomes = [...byX.entries()].sort((a, b) => a[0] - b[0]).map(([x, p]) => ({ x, p }));
      return deepFreeze({ kind: 'rv', id, outcomes, meta }) as unknown as T;
    }
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'transformDataset',
        `transformDataset does not support dataset kind "${ds.kind}".`,
        { reason: 'unsupported-kind', kind: ds.kind },
      );
  }
}

export function filterDataset<T extends Dataset>(
  ds: T,
  predicate: (item: never, index: number) => boolean,
  options?: DatasetOptions & { readonly renormalize?: boolean },
): T {
  assertValidDataset(ds, 'filterDataset');
  if (typeof predicate !== 'function') {
    throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'filterDataset', 'Predicate must be a function.');
  }
  const opts = options ?? {};
  assertPlainObject(opts, 'filterDataset');
  rejectUnknownKeys(opts, ['id', 'meta', 'renormalize'], 'filterDataset');
  const id = opts.id ? validateId(opts.id, 'filterDataset') : ds.id;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;
  const pred = predicate as (item: unknown, index: number) => boolean;

  switch (ds.kind) {
    case 'raw':
      return deepFreeze({ kind: 'raw', id, values: ds.values.filter(pred), meta }) as unknown as T;
    case 'freq':
      return deepFreeze({ kind: 'freq', id, entries: ds.entries.filter(pred), meta }) as unknown as T;
    case 'grouped':
      return deepFreeze({ kind: 'grouped', id, bins: ds.bins.filter(pred), meta }) as unknown as T;
    case 'categorical':
      return deepFreeze({ kind: 'categorical', id, categories: ds.categories.filter(pred), meta }) as unknown as T;
    case 'bivariate':
      return deepFreeze({ kind: 'bivariate', id, points: ds.points.filter(pred), meta }) as unknown as T;
    case 'series':
      return deepFreeze({ kind: 'series', id, points: ds.points.filter(pred), meta }) as unknown as T;
    case 'multi-series':
      return deepFreeze({
        kind: 'multi-series',
        id,
        series: ds.series.map((s) => ({ name: s.name, points: s.points.filter(pred) })),
        meta,
      }) as unknown as T;
    case 'rv': {
      const kept = ds.outcomes.filter(pred);
      if (kept.length === 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'filterDataset',
          'Filtering RV resulted in zero outcomes.',
        );
      }
      const total = kahanSum(kept.map((o) => o.p));
      if (total <= 0) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.COMPUTATION_FAILED,
          'filterDataset',
          'Filtered RV outcomes have zero total probability.',
        );
      }
      const renormalize = opts.renormalize ?? true;
      const outcomes = renormalize ? kept.map((o) => ({ x: o.x, p: o.p / total })) : kept;
      return deepFreeze({ kind: 'rv', id, outcomes, meta }) as unknown as T;
    }
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'filterDataset',
        `filterDataset does not support dataset kind "${ds.kind}".`,
      );
  }
}

export function sortDataset<T extends Dataset>(
  ds: T,
  order: 'asc' | 'desc' = 'asc',
  options?: DatasetOptions,
): T {
  assertValidDataset(ds, 'sortDataset');
  if (order !== 'asc' && order !== 'desc') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_OPTION,
      'sortDataset',
      `Sort order must be "asc" or "desc" (received "${String(order)}").`,
    );
  }
  const opts = validateOptions(options, 'sortDataset');
  const id = opts.id ?? ds.id;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;
  const dir = order === 'asc' ? 1 : -1;

  switch (ds.kind) {
    case 'raw':
      return deepFreeze({ kind: 'raw', id, values: [...ds.values].sort((a, b) => (a - b) * dir), meta }) as unknown as T;
    case 'freq':
      return deepFreeze({
        kind: 'freq',
        id,
        entries: [...ds.entries].sort((a, b) => (a.value - b.value) * dir),
        meta,
      }) as unknown as T;
    case 'grouped':
      return deepFreeze({
        kind: 'grouped',
        id,
        bins: [...ds.bins].sort((a, b) => (a.min - b.min) * dir),
        meta,
      }) as unknown as T;
    case 'categorical':
      return deepFreeze({
        kind: 'categorical',
        id,
        categories: [...ds.categories].sort((a, b) => (a.count - b.count) * dir),
        meta,
      }) as unknown as T;
    case 'bivariate':
      return deepFreeze({
        kind: 'bivariate',
        id,
        points: [...ds.points].sort((a, b) => (a.x - b.x) * dir),
        meta,
      }) as unknown as T;
    case 'series':
      return deepFreeze({
        kind: 'series',
        id,
        points: [...ds.points].sort((a, b) => (a.t - b.t) * dir),
        meta,
      }) as unknown as T;
    case 'rv':
      return deepFreeze({
        kind: 'rv',
        id,
        outcomes: [...ds.outcomes].sort((a, b) => (a.x - b.x) * dir),
        meta,
      }) as unknown as T;
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'sortDataset',
        `sortDataset does not support dataset kind "${ds.kind}".`,
      );
  }
}

export function sliceDataset<T extends Dataset>(
  ds: T,
  start: number,
  end?: number,
  options?: DatasetOptions,
): T {
  assertValidDataset(ds, 'sliceDataset');
  const s = validateInteger(start, 'sliceDataset', 'start');
  const e = end !== undefined ? validateInteger(end, 'sliceDataset', 'end') : undefined;
  const opts = validateOptions(options, 'sliceDataset');
  const id = opts.id ?? ds.id;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;

  switch (ds.kind) {
    case 'raw':
      return deepFreeze({ kind: 'raw', id, values: ds.values.slice(s, e), meta }) as unknown as T;
    case 'freq':
      return deepFreeze({ kind: 'freq', id, entries: ds.entries.slice(s, e), meta }) as unknown as T;
    case 'grouped':
      return deepFreeze({ kind: 'grouped', id, bins: ds.bins.slice(s, e), meta }) as unknown as T;
    case 'categorical':
      return deepFreeze({ kind: 'categorical', id, categories: ds.categories.slice(s, e), meta }) as unknown as T;
    case 'bivariate':
      return deepFreeze({ kind: 'bivariate', id, points: ds.points.slice(s, e), meta }) as unknown as T;
    case 'series':
      return deepFreeze({ kind: 'series', id, points: ds.points.slice(s, e), meta }) as unknown as T;
    case 'multi-series':
      return deepFreeze({ kind: 'multi-series', id, series: ds.series.slice(s, e), meta }) as unknown as T;
    case 'contingency':
      return deepFreeze({
        kind: 'contingency',
        id,
        rowLabels: ds.rowLabels.slice(s, e),
        colLabels: ds.colLabels,
        matrix: ds.matrix.slice(s, e),
        meta,
      }) as unknown as T;
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'sliceDataset',
        `sliceDataset does not support dataset kind "${ds.kind}".`,
      );
  }
}

export function mergeDatasets<T extends Dataset>(id: Identifier, a: T, b: T, options?: DatasetOptions): T;
export function mergeDatasets<T extends Dataset>(a: T, b: T, options?: DatasetOptions): T;
export function mergeDatasets<T extends Dataset>(
  arg1: Identifier | T,
  arg2: T,
  arg3?: T | DatasetOptions,
  arg4?: DatasetOptions,
): T {
  let id: Identifier;
  let a: T;
  let b: T;
  let opts: DatasetOptions;

  if (typeof arg1 === 'string') {
    id = validateId(arg1, 'mergeDatasets');
    a = arg2;
    b = arg3 as T;
    opts = validateOptions(arg4, 'mergeDatasets');
  } else {
    a = arg1;
    b = arg2;
    opts = validateOptions(arg3, 'mergeDatasets');
    id = opts.id ?? nextAutoId(`merged_${a.kind}`);
  }

  assertValidDataset(a, 'mergeDatasets');
  assertValidDataset(b, 'mergeDatasets');
  if (!isCompatible(a, b)) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'mergeDatasets',
      `Cannot merge incompatible dataset kinds "${a.kind}" and "${b.kind}".`,
      { reason: 'incompatible-datasets', kindA: a.kind, kindB: b.kind },
    );
  }
  const meta = opts.meta ? buildMeta(opts.meta) : a.meta;

  switch (a.kind) {
    case 'raw':
      return deepFreeze({ kind: 'raw', id, values: [...a.values, ...(b as RawDataset).values], meta }) as unknown as T;
    case 'freq': {
      const map = new Map<number, number>();
      for (const e of a.entries) map.set(e.value, (map.get(e.value) ?? 0) + e.freq);
      for (const e of (b as FreqDataset).entries) map.set(e.value, (map.get(e.value) ?? 0) + e.freq);
      const entries = [...map.entries()].sort((x, y) => x[0] - y[0]).map(([value, freq]) => ({ value, freq }));
      return deepFreeze({ kind: 'freq', id, entries, meta }) as unknown as T;
    }
    case 'categorical': {
      const map = new Map<string, number>();
      for (const c of a.categories) map.set(c.label, (map.get(c.label) ?? 0) + c.count);
      for (const c of (b as CategoricalDataset).categories) map.set(c.label, (map.get(c.label) ?? 0) + c.count);
      const categories = [...map.entries()].map(([label, count]) => ({ label, count }));
      return deepFreeze({ kind: 'categorical', id, categories, meta }) as unknown as T;
    }
    case 'bivariate':
      return deepFreeze({
        kind: 'bivariate',
        id,
        points: [...a.points, ...(b as BivariateDataset).points],
        meta,
      }) as unknown as T;
    case 'series':
      return deepFreeze({
        kind: 'series',
        id,
        points: [...a.points, ...(b as SeriesDataset).points].sort((p, q) => p.t - q.t),
        meta,
      }) as unknown as T;
    case 'multi-series':
      return deepFreeze({
        kind: 'multi-series',
        id,
        series: [...a.series, ...(b as MultiSeriesDataset).series],
        meta,
      }) as unknown as T;
    case 'grouped':
      return deepFreeze({
        kind: 'grouped',
        id,
        bins: [...a.bins, ...(b as GroupedDataset).bins].sort((x, y) => x.min - y.min),
        meta,
      }) as unknown as T;
    default:
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.WRONG_KIND,
        'mergeDatasets',
        `mergeDatasets does not support dataset kind "${a.kind}".`,
      );
  }
}

export function rebinDataset(
  ds: RawDataset | FreqDataset | GroupedDataset,
  binCountOrEdges: number | readonly number[],
  options?: DatasetOptions,
): GroupedDataset {
  assertValidDataset(ds, 'rebinDataset');
  if (ds.kind !== 'raw' && ds.kind !== 'freq' && ds.kind !== 'grouped') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'rebinDataset',
      `rebinDataset requires raw, freq, or grouped dataset (received "${(ds as { kind: string }).kind}").`,
    );
  }
  const opts = validateOptions(options, 'rebinDataset');
  const id = opts.id ?? `${ds.id}_rebinned`;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;

  const raw = expandToRaw(ds);
  if (raw.values.length === 0) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'rebinDataset',
      'Cannot rebin an empty dataset.',
    );
  }

  let edges: number[];
  if (typeof binCountOrEdges === 'number') {
    const k = validateInteger(binCountOrEdges, 'rebinDataset', 'binCount');
    if (k < 1 || k > 1000) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'rebinDataset',
        `binCount must be in [1, 1000] (received ${k}).`,
      );
    }
    let min = Infinity;
    let max = -Infinity;
    for (const v of raw.values) {
      if (v < min) min = v;
      if (v > max) max = v;
    }
    if (min === max) {
      min -= 0.5;
      max += 0.5;
    }
    const width = (max - min) / k;
    edges = [];
    for (let i = 0; i <= k; i += 1) {
      edges.push(i === k ? max : min + i * width);
    }
  } else {
    const arr = assertArray(binCountOrEdges, 'rebinDataset', 'edges');
    if (arr.length < 2) {
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_INPUT,
        'rebinDataset',
        'Bin edges must contain at least 2 numbers.',
      );
    }
    edges = arr.map((v, i) => validateFinite(v, 'rebinDataset', `edges[${i}]`));
    for (let i = 1; i < edges.length; i += 1) {
      const prev = edges[i - 1] ?? 0;
      const curr = edges[i] ?? 0;
      if (curr <= prev) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.INVALID_INPUT,
          'rebinDataset',
          'Bin edges must be strictly increasing.',
        );
      }
    }
  }

  const counts = new Array<number>(edges.length - 1).fill(0);
  const firstEdge = edges[0] ?? 0;
  const lastEdge = edges[edges.length - 1] ?? 0;
  for (const v of raw.values) {
    if (v < firstEdge || v > lastEdge) continue;
    for (let i = 0; i < counts.length; i += 1) {
      const lo = edges[i] ?? 0;
      const hi = edges[i + 1] ?? 0;
      const isLast = i === counts.length - 1;
      if ((v >= lo && v < hi) || (isLast && v >= lo && v <= hi)) {
        counts[i] = (counts[i] ?? 0) + 1;
        break;
      }
    }
  }

  const bins: GroupedBin[] = counts.map((freq, i) => ({
    min: edges[i] ?? 0,
    max: edges[i + 1] ?? 0,
    freq,
  }));

  return deepFreeze({ kind: 'grouped', id, bins, meta });
}

export function trimDataset(
  ds: RawDataset | FreqDataset,
  proportion = 0.1,
  options?: DatasetOptions,
): RawDataset {
  assertValidDataset(ds, 'trimDataset');
  if (ds.kind !== 'raw' && ds.kind !== 'freq') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'trimDataset',
      `trimDataset requires raw or freq dataset (received "${(ds as { kind: string }).kind}").`,
    );
  }
  const prop = validateFinite(proportion, 'trimDataset', 'proportion');
  if (prop < 0 || prop >= 0.5) {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.INVALID_INPUT,
      'trimDataset',
      `Trim proportion must be in [0, 0.5) (received ${prop}).`,
    );
  }
  const opts = validateOptions(options, 'trimDataset');
  const id = opts.id ?? `${ds.id}_trimmed`;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;
  const raw = expandToRaw(ds);
  const sorted = [...raw.values].sort((a, b) => a - b);
  const k = Math.floor(sorted.length * prop);
  const trimmed = sorted.slice(k, sorted.length - k);
  return deepFreeze({ kind: 'raw', id, values: trimmed, meta });
}

export function expandToRaw(
  ds: RawDataset | FreqDataset | GroupedDataset,
  options?: DatasetOptions,
): RawDataset {
  assertValidDataset(ds, 'expandToRaw');
  const opts = validateOptions(options, 'expandToRaw');
  const id = opts.id ?? `${ds.id}_raw`;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;
  const MAX_EXPANDED = 1_000_000;

  if (ds.kind === 'raw') {
    return deepFreeze({ kind: 'raw', id, values: [...ds.values], meta });
  }
  if (ds.kind === 'freq') {
    const values: number[] = [];
    for (const entry of ds.entries) {
      const count = Math.round(entry.freq);
      if (values.length + count > MAX_EXPANDED) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.LIMIT_EXCEEDED,
          'expandToRaw',
          `Expanded dataset size exceeds limit (${MAX_EXPANDED}).`,
        );
      }
      for (let i = 0; i < count; i += 1) values.push(entry.value);
    }
    return deepFreeze({ kind: 'raw', id, values, meta });
  }
  if (ds.kind === 'grouped') {
    const values: number[] = [];
    for (const bin of ds.bins) {
      const mid = (bin.min + bin.max) / 2;
      const count = Math.round(bin.freq);
      if (values.length + count > MAX_EXPANDED) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.LIMIT_EXCEEDED,
          'expandToRaw',
          `Expanded dataset size exceeds limit (${MAX_EXPANDED}).`,
        );
      }
      for (let i = 0; i < count; i += 1) values.push(mid);
    }
    return deepFreeze({ kind: 'raw', id, values, meta });
  }

  throw new FastStatsError(
    FASTSTATS_ERROR_CODES.WRONG_KIND,
    'expandToRaw',
    `expandToRaw does not support dataset kind "${(ds as Dataset).kind}".`,
  );
}

export function extractSlice(
  ds: Dataset,
  selector: string | number,
  options?: DatasetOptions,
): RawDataset {
  assertValidDataset(ds, 'extractSlice');
  const opts = validateOptions(options, 'extractSlice');
  const id = opts.id ?? `${ds.id}_slice`;
  const meta = opts.meta ? buildMeta(opts.meta) : ds.meta;

  switch (ds.kind) {
    case 'bivariate': {
      if (selector === 'x') return deepFreeze({ kind: 'raw', id, values: ds.points.map((p) => p.x), meta });
      if (selector === 'y') return deepFreeze({ kind: 'raw', id, values: ds.points.map((p) => p.y), meta });
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'extractSlice', 'Use "x" or "y" for bivariate.');
    }
    case 'series': {
      if (selector === 't') return deepFreeze({ kind: 'raw', id, values: ds.points.map((p) => p.t), meta });
      if (selector === 'y') return deepFreeze({ kind: 'raw', id, values: ds.points.map((p) => p.y), meta });
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'extractSlice', 'Use "t" or "y" for series.');
    }
    case 'multi-series': {
      const found =
        typeof selector === 'number'
          ? ds.series[selector]
          : ds.series.find((s) => s.name === selector);
      if (!found) {
        throw new FastStatsError(
          FASTSTATS_ERROR_CODES.NOT_FOUND,
          'extractSlice',
          `Series "${String(selector)}" not found in multi-series dataset.`,
        );
      }
      return deepFreeze({ kind: 'raw', id, values: found.points.map((p) => p.y), meta });
    }
    case 'contingency': {
      if (typeof selector === 'number') {
        const row = ds.matrix[selector];
        if (!row) {
          throw new FastStatsError(FASTSTATS_ERROR_CODES.NOT_FOUND, 'extractSlice', `Row ${selector} not found.`);
        }
        return deepFreeze({ kind: 'raw', id, values: [...row], meta });
      }
      const rIdx = ds.rowLabels.indexOf(selector);
      if (rIdx >= 0) {
        return deepFreeze({ kind: 'raw', id, values: [...(ds.matrix[rIdx] ?? [])], meta });
      }
      const cIdx = ds.colLabels.indexOf(selector);
      if (cIdx >= 0) {
        return deepFreeze({ kind: 'raw', id, values: ds.matrix.map((r) => r[cIdx] ?? 0), meta });
      }
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.NOT_FOUND,
        'extractSlice',
        `Row or column "${selector}" not found in contingency table.`,
      );
    }
    case 'rv': {
      if (selector === 'x') return deepFreeze({ kind: 'raw', id, values: ds.outcomes.map((o) => o.x), meta });
      if (selector === 'p') return deepFreeze({ kind: 'raw', id, values: ds.outcomes.map((o) => o.p), meta });
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'extractSlice', 'Use "x" or "p" for rv.');
    }
    case 'freq': {
      if (selector === 'value') return deepFreeze({ kind: 'raw', id, values: ds.entries.map((e) => e.value), meta });
      if (selector === 'freq') return deepFreeze({ kind: 'raw', id, values: ds.entries.map((e) => e.freq), meta });
      throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_OPTION, 'extractSlice', 'Use "value" or "freq" for freq.');
    }
    case 'grouped': {
      if (selector === 'midpoint') {
        return deepFreeze({ kind: 'raw', id, values: ds.bins.map((b) => (b.min + b.max) / 2), meta });
      }
      if (selector === 'freq') return deepFreeze({ kind: 'raw', id, values: ds.bins.map((b) => b.freq), meta });
      throw new FastStatsError(
        FASTSTATS_ERROR_CODES.INVALID_OPTION,
        'extractSlice',
        'Use "midpoint" or "freq" for grouped.',
      );
    }
    case 'categorical':
      return deepFreeze({ kind: 'raw', id, values: ds.categories.map((c) => c.count), meta });
    case 'raw':
      return deepFreeze({ kind: 'raw', id, values: [...ds.values], meta });
  }
}

export function convolveRV(id: Identifier, a: RVDataset, b: RVDataset, options?: DatasetOptions): RVDataset;
export function convolveRV(a: RVDataset, b: RVDataset, options?: DatasetOptions): RVDataset;
export function convolveRV(
  arg1: Identifier | RVDataset,
  arg2: RVDataset,
  arg3?: RVDataset | DatasetOptions,
  arg4?: DatasetOptions,
): RVDataset {
  let id: Identifier;
  let a: RVDataset;
  let b: RVDataset;
  let opts: DatasetOptions;

  if (typeof arg1 === 'string') {
    id = validateId(arg1, 'convolveRV');
    a = arg2;
    b = arg3 as RVDataset;
    opts = validateOptions(arg4, 'convolveRV');
  } else {
    a = arg1;
    b = arg2;
    opts = validateOptions(arg3, 'convolveRV');
    id = opts.id ?? nextAutoId('rv_conv');
  }

  assertValidDataset(a, 'convolveRV');
  assertValidDataset(b, 'convolveRV');
  if (a.kind !== 'rv' || b.kind !== 'rv') {
    throw new FastStatsError(
      FASTSTATS_ERROR_CODES.WRONG_KIND,
      'convolveRV',
      'convolveRV requires two RVDataset inputs.',
    );
  }

  const acc = new Map<number, number>();
  for (const oa of a.outcomes) {
    for (const ob of b.outcomes) {
      const sumX = Number((oa.x + ob.x).toFixed(12));
      const cleanX = Object.is(sumX, -0) ? 0 : sumX;
      acc.set(cleanX, (acc.get(cleanX) ?? 0) + oa.p * ob.p);
    }
  }

  const outcomes: RVOutcome[] = [...acc.entries()]
    .sort((x, y) => x[0] - y[0])
    .map(([x, p]) => ({ x, p }));

  return deepFreeze({
    kind: 'rv',
    id,
    outcomes,
    meta: opts.meta ? buildMeta(opts.meta) : a.meta,
  });
}

export function setMeta<T extends Dataset>(ds: T, patch: DatasetMeta): T {
  assertValidDataset(ds, 'setMeta');
  assertPlainObject(patch, 'setMeta');
  const merged = deepFreeze({ ...(ds.meta ?? DEFAULT_META), ...patch });
  return deepFreeze({ ...ds, meta: merged }) as unknown as T;
}

export function getMeta(ds: Dataset): Readonly<DatasetMeta>;
export function getMeta(
  ds: Dataset,
  key: string
): string | number | boolean | bigint | object | null | undefined;
export function getMeta(ds: Dataset, key?: string) {
  assertValidDataset(ds, 'getMeta');
  const meta = ds.meta ?? DEFAULT_META;
  if (key !== undefined) {
    return (meta as Record<string, string | number | boolean | bigint | object | null>)[key];
  }
  return deepFreeze({ ...DEFAULT_META, ...meta });
}

// ---------------------------------------------------------------------------
// 3c + 6: Guards, Compatibility & Formatting (4)
// ---------------------------------------------------------------------------

export function isValidDataset(value: unknown): value is Dataset {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const rec = value as Record<string, unknown>;
  if (typeof rec['kind'] !== 'string' || !CORE_KINDS.includes(rec['kind'] as CoreEntityKind)) {
    return false;
  }
  if (typeof rec['id'] !== 'string' || !/^[A-Za-z][A-Za-z0-9_-]*$/.test(rec['id'])) {
    return false;
  }
  switch (rec['kind'] as CoreEntityKind) {
    case 'raw':
      return Array.isArray(rec['values']);
    case 'freq':
      return Array.isArray(rec['entries']);
    case 'grouped':
      return Array.isArray(rec['bins']);
    case 'categorical':
      return Array.isArray(rec['categories']);
    case 'bivariate':
    case 'series':
      return Array.isArray(rec['points']);
    case 'contingency':
      return Array.isArray(rec['rowLabels']) && Array.isArray(rec['colLabels']) && Array.isArray(rec['matrix']);
    case 'multi-series':
      return Array.isArray(rec['series']);
    case 'rv':
      return Array.isArray(rec['outcomes']);
  }
}

export function isDatasetType<K extends CoreEntityKind>(
  value: unknown,
  kind: K,
): value is Extract<Dataset, { kind: K }> {
  return isValidDataset(value) && value.kind === kind;
}

export function isCompatible(a: Dataset, b: Dataset): boolean {
  if (!isValidDataset(a) || !isValidDataset(b)) return false;
  return a.kind === b.kind;
}

export interface FormatNumberOptions {
  readonly precision?: number | undefined;
  readonly trimTrailingZeros?: boolean | undefined;
  readonly locale?: 'vi' | 'en' | undefined;
}

export function formatNumber(value: number, options: FormatNumberOptions = {}): string {
  assertPlainObject(options, 'formatNumber');
  rejectUnknownKeys(options, ['precision', 'trimTrailingZeros', 'locale'], 'formatNumber');
  if (!Number.isFinite(value)) return String(value);
  const clean = Object.is(value, -0) ? 0 : value;
  const precision = options.precision !== undefined ? Math.max(0, Math.min(15, Math.floor(options.precision))) : 4;
  let formatted = clean.toFixed(precision);
  if (options.trimTrailingZeros ?? true) {
    if (formatted.includes('.')) {
      formatted = formatted.replace(/\.?0+$/, '');
    }
  }
  if (formatted === '-0') formatted = '0';
  if (options.locale === 'vi') {
    formatted = formatted.replace('.', ',');
  }
  return formatted;
}
