import { formatNumberVi, parseMathValue, toPlainMath } from '../shared/math-text.js';
import { intervalNotation } from './schema.js';
import type { NumberLineData } from './types.js';

export function describeNumberLine({ min, max, intervals = [], points = [] }: NumberLineData): string {
  // Nhãn đã được kiểm là khớp với số, và viết gọn hơn số thập phân (√2 thay cho 1,414214).
  const nameOf = (label: string | undefined, fact: string, saysFact: boolean) => {
    if (!label) return fact;
    return saysFact ? toPlainMath(label) : `${fact} (${toPlainMath(label)})`;
  };
  const sentences = [`Trục số từ ${formatNumberVi(min)} đến ${formatNumberVi(max)}.`];
  if (intervals.length > 0) {
    sentences.push(`Tô ${intervals.map((interval) => nameOf(interval.label, intervalNotation(interval), /^\s*[[(].*;/.test(interval.label ?? ''))).join(' và ')}; phần còn lại gạch chéo.`);
  }
  if (points.length > 0) {
    const list = points.map(({ value, label, hollow }) => `${nameOf(label, formatNumberVi(value), /\d/.test(label ?? '') && parseMathValue((label ?? '').replace(/^.*=/, '')) !== undefined)}${hollow ? ' (không lấy)' : ''}`);
    sentences.push(`Đánh dấu điểm ${list.join(', ')}.`);
  }
  return sentences.join(' ');
}
