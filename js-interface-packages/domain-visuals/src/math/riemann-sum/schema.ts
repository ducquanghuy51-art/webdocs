import { expectKnownKeys, expectNumber, expectOneOf, expectRecord, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi } from '../shared/math-text.js';
import { integrate, partition, toFunction } from './sums.js';
import type { RiemannSumData } from './types.js';
import { MAX_PIECES } from './limits.js';

export const RIEMANN_SUM_FIELDS: readonly DomainFieldSpec[] = [
  { name: 'a', kind: 'number', required: true },
  { name: 'b', kind: 'number', required: true },
  { name: 'n', kind: 'number', required: true },
];

export function validateRiemannSum(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['fn', 'a', 'b', 'n', 'rule', 'exactValue']);
  if (typeof input.fn !== 'function' && typeof input.fn !== 'string') {
    issues.push({ path: 'fn', message: 'Cần một hàm số hoặc biểu thức theo x, ví dụ "x^2".' });
  } else if (typeof input.fn === 'string' && !toFunction(input.fn)) {
    issues.push({ path: 'fn', message: `Không đọc được biểu thức "${input.fn}"; chỉ dùng biến x.` });
  }
  const hasA = expectNumber(issues, input.a, 'a');
  if (expectNumber(issues, input.b, 'b') && hasA && (input.b as number) <= (input.a as number)) {
    issues.push({ path: 'b', message: `Cận trên phải lớn hơn cận dưới ${formatNumberVi(input.a as number)}.` });
  }
  expectNumber(issues, input.n, 'n', { min: 1, max: MAX_PIECES, integer: true });
  if (input.rule !== undefined) expectOneOf(issues, input.rule, 'rule', ['left', 'right', 'midpoint', 'trapezoid']);
  if (input.exactValue !== undefined) expectNumber(issues, input.exactValue, 'exactValue');
  return issues;
}

/** Hàm phải xác định trên cả đoạn: lấy mẫu dày và đúng các điểm của phép chia. */
function firstUndefined(data: RiemannSumData): number | undefined {
  const f = toFunction(data.fn)!;
  const dense = Array.from({ length: 601 }, (_, i) => data.a + ((data.b - data.a) * i) / 600);
  return [...dense, ...partition(data, (x) => x).flatMap((piece) => piece.at)].find((x) => {
    try {
      return !Number.isFinite(f(x));
    } catch {
      return true;
    }
  });
}

export const riemannSumRules: readonly ScienceRule<RiemannSumData>[] = [
  {
    id: 'function-defined-on-interval',
    statementVi: 'Hàm số phải xác định và hữu hạn trên cả đoạn [a; b].',
    check: (data) => {
      const x = firstUndefined(data);
      return x === undefined ? [] : [{ path: 'fn', message: `Hàm không xác định tại x = ${formatNumberVi(x, 4)}.` }];
    },
  },
  {
    id: 'exact-value-is-the-integral',
    statementVi: 'Giá trị tích phân ghi trên hình phải đúng với hàm số và hai cận.',
    check: (data) => {
      if (data.exactValue === undefined || firstUndefined(data) !== undefined) return [];
      const value = integrate(toFunction(data.fn)!, data.a, data.b);
      if (Math.abs(value - data.exactValue) <= 2e-3 * Math.max(1, Math.abs(value))) return [];
      return [{ path: 'exactValue', message: `Tích phân tính lại là ${formatNumberVi(value, 4)}, đang ghi ${formatNumberVi(data.exactValue, 4)}.` }];
    },
  },
  {
    id: 'tops-match-function-values',
    statementVi: 'Cạnh trên mỗi hình nằm đúng độ cao của hàm tại điểm lấy mẫu, cùng một tỉ lệ cho mọi đoạn.',
    checkDrawing: ({ segments }, data) => {
      const base = segments.find((segment) => segment.part === 'interval');
      const tops = segments.filter((segment) => segment.part === 'sum-top');
      const pieces = partition(data, toFunction(data.fn)!);
      if (!base || tops.length !== pieces.length) return [{ path: 'n', message: `Trên hình có ${tops.length} đoạn thay vì ${pieces.length}.` }];
      // Lấy tỉ lệ từ đầu cạnh cao nhất, rồi đối chiếu mọi đầu còn lại.
      const ends = pieces.flatMap((piece, i) => [
        { value: piece.y0, pixels: base.y1 - tops[i].y1, index: i },
        { value: piece.y1, pixels: base.y1 - tops[i].y2, index: i },
      ]);
      const tallest = ends.reduce((best, end) => (Math.abs(end.value) > Math.abs(best.value) ? end : best));
      const scale = tallest.value === 0 ? 0 : tallest.pixels / tallest.value;
      const wrong = ends.find((end) => scale < 0 || Math.abs(end.pixels - end.value * scale) > 0.6);
      return wrong ? [{ path: `n[${wrong.index}]`, message: 'Chiều cao trên hình không khớp giá trị hàm số.' }] : [];
    },
  },
];
