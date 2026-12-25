import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { contrastRatio } from '@webdocs/scene-renderer';
import { CANONICAL_THEME_IDS, READING_MODES, resolveTheme } from '@webdocs/scene-renderer/theme';
import { expectList, expectNumber, expectRecord, type ContractIssue } from '../src/contracts/index.js';
import {
  FigureErrorBoundary,
  SvgFrame,
  defineDomainVisualView,
  estimateTextWidth,
  inkFromColor,
  inkOnFill,
  niceTicks,
  placeLabels,
  seriesLineStyle,
  unionBoxes,
  type Box,
} from '../src/index.js';

const h = React.createElement;
const allThemes = CANONICAL_THEME_IDS.flatMap((id) => READING_MODES.map((edition) => resolveTheme(id, edition, 'book')));

test('Sáu chuỗi có sáu kiểu nét khác nhau nên bỏ hết màu vẫn phân biệt được', () => {
  for (const theme of allThemes) {
    const styles = theme.colors.series.map((_, index) => seriesLineStyle(theme, index));
    assert.equal(new Set(styles.map((style) => style.strokeDasharray ?? 'liền')).size, 6);
    assert.equal(styles[0].strokeDasharray, undefined);
    assert.deepEqual(styles.map((style) => style.stroke), [...theme.colors.series]);
    for (const { strokeDasharray, strokeWidth, strokeLinecap } of styles.slice(1)) {
      const gap = Number(strokeDasharray!.split(' ')[1]) - (strokeLinecap === 'round' ? strokeWidth : 0);
      assert.ok(gap >= strokeWidth * 1.5, `khoảng hở còn thấy ${gap}`);
    }
  }
  assert.throws(() => seriesLineStyle(allThemes[0], 6), /6 chuỗi/);
});

test('Chữ trên mảng tô và chữ cùng màu với chuỗi đều đạt tương phản 4,5', () => {
  for (const theme of allThemes) {
    const { series, accent, background, surface } = theme.colors;
    assert.ok(contrastRatio(inkOnFill(theme, accent), accent) >= 4.5, `${theme.id}/${theme.edition}`);
    for (const color of series) {
      for (const back of [background, surface]) {
        const ink = inkFromColor(theme, color, back);
        assert.ok(contrastRatio(ink, back) >= 4.5, `${theme.id}/${theme.edition} ${color} → ${ink}`);
      }
    }
  }
});

test('Vạch chia tròn số, nằm trong miền và không có −0 hay sai số dấu phẩy động', () => {
  assert.deepEqual(niceTicks(-5, 5), [-4, -2, 0, 2, 4]);
  assert.deepEqual(niceTicks(0, 0.4, 4), [0, 0.1, 0.2, 0.3, 0.4]);
  assert.deepEqual(niceTicks(0, 14, 3), [0, 5, 10]);
  assert.deepEqual(niceTicks(3, 3), [3]);
  assert.ok(niceTicks(-5, 5).every((tick) => !Object.is(tick, -0)));
});

const intersects = (a: Box, b: Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

test('placeLabels tách các nhãn gần nhau, tránh nét vẽ và giữ trong khung', () => {
  const bounds = { x: 0, y: 0, width: 200, height: 120 };
  const labels = [
    { at: { x: 100, y: 60 }, width: 40, height: 14 },
    { at: { x: 104, y: 62 }, width: 40, height: 14 },
    { at: { x: 198, y: 4 }, width: 40, height: 14 },
  ];
  const line = [{ x: 0, y: 60 }, { x: 200, y: 60 }] as const;
  const placed = placeLabels(labels, bounds, { segments: [line] });
  assert.ok(placed.every((label) => label.clear));
  for (const [i, { box }] of placed.entries()) {
    assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= 200 && box.y + box.height <= 120);
    assert.ok(box.y > 60 || box.y + box.height < 60, 'nhãn không cắt đường ngang y = 60');
    for (const other of placed.slice(i + 1)) assert.ok(!intersects(box, other.box));
  }
  assert.deepEqual(placeLabels(labels, bounds, { segments: [line] }), placed);
  assert.equal(placeLabels(labels.slice(0, 1), { x: 0, y: 0, width: 10, height: 10 })[0].clear, false);
  assert.deepEqual(unionBoxes([{ x: 0, y: 0, width: 5, height: 5 }, { x: 10, y: -2, width: 5, height: 5 }]), {
    x: 0, y: -2, width: 15, height: 7,
  });
  assert.equal(unionBoxes([]), undefined);
});

test('Tiêu đề dài thu nhỏ hoặc xuống dòng, không tràn khung và không dưới cỡ sàn', () => {
  const title = 'Đồ thị vận tốc theo thời gian của vật chuyển động thẳng biến đổi đều có ma sát';
  for (const id of CANONICAL_THEME_IDS) {
    const theme = resolveTheme(id, 'screen', 'video');
    const html = renderToStaticMarkup(h(SvgFrame, { theme, width: 560, height: 200, title, ariaLabel: '', children: null }));
    const lines = [...html.matchAll(/<text[^>]*font-size="([\d.]+)"[^>]*>([^<]+)</g)];
    assert.equal(lines.map((line) => line[2]).join(' '), title);
    for (const [, size, text] of lines) {
      assert.ok(Number(size) >= 16);
      assert.ok(estimateTextWidth(text, Number(size), theme.fonts.display === theme.fonts.mono) <= 560 - 20);
    }
  }
});

interface PairData {
  readonly values: readonly number[];
}

const PairView = defineDomainVisualView<PairData>(
  {
    identity: { id: 'PairView', nameVi: 'Cặp số', subject: 'math', topicVi: 'Thử', purposeVi: 'Thử.' },
    validate(input) {
      const issues: ContractIssue[] = [];
      if (expectRecord(issues, input, '') && expectList(issues, input.values, 'values', { min: 2, max: 2 })) {
        input.values.forEach((value, i) => expectNumber(issues, value, `values[${i}]`));
      }
      return issues;
    },
    rules: [
      {
        id: 'tang-dan',
        statementVi: 'Số sau lớn hơn số trước.',
        check: ({ values }) => (values[1] > values[0] ? [] : [{ path: 'values[1]', message: 'Cần lớn hơn values[0].' }]),
      },
    ],
    describe: ({ values }) => `Từ ${values[0]} đến ${values[1]}`,
  },
  ({ values, theme, progress, width = 300, height = 100, description }) =>
    h(SvgFrame, { theme, width, height, ariaLabel: description, children: h('text', null, `${values.join('–')} @${progress}`) }),
);

test('defineDomainVisualView chỉ vẽ dữ liệu đúng; dữ liệu sai thì nêu đúng trường bằng tiếng Việt', () => {
  const good = renderToStaticMarkup(h(PairView, { values: [1, 2], progress: 5, medium: 'video', theme: 'modern' }));
  assert.match(good, /aria-label="Từ 1 đến 2"/);
  assert.match(good, /data-theme="modern"[^>]*data-medium="video"/);
  assert.match(good, /1–2 @1/);

  const bad: readonly [unknown, string][] = [
    [undefined, 'values'],
    [[1], 'values'],
    [[1, Number.NaN], 'values[1]'],
    [[2, 1], 'values[1]'],
  ];
  for (const [values, field] of bad) {
    const html = renderToStaticMarkup(h(PairView, { values: values as number[] }));
    assert.match(html, /role="alert"/);
    assert.match(html, /Không vẽ được hình “Cặp số”/);
    assert.ok(html.includes(`>${field}</code>`), html);
    assert.doesNotMatch(html, /<svg/);
  }
});

test('FigureErrorBoundary đổi lỗi khi vẽ thành thông báo', () => {
  const props = { theme: resolveTheme('editorial', 'screen', 'slide'), figureName: 'Cặp số', children: 'hình' };
  const boundary = new FigureErrorBoundary(props);
  assert.equal(boundary.render(), 'hình');
  boundary.state = FigureErrorBoundary.getDerivedStateFromError(new Error('chia cho 0'));
  assert.match(renderToStaticMarkup(boundary.render() as React.ReactElement), /Lỗi khi vẽ: chia cho 0/);
});
