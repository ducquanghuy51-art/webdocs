import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnergyLevelView } from '../../src/index.js';

test('EnergyLevelView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyLevelView, {
      levels: [
        { label: 'n=1', energyEv: -13.6 },
        { label: 'n=2', energyEv: -3.4 },
      ],
      transitions: [{ fromIndex: 1, toIndex: 0, label: '10.2 eV' }],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'EnergyLevelView rendered empty markup');
});

test('Phase 4: EnergyLevelView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyLevelView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      levels: [
        { label: 'n=1', energyEv: -13.6 },
        { label: 'n=2', energyEv: -3.4 },
      ],
      transitions: [{ fromIndex: 1, toIndex: 0, label: 'h\\nu' }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'EnergyLevelView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'EnergyLevelView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'EnergyLevelView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'EnergyLevelView must not contain undefined');
});
