import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createIrSpectrum,
  createMsSpectrum,
  createOrganicFormula,
  createPresetMolecule,
} from '../src/index.js';
import {
  FAST_ORGANIC_CHEMISTRY_ERROR_CODES,
  FastOrganicChemistryError,
  isFastOrganicChemistryError,
  isFastOrganicChemistryErrorCode,
} from '../src/errors/index.js';
import {
  THEME_IDS,
  THEMES,
  contrastRatio,
  relativeLuminance,
  resolveContrastSafeColor,
  getTheme,
  defineTheme,
  resolveTheme,
  withTheme,
  toThemeCssVars,
  isWcagAA,
} from '../src/themes/index.js';
import {
  createDataTable,
  decodeJson,
  encodeJson,
  toCsv,
  toMarkdownTable,
} from '../src/serialization/index.js';
import {
  buildIrSpectrumScene,
  buildMechanismScene,
  buildMoleculeScene,
  buildMsSpectrumScene,
  getSceneLatexLabels,
  hitTestScene,
} from '../src/ir/index.js';
import { SvgDriver, renderSvg } from '../src/drivers/svg/index.js';
import { CanvasDriver } from '../src/drivers/canvas/index.js';
import type { Canvas2DContextLike } from '../src/types/index.js';

test('12 ErrorCodes and FastOrganicChemistryError formatting', () => {
  assert.equal(FAST_ORGANIC_CHEMISTRY_ERROR_CODES.length, 18);
  assert.equal(isFastOrganicChemistryErrorCode('INVALID_INPUT'), true);
  assert.equal(isFastOrganicChemistryErrorCode('UNKNOWN'), false);

  assert.throws(
    () => createOrganicFormula('123bad', { C: 2, H: 6 }),
    (err: unknown) => {
      assert.equal(isFastOrganicChemistryError(err), true);
      if (isFastOrganicChemistryError(err)) {
        assert.equal(err.code, 'INVALID_ID');
        assert.ok(err.message.startsWith('[INVALID_ID] createOrganicFormula:'));
      }
      return true;
    },
  );
  const custom = new FastOrganicChemistryError('IO_ERROR', 'testOp', 'sample');
  assert.equal(Object.isFrozen(custom), true);
});

test('All 12 ThemeIds meet WCAG AA (>= 4.5) contrast ratio', () => {
  assert.equal(THEME_IDS.length, 12);
  for (const id of THEME_IDS) {
    const t = getTheme(id);
    const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
    assert.ok(
      ratio >= 4.5,
      `Theme "${id}" failed WCAG AA contrast: ${ratio} (ink=${t.slots.ink}, canvas=${t.slots.canvas})`,
    );
    assert.equal(isWcagAA(t.slots.ink, t.slots.canvas), true);
    assert.equal(Object.isFrozen(t), true);
  }
});

test('Serialization preserves bigint and special numbers cleanly', () => {
  const payload = {
    ratio: { num: 3n, den: 4n },
    inf: Number.POSITIVE_INFINITY,
    negInf: Number.NEGATIVE_INFINITY,
    nanVal: Number.NaN,
  };
  const encoded = encodeJson(payload);
  const decoded = decodeJson<typeof payload>(encoded);
  assert.equal(decoded.ratio.num, 3n);
  assert.equal(decoded.ratio.den, 4n);
  assert.equal(decoded.inf, Number.POSITIVE_INFINITY);
  assert.equal(decoded.negInf, Number.NEGATIVE_INFINITY);
  assert.ok(Number.isNaN(decoded.nanVal));
  assert.equal(Object.isFrozen(decoded), true);

  const table = createDataTable(
    'Đồng phân C4H10',
    [
      { key: 'name', label: 'Tên IUPAC' },
      { key: 'bp', label: 'Nhiệt độ sôi (°C)', align: 'right' },
    ],
    [
      { name: 'butane', bp: -0.5 },
      { name: '2-methylpropane', bp: -11.7 },
    ],
  );
  assert.ok(toCsv(table).includes('butane,-0.5'));
  assert.ok(toMarkdownTable(table).includes('| butane | -0.5 |'));
});

test('SceneIR multi-layer builders, SvgDriver, CanvasDriver, and hitTest', () => {
  const mol = createPresetMolecule('ethylAcetate', 'ethyl-acetate');
  const molScene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });
  assert.equal(Object.isFrozen(molScene), true);
  assert.equal(molScene.layers.filter((layer) => layer.kind !== 'latex-labels').length, 3);
  assert.ok(getSceneLatexLabels(molScene).length >= 1);

  const svg = renderSvg(molScene);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.includes('data-layer="carbon-skeleton"'));
  assert.ok(svg.includes('data-layer="functional-groups"'));
  assert.ok(!svg.includes('<script'));
  assert.equal(new SvgDriver().renderToString(molScene), svg);

  const irScene = buildIrSpectrumScene(
    createIrSpectrum('ir1', 'Ethanol', [
      { wavenumber: 3350, transmittance: 18, shape: 'broad', label: 'O-H' },
      { wavenumber: 1050, transmittance: 22, shape: 'sharp', label: 'C-O' },
    ]),
    { theme: 'blueprint-cad' },
  );
  assert.ok(renderSvg(irScene).includes('data-layer="ir-curve"'));

  const msScene = buildMsSpectrumScene(
    createMsSpectrum('ms1', 'Ethanol', [
      { mz: 31, intensity: 100, formula: 'CH2=OH+' },
      { mz: 46, intensity: 28, isMolecularIon: true },
    ]),
  );
  assert.ok(renderSvg(msScene).includes('data-layer="ms-fragments"'));

  const mechScene = buildMechanismScene('micelle', { theme: 'nordic-textbook' });
  assert.equal(mechScene.layers.filter((layer) => layer.kind !== 'latex-labels').length, 2);

  // Hit test center of micelle
  const hit = hitTestScene(mechScene, [310, 180], 40);
  assert.ok(hit !== null);

  // CanvasDriver smoke check with lightweight mock 2D context
  let drawCalls = 0;
  const mockCtx: Canvas2DContextLike = {
    save() {},
    restore() {},
    clearRect() {},
    fillRect() { drawCalls += 1; },
    strokeRect() { drawCalls += 1; },
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    fill() { drawCalls += 1; },
    stroke() { drawCalls += 1; },
    fillText() { drawCalls += 1; },
    setLineDash() {},
    scale() {},
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    globalAlpha: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
  };
  new CanvasDriver().render(molScene, mockCtx);
  assert.ok(drawCalls > 10);
});

test('Standardized 10 ./themes APIs and renderSvg theme override', () => {
  const base = getTheme('sgk-vietnam');
  const custom = defineTheme('custom-org-test', {
    ...base,
    slots: { ...base.slots, primary: '#7C3AED' },
  });
  assert.equal(getTheme('custom-org-test').slots.primary, '#7C3AED');
  assert.equal(custom.id, 'custom-org-test');
  assert.equal(withTheme('blueprint-cad', (active) => active.id), 'blueprint-cad');
  assert.equal(resolveTheme({ ...base, id: 'custom-inline' as typeof base.id }).id, 'custom-inline');
  assert.equal(resolveContrastSafeColor('#DDDDDD', '#111111', '#FFFFFF', 4.5), '#111111');
  assert.ok(relativeLuminance('#FFFFFF') > 0.9);
  assert.equal(toThemeCssVars('sgk-vietnam')['--fc-canvas'], base.slots.canvas);

  const mol = createPresetMolecule('ethylAcetateThemeTest', 'ethyl-acetate');
  const scene = buildMoleculeScene(mol);
  const svg = renderSvg(scene, { themeId: 'blueprint-cad' });
  assert.ok(svg.includes(THEMES['blueprint-cad'].slots.canvas));
});
