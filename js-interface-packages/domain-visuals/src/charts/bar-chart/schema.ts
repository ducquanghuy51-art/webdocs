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
import { boxesOf, checkCount, checkLinearScale, segmentsOf } from '../shared/drawing-checks.js';
import { optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { MAX_BARS } from './limits.js';
import type { BarChartData } from './types.js';

export const barChartSchema: readonly DomainFieldSpec[] = [{ name: 'bars', kind: 'array', required: true }];

export function validateBarChart(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xLabel', 'yLabel', 'bars', 'unit']);
  for (const name of ['xLabel', 'yLabel'] as const) optionalText(issues, input[name], name);
  optionalText(issues, input.unit, 'unit');
  if (!expectList(issues, input.bars, 'bars', { max: MAX_BARS })) return issues;
  input.bars.forEach((bar, index) => {
    const path = `bars[${index}]`;
    if (!expectRecord(issues, bar, path)) return;
    expectKnownKeys(issues, bar, path, ['label', 'value']);
    expectText(issues, bar.label, `${path}.label`);
    expectNumber(issues, bar.value, `${path}.value`);
  });
  uniqueLabels(issues, input.bars, 'bars');
  return issues;
}

/** Cột mọc từ vạch 0; đầu cột kia nằm đúng giá trị. Nhờ vậy cột cao gấp đôi thì giá trị cũng gấp đôi. */
const checkBars: ScienceRule<BarChartData>['checkDrawing'] = (drawing, { bars }) => {
  const visible = bars.flatMap(({ value }, index) => (value === 0 ? [] : [{ value, path: `bars[${index}].value` }]));
  const boxes = boxesOf(drawing, 'bar');
  const zero = segmentsOf(drawing, 'zero-line');
  const counts = [...checkCount('bar', boxes.length, visible.length), ...checkCount('zero-line', zero.length, 1)];
  if (counts.length > 0) return counts;
  return [
    ...boxes.flatMap((box, index) => {
      const base = visible[index].value > 0 ? box.y + box.height : box.y;
      return Math.abs(base - zero[0].y1) <= 1 ? [] : [{ path: visible[index].path, message: 'Cột không mọc từ vạch 0.' }];
    }),
    ...checkLinearScale(
      [
        { path: 'zero-line', value: 0, at: zero[0].y1 },
        ...boxes.map((box, index) => ({ ...visible[index], at: visible[index].value > 0 ? box.y : box.y + box.height })),
      ],
      'up',
    ),
  ];
};

export const barChartScienceRules: readonly ScienceRule<BarChartData>[] = [
  { id: 'zero-baseline', statementVi: 'Trục cột chứa số 0, cột mọc từ 0 và dài tỉ lệ với giá trị.', checkDrawing: checkBars },
];
