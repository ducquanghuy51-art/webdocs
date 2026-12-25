import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { GeometryCanvasView } from '../../src/index.js';

test('Phase 2 Top-6 rescue: GeometryCanvasView auto-fits tiny world coords to full SVG viewport', () => {
  const html = renderToStaticMarkup(
    React.createElement(GeometryCanvasView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [
        { id: 'A', x: 0, y: 0, label: 'A' },
        { id: 'B', x: 4, y: 0, label: 'B' },
        { id: 'C', x: 2, y: 3, label: 'C' },
      ],
      segments: [
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'C', to: 'A' },
      ],
    }),
  );
  const cxValues = Array.from(html.matchAll(/cx="([0-9.]+)"/g)).map((m) => Number(m[1]));
  assert.ok(cxValues.length === 3);
  const spanX = Math.max(...cxValues) - Math.min(...cxValues);
  assert.ok(spanX > 150, `Expected auto-fitted triangle span > 150px, got ${spanX}`);
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX vertex labels');
});

test('GeometryCanvasView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(GeometryCanvasView, {
      points: [
        { id: 'A', x: 80, y: 220 },
        { id: 'B', x: 240, y: 80 },
        { id: 'C', x: 360, y: 220 },
      ],
      segments: [
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'C', to: 'A' },
      ],
    }),
  );
  assert.ok(html.length > 40, 'GeometryCanvasView rendered empty markup');
});
