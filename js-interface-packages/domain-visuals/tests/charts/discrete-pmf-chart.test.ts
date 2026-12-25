import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DiscretePMFChartView } from '../../src/index.js';
import { DiscretePMFChartRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('DiscretePMFChartView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(DiscretePMFChartView, { progress, showCumulative: true, highlightKs: [2], points: [0, 1, 2, 3].map((k) => ({ k, probability: [0.1, 0.3, 0.4, 0.2][k] })) }),
    );
    assert.match(html, /<svg/, `DiscretePMFChartView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `DiscretePMFChartView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 6: DiscretePMFChartView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(DiscretePMFChartView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [{ k: 0, probability: 0.25 }, { k: 1, probability: 0.5 }, { k: 2, probability: 0.25 }],
      expectedValue: 1,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'DiscretePMFChartView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'DiscretePMFChartView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'DiscretePMFChartView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'DiscretePMFChartView must render KaTeX');
});

test('DiscretePMFChartRenderer supports extended stateless options', () => {
  const html = renderToStaticMarkup(
    h(DiscretePMFChartRenderer, {
      points: [
        { k: 0, probability: 0.25 },
        { k: 1, probability: 0.5 },
        { k: 2, probability: 0.25 },
      ],
      expectedValue: 1,
      accentColor: '#38bdf8',
      progress: 1,
    }),
  );
  assert.match(html, /E\[X\] = 1/);
  assert.match(html, /#38bdf8/);
});
