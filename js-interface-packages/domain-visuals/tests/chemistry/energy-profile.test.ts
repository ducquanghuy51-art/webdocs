import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnergyProfileView } from '../../src/index.js';
import { EnergyProfileRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('Phase 2 Top-6 rescue: EnergyProfileView renders Ea and Delta H measurement arrows with KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      reactantsEnergy: 40,
      activationEnergy: 85,
      productsEnergy: 20,
    }),
  );
  assert.ok(html.includes('marker-start="url(#ep-arrow-'), 'Expected double-headed Ea measurement arrow');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX labels for Ea and ΔH');
  assert.ok(html.includes('Tiến trình phản ứng'), 'Expected Vietnamese axis label');
});

test('EnergyProfileView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      reactantsEnergy: 40,
      activationEnergy: 55,
      productsEnergy: 15,
      deltaHLabel: 'ΔH = -25 kJ',
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'EnergyProfileView rendered empty markup');
});

test('EnergyProfileRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(EnergyProfileRenderer, {
        progress,
        reactantsEnergy: 40,
        activationEnergy: 80,
        productsEnergy: 20,
      }),
    );
    assert.match(html, /<(svg|div|table)/, `EnergyProfileRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `EnergyProfileRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('latexMode="svg-foreign-object" renders KaTeX markup in EnergyProfileView', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      reactantsEnergy: 50,
      activationEnergy: 60,
      productsEnergy: 20,
      deltaHLabel: '\\Delta H = -30\\text{ kJ}',
      latexMode: 'svg-foreign-object',
    }),
  );
  assert.ok(html.includes('class="katex"'));
});
