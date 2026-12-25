import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TitrationBenchView } from '../../src/index.js';

test('TitrationBenchView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(TitrationBenchView, {
      points: [
        { volumeMl: 0, ph: 1 },
        { volumeMl: 25, ph: 7 },
        { volumeMl: 50, ph: 13 },
      ],
      equivalencePoint: { volumeMl: 25, ph: 7 },
    }),
  );
  assert.ok(html.length > 40, 'TitrationBenchView rendered empty markup');
});

test('Phase 5: TitrationBenchView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(TitrationBenchView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [
        { volumeMl: 0, ph: 1 },
        { volumeMl: 25, ph: 7 },
        { volumeMl: 50, ph: 13 },
      ],
      equivalencePoint: { volumeMl: 25, ph: 7 },
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'TitrationBenchView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'TitrationBenchView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'TitrationBenchView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'TitrationBenchView must render KaTeX');
});
