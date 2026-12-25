import test from 'node:test';
import assert from 'node:assert/strict';
import { relativeDensity, upperQuantile, upperTail } from '../../src/charts/shared/distribution.js';

const close = (actual: number, expected: number, tolerance: number) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} khác ${expected}`);

// Bảng phân vị chuẩn tắc và Student in trong sách thống kê, ba chữ số thập phân.
test('Phân vị khớp với bảng đã công bố', () => {
  close(upperQuantile(0.025, undefined), 1.959964, 1e-6);
  close(upperQuantile(0.05, undefined), 1.644854, 1e-6);
  close(upperQuantile(0.005, undefined), 2.575829, 1e-6);
  for (const [df, tail, value] of [
    [1, 0.025, 12.706], [2, 0.025, 4.303], [5, 0.05, 2.015], [9, 0.01, 2.821], [10, 0.025, 2.228], [30, 0.025, 2.042], [120, 0.005, 2.617],
  ]) close(upperQuantile(tail, df), value, 0.0005);
});

// Với 1 và 2 bậc tự do, xác suất đuôi có công thức đóng.
test('Xác suất đuôi khớp với công thức đóng và với tích phân số của mật độ', () => {
  for (const x of [-3, -0.4, 0, 0.7, 2, 15]) {
    close(upperTail(x, 1), 0.5 - Math.atan(x) / Math.PI, 1e-12);
    close(upperTail(x, 2), 0.5 - x / (2 * Math.sqrt(2 + x * x)), 1e-12);
  }
  for (const df of [undefined, 7]) {
    const area = (from: number, to: number) => {
      const step = (to - from) / 20000;
      return Array.from({ length: 20000 }, (_, i) => relativeDensity(from + (i + 0.5) * step, df) * step).reduce((a, b) => a + b, 0);
    };
    const tail = area(1.3, 60) / area(-60, 60);
    close(upperTail(1.3, df), tail, 1e-6);
  }
});
