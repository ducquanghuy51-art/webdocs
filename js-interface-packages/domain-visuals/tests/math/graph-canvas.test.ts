import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GraphCanvasView } from '../../src/index.js';

test('Phase 3 Math 12/12: GraphCanvasView trims edges and renders dynamic weight pills', () => {
  const html = renderToStaticMarkup(
    React.createElement(GraphCanvasView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      nodes: [
        { id: 'S', x: 100, y: 120, label: 'S' },
        { id: 'T', x: 300, y: 120, label: 'T' },
      ],
      edges: [{ from: 'S', to: 'T', weight: '12', directed: true }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'Expected SvgFrame');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX labels');
  assert.ok(!html.includes('x1="100"'), 'Directed edge must be trimmed off node center');
});

test('GraphCanvasView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(GraphCanvasView, {
      nodes: [
        { id: 'A', x: 100, y: 120, highlight: true },
        { id: 'B', x: 280, y: 120 },
      ],
      edges: [{ from: 'A', to: 'B', weight: 5, directed: true, highlight: true }],
    }),
  );
  assert.ok(html.length > 40, 'GraphCanvasView rendered empty markup');
});
