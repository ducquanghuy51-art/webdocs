import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RadarChartView } from '../../src/index.js';

test('Phase 6: RadarChartView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(RadarChartView, {
      theme: 'editorial',
      axes: ['Tốc độ', 'Độ bền', 'Chi phí', 'An toàn'],
      series: [
        { label: 'M1', values: [80, 70, 60, 90] },
        { label: 'M2', values: [60, 85, 80, 75] },
      ],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'RadarChartView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'RadarChartView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'RadarChartView must not contain undefined');
  assert.ok(html.includes('text-anchor="start"') && html.includes('text-anchor="end"'), 'RadarChartView must align textAnchor by quadrant');
});
