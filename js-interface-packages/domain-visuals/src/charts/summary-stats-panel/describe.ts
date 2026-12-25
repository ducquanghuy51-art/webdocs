import { formatVi, withUnit } from '../shared/vi-number.js';
import { DIVISOR_NOTE, hasSpread } from './measures.js';
import type { SummaryStatItem, SummaryStatsPanelData } from './types.js';

/** Số giữ tối đa ba chữ số thập phân; số rất nhỏ giữ đủ chữ số để không thành 0. */
export function statText(value: SummaryStatItem['value']): string {
  if (typeof value === 'string') return value;
  return formatVi(Math.abs(value) >= 0.001 ? Number(value.toFixed(3)) : value);
}

export function describeSummaryStatsPanel(panel: SummaryStatsPanelData): string {
  const items = panel.stats.map((item) => `${item.label}: ${withUnit(statText(item.value), item.unit)}`).join('; ');
  const note = hasSpread(panel) && panel.divisor ? ` ${DIVISOR_NOTE[panel.divisor]}` : '';
  return `Bảng ${panel.stats.length} chỉ số thống kê mô tả. ${items}.${note}`;
}
