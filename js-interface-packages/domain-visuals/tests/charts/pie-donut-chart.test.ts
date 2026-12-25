import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PieDonutChartView } from '../../src/index.js';

test('Phase 6: PieDonutChartView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(PieDonutChartView, {
      theme: 'editorial',
      slices: [{ label: 'Toán', value: 40 }, { label: 'Lý', value: 35 }, { label: 'Hóa', value: 25 }],
      centerLabel: '100%',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'PieDonutChartView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'PieDonutChartView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'PieDonutChartView must not contain undefined');
});
