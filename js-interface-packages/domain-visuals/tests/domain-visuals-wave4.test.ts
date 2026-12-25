import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DOMAIN_CATALOG_METADATA,
  CORE_RENDERER_REGISTRY,
  DOMAIN_VISUAL_SCHEMAS,
  adaptDecayCurveToProps,
  adaptHeatmapMatrixToProps,
  adaptHessCycleToProps,
  adaptPhasorToProps,
  adaptPieDonutToProps,
  getCoreRenderer,
} from '../src/index.js';

const WAVE4_IDS = [
  'ProbabilityTreeView',
  'VennProbabilityView',
  'PhasorDiagramView',
  'NuclearDecayCurveView',
  'HessCycleDiagramView',
  'HeatmapMatrixView',
  'RadarChartView',
  'PieDonutChartView',
] as const;

test('Wave 4: 8 component mới đăng ký đủ trong registry, schemas, và catalog (48/48)', () => {
  assert.equal(CORE_RENDERER_REGISTRY.length, 48);
  assert.equal(Object.keys(DOMAIN_VISUAL_SCHEMAS).length, 48);
  assert.equal(DOMAIN_CATALOG_METADATA.length, 48);

  for (const id of WAVE4_IDS) {
    const renderer = getCoreRenderer(id);
    assert.ok(renderer, `Missing CoreRenderer for ${id}`);
    const item = DOMAIN_CATALOG_METADATA.find((x) => x.id === id);
    assert.ok(item, `Missing catalog metadata for ${id}`);

    for (const progress of [0, 0.5, 1]) {
      const html = renderToStaticMarkup(h(renderer, { ...item.defaultProps, progress }));
      assert.ok(html.includes('<svg') && !html.includes('NaN'), `${id} failed SSR at progress=${progress}`);
    }
  }
});

test('Wave 4: adapters tạo props hợp lệ cho 5 domain helper mới', () => {
  const phasor = adaptPhasorToProps([{ label: 'U', magnitude: 100, angleDeg: 30 }]);
  assert.equal(phasor.phasors.length, 1);

  const decay = adaptDecayCurveToProps({ halfLife: 5.27, initialAmount: 100 });
  assert.equal(decay.halfLife, 5.27);

  const hess = adaptHessCycleToProps(['A', 'B', 'C'], [{ from: 0, to: 1, label: 'ΔH' }]);
  assert.equal(hess.states.length, 3);

  const heat = adaptHeatmapMatrixToProps(['r1'], ['c1'], [[0.85]]);
  assert.equal(heat.values[0]?.[0], 0.85);

  const pie = adaptPieDonutToProps([{ label: 'A', value: 60 }, { label: 'B', value: 40 }]);
  assert.equal(pie.slices.length, 2);
});
