import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ConfidenceIntervalPlotView,
  HypothesisTestStageView,
  DiscretePMFChartView,
  SummaryStatsPanelView,
  ContingencyTableView,
  UnitCircleView,
  RiemannSumView,
  StepDerivationBoardView,
  VectorField2DView,
  WaveInterferenceView,
  SpringOscillatorView,
  CollisionTrackView,
  PhaseDiagramPTView,
  ReactionKineticsPlotView,
  DOMAIN_VISUAL_SCHEMAS,
  COMPUTE_VISUAL_CONTRACT,
  validateDomainVisualData,
  adaptStatsConfidenceIntervalToProps,
  adaptStatsPmfToProps,
  adaptStatsDescriptiveToPanelProps,
  adaptStatsContingencyToProps,
  adaptKineticsToPlotProps,
} from '../src/index.js';

const h = React.createElement;

test('Wave 3: 14 component mới render SSR an toàn ở progress 0, 0.5, 1', () => {
  const cases: [string, (p: number) => React.ReactElement][] = [
    ['ConfidenceIntervalPlotView', (progress) => h(ConfidenceIntervalPlotView, { progress, referenceValue: 0, intervals: [{ label: 'A', estimate: 1, lower: 0.4, upper: 1.6 }, { label: 'B', estimate: -0.2, lower: -0.9, upper: 0.5 }] })],
    ['HypothesisTestStageView', (progress) => h(HypothesisTestStageView, { progress, h0: 'μ = 0', h1: 'μ ≠ 0', statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 })],
    ['DiscretePMFChartView', (progress) => h(DiscretePMFChartView, { progress, showCumulative: true, highlightKs: [2], points: [0, 1, 2, 3].map((k) => ({ k, probability: [0.1, 0.3, 0.4, 0.2][k] })) })],
    ['SummaryStatsPanelView', (progress) => h(SummaryStatsPanelView, { progress, stats: [{ label: 'n', value: 30 }, { label: 'TB', value: 4.25, unit: 'cm' }, { label: 'σ', value: 1.2 }] })],
    ['ContingencyTableView', (progress) => h(ContingencyTableView, { progress, rowLabels: ['X', 'Y'], columnLabels: ['A', 'B'], counts: [[10, 20], [30, 40]], expected: [[12, 18], [28, 42]] })],
    ['UnitCircleView', (progress) => h(UnitCircleView, { progress, angleDeg: 120, showTan: true })],
    ['RiemannSumView', (progress) => h(RiemannSumView, { progress, fn: (x: number) => x * x, a: 0, b: 2, n: 8, rule: 'midpoint', exactValue: 8 / 3 })],
    ['StepDerivationBoardView', (progress) => h(StepDerivationBoardView, { progress, steps: [{ expression: '2x + 3 = 7', reason: 'Đề bài' }, { expression: '2x = 4' }, { expression: 'x = 2', reason: 'Chia 2' }] })],
    ['VectorField2DView', (progress) => h(VectorField2DView, { progress, field: (x: number, y: number) => [-y, x] as const })],
    ['WaveInterferenceView', (progress) => h(WaveInterferenceView, { progress, phaseShift: Math.PI / 2 })],
    ['SpringOscillatorView', (progress) => h(SpringOscillatorView, { progress, amplitude: 0.1, period: 2 })],
    ['CollisionTrackView', (progress) => h(CollisionTrackView, { progress, elastic: true, bodies: [{ label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 }, { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 }] })],
    ['PhaseDiagramPTView', (progress) => h(PhaseDiagramPTView, { progress, triplePoint: { t: 0.35, p: 0.2 }, criticalPoint: { t: 0.85, p: 0.75 }, state: { t: 0.6, p: 0.5, label: 'X' } })],
    ['ReactionKineticsPlotView', (progress) => h(ReactionKineticsPlotView, { progress, order: 1, halfLife: 3, series: [{ label: '[A]', points: [0, 2, 4, 6, 8].map((time) => ({ time, concentration: Math.exp(-0.23 * time) })) }] })],
  ];
  assert.equal(cases.length, 14);
  for (const [name, make] of cases) {
    for (const progress of [0, 0.5, 1]) {
      const html = renderToStaticMarkup(make(progress));
      assert.match(html, /<svg/, `${name} @${progress} phải render <svg>`);
      assert.doesNotMatch(html, /NaN|Infinity|undefined/, `${name} @${progress} không được chứa NaN/Infinity/undefined`);
    }
  }
});

test('Wave 3: schema & contract nâng lên >= 40 component (hiện tại 48)', () => {
  assert.ok(Object.keys(DOMAIN_VISUAL_SCHEMAS).length >= 40);
  assert.equal(COMPUTE_VISUAL_CONTRACT.domainComponents.length, Object.keys(DOMAIN_VISUAL_SCHEMAS).length);
  assert.equal(validateDomainVisualData('SpringOscillatorView', { amplitude: 1, period: 2 }).ok, true);
  assert.equal(validateDomainVisualData('SpringOscillatorView', { amplitude: 1 }).ok, false);
  assert.equal(validateDomainVisualData('VectorField2DView', {}).ok, true);
});

test('Wave 3: adapter faststats/kinetics tạo props hợp lệ và render được', () => {
  const ci = adaptStatsConfidenceIntervalToProps([{ lower: 1, upper: 3 }]);
  assert.equal(ci.intervals[0].estimate, 2);
  assert.equal(validateDomainVisualData('ConfidenceIntervalPlotView', { ...ci }).ok, true);
  const pmf = adaptStatsPmfToProps({ pmf: [{ k: 0, p: 0.25 }, { k: 1, probability: 0.75 }] });
  assert.equal(pmf.points[0].probability, 0.25);
  const sum = adaptStatsDescriptiveToPanelProps({ n: 10, mean: 3, stdDev: 1 });
  assert.equal(sum.stats.length, 3);
  const ct = adaptStatsContingencyToProps({ observed: [[1, 2], [3, 4]] });
  assert.equal(ct.columnLabels.length, 2);
  const kin = adaptKineticsToPlotProps({ times: [0, 1], concentrations: [1, 0.5], order: 1 });
  assert.equal(kin.series[0].points.length, 2);
  for (const html of [
    renderToStaticMarkup(h(ConfidenceIntervalPlotView, ci)),
    renderToStaticMarkup(h(DiscretePMFChartView, pmf)),
    renderToStaticMarkup(h(SummaryStatsPanelView, sum)),
    renderToStaticMarkup(h(ContingencyTableView, ct)),
    renderToStaticMarkup(h(ReactionKineticsPlotView, kin)),
  ]) {
    assert.match(html, /<svg/);
  }
});
