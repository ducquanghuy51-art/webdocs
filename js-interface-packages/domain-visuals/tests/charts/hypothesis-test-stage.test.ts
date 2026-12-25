import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HypothesisTestStageView } from '../../src/index.js';
import { HypothesisTestStageRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('HypothesisTestStageView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(HypothesisTestStageView, { progress, h0: 'μ = 0', h1: 'μ ≠ 0', statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 }),
    );
    assert.match(html, /<svg/, `HypothesisTestStageView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `HypothesisTestStageView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 6: HypothesisTestStageView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(HypothesisTestStageView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      h0: '\\mu = 0',
      h1: '\\mu \\neq 0',
      statisticValue: 2.4,
      criticalValue: 1.96,
      pValue: 0.016,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'HypothesisTestStageView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'HypothesisTestStageView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'HypothesisTestStageView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'HypothesisTestStageView must render KaTeX');
});

test('HypothesisTestStageRenderer supports extended stateless options', () => {
  const html = renderToStaticMarkup(
    h(HypothesisTestStageRenderer, {
      statisticValue: 2.35,
      criticalValue: 1.96,
      tails: 'two-tailed',
      pValue: 0.018,
      alpha: 0.05,
      progress: 1,
    }),
  );
  assert.match(html, /Bác bỏ H₀/);
  assert.doesNotMatch(html, /H₁:/);
});
