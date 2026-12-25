import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CodeDiffView } from '../../src/index.js';
import { CodeDiffRenderer } from '../../src/renderers/index.js';

const h = React.createElement;

test('CodeDiffView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeDiffView, {
      lines: [
        { type: 'remove', text: 'const a = 1;' },
        { type: 'add', text: 'const a = 2;' },
      ],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'CodeDiffView rendered empty markup');
});

test('CodeDiffRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(CodeDiffRenderer, {
        progress,
        lines: [
          { type: 'remove', text: 'const x = 1;' },
          { type: 'add', text: 'const x = 2;' },
        ],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `CodeDiffRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `CodeDiffRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 7 Code 3/3: CodeDiffView', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeDiffView, {
      theme: 'editorial',
      lines: [
        { type: 'remove', text: 'const a = 1;' },
        { type: 'add', text: 'const a = 2;' },
      ],
    }),
  );
  assert.ok(html.includes('>+</span>') || html.includes('+1'));
  assert.ok(html.includes('−'));
  assert.ok(html.includes('data-token="keyword"'));
});
