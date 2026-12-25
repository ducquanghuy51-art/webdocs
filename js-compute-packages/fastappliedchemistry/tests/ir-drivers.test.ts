import test from 'node:test';
import assert from 'node:assert/strict';

import {
  createSceneBuilder,
  fitViewport,
  toViewportPoint,
  niceTicks,
  axesLayer,
  legendLayer,
  hitTestScene,
  getSceneLatexLabels,
  buildCrystalFieldScene,
} from '../src/ir/index.js';
import { analyzeComplexCFT, createCoordinationComplex } from '../src/index.js';
import { renderSvg } from '../src/drivers/svg/index.js';
import { renderCanvas } from '../src/drivers/canvas/index.js';

function createMockCanvasCtx() {
  const calls: string[] = [];
  const ctx = {
    canvas: { width: 520, height: 320 },
    save: () => calls.push('save'),
    restore: () => calls.push('restore'),
    beginPath: () => calls.push('beginPath'),
    closePath: () => calls.push('closePath'),
    moveTo: () => calls.push('moveTo'),
    lineTo: () => calls.push('lineTo'),
    arc: () => calls.push('arc'),
    rect: () => calls.push('rect'),
    clearRect: () => calls.push('clearRect'),
    fillRect: () => calls.push('fillRect'),
    strokeRect: () => calls.push('strokeRect'),
    quadraticCurveTo: () => calls.push('quadraticCurveTo'),
    bezierCurveTo: () => calls.push('bezierCurveTo'),
    fill: () => calls.push('fill'),
    stroke: () => calls.push('stroke'),
    fillText: () => calls.push('fillText'),
    strokeText: () => calls.push('strokeText'),
    setLineDash: () => calls.push('setLineDash'),
    translate: () => calls.push('translate'),
    rotate: () => calls.push('rotate'),
    scale: () => calls.push('scale'),
    measureText: (t: string) => ({ width: t.length * 7 }),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '12px sans-serif',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
  };
  return { ctx: ctx as unknown as Parameters<typeof renderCanvas>[1], calls };
}

test('fastappliedchemistry IR helpers, SceneIR builder, SvgDriver & CanvasDriver', () => {
  const vp = fitViewport({ x: [0, 40], y: [0, 14] }, { width: 520, height: 320 });
  const pt = toViewportPoint([20, 7], vp);
  assert.ok(Number.isFinite(pt[0]) && Number.isFinite(pt[1]));
  assert.ok(niceTicks(0, 14, 5).length >= 2);

  const scene = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam' })
    .setViewport({ x: [0, 40], y: [0, 14] })
    .addLayer(axesLayer(vp, 'sgk-vietnam', { xLabel: 'V (mL)', yLabel: 'pH' }))
    .addPolyline({ id: 'curve', points: [[0, 2], [20, 7], [40, 12]] })
    .addText({ id: 'lbl', at: [20, 8], text: 'pH = 7', latex: '\\mathrm{pH} = 7' })
    .addLayer(legendLayer([{ label: 'Titration', color: '#1D4ED8' }], { theme: 'sgk-vietnam' }))
    .build();

  assert.ok(getSceneLatexLabels(scene).length >= 1);
  const hit = hitTestScene(scene, [260, 160]);
  assert.ok(hit === null || typeof hit === 'object');

  const svg = renderSvg(scene);
  assert.ok(svg.includes('<svg') && svg.includes('data-layer='));

  const { ctx, calls } = createMockCanvasCtx();
  renderCanvas(scene, ctx);
  assert.ok(calls.length > 0);
});

test('crystal field gap formula stays short enough to clear the summary card', () => {
  const complex = createCoordinationComplex('fe_cn_6', {
    formula: '[Fe(CN)6]4-',
    centralMetal: 'Fe',
    oxidationState: 2,
    dElectrons: 6,
    ligand: 'CN-',
    ligandFieldStrength: 'strong',
    coordinationNumber: 6,
    deltaSplittingCm1: 33000,
    pairingEnergyCm1: 17600,
  });
  const scene = buildCrystalFieldScene(analyzeComplexCFT(complex));
  const primitives = scene.layers.flatMap((layer) => (layer.kind === 'primitives' ? layer.primitives : []));
  const formula = primitives.find((p) => p.id === 'delta_txt');
  assert.ok(formula?.kind === 'text');
  assert.equal(formula.latex, '\\Delta_o');
});
