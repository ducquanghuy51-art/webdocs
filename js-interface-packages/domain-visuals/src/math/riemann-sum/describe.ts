import { formatNumberVi, toPlainMath } from '../shared/math-text.js';
import { RULE_NAMES, boundText, partition, sumOf, toFunction } from './sums.js';
import type { RiemannSumData } from './types.js';

export function describeRiemannSum(data: RiemannSumData): string {
  const { a, b, n, rule = 'left', exactValue, fn } = data;
  const sum = sumOf(partition(data, toFunction(fn)!));
  const name = typeof fn === 'string' ? `f(x) = ${toPlainMath(fn)}` : 'f(x)';
  const exact = exactValue === undefined ? '' : ` Giá trị tích phân là ${formatNumberVi(exactValue, 4)}, chênh ${formatNumberVi(Math.abs(sum - exactValue), 4)}.`;
  return `Tổng Riemann của ${name} trên đoạn [${boundText(a)}; ${boundText(b)}], ${n} đoạn, quy tắc ${RULE_NAMES[rule].toLowerCase()}: tổng xấp xỉ ${formatNumberVi(sum, 4)}.${exact}`;
}
