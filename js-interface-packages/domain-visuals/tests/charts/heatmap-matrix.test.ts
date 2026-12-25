import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HeatmapMatrixView } from '../../src/index.js';

test('Phase 6: HeatmapMatrixView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(HeatmapMatrixView, {
      theme: 'editorial',
      rowLabels: ['A', 'B'],
      columnLabels: ['X', 'Y'],
      values: [[0.2, 0.9], [0.6, 0.1]],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'HeatmapMatrixView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'HeatmapMatrixView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'HeatmapMatrixView must not contain undefined');
  assert.ok(html.includes('<linearGradient'), 'HeatmapMatrixView must render colorbar gradient');
});
