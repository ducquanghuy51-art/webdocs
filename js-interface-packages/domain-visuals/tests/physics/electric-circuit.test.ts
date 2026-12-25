import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ElectricCircuitView } from '../../src/index.js';
import { ElectricCircuitRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('Phase 2 Top-6 rescue: ElectricCircuitView renders wire knockout mask, IEC symbols, and KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(ElectricCircuitView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      elements: [
        { id: 'u', kind: 'source', label: 'U', value: '12V' },
        { id: 'r1', kind: 'resistor', label: 'R₁', value: '4Ω' },
        { id: 'c1', kind: 'capacitor', label: 'C' },
        { id: 'l1', kind: 'inductor', label: 'L' },
        { id: 's1', kind: 'switch', label: 'K' },
      ],
    }),
  );
  assert.ok(html.includes('marker-end="url(#ec-arrow-'), 'Expected current direction marker');
  assert.ok(html.includes('fill="#f7f2e6" stroke="none"'), 'Expected wire knockout mask');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX circuit labels');
});

test('ElectricCircuitView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(ElectricCircuitView, {
      elements: [
        { id: 'v', kind: 'source', label: 'E', value: '12V' },
        { id: 'r', kind: 'resistor', label: 'R', value: '6Ω' },
      ],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'ElectricCircuitView rendered empty markup');
});

test('ElectricCircuitRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ElectricCircuitRenderer, {
        progress,
        elements: [
          { id: 'u', kind: 'source', label: 'U', value: '12V' },
          { id: 'r', kind: 'resistor', label: 'R', value: '6Ω' },
        ],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `ElectricCircuitRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ElectricCircuitRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});
