import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BarChartView } from '../../src/index.js';

test('BarChartView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(BarChartView, {
      bars: [
        { label: 'A', value: 12 },
        { label: 'B', value: 18 },
      ],
    }),
  );
  assert.ok(html.length > 40, 'BarChartView rendered empty markup');
});

test('Phase 6: BarChartView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(BarChartView, {
      theme: 'editorial',
      bars: [{ label: 'Q1', value: 12 }, { label: 'Q2', value: 19 }],
      unit: '%',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'BarChartView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'BarChartView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'BarChartView must not contain undefined');
});
