import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NumberLineView } from '../../src/index.js';

test('NumberLineView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(NumberLineView, {
      min: -4,
      max: 4,
      intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false }],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'NumberLineView rendered empty markup');
});

test('Phase 3 Math 12/12: NumberLineView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(NumberLineView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      min: -5,
      max: 5,
      intervals: [{ start: -2, end: 3, startInclusive: true, label: '[-2; 3)' }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'NumberLineView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'NumberLineView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'NumberLineView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'NumberLineView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'NumberLineView must not contain double-escaped vecF');
});
