import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CodeWindowView } from '../../src/index.js';

test('CodeWindowView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeWindowView, {
      code: 'const x = 1;\nconst y = x + 2;',
      highlightLines: [2],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'CodeWindowView rendered empty markup');
});

test('Phase 7 Code 3/3: CodeWindowView', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeWindowView, {
      theme: 'editorial',
      code: 'function f(x: number) {\n  return x * 2;\n}',
      highlightLines: [2],
    }),
  );
  assert.ok(html.includes('data-token="keyword"'));
  assert.ok(html.includes('data-highlighted="true"'));
  assert.ok(html.includes('tabular-nums'));
});
