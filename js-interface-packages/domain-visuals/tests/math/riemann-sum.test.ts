import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RiemannSumView } from '../../src/index.js';

const h = React.createElement;

test('RiemannSumView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(RiemannSumView, { progress, fn: (x: number) => x * x, a: 0, b: 2, n: 8, rule: 'midpoint', exactValue: 8 / 3 }),
    );
    assert.match(html, /<svg/, `RiemannSumView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `RiemannSumView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 3 Math 12/12: RiemannSumView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(RiemannSumView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      fn: (x: number) => x * x,
      a: 0,
      b: 2,
      n: 6,
      exactValue: 8 / 3,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'RiemannSumView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'RiemannSumView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'RiemannSumView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'RiemannSumView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'RiemannSumView must not contain double-escaped vecF');
});
