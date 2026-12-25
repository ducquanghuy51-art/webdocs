import type { DomainFieldSpec } from '../../schemas/index.js';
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
import type { TraceTableData } from './types.js';

export const traceTableFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'columns', kind: 'array', required: true },
  { name: 'steps', kind: 'array', required: true },
];

export function validateTraceTable(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['columns', 'steps']);
  if (expectList(issues, input.columns, 'columns')) {
    input.columns.forEach((column, index) => expectText(issues, column, `columns[${index}]`));
  }
  if (!expectList(issues, input.steps, 'steps')) return issues;
  input.steps.forEach((row, index) => {
    const at = `steps[${index}]`;
    if (!expectRecord(issues, row, at)) return;
    expectKnownKeys(issues, row, at, ['step', 'values']);
    if (typeof row.step === 'number') expectNumber(issues, row.step, `${at}.step`);
    else expectText(issues, row.step, `${at}.step`);
    if (!expectRecord(issues, row.values, `${at}.values`)) return;
    for (const [column, value] of Object.entries(row.values)) {
      if (typeof value !== 'string') expectNumber(issues, value, `${at}.values.${column}`);
    }
  });
  return issues;
}

const STEP_COLUMN_NAMES = ['step', 'bước'];

export const traceTableRules: readonly ScienceRule<TraceTableData>[] = [
  {
    id: 'columns-are-distinct',
    statementVi: 'Mỗi cột theo dõi một đại lượng riêng; cột "Bước" đã có sẵn.',
    check: ({ columns }) =>
      columns.flatMap((column, index) => {
        const path = `columns[${index}]`;
        if (STEP_COLUMN_NAMES.includes(column.normalize('NFC').toLowerCase())) {
          return [{ path, message: 'Cột "Bước" lấy từ `step` của từng dòng, không khai lại.' }];
        }
        return columns.indexOf(column) === index ? [] : [{ path, message: `Cột "${column}" bị trùng.` }];
      }),
  },
  {
    id: 'every-cell-has-one-value',
    statementVi: 'Mỗi bước có đúng một giá trị cho mỗi cột, không thiếu và không thừa.',
    check: ({ columns, steps }) =>
      steps.flatMap(({ values }, index) => [
        ...columns
          .filter((column) => !Object.hasOwn(values, column))
          .map((column) => ({ path: `steps[${index}].values.${column}`, message: `Thiếu giá trị của cột "${column}".` })),
        ...Object.keys(values)
          .filter((column) => !columns.includes(column))
          .map((column) => ({ path: `steps[${index}].values.${column}`, message: `Không có cột "${column}" trong \`columns\`.` })),
      ]),
  },
  {
    id: 'steps-move-forward',
    statementVi: 'Các bước xếp theo thứ tự chạy: số tăng dần, tên không lặp.',
    check: ({ steps }) =>
      steps.flatMap(({ step }, index) => {
        const path = `steps[${index}].step`;
        const earlier = steps.slice(0, index).map((row) => row.step);
        if (earlier.includes(step)) return [{ path, message: `Bước ${step} đã có rồi.` }];
        const previous = earlier.at(-1);
        return typeof step === 'number' && typeof previous === 'number' && step < previous
          ? [{ path, message: `Bước ${step} đứng sau bước ${previous}.` }]
          : [];
      }),
  },
];
