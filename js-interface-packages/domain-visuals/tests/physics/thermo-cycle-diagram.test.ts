import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThermoCycleDiagramView } from '../../src/index.js';

test('ThermoCycleDiagramView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(ThermoCycleDiagramView, {
      states: [
        { label: '1', volume: 2, pressure: 4 },
        { label: '2', volume: 6, pressure: 4 },
        { label: '3', volume: 6, pressure: 1 },
      ],
      cycleLabel: 'Carnot',
    }),
  );
  assert.ok(html.length > 40, 'ThermoCycleDiagramView rendered empty markup');
});

test('Phase 4: ThermoCycleDiagramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ThermoCycleDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      states: [
        { label: '1', volume: 1, pressure: 4 },
        { label: '2', volume: 4, pressure: 4 },
        { label: '3', volume: 4, pressure: 1 },
      ],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ThermoCycleDiagramView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'ThermoCycleDiagramView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'ThermoCycleDiagramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ThermoCycleDiagramView must not contain undefined');
});
