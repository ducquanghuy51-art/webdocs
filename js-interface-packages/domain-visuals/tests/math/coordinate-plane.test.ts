import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CoordinatePlaneView } from '../../src/index.js';
import { CoordinatePlaneRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('Phase 3 Math 12/12: CoordinatePlaneView renders curve.label, axes arrows, and ticks', () => {
  const html = renderToStaticMarkup(
    React.createElement(CoordinatePlaneView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xMin: -2,
      xMax: 2,
      yMin: -1,
      yMax: 4,
      curves: [
        {
          label: 'y = x^2',
          points: [
            { x: -2, y: 4 },
            { x: 0, y: 0 },
            { x: 2, y: 4 },
          ],
        },
      ],
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX axis/curve labels');
  assert.ok(html.includes('marker-end="url(#cp-arrow-'), 'Expected axis arrowheads');
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'Expected SvgFrame');
});

test('CoordinatePlaneView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(CoordinatePlaneView, {
      xMin: -2,
      xMax: 2,
      yMin: -1,
      yMax: 4,
      curves: [{ points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
      points: [{ x: 0, y: 0, label: 'O' }],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'CoordinatePlaneView rendered empty markup');
});

test('CoordinatePlaneRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(CoordinatePlaneRenderer, {
        progress,
        xMin: -2,
        xMax: 2,
        yMin: -1,
        yMax: 4,
        curves: [{ label: 'y=x²', points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `CoordinatePlaneRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `CoordinatePlaneRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});
