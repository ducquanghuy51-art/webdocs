import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ScatterRegressionView } from '../../src/index.js';
import { ScatterRegressionRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('ScatterRegressionView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(ScatterRegressionView, {
      points: [
        { x: 1, y: 2 },
        { x: 3, y: 6 },
      ],
      slope: 2,
      intercept: 0,
      rSquared: 1,
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'ScatterRegressionView rendered empty markup');
});

test('Phase 6: ScatterRegressionView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ScatterRegressionView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [{ x: 1, y: 2 }, { x: 2, y: 4.1 }, { x: 3, y: 5.9 }],
      slope: 1.95,
      intercept: 0.1,
      rSquared: 0.99,
      showEquation: true,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ScatterRegressionView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'ScatterRegressionView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ScatterRegressionView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'ScatterRegressionView must render KaTeX');
});

test('ScatterRegressionRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(ScatterRegressionRenderer, {
      points: [
        { x: 1, y: 2.1 },
        { x: 2, y: 4.0 },
        { x: 3, y: 5.8 },
      ],
      slope: 1.9,
      intercept: 0.2,
      rSquared: 0.99,
      showEquation: true,
      showR2: true,
      showResiduals: true,
      progress: 1,
    }),
  );
  assert.match(html, /y = 1\.90x \+ 0\.20/);
  assert.match(html, /R² = 0\.990/);
  assert.match(html, /stroke-dasharray="3 3"/);
});
