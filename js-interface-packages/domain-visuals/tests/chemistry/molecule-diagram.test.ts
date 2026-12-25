import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MoleculeDiagramView } from '../../src/index.js';

test('MoleculeDiagramView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(MoleculeDiagramView, {
      atoms: [
        { id: 'c', element: 'C', x: 160, y: 140 },
        { id: 'o', element: 'O', x: 280, y: 140, highlight: true },
      ],
      bonds: [{ from: 'c', to: 'o', order: 2 }],
    }),
  );
  assert.ok(html.length > 40, 'MoleculeDiagramView rendered empty markup');
});

test('Phase 5: MoleculeDiagramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(MoleculeDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      atoms: [
        { id: 'n', element: 'N', x: 180, y: 140, charge: '+' },
        { id: 'h', element: 'H', x: 280, y: 140 },
      ],
      bonds: [{ from: 'n', to: 'h', order: 1 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'MoleculeDiagramView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'MoleculeDiagramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'MoleculeDiagramView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'MoleculeDiagramView must render KaTeX');
});
