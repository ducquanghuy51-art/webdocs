import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  buildVariationModel,
  computeAsymptotes,
  computeDomain,
  computeFourierSeries,
  computeInfiniteSeries,
  computeLinearFeasibleRegion,
  computeVariationTable,
  createFunction,
  solveOde,
} from 'fastcalc';
import {createPoint, createTriangle} from 'fastgeo';
import {buildScene as buildGeoScene} from 'fastgeo/ir';
import {createGraph, dijkstra} from 'fastgraph';
import {createBivariate, createRaw} from 'faststats';
import {
  fromFastCalcAsymptoteLines,
  fromFastCalcAsymptotes,
  fromFastCalcDomain,
  fromFastCalcFeasibleRegion,
  fromFastCalcFourier,
  fromFastCalcOdeTrajectory,
  fromFastCalcSeries,
  fromFastCalcVariation,
  fromFastStatsBoxGroup,
  fromFastStatsRegression,
  SceneIRCanvas,
} from './jsCompute';

describe('JS-Compute v2 -> Remotion-Components adapters', () => {
  it('converts fastcalc variation table & asymptotes for @lib/math', () => {
    const cubic = createFunction('x^3 - 3*x', {id: 'cubic'});
    const vt = computeVariationTable(cubic, {range: [-2.5, 2.5]});
    const ui = fromFastCalcVariation(vt);
    expect(ui.nodes.length).toBeGreaterThanOrEqual(4);
    expect(ui.intervals.length).toBe(ui.nodes.length - 1);

    const rational = createFunction('1/(x - 2)', {id: 'rat'});
    const asym = computeAsymptotes(rational, {range: [-2, 6]});
    const verts = fromFastCalcAsymptotes(asym);
    expect(verts.some((v) => Math.abs(v - 2) < 0.05)).toBe(true);
    const asymLines = fromFastCalcAsymptoteLines({
      vertical: asym.vertical,
      horizontal: [0],
      oblique: [{slope: 1, intercept: 2}],
    });
    expect(asymLines.some((l) => l.type === 'vertical')).toBe(true);
    expect(asymLines.some((l) => l.type === 'horizontal')).toBe(true);
    expect(asymLines.some((l) => l.type === 'oblique')).toBe(true);

    const model = buildVariationModel(cubic, [-3, 3]);
    const modelUi = fromFastCalcVariation(model);
    expect(modelUi.nodes.length).toBeGreaterThanOrEqual(4);
    expect(modelUi.intervals.length).toBe(modelUi.nodes.length - 1);

    const ratModel = buildVariationModel(createFunction('(x^2 + 1) / (x - 1)', {id: 'rat21'}), [-3, 5]);
    const ratUi = fromFastCalcVariation(ratModel);
    const poleNode = ratUi.nodes.find((n) => n.yDoubleBar);
    expect(poleNode?.yLeft).toBe('-\\infty');
    expect(poleNode?.yLeftPosition).toBe('bottom');
    expect(poleNode?.yRight).toBe('+\\infty');
    expect(poleNode?.yRightPosition).toBe('top');
  });

  it('converts fastcalc domain, feasible region, ODE, and series/Fourier results', () => {
    const dom = computeDomain('sqrt(x - 1)');
    const numLine = fromFastCalcDomain(dom);
    expect(numLine.intervals.length).toBeGreaterThan(0);
    expect(numLine.ticks[0]?.value).toBe(1);

    const region = computeLinearFeasibleRegion(['x >= 0', 'y >= 0', 'x + y <= 4']);
    const poly = fromFastCalcFeasibleRegion(region);
    expect(poly.vertices.length).toBe(3);

    const ode = solveOde((_x, y) => y, {x0: 0, y0: 1, xEnd: 1, steps: 20});
    const traj = fromFastCalcOdeTrajectory(ode);
    expect(traj.length).toBe(21);
    expect(traj[20][1]).toBeCloseTo(Math.E, 3);

    const ser = computeInfiniteSeries('1 / 2^n', {startIndex: 1, partialTerms: 30});
    const serUi = fromFastCalcSeries(ser);
    expect(serUi.points.length).toBe(30);
    expect(serUi.convergence).toBe('convergent');

    const fourier = computeFourierSeries((x) => x, {range: [-Math.PI, Math.PI], harmonics: 4});
    const fUi = fromFastCalcFourier(fourier);
    expect(typeof fUi.evaluate(1)).toBe('number');
  });

  it('converts faststats raw & bivariate datasets for @lib/charts', () => {
    const raw = createRaw([10, 12, 14, 15, 16, 18, 45], {id: 'S1'});
    const box = fromFastStatsBoxGroup('s1', 'Sample 1', raw);
    expect(box.stats?.median).toBe(15);
    expect(box.stats?.outliers).toContain(45);

    const biv = createBivariate('Line', [
      {x: 1, y: 3},
      {x: 2, y: 5},
      {x: 3, y: 7},
      {x: 4, y: 9},
    ]);
    const reg = fromFastStatsRegression(biv);
    expect(reg.points.length).toBe(4);
    expect(reg.slope).toBeCloseTo(2, 6);
    expect(reg.intercept).toBeCloseTo(1, 6);
    expect(reg.rSquared).toBeCloseTo(1, 6);
  });

  it('renders fastgeo & fastgraph SceneIR deterministically via SceneIRCanvas', () => {
    const A = createPoint({id: 'A', x: 0, y: 0});
    const B = createPoint({id: 'B', x: 3, y: 0});
    const C = createPoint({id: 'C', x: 0, y: 4});
    const tri = createTriangle('ABC', A, B, C);
    const geoScene = buildGeoScene([A, B, C, tri], {title: 'Triangle 3-4-5'});

    const svgGeo = renderToStaticMarkup(<SceneIRCanvas scene={geoScene} progressOverride={1} />);
    expect(svgGeo).toContain('<svg');
    expect(svgGeo).toContain('data-layer="entities"');

    const g = createGraph('G', {vertices: ['S', 'M', 'T'], edges: ['S--M/2', 'M--T/3', 'S--T/9']});
    const sp = dijkstra(g, 'S', 'T');
    expect(sp.distance).toBe(5);
  });
});
