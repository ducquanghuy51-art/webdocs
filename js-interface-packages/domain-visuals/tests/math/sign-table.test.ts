import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SignTableView } from '../../src/index.js';

test('SignTableView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(SignTableView, {
      xValues: ['-∞', '1', '+∞'],
      rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'SignTableView rendered empty markup');
});

test('Phase 3 Math 12/12: SignTableView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(SignTableView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xValues: ['-∞', '1', '+∞'],
      rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'SignTableView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'SignTableView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'SignTableView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'SignTableView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'SignTableView must not contain double-escaped vecF');
});
