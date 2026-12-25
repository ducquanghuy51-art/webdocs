import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VariationTableView } from '../../src/index.js';
import { VariationTableRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('VariationTableView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-∞', '0', '+∞'],
      derivativeSigns: ['-', '+'],
      yValues: ['+∞', '0', '+∞'],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'VariationTableView rendered empty markup');
});

test('VariationTableRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(VariationTableRenderer, {
        progress,
        xValues: ['-∞', '0', '+∞'],
        derivativeSigns: ['-', '0', '+'],
        yValues: ['+∞', '0', '+∞'],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `VariationTableRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `VariationTableRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 3 Math 12/12: VariationTableView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xValues: ['-∞', '0', '+∞'],
      derivativeSigns: ['-', '0', '+'],
      yValues: ['+∞', '-1', '+∞'],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'VariationTableView must use SvgFrame');
  assert.ok(html.includes('dv-katex'), 'VariationTableView must render KaTeX');
  assert.ok(!html.includes('NaN'), 'VariationTableView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'VariationTableView must not contain undefined');
  assert.ok(!html.includes('vecF'), 'VariationTableView must not contain double-escaped vecF');
});

test('VariationTableRenderer supports extended options', () => {
  const html = renderToStaticMarkup(
    h(VariationTableRenderer, {
      xValues: ['-∞', '0', '2', '+∞'],
      derivativeSigns: ['+', '-', '+'],
      yValues: ['-∞', '4', '0', '+∞'],
      highlightColumn: 1,
      progress: 1,
    }),
  );
  assert.match(html, /fill-opacity="0\.12"/);
});

test('latexMode="svg-foreign-object" renders KaTeX markup in VariationTableView', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-\\infty', '\\frac{1}{2}', '+\\infty'],
      derivativeSigns: ['-', '+'],
      yValues: ['+\\infty', '-\\frac{1}{4}', '+\\infty'],
      latexMode: 'svg-foreign-object',
    }),
  );
  assert.ok(html.includes('class="katex"'));
  assert.ok(html.includes('foreignObject'));
});

function extractDerivRowTexts(svg: string): Array<{ x: number; text: string }> {
  // yRow0 = 20, rowX = 44 => yRow1 = 64, rowDeriv = 44 => baseline y = 64 + 22 + 5 = 91
  const regex = /<text x="([^"]+)" y="91"[^>]*>([^<]+)<\/text>/g;
  const items: Array<{ x: number; text: string }> = [];
  for (const m of svg.matchAll(regex)) {
    const x = Number(m[1]);
    if (x > 104) items.push({ x, text: m[2] });
  }
  return items.sort((a, b) => a.x - b.x);
}

test('VariationTableView normalizes interleaved derivativeSigns to match trend arrows', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-∞', '-1', '1', '+∞'],
      derivativeSigns: ['+', '0', '-', '0', '+'],
      yValues: ['-∞', '2', '-2', '+∞'],
      width: 720,
      height: 280,
    }),
  );

  const derivTexts = extractDerivRowTexts(html).map((item) => item.text);
  assert.deepEqual(derivTexts, ['+', '0', '−', '0', '+']);

  const arrowCount = (html.match(/marker-end="url\(/g) ?? []).length;
  assert.equal(arrowCount, 3);
});

test('VariationTableView stays compatible with interval-only derivativeSigns', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-∞', '-1', '1', '+∞'],
      derivativeSigns: ['+', '-', '+'],
      yValues: ['-∞', '2', '-2', '+∞'],
      width: 720,
      height: 280,
    }),
  );

  const derivTexts = extractDerivRowTexts(html).map((item) => item.text);
  assert.deepEqual(derivTexts, ['+', '0', '−', '0', '+']);

  const arrowCount = (html.match(/marker-end="url\(/g) ?? []).length;
  assert.equal(arrowCount, 3);
});

test('VariationTableView renders interleaved discontinuity divider ||', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-∞', '1', '+∞'],
      derivativeSigns: ['+', '||', '-'],
      yValues: ['-∞', '2', '+∞'],
      width: 720,
      height: 280,
    }),
  );

  const derivTexts = extractDerivRowTexts(html).map((item) => item.text);
  assert.deepEqual(derivTexts, ['+', '||', '−']);
});

test('VariationTableView insets -∞ and +∞ inside outer vertical borders', () => {
  const html = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-∞', '-1', '1', '+∞'],
      derivativeSigns: ['+', '0', '-', '0', '+'],
      yValues: ['-∞', '2', '-2', '+∞'],
      width: 720,
      height: 280,
    }),
  );

  const leftInf = html.match(/x="([^"]+)"[^>]*>-∞</);
  const rightInf = html.match(/x="([^"]+)"[^>]*>\+∞</);
  assert.ok(leftInf && rightInf, 'Expected -∞ and +∞ labels in SVG');
  // labelCol divider is at x = 104 (padX 20 + labelColW 84), right border at x = 700 (720 - 20)
  assert.ok(Number(leftInf[1]) >= 130, `Expected -∞ inset >= 130, got ${leftInf[1]}`);
  assert.ok(Number(rightInf[1]) <= 670, `Expected +∞ inset <= 670, got ${rightInf[1]}`);
});
