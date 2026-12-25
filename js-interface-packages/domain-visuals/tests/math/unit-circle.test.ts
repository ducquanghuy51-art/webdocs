import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UnitCircleView } from '../../src/index.js';
import { UnitCircleRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('Phase 3 Math 12/12: UnitCircleView keeps readout cleanly above bottom edge with KaTeX markers', () => {
  const html = renderToStaticMarkup(
    React.createElement(UnitCircleView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      angleDeg: 120,
      showSin: true,
      showCos: true,
      showTan: true,
      showCotAxis: true,
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX π markers');
  assert.ok(!html.includes('y="396"'), 'Must not clip tan/cot readout at height - 4');
});

test('UnitCircleView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(UnitCircleView, { progress, angleDeg: 120, showTan: true }),
    );
    assert.match(html, /<svg/, `UnitCircleView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `UnitCircleView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('UnitCircleRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(UnitCircleRenderer, {
      angleDeg: 45,
      showCotAxis: true,
      angleLabel: 'π/4',
      pointLabel: 'M',
      progress: 1,
    }),
  );
  assert.match(html, /cot θ =/);
  assert.match(html, /π\/4/);
  assert.match(html, />M</);
});
