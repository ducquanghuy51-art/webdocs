import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PeriodicTableHighlightView } from '../../src/index.js';
import { periodicTableHighlightProfile } from '../../src/chemistry/periodic-table-highlight/index.js';
import { checkDrawnFigure } from '../../src/contracts/domain-visual.js';
import { contrastRatio } from '@webdocs/scene-renderer';
import { resolveTheme } from '@webdocs/scene-renderer/theme';
import { locateInPeriodicTable } from '../../../../js-compute-packages/fastgeneralchemistry/dist/index.js';
import { assertProfileHolds, drawFigure, rejectedPaths } from './drawn-figure.js';

test('PeriodicTableHighlightView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(PeriodicTableHighlightView, {
      highlighted: [{ symbol: 'Mg', atomicNumber: 12, group: 2, period: 3 }],
    }),
  );
  assert.ok(html.length > 40, 'PeriodicTableHighlightView rendered empty markup');
});

test('Phase 5: PeriodicTableHighlightView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(PeriodicTableHighlightView, {
      theme: 'editorial',
      highlighted: [{ symbol: 'Fe', atomicNumber: 26, period: 4, group: 8 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'PeriodicTableHighlightView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'PeriodicTableHighlightView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'PeriodicTableHighlightView must not contain undefined');
  assert.ok(html.includes('>H<') && html.includes('>He<') && html.includes('Khối f'), 'Bảng phải có ký hiệu các nguyên tố và ghi chú khối f');
});

const elementOf = (z: number) => {
  const { symbol, group, period } = locateInPeriodicTable(z);
  return { symbol, atomicNumber: z, group, period };
};

test('PeriodicTableHighlight đạt hồ sơ, cỡ chữ và các mốc tiến trình', () => assertProfileHolds(PeriodicTableHighlightView, periodicTableHighlightProfile));

test('Mọi nguyên tố được tô đúng cột nhóm, đúng hàng chu kỳ', () => {
  for (let z = 1; z <= 118; z += 1) {
    const data = { highlighted: [elementOf(z)] };
    assert.deepEqual(rejectedPaths(periodicTableHighlightProfile, data), [], `Z = ${z}`);
    assert.deepEqual(checkDrawnFigure(periodicTableHighlightProfile, data, drawFigure(PeriodicTableHighlightView, data)), [], `Z = ${z}`);
  }
});

test('Ký hiệu của ô không đánh dấu đủ tương phản trên cả bốn theme', () => {
  for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
    const markup = drawFigure(PeriodicTableHighlightView, { highlighted: [elementOf(6)], theme, edition: 'screen', medium: 'slide' }).svg;
    const { colors } = resolveTheme(theme, 'screen', 'slide');
    const helium = markup.match(/<g( opacity="[^"]*")?><rect data-part="cell"[^>]*fill="([^"]+)"[^>]*><\/rect><text[^>]*fill="([^"]+)"[^>]*>He</)!;
    assert.equal(helium[1], undefined, 'ô thường không bị làm mờ');
    assert.deepEqual([helium[2], helium[3]], [colors.surface, colors.textSecondary]);
    assert.ok(contrastRatio(helium[3], helium[2]) >= 4.5, theme);
  }
});

test('PeriodicTableHighlight từ chối vị trí sai và nguyên tố lặp', () => {
  assert.deepEqual(rejectedPaths(periodicTableHighlightProfile, { highlighted: [{ ...elementOf(26), group: 7 }] }), ['highlighted[0].group']);
  assert.deepEqual(rejectedPaths(periodicTableHighlightProfile, { highlighted: [elementOf(6), elementOf(6)] }), ['highlighted[1]']);
});

test('K2-13: chú thích nói khối f xếp riêng thì hai hàng f phải có mặt, đủ 118 ô', () => {
  const { typical } = periodicTableHighlightProfile.samples;
  const html = renderToStaticMarkup(React.createElement(PeriodicTableHighlightView, typical));
  assert.equal([...html.matchAll(/data-part="(?:highlighted-)?cell"/g)].length, 118);
  for (const symbol of ['Ce', 'Lu', 'Th', 'Lr']) assert.match(html, new RegExp(`>${symbol}</text>`), symbol);
});
