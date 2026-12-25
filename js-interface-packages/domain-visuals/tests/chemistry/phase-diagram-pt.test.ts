import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PhaseDiagramPTView } from '../../src/index.js';

const h = React.createElement;

test('PhaseDiagramPTView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(PhaseDiagramPTView, { progress, triplePoint: { t: 0.35, p: 0.2 }, criticalPoint: { t: 0.85, p: 0.75 }, state: { t: 0.6, p: 0.5, label: 'X' } }),
    );
    assert.match(html, /<svg/, `PhaseDiagramPTView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `PhaseDiagramPTView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 5: PhaseDiagramPTView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(PhaseDiagramPTView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      triplePoint: { t: 0.3, p: 0.2 },
      criticalPoint: { t: 0.8, p: 0.85 },
      substance: '\\mathrm{H_2O}',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'PhaseDiagramPTView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'PhaseDiagramPTView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'PhaseDiagramPTView must not contain undefined');
  assert.ok(html.includes('fill-opacity="0.09"'), 'PhaseDiagramPTView must shade phase regions');
});
