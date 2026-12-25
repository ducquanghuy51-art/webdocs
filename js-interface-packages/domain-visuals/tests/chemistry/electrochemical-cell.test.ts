import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ElectrochemicalCellView } from '../../src/index.js';

test('ElectrochemicalCellView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(ElectrochemicalCellView, {
      anodeLabel: 'Zn',
      cathodeLabel: 'Cu',
      cellPotentialV: 1.1,
    }),
  );
  assert.ok(html.length > 40, 'ElectrochemicalCellView rendered empty markup');
});

test('Phase 5: ElectrochemicalCellView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ElectrochemicalCellView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      anodeLabel: 'Zn',
      cathodeLabel: 'Cu',
      cellPotentialV: 1.1,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ElectrochemicalCellView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'ElectrochemicalCellView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ElectrochemicalCellView must not contain undefined');
  assert.ok(html.includes('marker-end="url(#ecell-arrow-'), 'ElectrochemicalCellView must render electron flow arrows');
});
