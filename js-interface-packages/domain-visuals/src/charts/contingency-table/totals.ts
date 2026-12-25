/** Tổng hàng, tổng cột và tổng chung; hình luôn tự cộng nên không thể lệch với các ô. */
export function totals(counts: readonly (readonly number[])[]) {
  const rows = counts.map((row) => row.reduce((sum, value) => sum + value, 0));
  const columns = (counts[0] ?? []).map((_, column) => counts.reduce((sum, row) => sum + row[column], 0));
  return { rows, columns, total: rows.reduce((sum, value) => sum + value, 0) };
}
