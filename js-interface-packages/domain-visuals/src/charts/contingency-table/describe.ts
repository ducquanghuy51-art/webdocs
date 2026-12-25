import { formatVi } from '../shared/vi-number.js';
import { totals } from './totals.js';
import type { ContingencyTableData } from './types.js';

export function describeContingencyTable({ rowLabels, columnLabels, counts }: ContingencyTableData): string {
  const sum = totals(counts);
  const rows = rowLabels.map(
    (row, r) => `${row}: ${columnLabels.map((column, c) => `${column} ${formatVi(counts[r][c])}`).join(', ')} (tổng ${formatVi(sum.rows[r])})`,
  );
  return `Bảng tần số chéo ${rowLabels.length} hàng, ${columnLabels.length} cột. ${rows.join('; ')}. Tổng chung ${formatVi(sum.total)}.`;
}
