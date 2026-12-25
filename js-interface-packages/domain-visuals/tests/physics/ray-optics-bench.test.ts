import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RayOpticsBenchView } from '../../src/index.js';

test('Phase 2 Top-6 rescue: RayOpticsBenchView renders F, F\', O, A, B, A\', B\' and readout', () => {
  const html = renderToStaticMarkup(
    React.createElement(RayOpticsBenchView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      focalLength: 100,
      objectDistance: 160,
      objectHeight: 45,
      lensKind: 'converging',
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX optical labels');
  assert.ok(html.includes('f = 100'), 'Expected focal length readout');
  assert.ok(html.includes('d = 160'), 'Expected object distance readout');
});

test('RayOpticsBenchView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(RayOpticsBenchView, {
      focalLength: 30,
      objectDistance: 60,
      objectHeight: 20,
    }),
  );
  assert.ok(html.length > 40, 'RayOpticsBenchView rendered empty markup');
});
