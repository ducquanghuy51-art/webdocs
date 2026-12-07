import type { DelimitedOptions, LegendItem, LegendSpec, Table, TableOptions } from '../types/index.js';
/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export declare function encodeJson(target: unknown): string;
/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export declare function decodeJson<T = unknown>(json: string): Readonly<T>;
/** Export an array of records into an immutable Table structure. */
export declare function exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table;
/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export declare function exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string;
export interface BuildLegendOptions {
    readonly title?: string | undefined;
}
/** Build an immutable LegendSpec from legend items. */
export declare function buildLegend(items: readonly LegendItem[], options?: BuildLegendOptions): LegendSpec;
/** Render a LegendSpec or LegendItem[] as SVG, Markdown, or plain text. */
export declare function renderLegend(legendOrItems: LegendSpec | readonly LegendItem[], format?: 'svg' | 'markdown' | 'text'): string;
