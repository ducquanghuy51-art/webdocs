import test from 'node:test';
import assert from 'node:assert/strict';

import {
  createSceneBuilder,
  buildBohrEnergyScene,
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

test('fastnuclearquantum IR helpers, SceneIR builder, SvgDriver & CanvasDriver', () => {
  const vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 520, height: 320 });
  const pt = toViewportPoint([5, 50], vp);
  assert.ok(Number.isFinite(pt[0]) && Number.isFinite(pt[1]));
  assert.ok(niceTicks(0, 100, 5).length >= 2);

  const scene = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam' })
    .setViewport({ x: [0, 10], y: [0, 100] })
    .addLayer(axesLayer(vp, 'sgk-vietnam', { xLabel: 't', yLabel: 'N(t)' }))
    .addPolyline({ id: 'decay', points: [[0, 100], [2, 50], [4, 25], [6, 12.5]] })
    .addText({ id: 'lbl', at: [3, 60], text: 'N(t)', latex: 'N(t) = N_0 e^{-\\lambda t}' })
    .addLayer(legendLayer([{ label: 'Decay', color: '#1D4ED8' }], 'sgk-vietnam'))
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

test('Bohr wavelength labels are one vertical label per arrow', () => {
  const svg = renderSvg(buildBohrEnergyScene({ maxLevelN: 5 }));
  assert.equal((svg.match(/id="tr_wl_\d+"/g) ?? []).length, 7);
  assert.equal((svg.match(/id="tr_wl_\d+"[^>]*transform="rotate\(-90 /g) ?? []).length, 7);
  assert.doesNotMatch(svg, /id="tr_lbl_/);
});

test('Bohr legend covers no transition arrow', () => {
  for (const size of [{}, { width: 640, height: 360 }]) {
    for (const maxLevelN of [5, 6]) {
      const scene = buildBohrEnergyScene({ maxLevelN, ...size });
      const viewport = fitViewport({ x: [0, 10], y: [0, 10.1] }, {
        width: scene.width,
        height: scene.height,
      }, { top: 44, right: 76, bottom: 26, left: 78 });
      const primitives = scene.layers.flatMap((layer) => (layer.kind === 'primitives' ? layer.primitives : []));
      const box = primitives.find((p) => p.id === 'legend_bg');
      assert.ok(box?.kind === 'rect');
      for (const arrow of primitives) {
        if (arrow.kind !== 'arrow') continue;
        const [x, from] = toViewportPoint(arrow.from, viewport);
        const [, to] = toViewportPoint(arrow.to, viewport);
        const covered = x >= box.x && x <= box.x + box.width
          && Math.max(from, to) >= box.y && Math.min(from, to) <= box.y + box.height;
        assert.ok(!covered, `${arrow.id} at maxN=${maxLevelN}, height=${scene.height}`);
      }
      assert.ok(box.y + box.height < toViewportPoint([0, 0.9], viewport)[1], 'legend stays above the n=1 line');
    }
  }
});
