import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ForceVectorView } from '../../src/index.js';
import { ForceVectorRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('Phase 2 Top-6 rescue: ForceVectorView renders KaTeX labels, parallelogram dashed lines, and resultant', () => {
  const html = renderToStaticMarkup(
    React.createElement(ForceVectorView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      vectors: [
        { label: 'F₁', angleDeg: 0, magnitude: 30 },
        { label: 'F₂', angleDeg: 90, magnitude: 40 },
      ],
      showResultant: true,
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX force labels');
  assert.ok(html.includes('stroke-dasharray="4 4"'), 'Expected parallelogram construction lines');
  assert.ok(html.includes('stroke-dasharray="6 4"'), 'Expected resultant vector line');
});

test('ForceVectorView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(ForceVectorView, {
      vectors: [
        { label: 'F1', angleDeg: 0, magnitude: 10 },
        { label: 'F2', angleDeg: 90, magnitude: 8 },
      ],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'ForceVectorView rendered empty markup');
});

test('ForceVectorRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ForceVectorRenderer, {
        progress,
        vectors: [{ label: 'F', angleDeg: 0, magnitude: 10 }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `ForceVectorRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ForceVectorRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});
