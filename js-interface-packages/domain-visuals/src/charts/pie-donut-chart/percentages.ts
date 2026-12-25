/**
 * Phần trăm làm tròn tới một chữ số thập phân theo phương pháp số dư lớn nhất,
 * nên các số hiện ra luôn cộng đúng 100,0.
 */
export function percentages(values: readonly number[]): readonly number[] {
  const total = values.reduce((sum, value) => sum + value, 0);
  const exact = values.map((value) => (value / total) * 1000);
  const units = exact.map(Math.floor);
  const missing = 1000 - units.reduce((sum, value) => sum + value, 0);
  exact
    .map((value, index) => ({ index, rest: value - units[index] }))
    .sort((a, b) => b.rest - a.rest || a.index - b.index)
    .slice(0, missing)
    .forEach(({ index }) => (units[index] += 1));
  return units.map((unit) => unit / 10);
}
