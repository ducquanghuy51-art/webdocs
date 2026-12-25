import { signAt, type PointSign } from '../../contracts/science.js';
import type { VariationSign } from '../shared/variation-sign.js';
import { compileMath } from '../shared/math-text.js';
import type { SignTableData, SignTableRow } from './types.js';

/** Dấu tại mốc; rỗng khi biểu thức khác 0 và cùng dấu với khoảng bên cạnh. */
export interface RowSigns {
  readonly intervals: readonly VariationSign[];
  readonly points: readonly ('0' | '||' | '')[];
}

/** Dấu dòng đã khai, đưa cả hai cách ghi về cùng một dạng. */
export function readRowSigns({ signs, boundaries }: SignTableRow): RowSigns {
  if (boundaries) return { intervals: signs, points: boundaries };
  return {
    intervals: signs.filter((_, index) => index % 2 === 0),
    points: signs.filter((_, index) => index % 2 === 1).map((sign) => (sign === '0' || sign === '||' ? sign : '')),
  };
}

/** Đường dẫn tới dấu của khoảng hoặc mốc thứ `index` trong dữ liệu người soạn viết. */
export function signPath(row: SignTableRow, rowIndex: number, kind: 'interval' | 'point', index: number): string {
  if (row.boundaries) return `rows[${rowIndex}].${kind === 'interval' ? 'signs' : 'boundaries'}[${index}]`;
  return `rows[${rowIndex}].signs[${kind === 'interval' ? index * 2 : index * 2 + 1}]`;
}

const RELATIVE_ZERO = 1e-9;

/** Hàm lấy dấu của một dòng tại một điểm, đọc từ `expression` hoặc từ nhãn. */
export function signOfRow(row: SignTableRow, variable: string): ((x: number) => PointSign) | undefined {
  const { expression } = row;
  if (expression) return (x) => signAt(expression, x);
  const compiled = compileMath(row.label);
  if (!compiled || compiled.variables.some((name) => name !== variable)) return undefined;
  const valueAt = (x: number) => compiled.evaluate({ [variable]: x });
  return (x) => {
    const value = valueAt(x);
    // Mốc vô tỉ chỉ gần đúng: so với độ biến thiên ngay cạnh nó thay vì so với 0.
    const step = Math.max(1, Math.abs(x)) * 1e-4;
    const nearby = Math.max(...[valueAt(x - step), valueAt(x + step)].map(Math.abs).filter(Number.isFinite), 0);
    if (!Number.isFinite(value) || (nearby > 0 && Math.abs(value) > nearby / RELATIVE_ZERO)) return '||';
    if (Math.abs(value) <= Math.max(nearby * 1e-6, 1e-15)) return '0';
    return value > 0 ? '+' : '-';
  };
}

/** Dấu của dòng kết quả, nhân từ các dòng nhân tử đã khai. */
export function multiplyRows(rows: readonly SignTableRow[], points: number): RowSigns {
  const parsed = rows.map((row) => ({ ...readRowSigns(row), inDenominator: row.role === 'denominator' }));
  return {
    intervals: Array.from({ length: points + 1 }, (_, index) => {
      const signs = parsed.map(({ intervals }) => intervals[index]);
      if (signs.includes('||')) return '||';
      return signs.filter((sign) => sign === '-').length % 2 === 0 ? '+' : '-';
    }),
    points: Array.from({ length: points }, (_, index) => {
      if (parsed.some((row) => row.points[index] === '||' || (row.inDenominator && row.points[index] === '0'))) return '||';
      return parsed.some((row) => row.points[index] === '0') ? '0' : '';
    }),
  };
}

export const factorRows = ({ rows }: SignTableData) => rows.filter(({ role }) => role !== 'result');
