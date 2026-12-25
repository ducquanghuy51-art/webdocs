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
import {
  CoordinatePlaneRenderer,
  VariationTableRenderer,
  BoxPlotRenderer,
  ConfidenceIntervalPlotRenderer,
  ForceVectorRenderer,
  ElectricCircuitRenderer,
  BohrAtomRenderer,
  EnergyProfileRenderer,
  CodeDiffRenderer,
  TraceTableRenderer,
} from '../src/renderers/index.js';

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

test('Representative core renderers across 5 subjects render cleanly at progress 0, 0.5, 1', () => {
  const cases: [string, (progress: number) => React.ReactElement][] = [
    [
      'CoordinatePlaneRenderer',
      (progress) =>
        h(CoordinatePlaneRenderer, {
          progress,
          xMin: -2,
          xMax: 2,
          yMin: -1,
          yMax: 4,
          curves: [{ label: 'y=x²', points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
        }),
    ],
    [
      'VariationTableRenderer',
      (progress) =>
        h(VariationTableRenderer, {
          progress,
          xValues: ['-∞', '0', '+∞'],
          derivativeSigns: ['-', '0', '+'],
          yValues: ['+∞', '0', '+∞'],
        }),
    ],
    [
      'BoxPlotRenderer',
      (progress) =>
        h(BoxPlotRenderer, {
          progress,
          title: 'Phân bố điểm',
          groups: [{ label: 'A', min: 2, q1: 4, median: 6, q3: 8, max: 10 }],
        }),
    ],
    [
      'ConfidenceIntervalPlotRenderer',
      (progress) =>
        h(ConfidenceIntervalPlotRenderer, {
          progress,
          intervals: [{ label: 'Mẫu 1', estimate: 5, lower: 3, upper: 7 }],
        }),
    ],
    [
      'ForceVectorRenderer',
      (progress) =>
        h(ForceVectorRenderer, {
          progress,
          vectors: [{ label: 'F', angleDeg: 0, magnitude: 10 }],
        }),
    ],
    [
      'ElectricCircuitRenderer',
      (progress) =>
        h(ElectricCircuitRenderer, {
          progress,
          elements: [
            { id: 'u', kind: 'source', label: 'U', value: '12V' },
            { id: 'r', kind: 'resistor', label: 'R', value: '6Ω' },
          ],
        }),
    ],
    [
      'BohrAtomRenderer',
      (progress) =>
        h(BohrAtomRenderer, {
          progress,
          symbol: 'C',
          atomicNumber: 6,
          shells: [2, 4],
        }),
    ],
    [
      'EnergyProfileRenderer',
      (progress) =>
        h(EnergyProfileRenderer, {
          progress,
          reactantsEnergy: 40,
          activationEnergy: 80,
          productsEnergy: 20,
        }),
    ],
    [
      'CodeDiffRenderer',
      (progress) =>
        h(CodeDiffRenderer, {
          progress,
          lines: [
            { type: 'remove', text: 'const x = 1;' },
            { type: 'add', text: 'const x = 2;' },
          ],
        }),
    ],
    [
      'TraceTableRenderer',
      (progress) =>
        h(TraceTableRenderer, {
          progress,
          columns: ['i', 'sum'],
          steps: [{ step: 1, values: { i: 1, sum: 1 } }],
        }),
    ],
  ];

  for (const [name, make] of cases) {
    for (const p of [0, 0.5, 1]) {
      const html = renderToStaticMarkup(make(p));
      assert.match(html, /<(svg|div|table)/, `${name}@${p} must render valid markup`);
      assert.doesNotMatch(html, /NaN|Infinity|undefined/, `${name}@${p} must not contain NaN/Infinity/undefined`);
    }
  }
});
