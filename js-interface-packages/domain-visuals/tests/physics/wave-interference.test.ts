import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { WaveInterferenceView } from '../../src/index.js';

const h = React.createElement;

test('WaveInterferenceView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(WaveInterferenceView, { progress, phaseShift: Math.PI / 2 }),
    );
    assert.match(html, /<svg/, `WaveInterferenceView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `WaveInterferenceView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 4: WaveInterferenceView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(WaveInterferenceView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      phaseShift: Math.PI / 2,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'WaveInterferenceView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'WaveInterferenceView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'WaveInterferenceView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'WaveInterferenceView must not contain undefined');
});
