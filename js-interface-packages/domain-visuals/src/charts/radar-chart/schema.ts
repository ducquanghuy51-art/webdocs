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
import { boxesOf, centerX, centerY, checkCount, segmentsOf } from '../shared/drawing-checks.js';
import { optionalNumber, uniqueLabels } from '../shared/optional-checks.js';
import { formatVi } from '../shared/vi-number.js';
import { MAX_AXES, MAX_SERIES, MIN_AXES, scaleTop } from './limits.js';
import type { RadarChartData } from './types.js';

export const radarChartSchema: readonly DomainFieldSpec[] = [
  { name: 'axes', kind: 'array', required: true },
  { name: 'series', kind: 'array', required: true },
];

export function validateRadarChart(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['axes', 'series', 'maxValue']);
  if (optionalNumber(issues, input.maxValue, 'maxValue') && (input.maxValue as number) <= 0) {
    issues.push({ path: 'maxValue', message: 'Cần số dương.' });
  }
  if (!expectList(issues, input.axes, 'axes', { min: MIN_AXES, max: MAX_AXES })) return issues;
  input.axes.forEach((axis, index) => expectText(issues, axis, `axes[${index}]`));
  const count = input.axes.length;
  if (!expectList(issues, input.series, 'series', { max: MAX_SERIES })) return issues;
  input.series.forEach((series, index) => {
    const path = `series[${index}]`;
    if (!expectRecord(issues, series, path)) return;
    expectKnownKeys(issues, series, path, ['label', 'values']);
    expectText(issues, series.label, `${path}.label`);
    if (!expectList(issues, series.values, `${path}.values`, { min: count, max: count })) return;
    series.values.forEach((value, i) => expectNumber(issues, value, `${path}.values[${i}]`, { min: 0 }));
  });
  uniqueLabels(issues, input.series, 'series');
  return issues;
}

/** Mỗi đỉnh cách tâm một đoạn tỉ lệ với giá trị, đúng hướng trục của nó. */
const checkVertices: ScienceRule<RadarChartData>['checkDrawing'] = (drawing, data) => {
  const { axes, series } = data;
  const maxValue = scaleTop(data);
  const vertices = boxesOf(drawing, 'vertex');
  if (vertices.length === 0) return [];
  const spokes = segmentsOf(drawing, 'spoke');
  const counts = [...checkCount('spoke', spokes.length, axes.length), ...checkCount('vertex', vertices.length, axes.length * series.length)];
  if (counts.length > 0) return counts;
  return series.flatMap(({ values }, s) =>
    values.flatMap((value, i) => {
      const { x1, y1, x2, y2 } = spokes[i];
      const vertex = vertices[s * axes.length + i];
      const ratio = value / maxValue;
      const off = Math.hypot(centerX(vertex) - (x1 + (x2 - x1) * ratio), centerY(vertex) - (y1 + (y2 - y1) * ratio));
      return off <= 1 ? [] : [{ path: `series[${s}].values[${i}]`, message: 'Đỉnh vẽ không đúng vị trí trên trục.' }];
    }),
  );
};

const checkRange = (data: RadarChartData): readonly ContractIssue[] => {
  const maxValue = scaleTop(data);
  return data.series.flatMap(({ values }, s) =>
    values.flatMap((value, i) =>
      value <= maxValue
        ? []
        : [{ path: `series[${s}].values[${i}]`, message: `Giá trị ${formatVi(value)} vượt vành ngoài ${formatVi(maxValue)}; đặt lại maxValue.` }],
    ),
  );
};

export const radarChartScienceRules: readonly ScienceRule<RadarChartData>[] = [
  { id: 'common-scale', statementVi: 'Mọi trục chung một thang từ 0 ở tâm đến maxValue ở vành ngoài.', check: checkRange, checkDrawing: checkVertices },
];
