import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BohrAtomView } from '../../src/index.js';
import { BohrAtomRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('BohrAtomView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(BohrAtomView, {
      symbol: 'Mg',
      atomicNumber: 12,
      shells: [2, 8, 2],
      condensedNotation: '[Ne] 3s2',
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'BohrAtomView rendered empty markup');
});

test('BohrAtomRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(BohrAtomRenderer, {
        progress,
        symbol: 'C',
        atomicNumber: 6,
        shells: [2, 4],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `BohrAtomRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `BohrAtomRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 5: BohrAtomView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(BohrAtomView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      symbol: 'C',
      atomicNumber: 6,
      shells: [2, 4],
      condensedNotation: '1s2 2s2 2p2',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'BohrAtomView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'BohrAtomView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'BohrAtomView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'BohrAtomView must render KaTeX');
});
