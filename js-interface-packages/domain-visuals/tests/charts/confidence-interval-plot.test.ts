import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ConfidenceIntervalPlotView } from '../../src/index.js';
import { ConfidenceIntervalPlotRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('ConfidenceIntervalPlotView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ConfidenceIntervalPlotView, { progress, referenceValue: 0, intervals: [{ label: 'A', estimate: 1, lower: 0.4, upper: 1.6 }, { label: 'B', estimate: -0.2, lower: -0.9, upper: 0.5 }] }),
    );
    assert.match(html, /<svg/, `ConfidenceIntervalPlotView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ConfidenceIntervalPlotView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('ConfidenceIntervalPlotRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ConfidenceIntervalPlotRenderer, {
        progress,
        intervals: [{ label: 'Mẫu 1', estimate: 5, lower: 3, upper: 7 }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `ConfidenceIntervalPlotRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ConfidenceIntervalPlotRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 6: ConfidenceIntervalPlotView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ConfidenceIntervalPlotView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      intervals: [{ label: 'Nhóm A', estimate: 2.1, lower: 1.4, upper: 2.8 }],
      referenceValue: 0,
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ConfidenceIntervalPlotView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'ConfidenceIntervalPlotView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ConfidenceIntervalPlotView must not contain undefined');
});

test('ConfidenceIntervalPlotRenderer supports extended stateless options', () => {
  const html = renderToStaticMarkup(
    h(ConfidenceIntervalPlotRenderer, {
      title: 'Khoảng tin cậy',
      intervals: [{ label: 'Mẫu A', estimate: 5, lower: 3, upper: 7 }],
      referenceValue: 4,
      domain: [0, 10],
      progress: 1,
    }),
  );
  assert.match(html, /Mẫu A/);
  assert.match(html, /Khoảng tin cậy/);
});
