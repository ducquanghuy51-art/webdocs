import { elementPosition } from '../shared/elements.js';
import type { PeriodicHighlightElement, PeriodicTableHighlightData } from './types.js';

export function positionText({ atomicNumber, group, period }: PeriodicHighlightElement): string {
  const { inFSeries } = elementPosition(atomicNumber);
  return `${inFSeries ? (period === 6 ? 'họ lanthanide' : 'họ actinide') : `nhóm ${group}`}, chu kỳ ${period}`;
}

export function describePeriodicTableHighlight({ highlighted }: PeriodicTableHighlightData): string {
  const items = highlighted.map((item) => `${item.symbol} (Z = ${item.atomicNumber}) ở ${positionText(item)}${item.label ? `, ${item.label}` : ''}`);
  return `Bảng tuần hoàn đánh dấu ${highlighted.length} nguyên tố: ${items.join('; ')}.`;
}
