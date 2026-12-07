import type { DelimitedOptions, SceneIR, Table, TableOptions, ThemeSpec } from '../types/index.js';
import { type Dataset } from '../core/datasets.js';
import { type ChartKind } from '../ir/index.js';
/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export declare function encodeJson(target: unknown): string;
/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export declare function decodeJson<T = unknown>(json: string): Readonly<T>;
/** Export an array of records into an immutable Table structure. */
export declare function exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table;
/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export declare function exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string;
export interface PlotEngineExportOptions {
    readonly theme?: string | ThemeSpec | undefined;
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly title?: string | undefined;
    readonly grid?: boolean | undefined;
    readonly showAxes?: boolean | undefined;
}
export interface PlotEnginePayload {
    readonly kind: 'plot-engine-export';
    readonly chartKind: ChartKind;
    readonly datasetId: string;
    readonly datasetKind: Dataset['kind'];
    readonly scene: SceneIR;
}
/** Export a Dataset and chart kind into an immutable SceneIR payload for external plot engines. */
export declare function exportForPlotEngine(ds: Dataset, kind: ChartKind, opts?: PlotEngineExportOptions): PlotEnginePayload;
