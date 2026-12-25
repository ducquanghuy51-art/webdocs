import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BoxPlotView } from '../../src/index.js';
import { BoxPlotRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('BoxPlotView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(BoxPlotView, {
      groups: [{ label: 'Class A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 }],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'BoxPlotView rendered empty markup');
});

test('BoxPlotRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(BoxPlotRenderer, {
        progress,
        title: 'Phân bố điểm',
        groups: [{ label: 'A', min: 2, q1: 4, median: 6, q3: 8, max: 10 }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `BoxPlotRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `BoxPlotRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 6: BoxPlotView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(BoxPlotView, {
      theme: 'editorial',
      groups: [{ label: 'A', min: 1, q1: 3, median: 5, q3: 7, max: 9 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'BoxPlotView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'BoxPlotView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'BoxPlotView must not contain undefined');
});

test('BoxPlotRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(BoxPlotRenderer, {
      orientation: 'horizontal',
      domain: [0, 20],
      showOutliers: true,
      showMean: true,
      referenceLine: 10,
      highlightGroupId: 'g1',
      groups: [
        { id: 'g1', label: 'Lớp A', min: 3, q1: 6, median: 9, q3: 12, max: 15, mean: 9.5, outliers: [1, 18] },
      ],
      progress: 1,
    }),
  );
  assert.match(html, /Lớp A/);
  assert.match(html, /stroke-dasharray="6 4"/);
  assert.match(html, /r="3.5"/);
});
