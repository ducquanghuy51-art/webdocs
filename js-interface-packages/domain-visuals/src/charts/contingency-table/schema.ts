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
import { boxesOf, centerX, checkCount } from '../shared/drawing-checks.js';
import { optionalBoolean } from '../shared/optional-checks.js';
import { formatVi, roundingTolerance } from '../shared/vi-number.js';
import { totals } from './totals.js';
import { MAX_ROWS, MAX_COLUMNS } from './limits.js';
import type { ContingencyTableData } from './types.js';

export const contingencyTableSchema: readonly DomainFieldSpec[] = [
  { name: 'rowLabels', kind: 'array', required: true },
  { name: 'columnLabels', kind: 'array', required: true },
  { name: 'counts', kind: 'array', required: true },
];

function expectLabels(issues: IssueList, value: unknown, path: string, max: number): number | undefined {
  if (!expectList(issues, value, path, { max })) return undefined;
  value.forEach((label, index) => {
    if (expectText(issues, label, `${path}[${index}]`) && value.indexOf(label) !== index) {
      issues.push({ path: `${path}[${index}]`, message: `Tên "${label}" đã dùng ở mục khác.` });
    }
  });
  return value.length;
}

function expectMatrix(issues: IssueList, value: unknown, path: string, rows: number, columns: number, integer: boolean): void {
  if (!expectList(issues, value, path, { min: rows, max: rows })) return;
  value.forEach((row, r) => {
    if (!expectList(issues, row, `${path}[${r}]`, { min: columns, max: columns })) return;
    row.forEach((cell, c) => expectNumber(issues, cell, `${path}[${r}][${c}]`, { min: 0, integer }));
  });
}

export function validateContingencyTable(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['rowLabels', 'columnLabels', 'counts', 'expected', 'showMarginals', 'highlightCell']);
  optionalBoolean(issues, input.showMarginals, 'showMarginals');
  const rows = expectLabels(issues, input.rowLabels, 'rowLabels', MAX_ROWS);
  const columns = expectLabels(issues, input.columnLabels, 'columnLabels', MAX_COLUMNS);
  if (rows === undefined || columns === undefined) return issues;
  expectMatrix(issues, input.counts, 'counts', rows, columns, true);
  if (input.expected !== undefined) expectMatrix(issues, input.expected, 'expected', rows, columns, false);
  if (input.highlightCell !== undefined && expectList(issues, input.highlightCell, 'highlightCell', { min: 2, max: 2 })) {
    expectNumber(issues, input.highlightCell[0], 'highlightCell[0]', { min: 0, max: rows - 1, integer: true });
    expectNumber(issues, input.highlightCell[1], 'highlightCell[1]', { min: 0, max: columns - 1, integer: true });
  }
  return issues;
}

/** Tần số kỳ vọng phải bằng (tổng hàng × tổng cột) / tổng chung. */
const checkExpected = ({ counts, expected }: ContingencyTableData): readonly ContractIssue[] => {
  if (!expected) return [];
  const { rows, columns, total } = totals(counts);
  if (total === 0) return [{ path: 'counts', message: 'Bảng toàn số 0 thì không có tần số kỳ vọng.' }];
  return expected.flatMap((row, r) =>
    row.flatMap((written, c) => {
      const actual = (rows[r] * columns[c]) / total;
      return Math.abs(written - actual) <= roundingTolerance(written, Math.max(0.05, actual * 0.005))
        ? []
        : [{ path: `expected[${r}][${c}]`, message: `Phải bằng ${rows[r]} × ${columns[c]} : ${total} = ${formatVi(actual)}, đang ghi ${formatVi(written)}.` }];
    }),
  );
};

export const contingencyTableScienceRules: readonly ScienceRule<ContingencyTableData>[] = [
  {
    id: 'margins-and-expected',
    statementVi: 'Tổng hàng, cột, chung khớp các ô; tần số kỳ vọng tính đúng theo giả thiết độc lập.',
    check: checkExpected,
    checkDrawing: (drawing, { counts, columnLabels, showMarginals = true }) => {
      const cells = boxesOf(drawing, 'cell');
      if (cells.length === 0) return [];
      const found = checkCount('cell', cells.length, counts.length * columnLabels.length);
      if (found.length > 0 || !showMarginals) return found;
      // Mỗi tổng cột phải đứng đúng dưới cột của nó.
      const sums = boxesOf(drawing, 'column-total');
      return [
        ...checkCount('column-total', sums.length, columnLabels.length),
        ...sums.flatMap((box, c) =>
          Math.abs(centerX(box) - centerX(cells[c])) <= 1 ? [] : [{ path: `columnLabels[${c}]`, message: 'Tổng cột lệch khỏi cột.' }],
        ),
      ];
    },
  },
];
