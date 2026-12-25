import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DOMAIN_CATALOG_METADATA,
  getCoreRenderer,
} from '../src/index.js';

const h = React.createElement;

const CANONICAL_THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'] as const;

test('All 48 domain visuals × 4 canonical themes render clean SSR SVG with latexMode="svg-foreign-object" (192 renders)', () => {
  assert.equal(DOMAIN_CATALOG_METADATA.length, 48, 'Expected exactly 48 canonical domain visuals');

  for (const item of DOMAIN_CATALOG_METADATA) {
    const Renderer = getCoreRenderer(item.id);
    assert.ok(Renderer, `Missing core renderer for ${item.id}`);

    for (const theme of CANONICAL_THEMES) {
      const html = renderToStaticMarkup(
        h(Renderer, {
          ...item.defaultProps,
          theme,
          latexMode: 'svg-foreign-object',
          progress: 1,
        }),
      );

      assert.ok(
        html.length > 100,
        `${item.id} (${theme}) rendered unexpectedly short output (${html.length} chars)`,
      );
      assert.match(
        html,
        /<(svg|div|table)/,
        `${item.id} (${theme}) must render valid <svg>, <div>, or <table> markup`,
      );
      assert.doesNotMatch(
        html,
        /\bNaN\b/,
        `${item.id} (${theme}) markup must not contain NaN`,
      );
      assert.doesNotMatch(
        html,
        /\bundefined\b/,
        `${item.id} (${theme}) markup must not contain undefined`,
      );
      // Strip KaTeX MathML source annotations before checking for leaked LaTeX literals in visible markup
      const visibleHtml = html.replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, '');

      assert.equal(
        visibleHtml.includes('vecR'),
        false,
        `${item.id} (${theme}) contains double-escaped literal vecR`,
      );
      assert.equal(
        visibleHtml.includes('vecF'),
        false,
        `${item.id} (${theme}) contains double-escaped literal vecF`,
      );
      assert.equal(
        visibleHtml.includes('ddagger'),
        false,
        `${item.id} (${theme}) contains double-escaped literal ddagger`,
      );
      assert.equal(
        visibleHtml.includes('\\hat{y}'),
        false,
        `${item.id} (${theme}) contains raw literal \\hat{y}`,
      );
    }
  }
});
