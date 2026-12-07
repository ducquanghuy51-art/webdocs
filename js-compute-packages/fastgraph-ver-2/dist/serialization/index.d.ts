import type { BigRat, DelimitedOptions, GraphEntity, RenderMatrixOptions, RenderProofBoxOptions, RenderTableOptions, RenderTraceOptions, Table, TableOptions, TrueFalseItem, TrueFalseItemInput } from '../types/index.js';
/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export declare function encodeJson(target: unknown): string;
/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export declare function decodeJson<T = unknown>(json: string): Readonly<T>;
/** Export an array of records into an immutable Table structure. */
export declare function exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table;
/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export declare function exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string;
/** Render a vertex degree summary table for a GraphEntity. */
export declare function renderDegreeTable(graph: GraphEntity, options?: RenderTableOptions): string;
/** Render a 2D matrix of numbers, strings, or BigRats into aligned text. */
export declare function renderMatrix(matrix: readonly (readonly (number | string | bigint | BigRat)[])[], options?: RenderMatrixOptions): string;
/** Render a step-by-step algorithm trace table from an array of step records. */
export declare function renderTraceTable(steps: readonly Record<string, unknown>[], options?: RenderTraceOptions): string;
/** Render a bordered proof or theorem box with a title and body lines. */
export declare function renderProofBox(title: string, lines: readonly string[], options?: RenderProofBoxOptions): string;
/** Generate a human-readable Eulerian circuit/trail explanation for a GraphEntity. */
export declare function explainEuler(graph: GraphEntity): string;
/** Normalize and freeze a list of True/False assessment items. */
export declare function buildTrueFalseItems(items: readonly TrueFalseItemInput[]): readonly TrueFalseItem[];
