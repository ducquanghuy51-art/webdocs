import { toInternalViewport } from '../src/internal/scene-ir.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createCoordinationComplex } from '../src/index.js';
import {
  THEME_IDS,
  THEMES,
  contrastRatio,
  getTheme,
  isWcagAA,
  listThemes,
  resolveTheme,
  defineTheme,
  withTheme,
  relativeLuminance,
  resolveContrastSafeColor,
  toThemeCssVars,
} from '../src/themes/index.js';
import {
  axesLayer,
  buildCo2PrecipitateScene,
  buildComplexGeometryScene,
  buildConversionChainScene,
  buildCrystalLatticeScene,
  buildElectrochemicalCorrosionScene,
  buildMetalExtractionScene,
  buildScene,
  buildTitrationCurveScene,
  createSceneBuilder,
  fitViewport,
  getSceneLatexLabels,
  hitTestScene,
  legendLayer,
  niceTicks,
  toViewportPoint,
} from '../src/ir/index.js';
import { SvgDriver, renderSvg } from '../src/drivers/svg/index.js';
import { CanvasDriver, renderCanvas } from '../src/drivers/canvas/index.js';
import { decodeJson, encodeJson, toCsv, toTable } from '../src/serialization/index.js';
import type { Canvas2DContextLike } from '../src/types/index.js';

function createMockCanvasCtx(): { ctx: Canvas2DContextLike; ops: string[] } {
  const ops: string[] = [];
  const ctx: Canvas2DContextLike = {
    save: () => ops.push('save'),
    restore: () => ops.push('restore'),
    scale: () => ops.push('scale'),
    clearRect: () => ops.push('clearRect'),
    fillRect: () => ops.push('fillRect'),
    strokeRect: () => ops.push('strokeRect'),
    beginPath: () => ops.push('beginPath'),
    closePath: () => ops.push('closePath'),
    moveTo: () => ops.push('moveTo'),
    lineTo: () => ops.push('lineTo'),
    arc: () => ops.push('arc'),
    ellipse: () => ops.push('ellipse'),
    fill: () => ops.push('fill'),
    stroke: () => ops.push('stroke'),
    setLineDash: () => ops.push('setLineDash'),
    fillText: () => ops.push('fillText'),
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    globalAlpha: 1,
    font: '12px sans-serif',
    textAlign: 'left',
    textBaseline: 'alphabetic',
  };
  return { ctx, ops };
}

test('all 12 themes satisfy WCAG AA (>= 4.5) for ink on canvas', () => {
  assert.equal(THEME_IDS.length, 12);
  assert.equal(listThemes('light').length, 7);
  assert.equal(listThemes('dark').length, 5);

  for (const id of THEME_IDS) {
    const t = getTheme(id);
    assert.equal(Object.isFrozen(t), true);
    const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
    assert.ok(ratio >= 4.5, `Theme ${id} contrast ${ratio} < 4.5`);
    assert.equal(isWcagAA(t.slots.ink, t.slots.canvas), true);
  }
  assert.equal(resolveTheme(undefined).id, 'sgk-vietnam');
  assert.equal(THEMES['blueprint-cad'].meta.mode, 'dark');
});

test('SceneIR core utilities, builders, SvgDriver, and CanvasDriver', () => {
  const vp = fitViewport({ x: [0, 10], y: [0, 5] }, { width: 500, height: 300 });
  const [px, py] = toViewportPoint([5, 2.5], vp);
  assert.ok(px > 0 && py > 0);
  assert.ok(niceTicks(0, 10, 5).length >= 3);

  const sceneCustom = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam', grid: true, showAxes: true })
    .setViewport({ x: [0, 4], y: [0, 2] })
    .addLayer(legendLayer([{ label: 'CaCO3', color: '#1D4ED8' }], fitViewport({ x: [0, 4], y: [0, 2] })))
    .addCircle({ id: 'pt1', center: [2, 1], radiusPx: 8 })
    .addText({ id: 'lbl1', at: [2, 1], text: 'Peak', latex: 'n_{\\downarrow}' })
    .build();

  assert.equal(Object.isFrozen(sceneCustom), true);
  assert.ok(getSceneLatexLabels(sceneCustom).length >= 1);

  const [cx, cy] = toViewportPoint([2, 1], toInternalViewport(sceneCustom));
  const hit = hitTestScene(sceneCustom, [cx, cy], 16);
  assert.ok(hit !== null);

  const cxObj = createCoordinationComplex('OctCu', {
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
  });

  const scenes = [
    buildCrystalLatticeScene('BCC', { theme: 'sgk-vietnam' }),
    buildCrystalLatticeScene('FCC', { theme: 'blueprint-cad' }),
    buildCrystalLatticeScene('HCP', { theme: 'nordic-textbook' }),
    buildComplexGeometryScene(cxObj, { theme: 'sgk-vietnam' }),
    buildElectrochemicalCorrosionScene({ theme: 'sgk-vietnam' }),
    buildMetalExtractionScene('pyrometallurgy', 'Fe'),
    buildMetalExtractionScene('molten-electrolysis', 'Al'),
    buildCo2PrecipitateScene({ co2Moles: 0.25, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.1 }),
    buildTitrationCurveScene({ fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 }),
    buildConversionChainScene('nitrogen'),
    buildConversionChainScene('sulfur'),
    buildConversionChainScene('halogen'),
    buildScene([axesLayer(vp, 'ams-classic')], { bounds: vp.bounds }),
  ];

  for (const sc of scenes) {
    const svg = renderSvg(sc);
    assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
    assert.ok(svg.includes('data-layer='));
    assert.equal(svg.includes('<script'), false);
    assert.equal(new SvgDriver().renderToString(sc), svg);

    const mock = createMockCanvasCtx();
    renderCanvas(sc, mock.ctx);
    assert.ok(mock.ops.length > 5);
    new CanvasDriver().render(sc, mock.ctx);
  }
});

test('serialization encodeJson/decodeJson handles bigint and special numbers, plus toTable/toCsv', () => {
  const payload = {
    formula: 'Fe2O3',
    ratio: { num: 3n, den: 2n },
    inf: Number.POSITIVE_INFINITY,
    negInf: Number.NEGATIVE_INFINITY,
    nan: Number.NaN,
  };
  const encoded = encodeJson(payload);
  assert.ok(encoded.includes('"package": "fastinorganicchemistry"'));

  const decoded = decodeJson<typeof payload>(encoded);
  assert.equal(decoded.formula, 'Fe2O3');
  assert.equal(decoded.ratio.num, 3n);
  assert.equal(decoded.ratio.den, 2n);
  assert.equal(decoded.inf, Number.POSITIVE_INFINITY);
  assert.equal(decoded.negInf, Number.NEGATIVE_INFINITY);
  assert.ok(Number.isNaN(decoded.nan));
  assert.equal(Object.isFrozen(decoded), true);

  const tbl = toTable(
    [
      { formula: 'AgCl', color: 'Trắng', M: 143.32 },
      { formula: 'BaSO4', color: 'Trắng', M: 233.39 },
    ],
    undefined,
    'Kết tủa trắng',
  );
  assert.equal(tbl.kind, 'DataTable');
  const csv = toCsv(tbl);
  assert.ok(csv.includes('AgCl,Trắng,143.32'));
});

test('standardized 10 ./themes APIs & renderSvg theme override', () => {
  const base = getTheme('sgk-vietnam');
  const custom = defineTheme('custom-inorg-test', {
    ...base,
    slots: { ...base.slots, primary: '#0F766E' },
  });
  assert.equal(getTheme('custom-inorg-test').slots.primary, '#0F766E');
  assert.equal(custom.id, 'custom-inorg-test');
  assert.equal(withTheme('cinema-dark', (active) => active.id), 'cinema-dark');
  assert.equal(resolveContrastSafeColor('#DDDDDD', '#111111', '#FFFFFF', 4.5), '#111111');
  assert.ok(relativeLuminance('#FFFFFF') > 0.9);
  assert.equal(toThemeCssVars('sgk-vietnam')['--fc-canvas'], base.slots.canvas);

  const complex = createCoordinationComplex('c_theme', {
    formula: '[Cu(NH3)4(H2O)2]2+',
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
    geometry: 'octahedral',
    color: 'Xanh thẫm',
  });
  const scene = buildComplexGeometryScene(complex);
  const svg = renderSvg(scene, { themeId: 'blueprint-cad' });
  assert.ok(svg.includes(THEMES['blueprint-cad'].slots.canvas));
});

test('complex geometry info column is left-aligned and starts right of every atom', () => {
  const scene = buildComplexGeometryScene(createCoordinationComplex('c_info', {
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
  }));
  const viewport = toInternalViewport(scene);
  const primitives = scene.layers.flatMap((layer) => (layer.kind === 'primitives' ? layer.primitives : []));
  const atomRight = Math.max(...primitives.flatMap((p) =>
    p.kind === 'circle' ? [toViewportPoint(p.center, viewport)[0] + (p.radiusPx ?? 0)] : []));
  const info = primitives.filter((p) => p.id.startsWith('complex-'));
  assert.equal(info.length, 6);
  for (const p of info) {
    assert.ok(p.kind === 'text' && p.align === 'start', p.id);
    assert.ok(toViewportPoint(p.at, viewport)[0] > atomRight, p.id);
  }
});
