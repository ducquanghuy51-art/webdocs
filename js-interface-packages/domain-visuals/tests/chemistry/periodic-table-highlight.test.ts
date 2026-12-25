import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PeriodicTableHighlightView } from '../../src/index.js';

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
  assert.ok(html.includes('>H<') && html.includes('>He<') && html.includes('f-block'), 'Periodic table must show faint element symbols and f-block note');
});
