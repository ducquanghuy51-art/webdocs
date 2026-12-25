import { decimalPlaces, formatNumber, parenthesizeNegative } from '../shared/number.js';
import type { HessCycleDiagramData, HessStepArrow } from './types.js';

/** Một bước trên lộ trình; `sign` là −1 khi đi ngược chiều mũi tên. */
export interface RouteLeg {
  readonly step: HessStepArrow;
  readonly sign: 1 | -1;
}

/** Lộ trình ngắn nhất từ `from` tới `to` qua các bước đã cho, được đi ngược mũi tên. */
export function findRoute(steps: readonly HessStepArrow[], from: number, to: number): readonly RouteLeg[] | undefined {
  const routes = new Map<number, readonly RouteLeg[]>([[from, []]]);
  const queue = [from];
  while (queue.length > 0) {
    const state = queue.shift()!;
    const route = routes.get(state)!;
    if (state === to) return route;
    for (const step of steps) {
      const leg = step.from === state ? ({ step, sign: 1 } as const) : step.to === state ? ({ step, sign: -1 } as const) : undefined;
      if (!leg) continue;
      const next = leg.sign === 1 ? step.to : step.from;
      if (routes.has(next)) continue;
      routes.set(next, [...route, leg]);
      queue.push(next);
    }
  }
  return undefined;
}

/** Số chữ số thập phân dùng chung cho mọi ΔH trên hình. */
export const enthalpyDigits = (steps: readonly HessStepArrow[]): number =>
  Math.max(0, ...steps.map(({ enthalpy }) => (enthalpy === undefined ? 0 : decimalPlaces(enthalpy))));

/** Tổng ΔH dọc lộ trình; `undefined` khi có bước chưa ghi số. */
export function routeEnthalpy(route: readonly RouteLeg[]): number | undefined {
  let total = 0;
  for (const { step, sign } of route) {
    if (step.enthalpy === undefined) return undefined;
    total += sign * step.enthalpy;
  }
  return total;
}

const joinTerms = (route: readonly RouteLeg[], term: (step: HessStepArrow) => string) =>
  route.map(({ step, sign }, i) => (sign === 1 ? (i === 0 ? '' : ' + ') : i === 0 ? '−' : ' − ') + term(step)).join('');

/** `−110,5 + (−283,0)`: các số hạng của một lộ trình, số âm sau dấu phép tính được đặt trong ngoặc. */
export const enthalpyTerms = (route: readonly RouteLeg[], digits: number): string => {
  const text = joinTerms(route, ({ enthalpy = 0 }) => parenthesizeNegative(formatNumber(enthalpy, digits, true)));
  return text.replace(/^\((−[\d,]+)\)/, '$1');
};

/**
 * Các vế của đẳng thức Hess cho bước cần tính: tên bước, tổng theo đường vòng, phép cộng số và kết quả.
 * `undefined` khi không có đường vòng hoặc tên bước không phải ký hiệu ΔH riêng biệt.
 */
export function hessEquation({ steps, enthalpyUnit = 'kJ' }: HessCycleDiagramData): readonly string[] | undefined {
  const candidates = [...steps].sort((a, b) => Number(b.emphasis ?? false) - Number(a.emphasis ?? false));
  for (const target of candidates) {
    const route = findRoute(steps.filter((step) => step !== target), target.from, target.to);
    if (!route) continue;
    const labels = [target, ...route.map(({ step }) => step)].map(({ label }) => label.trim());
    if (new Set(labels).size < labels.length || !labels.every((label) => /^(?:Δ|\\Delta)[^\s=]*$/.test(label))) continue;
    const symbols = [labels[0], `= ${joinTerms(route, ({ label }) => label.trim())}`];
    const total = routeEnthalpy(route);
    if (total === undefined) return symbols;
    const digits = enthalpyDigits(steps);
    const value = formatNumber(target.enthalpy ?? total, digits, true);
    const sign = value === formatNumber(total, digits, true) ? '=' : '≈';
    return [...symbols, ...(route.length > 1 ? [`= ${enthalpyTerms(route, digits)}`] : []), `${sign} ${value} ${enthalpyUnit}`];
  }
  return undefined;
}

/** Nhãn đầy đủ của một mũi tên: `ΔH₁ = −393,5 kJ`, hoặc `Đốt cháy: ΔH = −393,5 kJ`. */
export function stepText({ label, enthalpy }: HessStepArrow, digits: number, unit: string): readonly string[] {
  if (enthalpy === undefined) return [label];
  const value = `= ${formatNumber(enthalpy, digits, true)} ${unit}`;
  return /^(?:Δ|\\Delta)/.test(label.trim()) ? [label, value] : [`${label}:`, `ΔH ${value}`];
}
