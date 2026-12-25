import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LineChartView } from '../../src/index.js';

test('LineChartView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(LineChartView, {
      series: [{ label: 'S1', points: [{ x: 0, y: 1 }, { x: 10, y: 8 }] }],
    }),
  );
  assert.ok(html.length > 40, 'LineChartView rendered empty markup');
});

test('Phase 6: LineChartView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(LineChartView, {
      theme: 'editorial',
      series: [{ label: 'Alpha', points: [{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 2 }] }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'LineChartView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'LineChartView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'LineChartView must not contain undefined');
  assert.ok(html.includes('Alpha'), 'LineChartView must render series.label');
});
