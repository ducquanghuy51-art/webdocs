import {describe, expect, it} from 'vitest';
import {boxPlotProfile} from '@webdocs/domain-visuals/charts';
import {createRaw} from 'faststats';
import {fromFastStatsBoxGroup, fromFastStatsBoxToDomain} from '../../../src/lib/compute';

/** Tính lại độc lập: phân vị nội suy tuyến tính, hàng rào 1,5 IQR. */
function expectedFiveNumbers(values: readonly number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const at = (p: number) => {
    const index = (sorted.length - 1) * p;
    const low = Math.floor(index);
    return sorted[low] + (sorted[Math.ceil(index)] - sorted[low]) * (index - low);
  };
  const q1 = at(0.25);
  const q3 = at(0.75);
  const reach = 1.5 * (q3 - q1);
  const inliers = sorted.filter((v) => v >= q1 - reach && v <= q3 + reach);
  return {
    // Râu không được lùi vào trong hộp khi mọi giá trị ngoài hộp đều là ngoại lai.
    min: Math.min(q1, inliers[0]),
    q1,
    median: at(0.5),
    q3,
    max: Math.max(q3, inliers[inliers.length - 1]),
    outliers: values.filter((v) => v < q1 - reach || v > q3 + reach),
  };
}

const CASES: Record<string, number[]> = {
  'không có ngoại lai': [10, 12, 14, 15, 16, 18],
  'ngoại lai phía trên': [62, 68, 70, 72, 74, 76, 78, 95],
  'ngoại lai hai phía': [1, 40, 42, 43, 45, 46, 48, 99, 120],
  'râu dưới chạm hộp': [0, 10, 10, 10],
  'râu trên chạm hộp': [0, 0, 0, 10],
};

describe.each(Object.entries(CASES))('biểu đồ hộp từ faststats: %s', (_, values) => {
  const expected = expectedFiveNumbers(values);

  it('payload domain-visuals: râu dừng ở dữ liệu, giữ điểm ngoại lai, qua được hợp đồng', () => {
    const group = fromFastStatsBoxToDomain('S', createRaw(values, {id: 's'}));
    expect({...group, outliers: group.outliers ?? []}).toEqual({label: 'S', ...expected});
    expect(boxPlotProfile.validate({groups: [group]})).toEqual([]);
  });

  it('nhóm của StatBoxPlot cùng quy ước', () => {
    const {stats} = fromFastStatsBoxGroup('s', 'S', createRaw(values, {id: 's'}));
    expect(stats).toMatchObject(expected);
  });
});
