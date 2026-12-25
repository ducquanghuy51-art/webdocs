import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContingencyTableView } from '../../src/index.js';
import { ContingencyTableRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('ContingencyTableView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(ContingencyTableView, { progress, rowLabels: ['X', 'Y'], columnLabels: ['A', 'B'], counts: [[10, 20], [30, 40]], expected: [[12, 18], [28, 42]] }),
    );
    assert.match(html, /<svg/, `ContingencyTableView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `ContingencyTableView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});

test('Phase 6: ContingencyTableView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(ContingencyTableView, {
      theme: 'editorial',
      rowLabels: ['Nam', 'Nữ'],
      columnLabels: ['Đạt', 'Chưa'],
      counts: [[12, 3], [14, 1]],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'ContingencyTableView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'ContingencyTableView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'ContingencyTableView must not contain undefined');
});

test('ContingencyTableRenderer supports extended stateless options', () => {
  const html = renderToStaticMarkup(
    h(ContingencyTableRenderer, {
      rowLabels: ['Nam', 'Nữ'],
      columnLabels: ['Đạt', 'Chưa đạt'],
      counts: [
        [20, 5],
        [22, 3],
      ],
      highlightCell: [0, 1],
      progress: 1,
    }),
  );
  assert.match(html, /stroke-width="2.4"/);
});
