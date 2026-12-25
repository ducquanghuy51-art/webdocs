import test from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio } from '@webdocs/scene-renderer';
import { CANONICAL_THEME_IDS, blendOver, resolveTheme, withAlpha, type HexColor } from '@webdocs/scene-renderer/theme';
import { HeatmapMatrixView, heatmapMatrixProfile } from '../../src/charts/heatmap-matrix/index.js';
import { MEDIA, assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const matrix = (values: number[][], extra: object = {}) => ({
  rowLabels: values.map((_, r) => `H${r}`),
  columnLabels: values[0].map((_, c) => `C${c}`),
  values,
  ...extra,
});
const cells = (html: string) =>
  [...html.matchAll(/data-part="cell"[^>]*fill="(#\w+)" fill-opacity="([\d.]+)"/g)].map((m) => ({ fill: m[1] as HexColor, alpha: Number(m[2]) }));

test('Heatmap: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(HeatmapMatrixView, heatmapMatrixProfile, [matrix([[5]]), matrix([[2, 2]]), matrix([[-1234567.5, -2]])]);
});

test('Heatmap: độ đậm tăng theo giá trị; thang hai phía đối xứng quanh 0', () => {
  const sequential = cells(render(HeatmapMatrixView, matrix([[1, 3, 2]]))).map((cell) => cell.alpha);
  assert.ok(sequential[0] < sequential[2] && sequential[2] < sequential[1]);
  const [low, zero, high] = cells(render(HeatmapMatrixView, matrix([[-0.5, 0, 0.5]])));
  assert.equal(low.alpha, high.alpha);
  assert.ok(zero.alpha < low.alpha);
  assert.notEqual(low.fill, high.fill);
});

test('Heatmap: ô âm có dấu hiệu ngoài màu', () => {
  const drawing = measure(render(HeatmapMatrixView, matrix([[-0.5, 0.5, -0.1]])));
  assert.equal(drawing.boxes.filter((box) => box.part === 'negative').length, 2);
});

test('Heatmap: chữ trên ô đủ tương phản ở mọi theme và mọi độ đậm', () => {
  const data = matrix([Array.from({ length: 11 }, (_, i) => i / 10)]);
  const signed = matrix([Array.from({ length: 11 }, (_, i) => (i - 5) / 5)]);
  const weak: string[] = [];
  for (const theme of CANONICAL_THEME_IDS) {
    for (const { medium, edition } of MEDIA) {
      const { colors } = resolveTheme(theme, edition, medium);
      for (const input of [data, signed]) {
        const html = render(HeatmapMatrixView, { ...input, theme, medium, edition });
        const inks = [...html.matchAll(/data-part="value"[^>]*fill="(#\w+)"/g)].map((m) => m[1] as HexColor);
        cells(html).forEach(({ fill, alpha }, index) => {
          const ratio = contrastRatio(inks[index], blendOver(withAlpha(fill, alpha), colors.background) as HexColor);
          if (ratio < 4.5) weak.push(`${theme}/${medium}/${edition}: ${ratio.toFixed(2)} ở độ mờ ${alpha}`);
        });
      }
    }
  }
  assert.deepEqual(weak, []);
});

test('Heatmap: giá trị ngoài thang và ma trận lệch cỡ bị nêu', () => {
  const rejected = (input: unknown) => rejectedPaths(HeatmapMatrixView, heatmapMatrixProfile, input);
  assert.deepEqual(rejected(matrix([[0.5, 2]], { min: 0, max: 1 })), ['values[0][1]']);
  assert.deepEqual(rejected(matrix([[1]], { min: 2, max: 1 })), ['max']);
  assert.deepEqual(rejected({ rowLabels: ['a'], columnLabels: ['b', 'c'], values: [[1]] }), ['values[0]']);
});
