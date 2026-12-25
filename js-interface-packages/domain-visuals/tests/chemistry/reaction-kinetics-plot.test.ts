import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ReactionKineticsPlotView } from '../../src/index.js';

const h = React.createElement;

test('ReactionKineticsPlotView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ReactionKineticsPlotView, { progress, order: 1, halfLife: 3, series: [{ label: '[A]', points: [0, 2, 4, 6, 8].map((time) => ({ time, concentration: Math.exp(-0.23 * time) })) }] }),
    );
    assert.match(html, /<svg/, `ReactionKineticsPlotView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ReactionKineticsPlotView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 5: ReactionKineticsPlotView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ReactionKineticsPlotView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      series: [{ label: '[A]', points: [{ time: 0, concentration: 1 }, { time: 10, concentration: 0.5 }, { time: 20, concentration: 0.25 }] }],
      halfLife: 10,
      order: 1,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ReactionKineticsPlotView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'ReactionKineticsPlotView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ReactionKineticsPlotView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'ReactionKineticsPlotView must render KaTeX');
});
