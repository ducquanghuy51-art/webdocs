import { toPlainMath } from '../shared/math-text.js';
import { readRowSigns } from './model.js';
import type { SignTableData } from './types.js';

/** Mô tả dòng kết quả; bảng không có dòng kết quả thì mô tả từng dòng. */
export function describeSignTable({ xValues, rows, variableLabel = 'x' }: SignTableData): string {
  const result = rows.filter((row) => row.role === 'result');
  const sentences = (result.length > 0 ? result : rows).map((row) => {
    const { intervals, points } = readRowSigns(row);
    const on = (sign: string) =>
      intervals
        .flatMap((value, index) => (value === sign ? [`(${toPlainMath(xValues[index])}; ${toPlainMath(xValues[index + 1])})`] : []))
        .join(' và ');
    const at = (sign: string) =>
      points.flatMap((value, index) => (value === sign ? [`${variableLabel} = ${toPlainMath(xValues[index + 1])}`] : [])).join(' và ');
    const parts = [
      on('+') && `dương trên ${on('+')}`,
      on('-') && `âm trên ${on('-')}`,
      at('0') && `bằng 0 tại ${at('0')}`,
      at('||') && `không xác định tại ${at('||')}`,
      on('||') && `không xác định trên ${on('||')}`,
    ].filter(Boolean);
    return `${toPlainMath(row.label)} ${parts.join('; ')}.`;
  });
  return `Bảng xét dấu. ${sentences.join(' ')}`;
}
