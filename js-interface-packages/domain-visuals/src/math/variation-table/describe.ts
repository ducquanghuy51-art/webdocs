import { toPlainMath } from '../shared/math-text.js';
import { findExtrema, readVariationTable } from './model.js';
import type { VariationTableData } from './types.js';

/** Câu mô tả đọc bằng trình đọc màn hình: chiều biến thiên, cực trị, điểm không xác định. */
export function describeVariationTable(data: VariationTableData): string {
  const model = readVariationTable(data);
  const { columns, trends } = model;
  const name = toPlainMath(data.functionLabel ?? 'f(x)');
  const variable = toPlainMath(data.variableLabel ?? 'x');
  const xOf = (index: number) => toPlainMath(columns[index].x);
  const where = (sign: string) =>
    trends.flatMap((trend, index) => (trend === sign ? [`(${xOf(index)}; ${xOf(index + 1)})`] : [])).join(' và ');
  const parts = [
    ['đồng biến trên', where('+')],
    ['nghịch biến trên', where('-')],
    ['không đổi trên', where('0')],
    ['không xác định trên', where('||')],
  ].flatMap(([label, intervals]) => (intervals ? [`${label} ${intervals}`] : []));
  const extrema = findExtrema(model).map(
    ({ x, y, kind }) => `đạt cực ${kind === 'max' ? 'đại' : 'tiểu'} bằng ${toPlainMath(y)} tại ${variable} = ${toPlainMath(x)}`,
  );
  const breaks = columns.flatMap(({ split, left, right }, index) => {
    if (!split) return [];
    const limits = [left && `giới hạn trái ${toPlainMath(left)}`, right && `giới hạn phải ${toPlainMath(right)}`].filter(Boolean);
    return [`không xác định tại ${variable} = ${xOf(index)}${limits.length ? ` (${limits.join(', ')})` : ''}`];
  });
  return `Bảng biến thiên. Hàm số ${name} ${[...parts, ...extrema, ...breaks].join('; ')}.`;
}
