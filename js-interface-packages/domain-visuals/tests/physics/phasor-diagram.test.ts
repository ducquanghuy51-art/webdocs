import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PhasorDiagramView } from '../../src/index.js';

test('Phase 4: PhasorDiagramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(PhasorDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      phasors: [
        { label: 'U_R', magnitude: 60, angleDeg: 0 },
        { label: 'U', magnitude: 80, angleDeg: 45 },
      ],
      phaseAngleLabel: '\\varphi',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'PhasorDiagramView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'PhasorDiagramView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'PhasorDiagramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'PhasorDiagramView must not contain undefined');
});
