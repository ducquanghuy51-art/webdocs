import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CORE_RENDERER_REGISTRY,
  CoreSvgCanvas,
  getCoreRenderer,
  resolveRendererContext,
} from '../src/index.js';

const h = React.createElement;

test('CORE_RENDERER_REGISTRY registers all 48 domain renderers across 5 subjects', () => {
  assert.equal(CORE_RENDERER_REGISTRY.length, 48);
  const counts = CORE_RENDERER_REGISTRY.reduce<Record<string, number>>((acc, item) => {
    acc[item.domain] = (acc[item.domain] ?? 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, {
    math: 12,
    charts: 13,
    physics: 10,
    chemistry: 10,
    code: 3,
  });
  for (const entry of CORE_RENDERER_REGISTRY) {
    assert.equal(typeof getCoreRenderer(entry.id), 'function', `Missing renderer for ${entry.id}`);
    assert.equal(typeof getCoreRenderer(entry.componentName), 'function', `Missing renderer for ${entry.componentName}`);
  }
});

test('resolveRendererContext & CoreSvgCanvas enforce design-001 v2.0 tokens across 3 mediums', () => {
  const nfdTitle = 'Đo\u0302\u0300 thi\u0323 ha\u0300m so\u0302\u0301';
  const expectedNfc = nfdTitle.normalize('NFC');

  for (const medium of ['video', 'slide', 'book'] as const) {
    const ctx = resolveRendererContext({
      theme: 'blueprint',
      medium,
      progress: 0.5,
      width: 560,
    });
    assert.equal(ctx.theme.canonicalId, 'blueprint');
    assert.equal(ctx.theme.medium, medium);
    assert.equal(ctx.progress, 0.5);
    assert.equal(ctx.stage, 'entering');
    assert.ok(ctx.font(10, 560, 560) >= ctx.theme.scaleFloors.minSvgLabelPx);
    assert.equal(ctx.text(nfdTitle), expectedNfc);

    const html = renderToStaticMarkup(
      h(CoreSvgCanvas, {
        ctx,
        width: 560,
        height: 280,
        title: nfdTitle,
        ariaLabel: 'Core test',
        children: h('line', {
          x1: 20,
          y1: 60,
          x2: 500,
          y2: 60,
          stroke: ctx.theme.axis,
          strokeWidth: ctx.stroke.axis,
        }),
      }),
    );
    assert.match(html, /data-renderer-core="domain-visuals-v2"/);
    assert.match(html, /data-canonical-theme="blueprint"/);
    assert.match(html, new RegExp(`data-medium="${medium}"`));
    assert.match(html, /tabular-nums/);
    assert.ok(html.includes(expectedNfc));
  }
});
