import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ConfidenceIntervalPlotView,
  DiscretePMFChartView,
  SummaryStatsPanelView,
  ContingencyTableView,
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
