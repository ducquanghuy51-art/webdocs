import { FastStatsError, FASTSTATS_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, rejectUnknownKeys } from '../internal/validation/index.js';
import { isValidDataset } from '../core/datasets.js';
import { buildScene, chartLayer, fitViewport } from '../ir/index.js';
function replacer(_key, value) {
    if (typeof value === 'bigint') {
        return { __type: 'bigint', value: value.toString() };
    }
    if (typeof value === 'number') {
        if (Number.isNaN(value))
            return { __type: 'special-number', value: 'NaN' };
        if (value === Infinity)
            return { __type: 'special-number', value: 'Infinity' };
        if (value === -Infinity)
            return { __type: 'special-number', value: '-Infinity' };
    }
    return value;
}
function reviver(_key, value) {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        const rec = value;
        if (rec['__type'] === 'bigint' && typeof rec['value'] === 'string') {
            return BigInt(rec['value']);
        }
        if (rec['__type'] === 'special-number' && typeof rec['value'] === 'string') {
            if (rec['value'] === 'NaN')
                return Number.NaN;
            if (rec['value'] === 'Infinity')
                return Number.POSITIVE_INFINITY;
            if (rec['value'] === '-Infinity')
                return Number.NEGATIVE_INFINITY;
        }
    }
    return value;
}
/** Serialize any payload or entity to schema-versioned JSON (BigInt & ±Infinity safe). */
export function encodeJson(target) {
    try {
        return JSON.stringify({
            schemaVersion: '2.0',
            package: 'faststats',
            data: target,
        }, replacer);
    }
    catch (err) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.IO_ERROR, 'encodeJson', `Failed to serialize payload: ${err instanceof Error ? err.message : String(err)}`, { reason: 'serialize-failed' });
    }
}
/** Decode and validate JSON created by encodeJson into a deeply frozen payload. */
export function decodeJson(json) {
    if (typeof json !== 'string' || json.trim().length === 0) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.IO_ERROR, 'decodeJson', 'Input JSON must be a non-empty string.', { reason: 'empty-json' });
    }
    let parsed;
    try {
        parsed = JSON.parse(json, reviver);
    }
    catch (err) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.IO_ERROR, 'decodeJson', `Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}`, { reason: 'json-parse-error' });
    }
    if (parsed === null ||
        typeof parsed !== 'object' ||
        Array.isArray(parsed) ||
        parsed['schemaVersion'] !== '2.0' ||
        parsed['package'] !== 'faststats' ||
        !('data' in parsed)) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.IO_ERROR, 'decodeJson', 'JSON envelope does not match faststats v2.0 schema.', { reason: 'schema-mismatch' });
    }
    return deepFreeze(parsed.data);
}
/** Export an array of records into an immutable Table structure. */
export function exportTable(records, options = {}) {
    assertPlainObject(options, 'exportTable');
    rejectUnknownKeys(options, ['columns', 'headers'], 'exportTable');
    if (!Array.isArray(records)) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'exportTable', 'Expected an array of records.');
    }
    const first = records[0];
    const columns = options.columns ?? (first ? Object.keys(first) : []);
    const headers = options.headers ?? columns;
    if (headers.length !== columns.length) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.INVALID_INPUT, 'exportTable', 'Headers length must match columns length.', { reason: 'header-column-mismatch' });
    }
    const rows = records.map((rec) => columns.map((col) => rec[col] ?? null));
    return deepFreeze({
        kind: 'table',
        headers: [...headers],
        rows,
    });
}
function escapeCsvCell(cell, delimiter) {
    const s = cell === null || cell === undefined ? '' : String(cell);
    if (s.includes(delimiter) || s.includes('"') || s.includes('\n') || s.includes('\r')) {
        return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
}
/** Export a Table or array of records to RFC 4180 delimited text (CSV/TSV). */
export function exportDelimited(tableOrRecords, options = {}) {
    assertPlainObject(options, 'exportDelimited');
    rejectUnknownKeys(options, ['delimiter', 'includeHeader'], 'exportDelimited');
    const delimiter = options.delimiter ?? ',';
    const includeHeader = options.includeHeader ?? true;
    const table = Array.isArray(tableOrRecords)
        ? exportTable(tableOrRecords)
        : tableOrRecords;
    const lines = [];
    if (includeHeader) {
        lines.push(table.headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
    }
    for (let i = 0; i < table.rows.length; i += 1) {
        const row = table.rows[i];
        if (row) {
            lines.push(row.map((cell) => escapeCsvCell(cell, delimiter)).join(delimiter));
        }
    }
    return lines.join('\n');
}
/** Export a Dataset and chart kind into an immutable SceneIR payload for external plot engines. */
export function exportForPlotEngine(ds, kind, opts = {}) {
    if (!isValidDataset(ds)) {
        throw new FastStatsError(FASTSTATS_ERROR_CODES.WRONG_KIND, 'exportForPlotEngine', 'Expected a valid faststats Dataset.');
    }
    assertPlainObject(opts, 'exportForPlotEngine');
    rejectUnknownKeys(opts, ['theme', 'width', 'height', 'title', 'grid', 'showAxes'], 'exportForPlotEngine');
    const viewport = fitViewport({ x: [0, 10], y: [0, 10] }, {
        width: opts.width,
        height: opts.height,
        grid: opts.grid,
    });
    const layer = chartLayer(ds, kind, viewport, opts.theme ?? 'sgk-vietnam');
    const scene = buildScene(layer, {
        theme: opts.theme ?? 'sgk-vietnam',
        title: opts.title ?? `${ds.id} (${kind})`,
        width: viewport.width,
        height: viewport.height,
        bounds: viewport.bounds,
        grid: viewport.grid,
        showAxes: opts.showAxes,
    });
    return deepFreeze({
        kind: 'plot-engine-export',
        chartKind: kind,
        datasetId: ds.id,
        datasetKind: ds.kind,
        scene,
    });
}
