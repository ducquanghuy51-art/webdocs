import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TraceTableView } from '../../src/index.js';
import { TraceTableRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('TraceTableView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(TraceTableView, {
      columns: ['i', 'sum'],
      steps: [{ step: 1, values: { i: 1, sum: 1 } }],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'TraceTableView rendered empty markup');
});

test('TraceTableRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(TraceTableRenderer, {
        progress,
        columns: ['i', 'sum'],
        steps: [{ step: 1, values: { i: 1, sum: 1 } }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `TraceTableRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `TraceTableRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 7 Code 3/3: TraceTableView', () => {
  const html = renderToStaticMarkup(
    React.createElement(TraceTableView, {
      theme: 'editorial',
      columns: ['i', 'sum'],
      steps: [
        { step: 1, values: { i: 0, sum: 0 } },
        { step: 2, values: { i: 1, sum: 1 } },
      ],
    }),
  );
  assert.ok(html.includes('data-active-step="true"'));
  assert.ok(html.includes('data-changed="true"'));
});
