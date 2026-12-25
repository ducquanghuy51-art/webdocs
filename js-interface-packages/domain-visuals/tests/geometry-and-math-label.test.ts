import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CANONICAL_DESIGN_PALETTES,
  SvgMathLabel,
  computeLabelPillWidth,
  estimateMathBox,
  fitBoundsToViewport,
  formatScientificText,
  resolveVisualTokens,
  trimEndpoint,
} from '../src/index.js';

test('estimateMathBox scales dynamically for inline, subscripts, roots, integrals, and fractions', () => {
  const shortInline = estimateMathBox('x', 13);
  const longInline = estimateMathBox('f(x) = ax^3 + bx^2 + cx + d', 13);
  const frac = estimateMathBox('\\frac{-b + \\sqrt{\\Delta}}{2a}', 14);
  const integral = estimateMathBox('\\int_{0}^{1} x^2 dx', 14);
  const root = estimateMathBox('\\sqrt{x+1}', 13);

  assert.ok(longInline.width > shortInline.width, 'Long expression must be wider than short');
  assert.ok(frac.height >= 32, `Fraction height must be >= 32, got ${frac.height}`);
  assert.ok(integral.height >= 30, `Integral height must be >= 30, got ${integral.height}`);
  assert.ok(root.height >= 26, `Root height must be >= 26, got ${root.height}`);
  assert.ok(frac.width > shortInline.width);
});

test('SvgMathLabel renders KaTeX with overflow:visible and haloColor in both modes', () => {
  const katexHtml = renderToStaticMarkup(
    React.createElement(SvgMathLabel, {
      x: 100,
      y: 80,
      text: '\\frac{dy}{dx} = 2x',
      fill: '#1a1612',
      fontSize: 14,
      latexMode: 'svg-foreign-object',
      haloColor: '#f7f2e6',
    }),
  );
  assert.ok(katexHtml.includes('<foreignObject'), 'Expected <foreignObject>');
  assert.ok(katexHtml.includes('overflow:visible'), 'Expected overflow:visible');
  assert.ok(katexHtml.includes('dv-katex'), 'Expected dv-katex class');
  assert.ok(katexHtml.includes('katex'), 'Expected KaTeX markup');
  assert.ok(katexHtml.includes('text-shadow'), 'Expected text-shadow haloColor in KaTeX mode');

  const textHtml = renderToStaticMarkup(
    React.createElement(SvgMathLabel, {
      x: 50,
      y: 50,
      text: 'F_1',
      fill: '#1a1612',
      latexMode: 'none',
      haloColor: '#f7f2e6',
    }),
  );
  assert.ok(textHtml.includes('paint-order="stroke fill"'), 'Expected paint-order halo in SVG text mode');
  assert.ok(textHtml.includes('stroke="#f7f2e6"'), 'Expected stroke halo color');
});

test('fitBoundsToViewport fits tiny world coords isotropically with >= 12% margin and handles degenerate input', () => {
  const viewport = { x: 0, y: 0, width: 600, height: 400 };
  const pts = [
    { x: 0, y: 0 },
    { x: 4, y: 0 },
    { x: 0, y: 3 },
  ];
  const fit = fitBoundsToViewport(pts, viewport, 0.05, true); // clamped to 0.12
  const svgA = fit.toSvg(pts[0]);
  const svgB = fit.toSvg(pts[1]);
  const svgC = fit.toSvg(pts[2]);

  const dx = Math.abs(svgB.x - svgA.x);
  const dy = Math.abs(svgC.y - svgA.y);
  assert.ok(Math.abs(dx / dy - 4 / 3) < 1e-6, 'Must preserve 1:1 isotropic aspect ratio');
  assert.ok(svgA.x >= viewport.width * 0.12 - 0.1, 'Left margin must be >= 12%');
  assert.ok(svgC.y >= viewport.height * 0.12 - 0.1, 'Top margin must be >= 12%');

  const single = fitBoundsToViewport([{ x: 5, y: 5 }], viewport);
  assert.ok(Number.isFinite(single.scale) && Number.isFinite(single.toSvg({ x: 5, y: 5 }).x));

  const empty = fitBoundsToViewport([], viewport);
  assert.ok(Number.isFinite(empty.toSvg({ x: 0, y: 0 }).x));
});

test('trimEndpoint trims along unit vector and never inverts on short segments', () => {
  const trimmed = trimEndpoint({ x: 0, y: 0 }, { x: 100, y: 0 }, 10, 20);
  assert.equal(trimmed.start.x, 10);
  assert.equal(trimmed.end.x, 80);
  assert.equal(trimmed.length, 70);

  const collapsed = trimEndpoint({ x: 0, y: 0 }, { x: 10, y: 0 }, 8, 8);
  assert.equal(collapsed.length, 0);
  assert.equal(collapsed.start.x, 5);
  assert.equal(collapsed.end.x, 5);
});

test('computeLabelPillWidth and formatScientificText behave deterministically', () => {
  assert.ok(computeLabelPillWidth('A') >= 28);
  assert.ok(computeLabelPillWidth('ΔH = −890 kJ/mol') > computeLabelPillWidth('A'));

  assert.equal(formatScientificText('x >= -5 && y <= 10 -> inf'), 'x ≥ −5 && y ≤ 10 → ∞');
  assert.equal(formatScientificText('a != b +- c <-> d'), 'a ≠ b ± c ↔ d');
  assert.equal(formatScientificText('10 - 3'), '10 − 3');
});

test('resolveVisualTokens matches the 4 locked canonical palettes from design-003 with WCAG AA', () => {
  const expected: Record<string, { mode: 'light' | 'dark'; canvas: string; primary: string }> = {
    editorial: { mode: 'light', canvas: '#f7f2e6', primary: '#8a2a1f' },
    modern: { mode: 'dark', canvas: '#09090b', primary: '#38bdf8' },
    blueprint: { mode: 'dark', canvas: '#0a1628', primary: '#38bdf8' },
    chalkboard: { mode: 'dark', canvas: '#14261c', primary: '#facc15' },
  };
  for (const [id, spec] of Object.entries(expected)) {
    const tokens = resolveVisualTokens(id as keyof typeof CANONICAL_DESIGN_PALETTES);
    assert.equal(tokens.mode, spec.mode, `${id} mode mismatch`);
    assert.equal(tokens.canvas, spec.canvas, `${id} canvas mismatch`);
    assert.equal(tokens.primary, spec.primary, `${id} primary mismatch`);
    assert.equal(tokens.passesWcagAa, true, `${id} must pass WCAG AA`);
    assert.ok(tokens.contrastRatio >= 4.5, `${id} contrast=${tokens.contrastRatio}`);
  }
});
