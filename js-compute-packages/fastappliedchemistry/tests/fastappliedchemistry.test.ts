import test from 'node:test';
import assert from 'node:assert/strict';

import {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
  createContext,
  defaultContext,
  FUEL_PRESETS,
  FERTILIZER_PRESETS,
  createCombustibleFuel,
  createCrudeOilFeed,
  createOrganicSubstrate,
  createCoordinationComplex,
  createTitrationExperiment,
  analyzeFireTriangle,
  classifyFireAndExtinguisher,
  computeCombustionAndExplosion,
  computeFertilizerNutrition,
  formulateNpkBlend,
  checkFertilizerCompatibility,
  computeCropFertilizerPlan,
  simulateFractionalDistillation,
  computeRefiningProcess,
  computeOctaneAndBiofuel,
  analyzeBondCleavageAndStability,
  simulateOrganicMechanism,
  analyzeComplexVB,
  analyzeComplexCFT,
  computeComplexEquilibrium,
  computeMolecularMass,
  balanceChemicalEquation,
  computeTitrationCurve,
  analyzeLabExperiment,
  analyzeMolecularGraph,
} from '../src/index.js';

import {
  THEME_IDS,
  THEMES,
  THEME_SPECS,
  contrastRatio,
  relativeLuminance,
  resolveContrastSafeColor,
  getTheme,
  defineTheme,
  resolveTheme,
  withTheme,
  toThemeCssVars,
  listThemes,
} from '../src/themes/index.js';

import {
  FASTAPPLIEDCHEMISTRY_ERROR_CODES,
  FastAppliedChemistryError,
  isFastAppliedChemistryError,
  isFastAppliedChemistryErrorCode,
} from '../src/errors/index.js';

import {
  encodeJson,
  decodeJson,
  createDataTable,
  toCsv,
} from '../src/serialization/index.js';

import {
  buildFireTriangleScene,
  buildDistillationColumnScene,
  buildMechanismScene,
  buildCrystalFieldScene,
  buildTitrationLabScene,
  buildEsterApparatusScene,
  createSceneBuilder,
  getSceneLatexLabels,
  hitTestScene,
} from '../src/ir/index.js';

import { renderSvg, SvgDriver } from '../src/drivers/svg/index.js';
import { renderCanvas, CanvasDriver } from '../src/drivers/canvas/index.js';
import type { Canvas2DContextLike } from '../src/types/index.js';

test('Core config, context, and deepFreeze immutability', () => {
  assert.equal(VERSION, '2.0.0');
  assert.match(VERSION_DATE, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(requireVersion('2.0.0'), true);
  assert.throws(() => requireVersion('3.0.0'), (err: unknown) => {
    return isFastAppliedChemistryError(err) && err.code === 'INVALID_OPTION';
  });

  const ctx = createContext({ theme: 'blueprint-cad', precision: 3 });
  assert.equal(ctx.theme, 'blueprint-cad');
  assert.equal(Object.isFrozen(ctx), true);
  assert.equal(Object.isFrozen(defaultContext), true);

  const setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam' });
  assert.equal(getGlobalSetup().theme, setup.theme);
});

test('All 12 ErrorCodes and fail-fast unknown-key rejection', () => {
  assert.equal(FASTAPPLIEDCHEMISTRY_ERROR_CODES.length, 18);
  for (const code of FASTAPPLIEDCHEMISTRY_ERROR_CODES) {
    assert.equal(isFastAppliedChemistryErrorCode(code), true);
  }
  assert.equal(isFastAppliedChemistryErrorCode('UNKNOWN'), false);

  assert.throws(
    () =>
      createCombustibleFuel('bad id!', {
        name: 'X',
        formula: 'CH4',
        state: 'gas',
        fireClass: 'C',
        molarMass: 16,
        lelPct: 5,
        uelPct: 15,
        flashPointC: -188,
        autoIgnitionC: 537,
        enthalpyCombustionKJ: -890,
        carbonAtoms: 1,
        hydrogenAtoms: 4,
      }),
    (err: unknown) => isFastAppliedChemistryError(err) && err.code === 'INVALID_ID'
  );

  assert.throws(
    () =>
      createContext({
        locale: 'vi',
        // @ts-expect-error testing runtime unknown key guard
        bogusKey: true,
      }),
    (err: unknown) => isFastAppliedChemistryError(err) && err.code === 'INVALID_OPTION'
  );
});

test('All 12 ThemeIds pass WCAG AA contrast >= 4.5', () => {
  assert.equal(THEME_IDS.length, 12);
  for (const id of THEME_IDS) {
    const spec = getTheme(id);
    assert.equal(spec.id, id);
    const ratio = contrastRatio(spec.slots.ink, spec.slots.canvas);
    assert.ok(
      ratio >= 4.5,
      `Theme ${id} failed WCAG AA contrast: ${ratio} < 4.5`
    );
  }
  assert.equal(listThemes('light').length, 7);
  assert.equal(listThemes('dark').length, 5);
  assert.equal(Object.isFrozen(THEME_SPECS), true);
});

test('Serialization preserves BigInt, NaN, Infinity, -Infinity and exports CSV', () => {
  const payload = {
    ratio: { num: 5n, den: 12n },
    nanVal: Number.NaN,
    posInf: Number.POSITIVE_INFINITY,
    negInf: Number.NEGATIVE_INFINITY,
  };
  const encoded = encodeJson(payload);
  const decoded = decodeJson<typeof payload>(encoded);
  assert.equal(decoded.ratio.num, 5n);
  assert.equal(decoded.ratio.den, 12n);
  assert.equal(Number.isNaN(decoded.nanVal), true);
  assert.equal(decoded.posInf, Number.POSITIVE_INFINITY);
  assert.equal(decoded.negInf, Number.NEGATIVE_INFINITY);

  const table = createDataTable(
    'Phân đoạn dầu mỏ',
    [
      { key: 'name', label: 'Phân đoạn' },
      { key: 'yield', label: 'Hiệu suất', unit: '%' },
    ],
    [{ name: 'Xăng', yield: 24.5 }]
  );
  const csv = toCsv(table);
  assert.match(csv, /Phân đoạn,Hiệu suất \(%\)/);
  assert.match(csv, /Xăng,24\.5/);
});

test('Domain 1: Fire Triangle, Classification Hazards & Explosion Overpressure', () => {
  const tri = analyzeFireTriangle({
    fuel: FUEL_PRESETS.methane,
    fuelConcentrationPct: 9.5,
    oxygenPct: 21,
    ambientTempC: 25,
    hasSpark: true,
  });
  assert.equal(tri.zone, 'explosive-range');
  assert.equal(tri.explosionRisk, true);
  assert.equal(Object.isFrozen(tri), true);

  const metalFire = classifyFireAndExtinguisher({
    material: 'Kim loại Magnesium (Mg) đang cháy',
    proposedAgent: 'water',
  });
  assert.equal(metalFire.fireClass, 'D');
  assert.equal(metalFire.proposedAgentSafe, false);
  assert.ok(metalFire.warnings.some((w) => w.agent === 'water' && w.severity === 'critical'));

  const expl = computeCombustionAndExplosion(FUEL_PRESETS.methane, {
    massGrams: 16.04,
    chamberVolumeLiters: 200,
  });
  assert.ok((expl.heatReleasedKJ.value ?? 0) > 880);
  assert.ok((expl.overpressureBar.value ?? 0) > 0);
});

test('Domain 2: Fertilizers Nutrition, NPK Blend & Incompatibility Check', () => {
  const nut = computeFertilizerNutrition(FERTILIZER_PRESETS.urea);
  assert.equal(nut.nPct.value, 46);

  const blend = formulateNpkBlend({
    nitrogenSource: FERTILIZER_PRESETS.urea,
    phosphorusSource: FERTILIZER_PRESETS['superphosphate-double'],
    potassiumSource: FERTILIZER_PRESETS['potassium-chloride'],
    targetN_Kg: 16,
    targetP2O5_Kg: 16,
    targetK2O_Kg: 8,
    totalBatchKg: 100,
  });
  assert.equal(blend.feasible, true);
  assert.ok(blend.fillerMassKg > 0);

  const compat = checkFertilizerCompatibility([
    FERTILIZER_PRESETS['ammonium-sulfate'],
    FERTILIZER_PRESETS['hydrated-lime'],
  ]);
  assert.equal(compat.compatible, false);
  assert.ok(compat.issues.length >= 1);

  const plan = computeCropFertilizerPlan({
    cropName: 'Lúa nước',
    areaHectares: 2.5,
    targetN_KgPerHa: 100,
    targetP2O5_KgPerHa: 60,
    targetK2O_KgPerHa: 60,
    fertilizers: [
      FERTILIZER_PRESETS.urea,
      FERTILIZER_PRESETS['superphosphate-single'],
      FERTILIZER_PRESETS['potassium-chloride'],
    ],
  });
  assert.equal(plan.totalN_Kg.value, 250);
});

test('Domain 3: Petroleum Distillation, Cracking/Reforming/HDS & Octane/CO2', () => {
  const crude = createCrudeOilFeed('bach_ho', {
    name: 'Dầu thô Bạch Hổ',
    apiGravity: 38.6,
    sulfurPct: 0.04,
    massTonnes: 1000,
  });
  const dist = simulateFractionalDistillation(crude);
  assert.equal(dist.fractions.length, 7);
  assert.equal(dist.crudeGrade, 'light');
  assert.equal(dist.sulfurClass, 'sweet');

  const fcc = computeRefiningProcess('catalytic-cracking', {
    feedMassTonnes: 500,
    initialOctane: 65,
  });
  assert.ok((fcc.resultingOctane.value ?? 0) > 85);

  const e5 = computeOctaneAndBiofuel([
    { name: 'RON92', volumePct: 95 },
    { name: 'Ethanol', volumePct: 5 },
  ]);
  assert.equal(e5.isBiofuel, true);
  assert.ok((e5.researchOctaneNumber.value ?? 0) > 92);
});

test('Domain 4: Organic Cleavage Stability & Mechanisms', () => {
  const stab = analyzeBondCleavageAndStability([
    { label: 'Methyl', formula: 'CH3+', intermediateType: 'carbocation', degree: 'methyl', alphaHydrogens: 0 },
    { label: 'Tertiary', formula: '(CH3)3C+', intermediateType: 'carbocation', degree: 'tertiary', alphaHydrogens: 9 },
    { label: 'Secondary', formula: '(CH3)2CH+', intermediateType: 'carbocation', degree: 'secondary', alphaHydrogens: 6 },
  ]);
  assert.equal(stab.rankedSpecies[0]?.formula, '(CH3)3C+');

  const sub = createOrganicSubstrate('propene', {
    name: 'Propene',
    formula: 'CH3-CH=CH2',
    degree: 'secondary',
    functionalGroup: 'alkene',
  });
  const mech = simulateOrganicMechanism('A_E', { substrate: sub, reagent: 'HBr' });
  assert.equal(mech.steps.length, 2);
  assert.match(mech.selectivityRule, /Markovnikov/);
});

test('Domain 5: Coordination Chemistry VB, CFT & EDTA Equilibrium', () => {
  const feCn = createCoordinationComplex('fe_cn_6', {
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
  const vb = analyzeComplexVB(feCn);
  assert.equal(vb.hybridization, 'd2sp3');
  assert.equal(vb.magnetism, 'diamagnetic');
  assert.equal(vb.unpairedElectrons, 0);

  const cft = analyzeComplexCFT(feCn);
  assert.equal(cft.spinState, 'low-spin');
  assert.equal(cft.lowerOrbitalsElectrons, 6);
  assert.equal(cft.upperOrbitalsElectrons, 0);

  const eq = computeComplexEquilibrium({
    metalName: 'Ca2+',
    ligandName: 'EDTA4-',
    metalConcentrationM: 0.01,
    ligandConcentrationM: 0.015,
    stoichiometryN: 1,
    logBeta: 10.69,
    isChelate: true,
    analyteVolumeMl: 25,
  });
  assert.ok((eq.formationPct.value ?? 0) > 99.9);
});

test('Domain 6: Cheminformatics (BigRat Equation Balancer, Mass, SMILES) & Titration', () => {
  const bal = balanceChemicalEquation('KMnO4 + FeSO4 + H2SO4 -> Fe2(SO4)3 + MnSO4 + K2SO4 + H2O');
  assert.equal(
    bal.balanced,
    '2KMnO4 + 10FeSO4 + 8H2SO4 → 5Fe2(SO4)3 + 2MnSO4 + K2SO4 + 8H2O'
  );

  const mass = computeMolecularMass('CH3COOC2H5');
  assert.ok(Math.abs((mass.averageMass.value ?? 0) - 88.106) < 0.05);

  const benzene = analyzeMolecularGraph('c1ccccc1');
  assert.equal(benzene.molecularFormula, 'C6H6');
  assert.equal(benzene.ringCount, 1);
  assert.equal(benzene.degreeOfUnsaturation, 4);
  assert.equal(benzene.wienerIndex, 27);

  const titExp = createTitrationExperiment('hcl_naoh', {
    kindType: 'strong-acid-strong-base',
    analyteName: 'HCl',
    titrantName: 'NaOH',
    analyteVolumeMl: 25,
    analyteConcentrationM: 0.1,
    titrantConcentrationM: 0.1,
    trialsMl: [24.95, 25.05, 25.0],
  });
  const tit = computeTitrationCurve(titExp);
  assert.equal(tit.equivalenceVolumeMl.value, 25);
  assert.equal(tit.equivalenceYValue.value, 7);

  const lab = analyzeLabExperiment({ kind: 'ester-synthesis', acidMol: 1, alcoholMol: 1, equilibriumK: 4 });
  assert.ok(Math.abs((lab.primaryMetric.value ?? 0) - 66.67) < 0.1);
});

test('SceneIR builders, SvgDriver, CanvasDriver, hitTestScene & getSceneLatexLabels', () => {
  const tri = analyzeFireTriangle({
    fuel: FUEL_PRESETS.methane,
    fuelConcentrationPct: 9.5,
    oxygenPct: 21,
    ambientTempC: 25,
    hasSpark: true,
  });
  const fireScene = buildFireTriangleScene(tri, { theme: 'sgk-vietnam' });
  const svg = renderSvg(fireScene);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.includes('data-layer="fire-triangle"'));
  assert.ok(!svg.includes('<script'));
  assert.ok(getSceneLatexLabels(fireScene).length > 0);
  assert.ok(hitTestScene(fireScene, 185, 76, 25).length > 0);

  const svgDriver = new SvgDriver();
  assert.ok(svgDriver.renderToString(buildEsterApparatusScene()).includes('liebig-condenser'));

  // Test all other SceneIR builders
  const distScene = buildDistillationColumnScene(
    simulateFractionalDistillation(
      createCrudeOilFeed('test_crude', { name: 'Crude', apiGravity: 35, sulfurPct: 0.3, massTonnes: 100 })
    )
  );
  assert.ok(renderSvg(distScene).includes('data-layer="trays"'));

  const mechScene = buildMechanismScene(
    simulateOrganicMechanism('S_N2', {
      substrate: createOrganicSubstrate('ch3br', {
        name: 'Bromomethane',
        formula: 'CH3Br',
        degree: 'methyl',
        functionalGroup: 'haloalkane',
      }),
      reagent: 'HO-',
    })
  );
  assert.ok(renderSvg(mechScene).includes('data-layer="curved-arrows"'));

  const cftScene = buildCrystalFieldScene(
    analyzeComplexCFT(
      createCoordinationComplex('ti_h2o', {
        formula: '[Ti(H2O)6]3+',
        centralMetal: 'Ti',
        oxidationState: 3,
        dElectrons: 1,
        ligand: 'H2O',
        ligandFieldStrength: 'moderate',
        coordinationNumber: 6,
        deltaSplittingCm1: 20300,
      })
    )
  );
  assert.ok(renderSvg(cftScene).includes('data-layer="splitting-gap"'));

  const titScene = buildTitrationLabScene(
    computeTitrationCurve(
      createTitrationExperiment('t1', {
        kindType: 'weak-acid-strong-base',
        analyteName: 'CH3COOH',
        titrantName: 'NaOH',
        analyteVolumeMl: 25,
        analyteConcentrationM: 0.1,
        titrantConcentrationM: 0.1,
        pKa: 4.76,
      })
    )
  );
  assert.ok(renderSvg(titScene).includes('data-layer="titration-apparatus"'));

  // Verify CanvasDriver executes cleanly against a mock 2D context
  let drawCalls = 0;
  const mockCtx: Canvas2DContextLike = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    save() {},
    restore() {},
    scale() {},
    translate() {},
    rotate() {},
    clearRect() { drawCalls += 1; },
    fillRect() { drawCalls += 1; },
    strokeRect() { drawCalls += 1; },
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    ellipse() {},
    setLineDash() {},
    fill() { drawCalls += 1; },
    stroke() { drawCalls += 1; },
    fillText() { drawCalls += 1; },
  };
  const canvasDriver = new CanvasDriver();
  canvasDriver.render(fireScene, mockCtx);
  renderCanvas(cftScene, mockCtx);
  assert.ok(drawCalls > 40);

  // Verify createSceneBuilder with world viewport
  const customScene = createSceneBuilder({ width: 520, height: 300, theme: 'cinema-dark', grid: true, showAxes: true })
    .setViewport({ x: [0, 10], y: [0, 100] })
    .addPolyline({ id: 'p1', points: [[0, 10], [5, 60], [10, 95]] })
    .addText({ id: 't1', at: [5, 70], text: 'Demo', latex: 'y=f(x)' })
    .build();
  assert.equal(customScene.themeId, 'cinema-dark');
});

test('Standardized 10 ./themes APIs and renderSvg theme override', () => {
  const base = getTheme('sgk-vietnam');
  const custom = defineTheme('custom-app-test', {
    ...base,
    slots: { ...base.slots, primary: '#B91C1C' },
  });
  assert.equal(getTheme('custom-app-test').slots.primary, '#B91C1C');
  assert.equal(custom.id, 'custom-app-test');
  assert.equal(withTheme('blueprint-cad', (active) => active.id), 'blueprint-cad');
  assert.equal(resolveTheme('blueprint-cad').id, 'blueprint-cad');
  assert.equal(resolveContrastSafeColor('#DDDDDD', '#111111', '#FFFFFF', 4.5), '#111111');
  assert.ok(relativeLuminance('#FFFFFF') > 0.9);
  assert.equal(toThemeCssVars('sgk-vietnam')['--fc-canvas'], base.slots.canvas);

  const scene = createSceneBuilder({ width: 520, height: 300, theme: 'sgk-vietnam' })
    .setViewport({ x: [0, 10], y: [0, 100] })
    .addPolyline({ id: 'p_theme', points: [[0, 10], [10, 90]] })
    .build();
  const svg = renderSvg(scene, { themeId: 'blueprint-cad' });
  assert.ok(svg.includes(THEMES['blueprint-cad'].slots.canvas));
});
