import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { projectScenePoint } from '@webdocs/scene-renderer';
import { createSceneBuilder, hitTestScene } from 'fastcalc/ir';
import { renderCanvas } from 'fastcalc/canvas';
import { FastSceneView } from '../../../src/lib/compute/views/fast-scene-view';
import { FastComputeErrorBox, isAnyFastError } from '@webdocs/scene-renderer';
import {
  computeFastCalcPlot,
  computeFastGeo3dCube,
  computeFastGeoFigure,
  computeFastGraphTrace,
  computeFastStatsSummary,
} from '../../../src/lib/compute/engines/math';
import {
  computeFastMechanicsProjectile,
  computeFastThermoCarnot,
  computeFastEmWave,
  computeFastNuclearBohr,
} from '../../../src/lib/compute/engines/physics';
import {
  computeFastGeneralBohr,
  computeFastInorganicComplex,
  computeFastOrganicMolecule,
  computeFastAppliedCft,
} from '../../../src/lib/compute/engines/chemistry';
import {
  SLIDE_DOMAIN_ADAPTERS,
  buildSlideDomainProps,
  convertFastTableToBlockData,
  extractInteractiveSceneMetadata,
  parseFastStatsCsv,
} from '../../../src/lib/compute/runtime/scene-helpers';
import { checkSlideFastThemeContrast } from '../../../src/lib/compute/theme/theme-mapper';

test('theme mapper passes WCAG AA contrast for all 3 SlideKit styles', () => {
  for (const style of ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'] as const) {
    const check = checkSlideFastThemeContrast(style);
    assert.ok(check.passesAa, `Expected WCAG AA contrast >= 4.5 for ${style}, got ${check.ratio}`);
  }
});

test('computeFastCalcPlot renders SVG and definite integral via fastcalc', () => {
  const out = computeFastCalcPlot({
    expression: 'x^2',
    integralRange: [0, 3],
    style: 'academic-editorial',
  });
  assert.ok(out.svg.startsWith('<svg'));
  assert.ok(out.integralValue !== null && Math.abs(out.integralValue - 9) < 1e-2);
});

test('computeFastGeoFigure renders Euler line figure via fastgeo', () => {
  const out = computeFastGeoFigure({ preset: 'euler-line', stepIndex: 3 });
  assert.ok(out.svg.startsWith('<svg'));
  assert.equal(out.stepLabels.length, 4);
});

test('computeFastGraphTrace computes Dijkstra path and trace frames via fastgraph', () => {
  const out = computeFastGraphTrace({ source: 'A', target: 'E' });
  assert.ok(out.svg.startsWith('<svg'));
  assert.equal(out.distance, 10);
  assert.deepEqual(out.path, ['A', 'C', 'B', 'D', 'E']);
  assert.equal(out.frames.length, 3);
});

test('computeFastStatsSummary computes summary metrics and SVG via faststats', () => {
  const out = computeFastStatsSummary({ values: [10, 20, 30, 40, 50] });
  assert.ok(out.svg.startsWith('<svg'));
  assert.equal(out.mean, 30);
  assert.equal(out.median, 30);
  assert.equal(out.count, 5);
});

test('isAnyFastError detects fastcalc errors cleanly', () => {
  let caught: unknown = null;
  try {
    computeFastCalcPlot({ expression: '' });
  } catch (err) {
    caught = err;
  }
  assert.ok(isAnyFastError(caught));
});

test('extractInteractiveSceneMetadata slices layers and extracts LaTeX labels', () => {
  const scene = createSceneBuilder({ width: 400, height: 300 })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addText({ id: 'lbl-1', at: [0, 0], text: 'f(x)', latex: 'f(x) = x^2' })
    .build();

  const full = extractInteractiveSceneMetadata(scene);
  assert.equal(full.visibleLayers.length, scene.layers.length);
  assert.equal(full.latexLabels.length, 1);
  assert.equal(full.latexLabels[0]?.latex, 'f(x) = x^2');

  const empty = extractInteractiveSceneMetadata(scene, 0);
  assert.equal(empty.visibleLayers.length, 0);
  assert.equal(empty.latexLabels.length, 0);
});

test('convertFastTableToBlockData maps headers, numeric alignment, and booleans', () => {
  const mapped = convertFastTableToBlockData({
    kind: 'table',
    headers: ['Hàm', 'Giá trị', 'Khả vi'],
    rows: [
      ['x^2', 4, true],
      ['|x|', 0, false],
    ],
  });
  assert.equal(mapped.columns.length, 3);
  assert.equal(mapped.columns[1]?.align, 'right');
  assert.equal(mapped.columns[1]?.numeric, true);
  assert.equal(mapped.rows[0]?.cells.col_2, 'Có');
  assert.equal(mapped.rows[1]?.cells.col_2, 'Không');
});

test('computeFastGeo3dCube projects 12 edges via project3D', () => {
  const out = computeFastGeo3dCube({ width: 480, height: 300, style: 'blueprint-studio' });
  assert.ok(out.svg.startsWith('<svg'));
  assert.equal(out.scene.width, 480);
  const lineCount = out.scene.layers.reduce(
    (acc, layer) => acc + layer.primitives.filter((p) => p.kind === 'line').length,
    0,
  );
  assert.equal(lineCount, 12);
});

test('parseFastStatsCsv parses comma-separated numbers and respects fallback', () => {
  assert.deepEqual(parseFastStatsCsv('12, 18.5, invalid, 30'), [12, 18.5, 30]);
  assert.deepEqual(parseFastStatsCsv('1, 2', [9, 10]), [9, 10]);
  assert.deepEqual(parseFastStatsCsv(''), []);
});

test('hitTestScene detects primitives inside SceneIR', () => {
  const scene = createSceneBuilder({ width: 400, height: 300 })
    .setViewport({ x: [-5, 5], y: [-5, 5] })
    .addCircle({ id: 'pt-origin', center: [0, 0], radiusPx: 8 })
    .build();
  const px = projectScenePoint(scene, [0, 0]);
  const hit = hitTestScene(scene, [px[0] + 1, px[1] + 1], 14);
  assert.equal(hit.hit, true);
  assert.equal(hit.targetId, 'pt-origin');
});

test('physics adapters render SVG & SceneIR cleanly for all 4 physics packages', () => {
  const mech = computeFastMechanicsProjectile({ v0: 20, angleDeg: 45, gravity: 10 });
  assert.ok(mech.svg.startsWith('<svg'));
  assert.ok(mech.range > 39 && mech.range < 41);

  const thermo = computeFastThermoCarnot({ thK: 600, tcK: 300 });
  assert.ok(thermo.svg.startsWith('<svg'));
  assert.ok(Math.abs(thermo.efficiency - 0.5) < 1e-6);

  const em = computeFastEmWave({ frequencyHz: 1e8, electricAmplitude: 50 });
  assert.ok(em.svg.startsWith('<svg'));
  assert.ok(em.wavelengthM > 2.9 && em.wavelengthM < 3.1);

  const nuclear = computeFastNuclearBohr({ atomicNumberZ: 1, maxLevelN: 5, wavelengthNm: 300 });
  assert.ok(nuclear.svg.startsWith('<svg'));
  assert.equal(nuclear.photoelectricOccurs, true);
  assert.ok(Math.abs(nuclear.bohrEnergyEv - -3.4) < 1e-2);
});

test('chemistry adapters render SVG & SceneIR cleanly for all 4 chemistry packages', () => {
  const gen = computeFastGeneralBohr({ atomicNumberZ: 12 });
  assert.ok(gen.svg.startsWith('<svg'));
  assert.equal(gen.symbol, 'Mg');

  const inorg = computeFastInorganicComplex();
  assert.ok(inorg.svg.startsWith('<svg'));
  assert.equal(inorg.geometry, 'octahedral');

  const org = computeFastOrganicMolecule({ preset: 'ethyl-acetate' });
  assert.ok(org.svg.startsWith('<svg'));
  assert.ok(org.molarMass > 87 && org.molarMass < 89);

  const app = computeFastAppliedCft();
  assert.ok(app.svg.startsWith('<svg'));
  assert.equal(app.spinState, 'low-spin');
  assert.equal(app.unpairedElectrons, 0);
});

test('FastSceneView renderer="canvas" renders canvas markup and fastcalc/canvas draws on mock 2D context', () => {
  const html = renderToStaticMarkup(
    React.createElement(FastSceneView, {
      renderer: 'canvas',
      ariaLabel: 'Mock Canvas Plot',
      draw: () => {},
    }),
  );
  assert.ok(html.includes('<canvas'));
  assert.ok(html.includes('Mock Canvas Plot'));

  const scene = createSceneBuilder({ width: 320, height: 200, theme: 'sgk-vietnam', grid: false })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addLine({ id: 'l1', from: [-1, -1], to: [1, 1] })
    .build();

  let strokes = 0;
  let fills = 0;
  const mockCtx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    save: () => {},
    restore: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    arc: () => {},
    ellipse: () => {},
    rect: () => {},
    clip: () => {},
    fillRect: () => { fills += 1; },
    strokeRect: () => { strokes += 1; },
    fill: () => { fills += 1; },
    stroke: () => { strokes += 1; },
    fillText: () => {},
    strokeText: () => {},
    setLineDash: () => {},
    translate: () => {},
    rotate: () => {},
    scale: () => {},
    setTransform: () => {},
    clearRect: () => {},
    measureText: (txt: string) => ({ width: txt.length * 6 }),
  };

  renderCanvas(scene, mockCtx as never);
  assert.ok(strokes + fills > 0, 'Expected renderCanvas to invoke 2D draw operations');
});

test('FastSceneView from src/lib/compute/views and FastComputeErrorBox from @webdocs/scene-renderer work cleanly', () => {
  assert.equal(typeof FastSceneView, 'function');
  assert.equal(typeof FastComputeErrorBox, 'function');

  const errorHtml = renderToStaticMarkup(
    React.createElement(FastComputeErrorBox, {
      error: new Error('Lỗi kiểm tra FastComputeErrorBox'),
      title: 'Compute Test Error',
    }),
  );
  assert.ok(errorHtml.includes('Compute Test Error'));
  assert.ok(errorHtml.includes('Lỗi kiểm tra FastComputeErrorBox'));
});

test('SLIDE_DOMAIN_ADAPTERS exposes all 15 adapters and buildSlideDomainProps delegates cleanly', () => {
  assert.equal(Object.keys(SLIDE_DOMAIN_ADAPTERS).length, 15);
  const variationProps = buildSlideDomainProps('variation', {
    xValues: ['-∞', '0', '+∞'],
    derivativeSigns: ['-', '0', '+'],
    yValues: ['+∞', '0', '+∞'],
  });
  assert.deepEqual(variationProps.xValues, ['-∞', '0', '+∞']);

  const bohrProps = buildSlideDomainProps('bohrConfig', {
    symbol: 'Mg',
    atomicNumber: 12,
    shells: [2, 8, 2],
  });
  assert.equal(bohrProps.symbol, 'Mg');
  assert.deepEqual(bohrProps.shells, [2, 8, 2]);
});
