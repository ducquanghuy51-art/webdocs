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
} from '../src/ir/index.js';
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

test('fastthermodynamics IR helpers, SceneIR builder, SvgDriver & CanvasDriver', () => {
  const vp = fitViewport({ x: [0, 10], y: [0, 50] }, { width: 520, height: 320 });
  const pt = toViewportPoint([5, 25], vp);
  assert.ok(Number.isFinite(pt[0]) && Number.isFinite(pt[1]));
  assert.ok(niceTicks(0, 50, 5).length >= 2);

  const scene = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam' })
    .setViewport({ x: [0, 10], y: [0, 50] })
    .addLayer(axesLayer(vp, 'sgk-vietnam', { xLabel: 'V', yLabel: 'P' }))
    .addPolyline({ id: 'isotherm', points: [[1, 40], [2, 20], [5, 8], [10, 4]], stroke: { width: 2 } })
    .addText({ id: 'lbl', at: [3, 25], text: 'PV = const', latex: 'pV = nRT' })
    .addLayer(legendLayer([{ label: 'Isotherm', color: '#1D4ED8' }], vp, 'sgk-vietnam'))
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
