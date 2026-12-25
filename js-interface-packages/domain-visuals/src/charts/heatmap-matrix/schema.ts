import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { checkCount } from '../shared/drawing-checks.js';
import { optionalNumber } from '../shared/optional-checks.js';
import { formatVi } from '../shared/vi-number.js';
import { MAX_SIDE } from './limits.js';
import { heatScale } from './scale.js';
import type { HeatmapMatrixData } from './types.js';

export const heatmapMatrixSchema: readonly DomainFieldSpec[] = [
  { name: 'rowLabels', kind: 'array', required: true },
  { name: 'columnLabels', kind: 'array', required: true },
  { name: 'values', kind: 'array', required: true },
];

export function validateHeatmapMatrix(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['rowLabels', 'columnLabels', 'values', 'min', 'max']);
  optionalNumber(issues, input.min, 'min');
  optionalNumber(issues, input.max, 'max');
  const sizes = (['rowLabels', 'columnLabels'] as const).map((key) => {
    const labels = input[key];
    if (!expectList(issues, labels, key, { max: MAX_SIDE })) return undefined;
    labels.forEach((label, index) => expectText(issues, label, `${key}[${index}]`));
    return labels.length;
  });
  const [rows, columns] = sizes;
  if (rows === undefined || columns === undefined) return issues;
  if (!expectList(issues, input.values, 'values', { min: rows, max: rows })) return issues;
  input.values.forEach((row, r) => {
    if (!expectList(issues, row, `values[${r}]`, { min: columns, max: columns })) return;
    row.forEach((value, c) => expectNumber(issues, value, `values[${r}][${c}]`));
  });
  return issues;
}

/** Giá trị nằm ngoài thang sẽ bị tô như đầu thang, người xem đọc sai độ lớn. */
const checkRange = (data: HeatmapMatrixData): readonly ContractIssue[] => {
  const { lo, hi } = heatScale(data);
  if (data.min !== undefined && data.max !== undefined && data.max <= data.min) {
    return [{ path: 'max', message: `Đầu trên của thang (${formatVi(data.max)}) phải lớn hơn đầu dưới (${formatVi(data.min)}).` }];
  }
  return data.values.flatMap((row, r) =>
    row.flatMap((value, c) =>
      value < lo || value > hi
        ? [{ path: `values[${r}][${c}]`, message: `Giá trị ${formatVi(value)} nằm ngoài thang màu từ ${formatVi(lo)} đến ${formatVi(hi)}.` }]
        : [],
    ),
  );
};

export const heatmapMatrixScienceRules: readonly ScienceRule<HeatmapMatrixData>[] = [
  {
    id: 'colour-follows-value',
    statementVi: 'Độ đậm của ô tăng theo giá trị (thang một phía) hoặc theo độ lớn so với 0 (thang hai phía).',
    check: checkRange,
    checkDrawing: (drawing, data) => {
      const { strength } = heatScale(data);
      const alphas = [...drawing.svg.matchAll(/data-part="cell"[^>]*fill-opacity="([\d.]+)"/g)].map((match) => Number(match[1]));
      if (alphas.length === 0) return [];
      const flat = data.values.flat();
      const found = checkCount('cell', alphas.length, flat.length);
      if (found.length > 0) return found;
      const order = flat.map((value, index) => ({ strength: strength(value), alpha: alphas[index] })).sort((a, b) => a.strength - b.strength);
      return order.some((item, index) => index > 0 && item.alpha < order[index - 1].alpha - 1e-9)
        ? [{ path: 'values', message: 'Độ đậm của ô không cùng thứ tự với giá trị.' }]
        : [];
    },
  },
];
