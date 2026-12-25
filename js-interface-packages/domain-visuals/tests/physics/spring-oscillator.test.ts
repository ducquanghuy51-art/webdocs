import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SpringOscillatorView } from '../../src/index.js';

const h = React.createElement;

test('SpringOscillatorView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(SpringOscillatorView, { progress, amplitude: 0.1, period: 2 }),
    );
    assert.match(html, /<svg/, `SpringOscillatorView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `SpringOscillatorView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 4: SpringOscillatorView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(SpringOscillatorView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      amplitude: 1,
      period: 2,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'SpringOscillatorView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'SpringOscillatorView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'SpringOscillatorView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'SpringOscillatorView must not contain undefined');
});
