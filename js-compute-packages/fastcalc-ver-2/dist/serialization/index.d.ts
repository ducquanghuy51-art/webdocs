import type { DelimitedOptions, Table, TableOptions, VariationModelColumn } from '../types/index.js';
import { type EvaluableTarget, type VariationTableResult } from '../compute/index.js';
import { type PiecewiseEntity } from '../core/factories.js';
/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export declare function encodeJson(target: unknown): string;
/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export declare function decodeJson<T = unknown>(json: string): Readonly<T>;
/** Export an array of records into an immutable Table structure. */
export declare function exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table;
/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export declare function exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string;
export interface VariationModel {
    readonly kind: 'variation-model';
    readonly range: readonly [number, number];
    readonly xValues: readonly string[];
    readonly derivativeSigns: readonly string[];
    readonly yValues: readonly string[];
    readonly trends: readonly ('increasing' | 'decreasing' | 'constant' | 'undefined')[];
    readonly doubleBarIndices: readonly number[];
    readonly columns: readonly VariationModelColumn[];
    readonly markdown: string;
    readonly latex: string;
}
/** Build a structured, deeply frozen variation model from a VariationTableResult or function. */
export declare function buildVariationModel(targetOrTable: VariationTableResult | EvaluableTarget, range?: readonly [number, number]): VariationModel;
/** Build an immutable sign table for a function on a given range. */
export declare function buildSignTable(target: EvaluableTarget, range?: readonly [number, number]): Table;
/** Build an immutable summary table of branches for a PiecewiseEntity. */
export declare function buildPiecewiseTable(piecewise: PiecewiseEntity): Table;
