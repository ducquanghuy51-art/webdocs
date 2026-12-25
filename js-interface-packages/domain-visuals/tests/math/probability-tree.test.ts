import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProbabilityTreeView } from '../../src/index.js';

test('Phase 3 Math 12/12: ProbabilityTreeView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ProbabilityTreeView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      root: {
        id: 'r',
        label: 'Ω',
        children: [
          { id: 'a', label: 'A', probability: '0.6' },
          { id: 'b', label: 'B', probability: '0.4' },
        ],
      },
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ProbabilityTreeView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'ProbabilityTreeView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'ProbabilityTreeView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ProbabilityTreeView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'ProbabilityTreeView must not contain double-escaped vecF');
});
