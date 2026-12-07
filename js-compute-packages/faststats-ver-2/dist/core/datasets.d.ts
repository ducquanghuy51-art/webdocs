import { EPSILON } from '../internal/math/index.js';
import type { BaseEntity, CoreEntityKind, Identifier } from '../types/index.js';
export { EPSILON };
export interface DatasetMeta extends Readonly<Record<string, unknown>> {
    readonly title?: string | undefined;
    readonly unit?: string | undefined;
    readonly source?: string | undefined;
    readonly locale?: 'vi' | 'en' | undefined;
    readonly precision?: number | undefined;
}
export declare const DEFAULT_META: Readonly<{
    title: string;
    unit: string;
    source: string;
    locale: 'vi' | 'en';
    precision: number;
}>;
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
export type Dataset = RawDataset | FreqDataset | GroupedDataset | CategoricalDataset | BivariateDataset | ContingencyDataset | SeriesDataset | MultiSeriesDataset | RVDataset;
export type DistributionKind = 'bernoulli' | 'binomial' | 'discrete-uniform' | 'geometric' | 'hypergeometric' | 'poisson';
export declare function createRaw(id: Identifier, values: readonly number[], options?: DatasetOptions): RawDataset;
export declare function createRaw(values: readonly number[], options?: DatasetOptions): RawDataset;
export declare function createFreq(id: Identifier, entries: readonly FreqEntry[], options?: DatasetOptions): FreqDataset;
export declare function createFreq(entries: readonly FreqEntry[], options?: DatasetOptions): FreqDataset;
export declare function createGrouped(id: Identifier, bins: readonly GroupedBin[], options?: DatasetOptions): GroupedDataset;
export declare function createGrouped(bins: readonly GroupedBin[], options?: DatasetOptions): GroupedDataset;
export declare function createCategorical(id: Identifier, categories: readonly CategoryEntry[], options?: DatasetOptions): CategoricalDataset;
export declare function createCategorical(categories: readonly CategoryEntry[], options?: DatasetOptions): CategoricalDataset;
export declare function createBivariate(id: Identifier, points: readonly BivariatePoint[], options?: DatasetOptions): BivariateDataset;
export declare function createBivariate(points: readonly BivariatePoint[], options?: DatasetOptions): BivariateDataset;
export interface ContingencyInput {
    readonly rowLabels: readonly string[];
    readonly colLabels: readonly string[];
    readonly matrix: readonly (readonly number[])[];
}
export declare function createContingency(id: Identifier, rowLabels: readonly string[], colLabels: readonly string[], matrix: readonly (readonly number[])[], options?: DatasetOptions): ContingencyDataset;
export declare function createContingency(id: Identifier, input: ContingencyInput, options?: DatasetOptions): ContingencyDataset;
export declare function createContingency(input: ContingencyInput, options?: DatasetOptions): ContingencyDataset;
export declare function createSeries(id: Identifier, points: readonly SeriesPoint[], options?: DatasetOptions): SeriesDataset;
export declare function createSeries(points: readonly SeriesPoint[], options?: DatasetOptions): SeriesDataset;
export declare function createMultiSeries(id: Identifier, series: readonly NamedSeries[], options?: DatasetOptions): MultiSeriesDataset;
export declare function createMultiSeries(series: readonly NamedSeries[], options?: DatasetOptions): MultiSeriesDataset;
export declare function createEmptyDataset(id: Identifier, kind?: CoreEntityKind, options?: DatasetOptions): Dataset;
export declare function createDataset(kind: CoreEntityKind, id: Identifier, data: unknown, options?: DatasetOptions): Dataset;
export declare function createRV(id: Identifier, outcomes: readonly RVOutcome[], options?: DatasetOptions): RVDataset;
export declare function createRV(outcomes: readonly RVOutcome[], options?: DatasetOptions): RVDataset;
export declare function createDistribution(id: Identifier, dist: DistributionKind, params: Readonly<Record<string, number>>, options?: DatasetOptions): RVDataset;
export declare function createDistribution(dist: DistributionKind, params: Readonly<Record<string, number>>, options?: DatasetOptions): RVDataset;
export declare function transformDataset<T extends Dataset>(ds: T, fn: (value: number, index: number) => number, options?: DatasetOptions): T;
export declare function filterDataset<T extends Dataset>(ds: T, predicate: (item: never, index: number) => boolean, options?: DatasetOptions & {
    readonly renormalize?: boolean;
}): T;
export declare function sortDataset<T extends Dataset>(ds: T, order?: 'asc' | 'desc', options?: DatasetOptions): T;
export declare function sliceDataset<T extends Dataset>(ds: T, start: number, end?: number, options?: DatasetOptions): T;
export declare function mergeDatasets<T extends Dataset>(id: Identifier, a: T, b: T, options?: DatasetOptions): T;
export declare function mergeDatasets<T extends Dataset>(a: T, b: T, options?: DatasetOptions): T;
export declare function rebinDataset(ds: RawDataset | FreqDataset | GroupedDataset, binCountOrEdges: number | readonly number[], options?: DatasetOptions): GroupedDataset;
export declare function trimDataset(ds: RawDataset | FreqDataset, proportion?: number, options?: DatasetOptions): RawDataset;
export declare function expandToRaw(ds: RawDataset | FreqDataset | GroupedDataset, options?: DatasetOptions): RawDataset;
export declare function extractSlice(ds: Dataset, selector: string | number, options?: DatasetOptions): RawDataset;
export declare function convolveRV(id: Identifier, a: RVDataset, b: RVDataset, options?: DatasetOptions): RVDataset;
export declare function convolveRV(a: RVDataset, b: RVDataset, options?: DatasetOptions): RVDataset;
export declare function setMeta<T extends Dataset>(ds: T, patch: DatasetMeta): T;
export declare function getMeta(ds: Dataset, key?: string): unknown;
export declare function isValidDataset(value: unknown): value is Dataset;
export declare function isDatasetType<K extends CoreEntityKind>(value: unknown, kind: K): value is Extract<Dataset, {
    kind: K;
}>;
export declare function isCompatible(a: Dataset, b: Dataset): boolean;
export interface FormatNumberOptions {
    readonly precision?: number | undefined;
    readonly trimTrailingZeros?: boolean | undefined;
    readonly locale?: 'vi' | 'en' | undefined;
}
export declare function formatNumber(value: number, options?: FormatNumberOptions): string;
