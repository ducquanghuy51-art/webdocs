import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OrbitalBoxView } from '../../src/index.js';

test('OrbitalBoxView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(OrbitalBoxView, {
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'OrbitalBoxView rendered empty markup');
});

test('Phase 5: OrbitalBoxView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(OrbitalBoxView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'OrbitalBoxView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'OrbitalBoxView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'OrbitalBoxView must not contain undefined');
  assert.ok(html.includes('<path d="M '), 'OrbitalBoxView must render IUPAC SVG half-harpoon arrows');
});
