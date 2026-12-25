import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { checkSigns, type IntervalSign, type PointSign } from '../../contracts/science.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { parseMathValue, toPlainMath } from '../shared/math-text.js';
import { factorRows, multiplyRows, readRowSigns, signOfRow, signPath } from './model.js';
import type { SignTableData, SignTableRow } from './types.js';

export const signTableSchema: readonly DomainFieldSpec[] = [
  { name: 'xValues', kind: 'array', required: true },
  { name: 'rows', kind: 'array', required: true },
];

export const MAX_MARKS = 8;
export const MAX_ROWS = 8;

const ROW_KEYS: readonly (keyof SignTableRow)[] = ['label', 'signs', 'boundaries', 'role', 'expression'];

function validateExpression(issues: IssueList, value: unknown, path: string): void {
  if (!expectRecord(issues, value, path)) return;
  expectKnownKeys(issues, value, path, ['factors']);
  if (!expectList(issues, value.factors, `${path}.factors`)) return;
  value.factors.forEach((factor, index) => {
    const at = `${path}.factors[${index}]`;
    if (!expectRecord(issues, factor, at)) return;
    expectKnownKeys(issues, factor, at, ['coefficients', 'inDenominator']);
    if (expectList(issues, factor.coefficients, `${at}.coefficients`)) {
      factor.coefficients.forEach((number, i) => expectNumber(issues, number, `${at}.coefficients[${i}]`));
    }
  });
}

export function validateSignTable(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xValues', 'rows', 'variableLabel']);
  const { xValues, rows, variableLabel } = input;
  if (variableLabel !== undefined) expectText(issues, variableLabel, 'variableLabel');
  const hasMarks = expectList(issues, xValues, 'xValues', { min: 2, max: MAX_MARKS });
  if (hasMarks) xValues.forEach((value, index) => expectText(issues, value, `xValues[${index}]`));
  if (!expectList(issues, rows, 'rows', { max: MAX_ROWS })) return issues;
  const intervals = hasMarks ? xValues.length - 1 : undefined;

  rows.forEach((row, rowIndex) => {
    const path = `rows[${rowIndex}]`;
    if (!expectRecord(issues, row, path)) return;
    expectKnownKeys(issues, row, path, ROW_KEYS);
    expectText(issues, row.label, `${path}.label`);
    if (row.role !== undefined) expectOneOf(issues, row.role, `${path}.role`, ['factor', 'denominator', 'result']);
    if (row.role === 'result' && (rowIndex === 0 || rowIndex < rows.length - 1)) {
      issues.push({ path: `${path}.role`, message: 'Dòng kết quả phải là dòng cuối, đứng sau các dòng nhân tử.' });
    }
    if (row.expression !== undefined) validateExpression(issues, row.expression, `${path}.expression`);
    if (!expectList(issues, row.signs, `${path}.signs`)) return;
    const withBoundaries = row.boundaries !== undefined;
    row.signs.forEach((sign, index) => {
      const onInterval = withBoundaries || index % 2 === 0;
      expectOneOf(issues, sign, `${path}.signs[${index}]`, onInterval ? ['+', '-', '||'] : ['+', '-', '0', '||']);
    });
    if (intervals === undefined) return;
    const needed = withBoundaries ? intervals : 2 * intervals - 1;
    if (row.signs.length !== needed) {
      issues.push({
        path: `${path}.signs`,
        message: withBoundaries
          ? `Có ${intervals} khoảng nên cần ${needed} dấu, đang có ${row.signs.length}.`
          : `Có ${intervals} khoảng và ${intervals - 1} mốc nên cần ${needed} dấu xen kẽ, đang có ${row.signs.length}.`,
      });
    }
    if (withBoundaries && expectList(issues, row.boundaries, `${path}.boundaries`, { min: intervals - 1, max: intervals - 1 })) {
      row.boundaries.forEach((sign, index) => expectOneOf(issues, sign, `${path}.boundaries[${index}]`, ['0', '||', '']));
    }
  });
  return issues;
}

const checkOrder: ScienceRule<SignTableData>['check'] = ({ xValues }) => {
  const numbers = xValues.map(parseMathValue);
  return numbers.flatMap((value, index) => {
    const before = numbers[index - 1];
    if (value === undefined || before === undefined || value > before) return [];
    return [
      {
        path: `xValues[${index}]`,
        message: `Các mốc phải tăng dần: "${toPlainMath(xValues[index])}" không lớn hơn "${toPlainMath(xValues[index - 1])}".`,
      },
    ];
  });
};

/** Dấu chỉ đổi qua mốc mà biểu thức bằng 0 hoặc không xác định. */
const checkContinuity: ScienceRule<SignTableData>['check'] = ({ xValues, rows }) =>
  rows.flatMap((row, rowIndex) => {
    const { intervals, points } = readRowSigns(row);
    return points.flatMap((point, index) => {
      const written = row.boundaries ? undefined : row.signs[index * 2 + 1];
      const [before, after] = [intervals[index], intervals[index + 1]];
      const wrong = point === '' && (before !== after || (written !== undefined && written !== before));
      if (!wrong) return [];
      return [
        {
          path: signPath(row, rowIndex, 'point', index),
          message: `Dấu của "${toPlainMath(row.label)}" đổi qua x = ${toPlainMath(xValues[index + 1])} nên tại đó phải là "0" hoặc "||".`,
        },
      ];
    });
  });

const SAMPLES = 32;

/** Điểm thử trong một khoảng; khoảng vô hạn được thử ra xa để không sót nghiệm lớn. */
function samplesBetween(from: number, to: number): readonly number[] {
  return Array.from({ length: SAMPLES }, (_, step) => {
    const ratio = (step + 0.5) / SAMPLES;
    if (Number.isFinite(from) && Number.isFinite(to)) return from + (to - from) * ratio;
    const far = 10 ** (ratio * 8 - 3);
    if (Number.isFinite(from)) return from + far;
    if (Number.isFinite(to)) return to - far;
    return Math.tan((ratio - 0.5) * Math.PI);
  });
}

/** Tính lại dấu của từng dòng từ biểu thức của nó. */
const checkRowSigns: ScienceRule<SignTableData>['check'] = (data) => {
  const { xValues, rows, variableLabel = 'x' } = data;
  const marks = xValues.map(parseMathValue);
  if (!marks.every((mark) => mark !== undefined)) return [];
  return rows.flatMap((row, rowIndex): readonly ContractIssue[] => {
    if (row.role === 'result') return [];
    const label = toPlainMath(row.label);
    const { intervals, points } = readRowSigns(row);
    const signOf = signOfRow(row, variableLabel);
    if (!signOf) {
      // Bảng một dòng là dữ kiện đề bài cho sẵn, ví dụ bảng xét dấu của f'(x).
      if (rows.length === 1) return [];
      return [
        {
          path: `rows[${rowIndex}].label`,
          message: `Không tính lại được dấu từ "${label}". Ghi role là "result" nếu đây là tích các dòng trên, hoặc khai expression.`,
        },
      ];
    }
    const outer = marks[0] === -Infinity && marks[marks.length - 1] === Infinity;
    if (row.expression && outer && !intervals.includes('||')) {
      const pattern = {
        intervals: intervals as readonly IntervalSign[],
        points: points.map((point, index) => (point === '' ? intervals[index] : point)) as readonly PointSign[],
      };
      return checkSigns(row.expression, marks.slice(1, -1), pattern, `rows[${rowIndex}]`).map((issue) => ({
        ...issue,
        path: issue.path.replace(/\.(interval|point)s\[(\d+)\]$/, (_, kind, index) =>
          signPath(row, rowIndex, kind, Number(index)).slice(`rows[${rowIndex}]`.length),
        ),
      }));
    }
    return [
      ...intervals.flatMap((declared, index) => {
        const path = signPath(row, rowIndex, 'interval', index);
        const where = `(${toPlainMath(xValues[index])}; ${toPlainMath(xValues[index + 1])})`;
        const found = [...new Set(samplesBetween(marks[index], marks[index + 1]).map(signOf))].filter((sign) => sign !== '0');
        if (found.length > 1) return [{ path, message: `Dấu của "${label}" đổi bên trong khoảng ${where}: đang thiếu một mốc.` }];
        return found.length === 0 || found[0] === declared
          ? []
          : [{ path, message: `Trên khoảng ${where}, "${label}" có dấu "${found[0]}", đang ghi "${declared}".` }];
      }),
      ...points.flatMap((declared, index) => {
        const actual = signOf(marks[index + 1]);
        const written = declared === '' ? intervals[index] : declared;
        return actual === written
          ? []
          : [
              {
                path: signPath(row, rowIndex, 'point', index),
                message: `Tại x = ${toPlainMath(xValues[index + 1])}, "${label}" phải ghi "${actual}", đang ghi "${written}".`,
              },
            ];
      }),
    ];
  });
};

const checkProduct: ScienceRule<SignTableData>['check'] = (data) => {
  const { xValues, rows } = data;
  const rowIndex = rows.length - 1;
  const row = rows[rowIndex];
  if (row.role !== 'result') return [];
  const expected = multiplyRows(factorRows(data), xValues.length - 2);
  const actual = readRowSigns(row);
  const label = toPlainMath(row.label);
  return (['intervals', 'points'] as const).flatMap((kind) =>
    expected[kind].flatMap((sign, index) => {
      if (actual[kind][index] === sign) return [];
      const where =
        kind === 'intervals'
          ? `Trên khoảng (${toPlainMath(xValues[index])}; ${toPlainMath(xValues[index + 1])})`
          : `Tại x = ${toPlainMath(xValues[index + 1])}`;
      return [
        {
          path: signPath(row, rowIndex, kind === 'intervals' ? 'interval' : 'point', index),
          message: `${where}, tích các dòng trên cho "${label}" ${sign === '' ? 'khác 0' : `là "${sign}"`}, đang ghi "${actual[kind][index] || 'khác 0'}".`,
        },
      ];
    }),
  );
};

/** Dấu đã vẽ: đủ, đúng thứ tự, đứng đúng khoảng hoặc đúng mốc. */
const checkCells: ScienceRule<SignTableData>['checkDrawing'] = ({ boxes }, { rows }) => {
  const center = (box: { readonly x: number; readonly width: number }) => box.x + box.width / 2;
  const marks = boxes.filter(({ part }) => part === 'x-value').map(center);
  const signs = boxes.filter(({ part }) => part === 'sign');
  const zeros = boxes.filter(({ part }) => part === 'point-sign');
  const expected = rows.flatMap((row) =>
    readRowSigns(row).intervals.flatMap((sign, index) => (sign === '||' ? [] : [{ sign: sign === '-' ? '−' : sign, index }])),
  );
  const expectedZeros = rows.flatMap((row) => readRowSigns(row).points.flatMap((point, index) => (point === '0' ? [index + 1] : [])));
  return [
    ...(signs.length === expected.length ? [] : [{ path: 'sign', message: `Cần ${expected.length} dấu, hình có ${signs.length}.` }]),
    ...signs.flatMap((box, order) => {
      const { sign, index } = expected[order] ?? {};
      const placed = index !== undefined && center(box) > marks[index] && center(box) < marks[index + 1];
      return box.text === sign && placed ? [] : [{ path: `sign[${order}]`, message: `Dấu "${box.text}" vẽ sai chỗ.` }];
    }),
    ...(zeros.length === expectedZeros.length ? [] : [{ path: 'point-sign', message: 'Thiếu hoặc thừa số 0 tại mốc.' }]),
    ...zeros.flatMap((box, order) =>
      Math.abs(center(box) - marks[expectedZeros[order]]) < 1 ? [] : [{ path: `point-sign[${order}]`, message: 'Số 0 lệch khỏi mốc.' }],
    ),
  ];
};

export const signTableRules: readonly ScienceRule<SignTableData>[] = [
  { id: 'x-increasing', statementVi: 'Các mốc của x tăng dần.', check: checkOrder },
  { id: 'sign-change', statementVi: 'Dấu chỉ đổi qua mốc mà biểu thức bằng 0 hoặc không xác định.', check: checkContinuity },
  { id: 'recomputed', statementVi: 'Dấu của mỗi dòng đúng với dấu tính lại từ biểu thức của dòng.', check: checkRowSigns },
  {
    id: 'product',
    statementVi: 'Dòng kết quả bằng tích dấu các dòng trên; không xác định tại nghiệm của mẫu.',
    check: checkProduct,
    checkDrawing: checkCells,
  },
];
