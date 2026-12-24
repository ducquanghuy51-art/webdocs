import { computeBindingEnergy } from '../compute/nuclear.js';
import { computeRadioactiveDecay } from '../compute/reactions.js';
import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertKind, validateInteger } from '../internal/validation/index.js';
import type {
  NucleusEntity,
  RadioactiveSampleEntity,
  SerializedEnvelope,
  SpectralSeriesResult,
  TableColumn,
  TableData,
} from '../types/index.js';

function replacer(_key: string, value: unknown): unknown {
  if (typeof value === 'bigint') {
    return { __type: 'bigint', value: value.toString() };
  }
  if (typeof value === 'number') {
    if (Number.isNaN(value)) {
      return { __type: 'special-number', value: 'NaN' };
    }
    if (value === Number.POSITIVE_INFINITY) {
      return { __type: 'special-number', value: 'Infinity' };
    }
    if (value === Number.NEGATIVE_INFINITY) {
      return { __type: 'special-number', value: '-Infinity' };
    }
  }
  return value;
}

function reviver(_key: string, value: unknown): unknown {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const rec = value as Record<string, unknown>;
    if (rec['__type'] === 'bigint' && typeof rec['value'] === 'string') {
      return BigInt(rec['value']);
    }
    if (rec['__type'] === 'special-number' && typeof rec['value'] === 'string') {
      if (rec['value'] === 'NaN') return Number.NaN;
      if (rec['value'] === 'Infinity') return Number.POSITIVE_INFINITY;
      if (rec['value'] === '-Infinity') return Number.NEGATIVE_INFINITY;
    }
  }
  return value;
}

export function encodeJson<T>(target: T, pretty = true): string {
  const envelope: SerializedEnvelope<T> = {
    schemaVersion: '2.0',
    package: 'fastnuclearquantum',
    data: target,
  };
  try {
    return JSON.stringify(envelope, replacer, pretty ? 2 : 0);
  } catch (err) {
    throw new FastNuclearQuantumError(
      'IO_ERROR',
      'encodeJson',
      'Failed to serialize payload to JSON.',
      { cause: err instanceof Error ? err.message : String(err) },
    );
  }
}

export function decodeJson<T = unknown>(json: string): T {
  if (typeof json !== 'string' || json.trim().length === 0) {
    throw new FastNuclearQuantumError(
      'PARSE_ERROR',
      'decodeJson',
      'Expected a non-empty JSON string.',
      { field: 'json' },
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(json, reviver);
  } catch (err) {
    throw new FastNuclearQuantumError(
      'PARSE_ERROR',
      'decodeJson',
      'Invalid JSON syntax.',
      { cause: err instanceof Error ? err.message : String(err) },
    );
  }

  if (
    parsed === null ||
    typeof parsed !== 'object' ||
    (parsed as Record<string, unknown>)['schemaVersion'] !== '2.0' ||
    (parsed as Record<string, unknown>)['package'] !== 'fastnuclearquantum' ||
    !('data' in (parsed as Record<string, unknown>))
  ) {
    throw new FastNuclearQuantumError(
      'PARSE_ERROR',
      'decodeJson',
      'JSON does not match fastnuclearquantum schemaVersion 2.0 envelope.',
      { expected: '{ schemaVersion: "2.0", package: "fastnuclearquantum", data }' },
    );
  }

  return deepFreeze((parsed as SerializedEnvelope<T>).data) as T;
}

export function createTable(
  columns: readonly TableColumn[],
  rows: readonly Readonly<Record<string, string | number | boolean | null>>[],
  caption?: string,
): TableData {
  return deepFreeze({
    kind: 'table' as const,
    caption,
    columns: columns.map((c) => ({ ...c })),
    rows: rows.map((r) => ({ ...r })),
  });
}

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function toCsv(table: TableData): string {
  assertKind(table, 'table', 'toCsv', 'table');
  const header = table.columns
    .map((c) => escapeCsvCell(c.unit ? `${c.label} (${c.unit})` : c.label))
    .join(',');
  const lines = table.rows.map((row) =>
    table.columns.map((c) => escapeCsvCell(row[c.key])).join(','),
  );
  return [header, ...lines].join('\n');
}

export function spectralTable(seriesResult: SpectralSeriesResult): TableData {
  assertKind(seriesResult, 'spectral-series', 'spectralTable', 'seriesResult');
  const columns: TableColumn[] = [
    { key: 'line', label: 'Vạch phổ', align: 'left' },
    { key: 'transition', label: 'Chuyển mức', align: 'center' },
    { key: 'energyEv', label: 'Năng lượng ε', unit: 'eV', align: 'right' },
    { key: 'wavelengthNm', label: 'Bước sóng λ', unit: 'nm', align: 'right' },
    { key: 'frequencyTHz', label: 'Tần số f', unit: 'THz', align: 'right' },
    { key: 'region', label: 'Vùng phổ', align: 'left' },
  ];
  const rows = seriesResult.lines.map((line) => ({
    line: line.lineName,
    transition: `${line.fromN} → ${line.toN}`,
    energyEv: Number(line.energyEv.toFixed(4)),
    wavelengthNm: Number(line.wavelengthNm.toFixed(2)),
    frequencyTHz: Number((line.frequencyHz / 1e12).toFixed(2)),
    region: line.region,
  }));
  return createTable(
    columns,
    rows,
    `Dãy quang phổ ${seriesResult.series} (Z = ${seriesResult.atomicNumberZ})`,
  );
}

export function decayScheduleTable(
  sample: RadioactiveSampleEntity,
  halfLifeCount = 5,
): TableData {
  assertKind(sample, 'radioactive-sample', 'decayScheduleTable', 'sample');
  const steps = validateInteger(halfLifeCount, 'decayScheduleTable', 'halfLifeCount', 1, 20);
  const columns: TableColumn[] = [
    { key: 'milestone', label: 'Mốc thời gian', align: 'left' },
    { key: 'remainingPct', label: 'Còn lại N/N₀', unit: '%', align: 'right' },
    { key: 'remainingMassG', label: 'Khối lượng m(t)', unit: 'g', align: 'right' },
    { key: 'decayedMassG', label: 'Đã phân rã Δm', unit: 'g', align: 'right' },
    { key: 'daughterRatio', label: 'Tỉ số con/mẹ ΔN/N', align: 'right' },
    { key: 'activityBq', label: 'Độ phóng xạ H(t)', unit: 'Bq', align: 'right' },
  ];
  const rows = [];
  for (let k = 0; k <= steps; k++) {
    const res = computeRadioactiveDecay(sample, k * sample.halfLifeS);
    rows.push({
      milestone: k === 0 ? 't = 0' : `t = ${k}T`,
      remainingPct: Number((res.fractionRemaining * 100).toFixed(2)),
      remainingMassG: Number(res.remainingMassG.toFixed(4)),
      decayedMassG: Number(res.decayedMassG.toFixed(4)),
      daughterRatio: Number(res.daughterToParentCountRatio.toFixed(3)),
      activityBq: res.activityBq.toExponential(3),
    });
  }
  return createTable(columns, rows, `Bảng phân rã phóng xạ ${sample.isotope}`);
}

export function nuclideComparisonTable(nuclei: readonly NucleusEntity[]): TableData {
  const columns: TableColumn[] = [
    { key: 'nuclide', label: 'Hạt nhân', align: 'left' },
    { key: 'Z', label: 'Z', align: 'right' },
    { key: 'N', label: 'N', align: 'right' },
    { key: 'A', label: 'A', align: 'right' },
    { key: 'massDefectU', label: 'Độ hụt khối Δm', unit: 'u', align: 'right' },
    { key: 'bindingMeV', label: 'W_lk', unit: 'MeV', align: 'right' },
    { key: 'perNucleonMeV', label: 'ε_lk = W_lk/A', unit: 'MeV/nuclôn', align: 'right' },
  ];
  const rows = nuclei.map((n) => {
    const be = computeBindingEnergy(n);
    return {
      nuclide: `${n.symbol}-${n.massNumberA}`,
      Z: n.atomicNumberZ,
      N: n.neutronNumberN,
      A: n.massNumberA,
      massDefectU: Number(be.massDefectU.toFixed(5)),
      bindingMeV: Number(be.bindingEnergyMeV.toFixed(3)),
      perNucleonMeV: Number(be.bindingEnergyPerNucleonMeV.toFixed(4)),
    };
  });
  return createTable(columns, rows, 'So sánh năng lượng liên kết riêng các hạt nhân');
}
