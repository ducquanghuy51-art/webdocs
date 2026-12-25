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
    scale: () => calls.push('scale'),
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

test('fastelectromagnetics IR helpers, SceneIR builder, SvgDriver & CanvasDriver', () => {
  const vp = fitViewport({ x: [-5, 5], y: [-5, 5] }, { width: 520, height: 320 });
  const pt = toViewportPoint([0, 0], vp);
  assert.ok(Number.isFinite(pt[0]) && Number.isFinite(pt[1]));
  assert.ok(niceTicks(-5, 5, 5).length >= 2);

  const scene = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam' })
    .setViewport({ x: [-5, 5], y: [-5, 5] })
    .addLayer(axesLayer(vp, 'sgk-vietnam', { xLabel: 'x', yLabel: 'y' }))
    .addPolyline({ id: 'field', points: [[-3, 0], [0, 2], [3, 0]] })
    .addText({ id: 'lbl', at: [0, 3], text: 'E = kQ/r^2', latex: 'E = \\frac{k|q|}{r^2}' })
    .addLayer(legendLayer([{ label: 'Electric Field', color: '#1D4ED8' }], vp, 'sgk-vietnam'))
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
