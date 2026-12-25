import type { IntervalSign } from '../../contracts/science.js';
import { parseMathValue } from '../shared/math-text.js';
import type { VariationTableData } from './types.js';

export interface VariationColumn {
  readonly x: string;
  readonly xNumber?: number;
  /** Giá trị nhìn từ bên trái và bên phải mốc; bằng nhau khi hàm xác định tại mốc. */
  readonly left?: string;
  readonly right?: string;
  /** Hàm không xác định tại mốc: hai gạch chạy hết hàng f(x). */
  readonly split: boolean;
  /** Ký hiệu trên hàng đạo hàm; hai mút không có. */
  readonly pointSign?: '0' | '||';
}

/** `0`: hàm không đổi trên khoảng; `||`: hàm không xác định trên cả khoảng. */
export type TrendSign = IntervalSign | '0' | '||';

export interface VariationModel {
  readonly columns: readonly VariationColumn[];
  readonly trends: readonly TrendSign[];
}

const DOUBLE_BAR = /\s*(?:\|\||‖|\\parallel)\s*/;

export const isInterleaved = ({ xValues, derivativeSigns }: VariationTableData) =>
  xValues.length > 2 && derivativeSigns.length === 2 * xValues.length - 3;

/** Đọc ba danh sách thành cột và khoảng. Dữ liệu phải qua `validateVariationTable` trước. */
export function readVariationTable(data: VariationTableData): VariationModel {
  const { xValues, derivativeSigns, yValues } = data;
  const interleaved = isInterleaved(data);
  const trends = interleaved ? derivativeSigns.filter((_, index) => index % 2 === 0) : [...derivativeSigns];
  const columns = xValues.map((x, index): VariationColumn => {
    const sides = yValues[index].split(DOUBLE_BAR);
    const split = sides.length > 1;
    const inner = index > 0 && index < xValues.length - 1;
    const besideGap = trends[index - 1] === '||' || trends[index] === '||';
    const declared = interleaved && derivativeSigns[2 * index - 1] === '0' ? '0' : '||';
    return {
      x,
      xNumber: parseMathValue(x),
      left: sides[0].trim() || undefined,
      right: sides[sides.length - 1].trim() || undefined,
      split,
      ...(inner ? { pointSign: interleaved ? declared : split || besideGap ? '||' : '0' } : {}),
    };
  });
  return { columns, trends };
}

/** Cực trị đọc từ chiều biến thiên: hàm xác định tại mốc và đổi chiều qua mốc. */
export function findExtrema({ columns, trends }: VariationModel) {
  return columns.flatMap(({ x, left, split }, index) => {
    const turn = `${trends[index - 1]}${trends[index]}`;
    if (split || left === undefined || (turn !== '+-' && turn !== '-+')) return [];
    return [{ index, x, y: left, kind: turn === '+-' ? ('max' as const) : ('min' as const) }];
  });
}
