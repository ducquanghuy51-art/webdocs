import {describe, expect, it} from 'vitest';
import {boxPlotProfile} from '@webdocs/domain-visuals/charts';
import {createRaw} from 'faststats';
import {fromFastStatsBoxGroup, fromFastStatsBoxToDomain, fromFastStatsOutliers, fromFastStatsSummary} from '../../../src/lib/compute';

/** Tính lại độc lập: tứ phân vị là trung vị của hai nửa (sách giáo khoa), hàng rào 1,5 IQR. */
function expectedFiveNumbers(values: readonly number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const median = (list: readonly number[]) => (list[Math.floor((list.length - 1) / 2)] + list[Math.floor(list.length / 2)]) / 2;
  const half = Math.floor(sorted.length / 2);
  const q1 = median(sorted.slice(0, half));
  const q3 = median(sorted.slice(-half));
  const reach = 1.5 * (q3 - q1);
  const inliers = sorted.filter((v) => v >= q1 - reach && v <= q3 + reach);
  return {
    min: inliers[0],
    q1,
    median: median(sorted),
    q3,
    max: inliers[inliers.length - 1],
    outliers: sorted.filter((v) => v < q1 - reach || v > q3 + reach),
  };
}

const CASES: Record<string, number[]> = {
  'không có ngoại lai': [10, 12, 14, 15, 16, 18],
  'ngoại lai phía trên': [62, 68, 70, 72, 74, 76, 78, 95],
  'ngoại lai hai phía': [1, 40, 42, 43, 45, 46, 48, 99, 120],
  'râu dưới chạm hộp': [0, 10, 10, 10],
  'râu trên chạm hộp': [0, 0, 0, 10],
  'cỡ mẫu lẻ, nội suy cho kết quả khác': [1, 2, 3, 4, 5, 6, 7],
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

it('số tứ phân vị hiện ra ngoài biểu đồ hộp cũng theo sách giáo khoa', () => {
  const raw = createRaw([1, 2, 3, 4, 5, 6, 7], {id: 's'});
  // Nội suy sẽ cho Q1 = 2,5, Q3 = 5,5, IQR = 3.
  expect(fromFastStatsSummary(raw).find((item) => item.label === 'IQR')?.value).toBe('4.00');
  expect(fromFastStatsOutliers(raw)).toMatchObject({q1: 2, median: 4, q3: 6, lowerFence: -4, upperFence: 12, outliers: [], inliers: [1, 2, 3, 4, 5, 6, 7]});
});
