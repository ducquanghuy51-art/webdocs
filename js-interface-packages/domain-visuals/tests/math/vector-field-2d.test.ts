import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VectorField2DView } from '../../src/index.js';

const h = React.createElement;

test('VectorField2DView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(VectorField2DView, { progress, field: (x: number, y: number) => [-y, x] as const }),
    );
    assert.match(html, /<svg/, `VectorField2DView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `VectorField2DView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 3 Math 12/12: VectorField2DView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(VectorField2DView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      field: (x: number, y: number) => [-y, x] as const,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'VectorField2DView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'VectorField2DView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'VectorField2DView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'VectorField2DView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'VectorField2DView must not contain double-escaped vecF');
});
