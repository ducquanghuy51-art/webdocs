import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VariationTableView } from '../src/index.js';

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
