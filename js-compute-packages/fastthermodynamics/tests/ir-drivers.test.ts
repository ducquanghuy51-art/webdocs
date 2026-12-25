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
  buildPVDiagramScene,
} from '../src/ir/index.js';
import { createCarnotCycle } from '../src/index.js';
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

test('isotherm labels stay clear of state points on a Carnot p-V diagram', () => {
  const carnot = createCarnotCycle('labels', { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 });
  for (const [width, height] of [[520, 300], [520, 320], [600, 380], [480, 280], [820, 520]] as const) {
    const scene = buildPVDiagramScene(carnot, { width, height });
    const primitives = scene.layers.flatMap((layer) => (layer.kind === 'primitives' ? layer.primitives : []));
    const isoLabels = primitives.flatMap((p) => (p.kind === 'text' && p.id.startsWith('isotherm_lbl_') ? [p.at] : []));
    const stateLabels = primitives.flatMap((p) => (p.kind === 'text' && p.id.startsWith('state_lbl_') ? [p.at] : []));
    assert.equal(isoLabels.length, 2);
    for (const [x, y] of isoLabels) {
      for (const [sx, sy] of stateLabels) {
        const overlaps = x > sx && x - 76 < sx + 22 && Math.abs(y - sy) < 14;
        assert.ok(!overlaps, `${width}x${height}: isotherm label (${x}, ${y}) covers state label (${sx}, ${sy})`);
      }
    }
    assert.ok(Math.abs(isoLabels[0]![1] - isoLabels[1]![1]) >= 14, `${width}x${height}: isotherm labels touch`);
  }
});
