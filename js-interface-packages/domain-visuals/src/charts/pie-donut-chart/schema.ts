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
import { optionalNumber, optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { MAX_INNER_RATIO, MAX_SLICES } from './limits.js';
import type { PieDonutChartData } from './types.js';

export const pieDonutChartSchema: readonly DomainFieldSpec[] = [{ name: 'slices', kind: 'array', required: true }];

export function validatePieDonutChart(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['slices', 'innerRadiusRatio', 'centerLabel']);
  optionalNumber(issues, input.innerRadiusRatio, 'innerRadiusRatio', { min: 0, max: MAX_INNER_RATIO });
  optionalText(issues, input.centerLabel, 'centerLabel');
  if (Array.isArray(input.slices) && input.slices.length > MAX_SLICES) {
    issues.push({
      path: 'slices',
      message: `Biểu đồ tròn chỉ đọc được tối đa ${MAX_SLICES} nhóm, đang có ${input.slices.length}. Hãy gộp các nhóm nhỏ thành "Khác" hoặc dùng biểu đồ cột.`,
    });
    return issues;
  }
  if (!expectList(issues, input.slices, 'slices')) return issues;
  input.slices.forEach((slice, index) => {
    const path = `slices[${index}]`;
    if (!expectRecord(issues, slice, path)) return;
    expectKnownKeys(issues, slice, path, ['label', 'value']);
    expectText(issues, slice.label, `${path}.label`);
    expectNumber(issues, slice.value, `${path}.value`, { min: 0 });
  });
  uniqueLabels(issues, input.slices, 'slices');
  return issues;
}

/** Góc của mỗi lát, đo trên đường cung đã vẽ, phải tỉ lệ với giá trị. */
const checkAngles: ScienceRule<PieDonutChartData>['checkDrawing'] = (drawing, { slices }) => {
  const sweeps = [...drawing.svg.matchAll(/data-part="slice" data-sweep="([\d.]+)"/g)].map((match) => Number(match[1]));
  if (sweeps.length === 0) return [];
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const drawn = slices.flatMap((slice, index) => (slice.value > 0 ? [{ slice, index }] : []));
  if (drawn.length !== sweeps.length) return [{ path: 'slices', message: `Hình phải có ${drawn.length} lát.` }];
  return drawn.flatMap(({ slice, index }, i) =>
    Math.abs(sweeps[i] - (slice.value / total) * 360) <= 0.1
      ? []
      : [{ path: `slices[${index}].value`, message: 'Góc của lát không tỉ lệ với giá trị.' }],
  );
};

export const pieDonutChartScienceRules: readonly ScienceRule<PieDonutChartData>[] = [
  {
    id: 'parts-of-whole',
    statementVi: 'Tổng dương, góc mỗi lát tỉ lệ với giá trị, phần trăm làm tròn cộng đúng 100 (các lát bằng nhau hết thì ghi cùng một số).',
    check: ({ slices }) =>
      slices.some((slice) => slice.value > 0) ? [] : [{ path: 'slices', message: 'Cần ít nhất một giá trị lớn hơn 0.' }],
    checkDrawing: checkAngles,
  },
];
