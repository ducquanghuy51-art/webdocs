import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VennProbabilityView } from '../../src/index.js';

test('Phase 3 Math 12/12: VennProbabilityView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(VennProbabilityView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      sets: [{ label: 'A', value: '0.5' }, { label: 'B', value: '0.4' }],
      intersectionLabel: 'A \\cap B',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'VennProbabilityView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'VennProbabilityView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'VennProbabilityView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'VennProbabilityView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'VennProbabilityView must not contain double-escaped vecF');
});
