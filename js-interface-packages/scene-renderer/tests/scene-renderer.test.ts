import test from 'node:test';
import assert from 'node:assert/strict';
import { createSceneBuilder } from 'fastcalc/ir';
import { getTheme } from 'fastcalc/themes';
import {
  FAST_COMPUTE_PACKAGES,
  FAST_COMPUTE_PACKAGE_IDS,
  computeThemeId,
  computeAspectLockedScale,
  extractLatexOverlays,
  computePrimitiveReveal,
  hitTestUnifiedScene,
  isAnyFastError,
  formatFastErrorMessage,
  FastComputeErrorBox,
  FastTableView,
  safeRunFastCompute,
  isFastComputePackageId,
  projectScenePoint,
  resolveScenePlayback,
  resolveSceneViewportMetrics,
  sliceSceneByStep,
  type SceneIR,
} from '../src/index.js';
import { CANONICAL_THEME_IDS, resolveTheme } from '../src/theme/index.js';

function buildSampleScene() {
  return createSceneBuilder({ width: 560, height: 360, theme: 'sgk-vietnam', grid: false, showAxes: false })
    .setViewport({ x: [-2, 2], y: [-2, 2] }, { padding: 20 })
    .addLine({ id: 'l1', from: [-1, 0], to: [1, 0] })
    .addText({ id: 'lbl1', at: [0, 1], text: 'f(x)', latex: '\\int_{-1}^{1} f(x)\\,dx' })
    .addLayer({
      kind: 'layer',
      id: 'step-2',
      primitives: [{ kind: 'circle', id: 'c1', center: [0, 0], radiusPx: 24 }],
    })
    .build();
}

test('viewport: resolveSceneViewportMetrics computes safe viewBox padding and 1:1 scale', () => {
  const scene = buildSampleScene();
  const baseMetrics = resolveSceneViewportMetrics(scene);
  assert.equal(baseMetrics.viewBox, '0 0 560 360');
  assert.equal(baseMetrics.padding, 36);

  const paddedMetrics = resolveSceneViewportMetrics(scene, { padding: 52 });
  assert.equal(paddedMetrics.viewBox, '-16 -16 592 392');
  assert.equal(paddedMetrics.padding, 52);

  const pt = projectScenePoint(scene, [0, 0]);
  assert.equal(Math.round(pt[0]), 280);
  assert.equal(Math.round(pt[1]), 180);

  assert.equal(computeAspectLockedScale(560, 360, 1120, 1080), 2);
});

test('theme-bridge: theme của gói tính toán cùng sáng hoặc cùng tối với bản đang dùng', () => {
  for (const id of CANONICAL_THEME_IDS) {
    for (const edition of ['screen', 'paper', 'sepia', 'night'] as const) {
      const theme = resolveTheme(id, edition, 'book');
      assert.equal(getTheme(computeThemeId(theme)).meta.mode, theme.mode, `${id}/${edition}`);
    }
  }
});

test('UnifiedSceneView và FastTableView lấy màu, phông, cỡ chữ từ nguồn theme duy nhất', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');
  const base = buildSampleScene() as unknown as SceneIR;
  const scene: SceneIR = {
    ...base,
    layers: [{ id: 'a', kind: 'layer', visible: true, primitives: [{ kind: 'polyline', points: [[0, 0], [1, 1]] }] }] as unknown as SceneIR['layers'],
  };

  for (const id of CANONICAL_THEME_IDS) {
    for (const edition of ['screen', 'paper'] as const) {
      for (const medium of ['slide', 'video', 'book'] as const) {
        const theme = resolveTheme(id, edition, medium);
        const sceneHtml = renderToStaticMarkup(React.createElement(UnifiedSceneView, { scene, theme: id, edition, medium }));
        assert.ok(sceneHtml.includes(`stroke="${theme.colors.accent}"`), `${id}/${edition}`);
        const tableHtml = renderToStaticMarkup(
          React.createElement(FastTableView, { data: { headers: ['x'], rows: [[1]] }, theme: id, edition, medium }),
        );
        for (const expected of [
          `background:${theme.colors.surface}`,
          `background:${theme.colors.surfaceElevated}`,
          `color:${theme.colors.textPrimary}`,
          `font-size:${theme.textSizes.caption}px`,
        ]) {
          assert.ok(tableHtml.includes(expected), `${id}/${edition}/${medium} thiếu ${expected}`);
        }
      }
    }
  }
});

test('playback: sliceSceneByStep and computePrimitiveReveal behave deterministically', () => {
  const scene = buildSampleScene();
  assert.equal(scene.layers.length, 2);

  const step0 = sliceSceneByStep(scene, 0);
  assert.equal(step0.layers.length, 1);

  const step1 = sliceSceneByStep(scene, 1);
  assert.equal(step1.layers.length, 2);

  const full = resolveScenePlayback(scene, undefined);
  assert.equal(full.scopedScene.layers.length, 2);
  assert.equal(full.clampedProgress, 1);

  assert.deepEqual(computePrimitiveReveal(0, 2, 0), {
    visible: false,
    opacity: 0,
    pathProgress: 0,
  });
  const midFirst = computePrimitiveReveal(0, 2, 0.25);
  assert.equal(midFirst.visible, true);
  assert.equal(midFirst.opacity, 0.5);
  const midSecond = computePrimitiveReveal(1, 2, 0.25);
  assert.equal(midSecond.visible, false);
  assert.equal(midSecond.opacity, 0);
});

test('latex-overlay: extractLatexOverlays adjusts coordinates for extra safe padding', () => {
  const scene = createSceneBuilder({ width: 560, height: 360, theme: 'sgk-vietnam' })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addText({ id: 'lbl-1', at: [0, 0], text: 'f(x)', latex: '\\int_{-1}^{1} f(x)\\,dx' })
    .build();
  const metricsNoExtra = resolveSceneViewportMetrics(scene);
  const itemsNoExtra = extractLatexOverlays(scene, metricsNoExtra);
  assert.equal(itemsNoExtra.length, 1);
  assert.equal(itemsNoExtra[0].latex, '\\int_{-1}^{1} f(x)\\,dx');

  const metricsPadded = resolveSceneViewportMetrics(scene, { padding: metricsNoExtra.padding + 16 });
  const itemsPadded = extractLatexOverlays(scene, metricsPadded);
  assert.equal(itemsPadded[0].xPx, itemsNoExtra[0].xPx + 16);
  assert.equal(itemsPadded[0].yPx, itemsNoExtra[0].yPx + 16);
});

test('physics packages: SceneIR from all 4 physics packages works with shared viewport, playback & latex contracts', async () => {
  assert.equal(FAST_COMPUTE_PACKAGE_IDS.length, 12);
  assert.equal(FAST_COMPUTE_PACKAGES.filter((p) => p.domain === 'physics').length, 4);
  assert.equal(FAST_COMPUTE_PACKAGES.filter((p) => p.domain === 'chemistry').length, 4);
  assert.equal(isFastComputePackageId('fastnuclearquantum'), true);
  assert.equal(isFastComputePackageId('unknown-pkg'), false);

  const mech = await import('../../../js-compute-packages/fastmechanicdynamics/dist/index.js');
  const mechIr = await import('../../../js-compute-packages/fastmechanicdynamics/dist/ir/index.js');
  const thermo = await import('../../../js-compute-packages/fastthermodynamics/dist/index.js');
  const thermoIr = await import('../../../js-compute-packages/fastthermodynamics/dist/ir/index.js');
  const em = await import('../../../js-compute-packages/fastelectromagnetics/dist/index.js');
  const emIr = await import('../../../js-compute-packages/fastelectromagnetics/dist/ir/index.js');
  const nuclearIr = await import('../../../js-compute-packages/fastnuclearquantum/dist/ir/index.js');

  const proj = mech.solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
  const carnot = thermo.createCarnotCycle('c_vis', { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 });
  const emWave = em.analyzeEmWave(em.createEmWave('EM1', { frequency: 1e8, electricAmplitude: 50 }));

  const scenes: SceneIR[] = [
    mechIr.buildProjectileScene(proj, { theme: 'sgk-vietnam' }) as unknown as SceneIR,
    thermoIr.buildPVDiagramScene(carnot, { theme: 'blueprint-cad' }) as unknown as SceneIR,
    emIr.buildEmWaveScene(emWave, { theme: 'cinema-dark' }) as unknown as SceneIR,
    nuclearIr.buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' }) as unknown as SceneIR,
  ];

  for (const scene of scenes) {
    const metrics = resolveSceneViewportMetrics(scene);
    assert.ok(metrics.width > 0 && metrics.height > 0);
    assert.ok(metrics.aspectRatio > 0);

    const playback = resolveScenePlayback(scene, { progress: 0.5 });
    assert.ok(playback.scopedScene.layers.length >= 1);
    assert.equal(playback.clampedProgress, 0.5);

    const overlays = extractLatexOverlays(scene, metrics);
    assert.ok(Array.isArray(overlays));

    const hit = hitTestUnifiedScene(scene, [metrics.width / 2, metrics.height / 2], 40);
    assert.equal(typeof hit.hit, 'boolean');
    assert.equal(typeof hit.distance, 'number');
  }
});

test('hitTestUnifiedScene: handles duplicate layer.id ("axes") and all primitive shapes cleanly', () => {
  const dupScene = createSceneBuilder({ width: 400, height: 240, theme: 'sgk-vietnam', grid: false })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addLayer({ kind: 'layer', id: 'axes', primitives: [{ kind: 'line', id: 'ax1', from: [-2, 0], to: [2, 0] }] })
    .addLayer({ kind: 'layer', id: 'axes', primitives: [{ kind: 'line', id: 'ax1', from: [0, -2], to: [0, 2] }] })
    .build();

  const playback = resolveScenePlayback(dupScene, { progress: 1 });
  assert.ok(playback.scopedScene.layers.some((l) => l.id === 'axes'));

  const hit = hitTestUnifiedScene(dupScene, [200, 120], 10);
  assert.equal(hit.hit, true);
  assert.equal(hit.layerId, 'axes');
  assert.equal(hit.targetId, 'axis-x');
});

test('hitTestUnifiedScene: supports polygon, arrow, arc, and symbol primitives', () => {
  const customScene = {
    kind: 'scene-ir',
    schemaVersion: 1,
    packageId: 'fastgeo',
    width: 400,
    height: 300,
    themeId: 'sgk-vietnam',
    viewport: { x: [0, 10], y: [0, 10], padding: [20, 20, 20, 20] },
    layers: [
      {
        id: 'physics-prims',
        kind: 'custom',
        visible: true,
        primitives: [
          { kind: 'polygon', id: 'poly1', points: [[1, 1], [3, 1], [2, 3]] },
          { kind: 'arrow', id: 'arr1', from: [5, 5], to: [8, 5], headSize: 10 },
          { kind: 'arc', id: 'arc1', center: [5, 2], radiusPx: 20, startAngle: 0, endAngle: Math.PI },
          { kind: 'symbol', id: 'sym1', symbol: 'R', at: [2, 8], size: 12 },
        ],
      },
    ],
  } as unknown as SceneIR;

  const arrowMid = projectScenePoint(customScene, [6.5, 5]);
  const hitArrow = hitTestUnifiedScene(customScene, arrowMid, 8);
  assert.equal(hitArrow.hit, true);
  assert.equal(hitArrow.targetId, 'arr1');

  const symPx = projectScenePoint(customScene, [2, 8]);
  const hitSym = hitTestUnifiedScene(customScene, symPx, 8);
  assert.equal(hitSym.hit, true);
  assert.equal(hitSym.targetId, 'sym1');
});

test('chemistry packages: SceneIR from all 4 chemistry packages works with shared viewport, playback & latex contracts', async () => {
  assert.equal(isFastComputePackageId('fastgeneralchemistry'), true);
  assert.equal(isFastComputePackageId('fastinorganicchemistry'), true);
  assert.equal(isFastComputePackageId('fastorganicchemistry'), true);
  assert.equal(isFastComputePackageId('fastappliedchemistry'), true);

  const genIr = await import('../../../js-compute-packages/fastgeneralchemistry/dist/ir/index.js');
  const inorg = await import('../../../js-compute-packages/fastinorganicchemistry/dist/index.js');
  const inorgIr = await import('../../../js-compute-packages/fastinorganicchemistry/dist/ir/index.js');
  const org = await import('../../../js-compute-packages/fastorganicchemistry/dist/index.js');
  const orgIr = await import('../../../js-compute-packages/fastorganicchemistry/dist/ir/index.js');
  const app = await import('../../../js-compute-packages/fastappliedchemistry/dist/index.js');
  const appIr = await import('../../../js-compute-packages/fastappliedchemistry/dist/ir/index.js');

  const sGen = genIr.buildBohrAtomScene(12, { theme: 'sgk-vietnam' }) as unknown as SceneIR;
  const sInorg = inorgIr.buildComplexGeometryScene(
    inorg.createCoordinationComplex('cu_test', {
      formula: '[Cu(NH3)4(H2O)2]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
      geometry: 'octahedral',
      color: 'Xanh thẫm',
    }),
  ) as unknown as SceneIR;
  const sOrg = orgIr.buildMoleculeScene(org.createPresetMolecule('ea_test', 'ethyl-acetate')) as unknown as SceneIR;
  const sApp = appIr.buildCrystalFieldScene(
    app.analyzeComplexCFT(
      app.createCoordinationComplex('fe_cn_6', {
        formula: '[Fe(CN)6]4-',
        centralMetal: 'Fe',
        oxidationState: 2,
        dElectrons: 6,
        ligand: 'CN-',
        ligandFieldStrength: 'strong',
        coordinationNumber: 6,
        deltaSplittingCm1: 33000,
        pairingEnergyCm1: 17600,
      }),
    ),
  ) as unknown as SceneIR;

  for (const scene of [sGen, sInorg, sOrg, sApp]) {
    const metrics = resolveSceneViewportMetrics(scene);
    assert.ok(metrics.width > 0 && metrics.height > 0);
    assert.ok(metrics.padding >= 0);
    const playback = resolveScenePlayback(scene, { stepIndex: 0 });
    assert.equal(playback.scopedScene.layers.length, 1);
    const overlays = extractLatexOverlays(scene, metrics);
    assert.ok(Array.isArray(overlays));
  }

  // Verify extended chemistry primitives (ellipse, path, curved-arrow) and screen coordinateSpace
  const extScene = {
    kind: 'scene-ir',
    schemaVersion: 1,
    packageId: 'fastgeo',
    width: 400,
    height: 240,
    themeId: 'sgk-vietnam',
    viewport: { x: [0, 10], y: [0, 10], padding: [20, 20, 20, 20] },
    layers: [
      {
        id: 'chem-ext',
        kind: 'custom',
        visible: true,
        primitives: [
          { kind: 'ellipse', id: 'orb1', center: [5, 5], rxPx: 24, ryPx: 12 },
          { kind: 'path', id: 'bond1', d: 'M 40 40 L 120 80' },
          { kind: 'curved-arrow', id: 'mech1', from: [1, 2], control: [5, 8], to: [8, 3], headSize: 8 },
          { kind: 'line', id: 'scr1', from: [10, 10], to: [100, 10], coordinateSpace: 'screen' },
        ],
      },
    ],
  } as unknown as SceneIR;
  assert.equal(resolveSceneViewportMetrics(extScene).padding, 20);
  const { resolveScenePoint } = await import('../src/UnifiedSceneView.js');
  const screenPt = resolveScenePoint(extScene, [10, 25], 'screen');
  assert.deepEqual(screenPt, [10, 25]);
  const worldPt = resolveScenePoint(extScene, [5, 5], 'world');
  assert.equal(Math.round(worldPt[0]), 200);
  assert.equal(Math.round(worldPt[1]), 120);
});

test('visual parity: UnifiedSceneView and renderSvg render non-empty SVG shapes across all 12 js-compute-packages', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');

  const calc = await import('../../../js-compute-packages/fastcalc/dist/index.js');
  const calcIr = await import('../../../js-compute-packages/fastcalc/dist/ir/index.js');
  const calcSvg = await import('../../../js-compute-packages/fastcalc/dist/drivers/svg/index.js');
  const geo = await import('../../../js-compute-packages/fastgeo/dist/index.js');
  const geoIr = await import('../../../js-compute-packages/fastgeo/dist/ir/index.js');
  const geoSvg = await import('../../../js-compute-packages/fastgeo/dist/drivers/svg/index.js');
  const graph = await import('../../../js-compute-packages/fastgraph/dist/index.js');
  const graphIr = await import('../../../js-compute-packages/fastgraph/dist/ir/index.js');
  const graphSvg = await import('../../../js-compute-packages/fastgraph/dist/drivers/svg/index.js');
  const stats = await import('../../../js-compute-packages/faststats/dist/index.js');
  const statsIr = await import('../../../js-compute-packages/faststats/dist/ir/index.js');
  const statsSvg = await import('../../../js-compute-packages/faststats/dist/drivers/svg/index.js');
  const mech = await import('../../../js-compute-packages/fastmechanicdynamics/dist/index.js');
  const mechIr = await import('../../../js-compute-packages/fastmechanicdynamics/dist/ir/index.js');
  const mechSvg = await import('../../../js-compute-packages/fastmechanicdynamics/dist/drivers/svg/index.js');
  const thermo = await import('../../../js-compute-packages/fastthermodynamics/dist/index.js');
  const thermoIr = await import('../../../js-compute-packages/fastthermodynamics/dist/ir/index.js');
  const thermoSvg = await import('../../../js-compute-packages/fastthermodynamics/dist/drivers/svg/index.js');
  const em = await import('../../../js-compute-packages/fastelectromagnetics/dist/index.js');
  const emIr = await import('../../../js-compute-packages/fastelectromagnetics/dist/ir/index.js');
  const emSvg = await import('../../../js-compute-packages/fastelectromagnetics/dist/drivers/svg/index.js');
  const nucIr = await import('../../../js-compute-packages/fastnuclearquantum/dist/ir/index.js');
  const nucSvg = await import('../../../js-compute-packages/fastnuclearquantum/dist/drivers/svg/index.js');
  const genIr = await import('../../../js-compute-packages/fastgeneralchemistry/dist/ir/index.js');
  const genSvg = await import('../../../js-compute-packages/fastgeneralchemistry/dist/drivers/svg/index.js');
  const inorg = await import('../../../js-compute-packages/fastinorganicchemistry/dist/index.js');
  const inorgIr = await import('../../../js-compute-packages/fastinorganicchemistry/dist/ir/index.js');
  const inorgSvg = await import('../../../js-compute-packages/fastinorganicchemistry/dist/drivers/svg/index.js');
  const org = await import('../../../js-compute-packages/fastorganicchemistry/dist/index.js');
  const orgIr = await import('../../../js-compute-packages/fastorganicchemistry/dist/ir/index.js');
  const orgSvg = await import('../../../js-compute-packages/fastorganicchemistry/dist/drivers/svg/index.js');
  const app = await import('../../../js-compute-packages/fastappliedchemistry/dist/index.js');
  const appIr = await import('../../../js-compute-packages/fastappliedchemistry/dist/ir/index.js');
  const appSvg = await import('../../../js-compute-packages/fastappliedchemistry/dist/drivers/svg/index.js');

  const calcScene = calcIr.buildScene(
    calc.createFunction('x^2', { id: 'sq' }),
    { bounds: { x: [-2, 2], y: [-2, 4] }, width: 400, height: 240 },
  ) as unknown as SceneIR;
  const geoScene = geoIr.buildScene(
    [geo.createPoint('A', 0, 0), geo.createPoint('B', 3, 4)],
    { width: 400, height: 240 },
  ) as unknown as SceneIR;
  const g = graph.createGraphFromPoints('g_parity', [
    { x: 0, y: 0 },
    { x: 3, y: 4 },
  ]);
  const graphScene = graphIr.buildScene(g, { width: 400, height: 240 }) as unknown as SceneIR;
  const statsScene = statsIr.buildScene(
    stats.createRaw([1, 2, 3, 4, 5], { id: 's' }),
    { width: 400, height: 240 },
  ) as unknown as SceneIR;
  const mechScene = mechIr.buildProjectileScene(
    mech.solveProjectileMotion({ v0: 20, angleDeg: 45 }),
  ) as unknown as SceneIR;
  const thermoScene = thermoIr.buildPVDiagramScene(
    thermo.createCarnotCycle('c', { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 }),
  ) as unknown as SceneIR;
  const emScene = emIr.buildEmWaveScene(
    em.analyzeEmWave(em.createEmWave('w', { frequency: 1e8, electricAmplitude: 50 })),
  ) as unknown as SceneIR;
  const nucScene = nucIr.buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 4 }) as unknown as SceneIR;
  const genScene = genIr.buildBohrAtomScene(12) as unknown as SceneIR;
  const inorgScene = inorgIr.buildComplexGeometryScene(
    inorg.createCoordinationComplex('cu', {
      formula: '[Cu(NH3)4]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{ formula: 'NH3', count: 4 }],
      geometry: 'square-planar',
      color: 'blue',
    }),
  ) as unknown as SceneIR;
  const orgScene = orgIr.buildMoleculeScene(
    org.createPresetMolecule('eth', 'ethanol'),
  ) as unknown as SceneIR;
  const appScene = appIr.buildCrystalFieldScene(
    app.analyzeComplexCFT(
      app.createCoordinationComplex('fe', {
        formula: '[Fe(CN)6]4-',
        centralMetal: 'Fe',
        oxidationState: 2,
        dElectrons: 6,
        ligand: 'CN-',
        ligandFieldStrength: 'strong',
        coordinationNumber: 6,
        deltaSplittingCm1: 33000,
        pairingEnergyCm1: 17600,
      }),
    ),
  ) as unknown as SceneIR;

  const pairs: readonly [string, SceneIR, string][] = [
    ['fastcalc', calcScene, calcSvg.renderSvg(calcScene as never)],
    ['fastgeo', geoScene, geoSvg.renderSvg(geoScene as never)],
    ['fastgraph', graphScene, graphSvg.renderSvg(graphScene as never)],
    ['faststats', statsScene, statsSvg.renderSvg(statsScene as never)],
    ['fastmechanicdynamics', mechScene, mechSvg.renderSvg(mechScene as never)],
    ['fastthermodynamics', thermoScene, thermoSvg.renderSvg(thermoScene as never)],
    ['fastelectromagnetics', emScene, emSvg.renderSvg(emScene as never)],
    ['fastnuclearquantum', nucScene, nucSvg.renderSvg(nucScene as never)],
    ['fastgeneralchemistry', genScene, genSvg.renderSvg(genScene as never)],
    ['fastinorganicchemistry', inorgScene, inorgSvg.renderSvg(inorgScene as never)],
    ['fastorganicchemistry', orgScene, orgSvg.renderSvg(orgScene as never)],
    ['fastappliedchemistry', appScene, appSvg.renderSvg(appScene as never)],
  ];

  const shapeRe = /<(line|polyline|polygon|circle|ellipse|rect|path|text)\b/g;
  for (const [pkg, scene, nativeSvg] of pairs) {
    const unifiedSvg = renderToStaticMarkup(
      React.createElement(UnifiedSceneView, { scene, theme: 'modern' }),
    );
    assert.ok(nativeSvg.includes('<svg'), `${pkg} native renderSvg missing <svg`);
    assert.ok(unifiedSvg.includes('<svg'), `${pkg} UnifiedSceneView missing <svg`);
    const nativeCount = (nativeSvg.match(shapeRe) ?? []).length;
    const unifiedCount = (unifiedSvg.match(shapeRe) ?? []).length;
    assert.ok(nativeCount > 0, `${pkg} native renderSvg emitted 0 shapes`);
    assert.ok(unifiedCount > 0, `${pkg} UnifiedSceneView emitted 0 shapes`);
  }
});

test('error-box: isAnyFastError, formatFastErrorMessage, and FastComputeErrorBox render cleanly in light and dark modes', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');

  const fastErr = new Error('Biểu thức không hợp lệ');
  fastErr.name = 'FastGeoError';
  assert.equal(isAnyFastError(fastErr), true);
  assert.equal(isAnyFastError(new Error('generic')), false);
  assert.equal(formatFastErrorMessage(fastErr), 'Biểu thức không hợp lệ');
  assert.equal(
    formatFastErrorMessage('unknown'),
    'Không thể dựng kết quả tính toán từ js-compute-packages.',
  );

  const lightHtml = renderToStaticMarkup(
    React.createElement(FastComputeErrorBox, { error: fastErr, title: 'Lỗi thử nghiệm' }),
  );
  const darkHtml = renderToStaticMarkup(
    React.createElement(FastComputeErrorBox, { error: fastErr, dark: true }),
  );
  assert.ok(lightHtml.includes('role="alert"') && lightHtml.includes('Biểu thức không hợp lệ'));
  assert.ok(darkHtml.includes('role="alert"') && darkHtml.includes('#fecdd3'));
});

test('FastTableView and safeRunFastCompute handle valid tables and runtime errors cleanly', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');

  const okRes = safeRunFastCompute(() => ({
    engine: 'faststats' as const,
    table: {
      caption: 'Thống kê mẫu',
      headers: ['Chỉ số', 'Giá trị', 'Đạt'],
      rows: [
        ['Trung bình', 7.5, true],
        ['Độ lệch chuẩn', 1.25, false],
      ],
    },
    metrics: { mean: 7.5 },
  }));
  assert.equal(okRes.ok, true);
  if (okRes.ok) {
    const html = renderToStaticMarkup(
      React.createElement(FastTableView, {
        data: okRes.data.table!,
        theme: 'editorial',
      }),
    );
    assert.ok(html.includes('data-part="fast-table-view"'));
    assert.ok(html.includes('Thống kê mẫu'));
    assert.ok(html.includes('text-align:right'));
    assert.ok(html.includes('Đúng') && html.includes('Sai'));
  }

  const errRes = safeRunFastCompute(() => {
    const e = new Error('Dữ liệu rỗng');
    e.name = 'FastStatsError';
    throw e;
  });
  assert.equal(errRes.ok, false);
  if (!errRes.ok) {
    assert.equal(errRes.message, 'Dữ liệu rỗng');
  }
});

test('lớp visible: false không được vẽ, không bắt con trỏ và không phủ công thức', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');

  const base = buildSampleScene() as unknown as SceneIR;
  const hidden: SceneIR = { ...base, layers: base.layers.map((layer) => ({ ...layer, visible: false })) };
  const metrics = resolveSceneViewportMetrics(hidden);

  assert.equal(extractLatexOverlays(hidden, metrics).length, 0);
  assert.equal(hitTestUnifiedScene(hidden, [280, 180], 100).hit, false);
  const markup = renderToStaticMarkup(React.createElement(UnifiedSceneView, { scene: hidden }));
  assert.ok(!markup.includes('data-layer='));
});

test('primitive kiểu object của các gói: stroke/fill, coordSpace và cx/cy/r được vẽ đúng', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');

  const base = buildSampleScene() as unknown as SceneIR;
  const scene: SceneIR = {
    ...base,
    layers: [
      {
        kind: 'primitives',
        id: 'object-paint',
        visible: true,
        primitives: [
          { kind: 'circle', id: 'c', cx: 100, cy: 80, r: 5, coordSpace: 'screen', stroke: { color: '#123456', width: 3 } },
        ] as SceneIR['layers'][number]['primitives'],
      },
    ],
  };

  const markup = renderToStaticMarkup(React.createElement(UnifiedSceneView, { scene }));
  assert.match(markup, /<circle cx="100" cy="80" r="5" fill="none" stroke="#123456" stroke-width="3"/);
  assert.equal(hitTestUnifiedScene(scene, [105, 80], 4).targetId, 'c');
});

test('text có rotationDeg được xoay quanh điểm neo', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');

  const base = buildSampleScene() as unknown as SceneIR;
  const scene: SceneIR = {
    ...base,
    layers: [
      {
        kind: 'primitives',
        id: 'axis-label',
        visible: true,
        primitives: [
          { kind: 'text', id: 't', at: [30, 198], text: 'E', rotationDeg: -90, coordinateSpace: 'screen' },
        ] as SceneIR['layers'][number]['primitives'],
      },
    ],
  };

  const markup = renderToStaticMarkup(React.createElement(UnifiedSceneView, { scene }));
  assert.match(markup, /transform="rotate\(-90 30 198\)"/);
});

test('text không khai align được canh trái, cả SVG lẫn lớp LaTeX', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');
  const { extractLatexOverlays } = await import('../src/latex-overlay.js');

  const base = buildSampleScene() as unknown as SceneIR;
  const scene: SceneIR = {
    ...base,
    layers: [
      {
        kind: 'primitives',
        id: 'labels',
        visible: true,
        primitives: [
          { kind: 'text', id: 'plain', at: [1, 1], text: 'A' },
          { kind: 'text', id: 'math', at: [2, 2], text: 'B', latex: 'B' },
        ] as SceneIR['layers'][number]['primitives'],
      },
    ],
  };

  const markup = renderToStaticMarkup(React.createElement(UnifiedSceneView, { scene }));
  assert.match(markup, /text-anchor="start"/);
  assert.doesNotMatch(markup, /text-anchor="middle"/);
  assert.deepEqual(extractLatexOverlays(scene, { width: 400, height: 300, padding: 40 }).map((item) => item.align), ['start']);
});

test('công thức dài trong foreignObject không xuống dòng', async () => {
  const React = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { UnifiedSceneView } = await import('../src/UnifiedSceneView.js');

  const base = buildSampleScene() as unknown as SceneIR;
  const scene: SceneIR = {
    ...base,
    layers: [
      {
        kind: 'primitives',
        id: 'labels',
        visible: true,
        primitives: [
          { kind: 'text', id: 'long', at: [1, 1], text: 'A', latex: 'A = 1.73\\,\\text{kJ},\\; \\eta = 50.0\\%' },
        ] as SceneIR['layers'][number]['primitives'],
      },
    ],
  };

  const markup = renderToStaticMarkup(
    React.createElement(UnifiedSceneView, { scene, latexOverlay: { enabled: true, mode: 'svg-foreign-object' } }),
  );
  assert.match(markup, /<foreignObject[^>]*><div style="[^"]*white-space:nowrap/);
});
