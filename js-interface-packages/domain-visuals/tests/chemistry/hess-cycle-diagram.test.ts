import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HessCycleDiagramView } from '../../src/index.js';

test('Phase 5: HessCycleDiagramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(HessCycleDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      states: ['C + O₂', 'CO₂', 'CO + ½O₂'],
      steps: [
        { from: 0, to: 1, label: 'ΔH₁', enthalpy: '-393 kJ' },
        { from: 0, to: 2, label: 'ΔH₂' },
        { from: 2, to: 1, label: 'ΔH₃' },
      ],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'HessCycleDiagramView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'HessCycleDiagramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'HessCycleDiagramView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'HessCycleDiagramView must render KaTeX');
});
