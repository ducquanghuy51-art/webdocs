import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CollisionTrackView } from '../../src/index.js';
import { CollisionTrackRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('CollisionTrackView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(CollisionTrackView, { progress, elastic: true, bodies: [{ label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 }, { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 }] }),
    );
    assert.match(html, /<svg/, `CollisionTrackView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `CollisionTrackView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 4: CollisionTrackView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(CollisionTrackView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      bodies: [
        { label: 'm_1', mass: 2, velocityBefore: 3, velocityAfter: -1 },
        { label: 'm_2', mass: 1, velocityBefore: -2, velocityAfter: 6 },
      ],
      showMomentumBar: true,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'CollisionTrackView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'CollisionTrackView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'CollisionTrackView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'CollisionTrackView must not contain undefined');
});

test('CollisionTrackRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(CollisionTrackRenderer, {
      bodies: [
        { label: 'm₁', mass: 2, velocityBefore: 4, velocityAfter: 0 },
        { label: 'm₂', mass: 2, velocityBefore: 0, velocityAfter: 4 },
      ],
      elastic: true,
      showMomentumBar: true,
      progress: 1,
    }),
  );
  assert.match(html, /data-testid="collision-momentum-bar"/);
});
