import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ConfidenceIntervalPlotRenderer,
  HypothesisTestStageRenderer,
  DiscretePMFChartRenderer,
  SummaryStatsPanelRenderer,
  ContingencyTableRenderer,
  BoxPlotRenderer,
  HistogramRenderer,
  ScatterRegressionRenderer,
  VariationTableRenderer,
  UnitCircleRenderer,
  CollisionTrackRenderer,
} from '../src/renderers/index.js';

const h = React.createElement;

test('Charts & Stats core renderers support extended stateless options (plan-056 Phase 2)', () => {
  const ciHtml = renderToStaticMarkup(
    h(ConfidenceIntervalPlotRenderer, {
      title: 'Khoảng tin cậy',
      intervals: [{ label: 'Mẫu A', estimate: 5, lower: 3, upper: 7 }],
      referenceValue: 4,
      domain: [0, 10],
      progress: 1,
    }),
  );
  assert.match(ciHtml, /Mẫu A/);
  assert.match(ciHtml, /Khoảng tin cậy/);

  const htHtml = renderToStaticMarkup(
    h(HypothesisTestStageRenderer, {
      statisticValue: 2.35,
      criticalValue: 1.96,
      tails: 'two-tailed',
      pValue: 0.018,
      alpha: 0.05,
      progress: 1,
    }),
  );
  assert.match(htHtml, /Bác bỏ H₀/);
  assert.doesNotMatch(htHtml, /H₁:/);

  const pmfHtml = renderToStaticMarkup(
    h(DiscretePMFChartRenderer, {
      points: [
        { k: 0, probability: 0.25 },
        { k: 1, probability: 0.5 },
        { k: 2, probability: 0.25 },
      ],
      expectedValue: 1,
      accentColor: '#38bdf8',
      progress: 1,
    }),
  );
  assert.match(pmfHtml, /E\[X\] = 1/);
  assert.match(pmfHtml, /#38bdf8/);

  const summaryHtml = renderToStaticMarkup(
    h(SummaryStatsPanelRenderer, {
      title: 'Tổng hợp',
      subtitle: 'n = 120 mẫu',
      stats: [{ label: 'Trung bình', value: 7.45 }],
      progress: 1,
    }),
  );
  assert.match(summaryHtml, /n = 120 mẫu/);

  const tableHtml = renderToStaticMarkup(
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
  assert.match(tableHtml, /stroke-width="2.4"/);
});

test('BoxPlot, Histogram, ScatterRegression, VariationTable, UnitCircle, CollisionTrack support extended options', () => {
  const boxHtml = renderToStaticMarkup(
    h(BoxPlotRenderer, {
      orientation: 'horizontal',
      domain: [0, 20],
      showOutliers: true,
      showMean: true,
      referenceLine: 10,
      highlightGroupId: 'g1',
      groups: [
        { id: 'g1', label: 'Lớp A', min: 3, q1: 6, median: 9, q3: 12, max: 15, mean: 9.5, outliers: [1, 18] },
      ],
      progress: 1,
    }),
  );
  assert.match(boxHtml, /Lớp A/);
  assert.match(boxHtml, /stroke-dasharray="6 4"/);
  assert.match(boxHtml, /r="3.5"/);

  const histHtml = renderToStaticMarkup(
    h(HistogramRenderer, {
      bins: [
        { label: '0-2', count: 3 },
        { label: '2-4', count: 7 },
        { label: '4-6', count: 4 },
      ],
      showPolygon: true,
      showOgive: true,
      highlightBins: [1],
      progress: 1,
    }),
  );
  assert.match(histHtml, /stroke-dasharray="6 4"/);

  const scatterHtml = renderToStaticMarkup(
    h(ScatterRegressionRenderer, {
      points: [
        { x: 1, y: 2.1 },
        { x: 2, y: 4.0 },
        { x: 3, y: 5.8 },
      ],
      slope: 1.9,
      intercept: 0.2,
      rSquared: 0.99,
      showEquation: true,
      showR2: true,
      showResiduals: true,
      progress: 1,
    }),
  );
  assert.match(scatterHtml, /y = 1\.90x \+ 0\.20/);
  assert.match(scatterHtml, /R² = 0\.990/);
  assert.match(scatterHtml, /stroke-dasharray="3 3"/);

  const vtHtml = renderToStaticMarkup(
    h(VariationTableRenderer, {
      xValues: ['-∞', '0', '2', '+∞'],
      derivativeSigns: ['+', '-', '+'],
      yValues: ['-∞', '4', '0', '+∞'],
      highlightColumn: 1,
      progress: 1,
    }),
  );
  assert.match(vtHtml, /fill-opacity="0\.12"/);

  const ucHtml = renderToStaticMarkup(
    h(UnitCircleRenderer, {
      angleDeg: 45,
      showCotAxis: true,
      angleLabel: 'π/4',
      pointLabel: 'M',
      progress: 1,
    }),
  );
  assert.match(ucHtml, /cot θ =/);
  assert.match(ucHtml, /π\/4/);
  assert.match(ucHtml, />M</);

  const colHtml = renderToStaticMarkup(
    h(CollisionTrackRenderer, {
      bodies: [
        { label: 'm₁', mass: 2, velocityBefore: 4, velocityAfter: 0 },
        { label: 'm₂', mass: 2, velocityBefore: 0, velocityAfter: 4 },
      ],
      elastic: true,
      showMomentumBar: true,
      progress: 1,
    }),
  );
  assert.match(colHtml, /data-testid="collision-momentum-bar"/);
});
