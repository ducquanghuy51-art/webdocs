import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HistogramView } from '../../src/index.js';
import { HistogramRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('HistogramView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(HistogramView, {
      bins: [
        { label: '0-5', count: 4 },
        { label: '5-10', count: 9 },
      ],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'HistogramView rendered empty markup');
});

test('Phase 6: HistogramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(HistogramView, {
      theme: 'editorial',
      bins: [{ label: '0–2', count: 4 }, { label: '2–4', count: 9 }, { label: '4–6', count: 5 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'HistogramView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'HistogramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'HistogramView must not contain undefined');
});

test('HistogramRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(HistogramRenderer, {
      bins: [
        { label: '0-2', count: 3 },
        { label: '2-4', count: 7 },
        { label: '4-6', count: 4 },
      ],
      showPolygon: true,
      showOgive: true,
      highlightBins: [1],
      progress: 1,
    }),
  );
  assert.match(html, /stroke-dasharray="6 4"/);
});
