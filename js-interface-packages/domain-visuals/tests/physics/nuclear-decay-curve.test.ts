import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NuclearDecayCurveView } from '../../src/index.js';

test('Phase 4: NuclearDecayCurveView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(NuclearDecayCurveView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      halfLife: 5,
      initialAmount: 100,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'NuclearDecayCurveView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'NuclearDecayCurveView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'NuclearDecayCurveView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'NuclearDecayCurveView must not contain undefined');
});
