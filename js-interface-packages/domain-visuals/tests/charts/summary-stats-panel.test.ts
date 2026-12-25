import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SummaryStatsPanelView } from '../../src/index.js';
import { SummaryStatsPanelRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('SummaryStatsPanelView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(SummaryStatsPanelView, { progress, stats: [{ label: 'n', value: 30 }, { label: 'TB', value: 4.25, unit: 'cm' }, { label: 'σ', value: 1.2 }] }),
    );
    assert.match(html, /<svg/, `SummaryStatsPanelView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `SummaryStatsPanelView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 6: SummaryStatsPanelView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(SummaryStatsPanelView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      stats: [{ label: '\\bar{x}', value: 7.45 }, { label: 's', value: 1.12 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'SummaryStatsPanelView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'SummaryStatsPanelView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'SummaryStatsPanelView must not contain undefined');
});

test('SummaryStatsPanelRenderer supports extended stateless options', () => {
  const html = renderToStaticMarkup(
    h(SummaryStatsPanelRenderer, {
      title: 'Tổng hợp',
      subtitle: 'n = 120 mẫu',
      stats: [{ label: 'Trung bình', value: 7.45 }],
      progress: 1,
    }),
  );
  assert.match(html, /n = 120 mẫu/);
});
