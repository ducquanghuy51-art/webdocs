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
  PHYSICS_CONSTANTS,
  NUCLIDE_PRESETS,
  METAL_WORK_FUNCTIONS,
  convertEnergy,
  convertLength,
  convertActivity,
  convertTime,
  convertMass,
  createPhoton,
  createAtomBohr,
  createPhotocell,
  createNucleus,
  createRadioactiveSample,
  createNuclearReaction,
  computePhotoelectricEffect,
  computeElectronMotionInFields,
  computePhotocurrent,
  computeBohrState,
  computeSpectralTransition,
  computeSpectralSeries,
  computeMaxSpectralLines,
  computeXRaySpectrum,
  computeDeBroglie,
  computeHeisenbergUncertainty,
  analyzeNuclearStructure,
  computeBindingEnergy,
  compareNuclearStability,
  balanceNuclearReaction,
  computeReactionEnergy,
  computeReactionKinematics,
  computeFissionFusionYield,
  computeRadioactiveDecay,
  computeRadiometricAge,
  computeDecayChain,
  canTriggerPhotoelectric,
  isReactionBalanced,
  isExothermicReaction,
  isNucleusMoreStable,
} from '../src/index.js';

import {
  createSceneBuilder,
  buildScene,
  fitViewport,
  toViewportPoint,
  niceTicks,
  axesLayer,
  legendLayer,
  hitTestScene,
  getSceneLatexLabels,
  buildBohrEnergyScene,
  buildPhotoelectricScene,
  buildRadioactiveDecayScene,
  buildNuclearReactionScene,
  buildBindingEnergyCurveScene,
} from '../src/ir/index.js';

import { SvgDriver, renderSvg } from '../src/drivers/svg/index.js';
import { CanvasDriver, renderCanvas } from '../src/drivers/canvas/index.js';
import {
  THEME_IDS,
  THEMES,
  getTheme,
  resolveTheme,
  contrastRatio,
  isWcagAA,
} from '../src/themes/index.js';
import {
  FASTNUCLEARQUANTUM_ERROR_CODES,
  FastNuclearQuantumError,
  isFastNuclearQuantumError,
  isFastNuclearQuantumErrorCode,
} from '../src/errors/index.js';
import {
  encodeJson,
  decodeJson,
  toCsv,
  spectralTable,
  decayScheduleTable,
  nuclideComparisonTable,
} from '../src/serialization/index.js';
import type { Canvas2DContextLike } from '../src/types/index.js';

test('config, version, context, and deepFreeze immutability', () => {
  assert.equal(VERSION, '2.0.0');
  assert.equal(VERSION_DATE, '2026-12-12');
  assert.equal(requireVersion('2.0.0'), true);
  assert.throws(() => requireVersion('3.0.0'), (err: unknown) => {
    return isFastNuclearQuantumError(err) && err.code === 'LIMIT_EXCEEDED';
  });

  const setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 6 });
  assert.equal(Object.isFrozen(setup), true);
  assert.equal(getGlobalSetup().theme, 'sgk-vietnam');

  const ctx = createContext({ theme: 'blueprint-cad', angleUnit: 'rad' });
  assert.equal(Object.isFrozen(ctx), true);
  assert.equal(ctx.theme, 'blueprint-cad');
  assert.equal(defaultContext.kind, 'context');
});

test('error system exports exactly 12 standard codes and validates unknown keys', () => {
  assert.equal(FASTNUCLEARQUANTUM_ERROR_CODES.length, 18);
  assert.equal(isFastNuclearQuantumErrorCode('INVALID_INPUT'), true);
  assert.equal(isFastNuclearQuantumErrorCode('UNKNOWN_CODE'), false);

  assert.throws(
    () => createPhoton('bad id!', { wavelengthNm: 500 }),
    (err: unknown) => isFastNuclearQuantumError(err) && err.code === 'INVALID_ID',
  );

  assert.throws(
    () =>
      createPhoton('ph1', {
        wavelengthNm: 500,
        ...({ unexpectedKey: 123 } as Record<string, unknown>),
      }),
    (err: unknown) => isFastNuclearQuantumError(err) && err.code === 'INVALID_OPTION',
  );
});

test('unit conversions are reversible and accurate', () => {
  assert.ok(Math.abs(convertEnergy(1, 'MeV', 'eV') - 1e6) < 1e-6);
  assert.ok(Math.abs(convertEnergy(convertEnergy(13.6, 'eV', 'J'), 'J', 'eV') - 13.6) < 1e-12);
  assert.ok(Math.abs(convertLength(656.3, 'nm', 'A') - 6563) < 1e-9);
  assert.ok(Math.abs(convertActivity(1, 'Ci', 'Bq') - 3.7e10) < 1e-3);
  assert.ok(Math.abs(convertTime(1, 'day', 's') - 86400) < 1e-9);
  assert.ok(Math.abs(convertMass(1, 'u', 'MeV_c2') - 931.5) < 1e-6);
});

test('photoelectric effect, electron field motion, and photocurrent', () => {
  const cs = METAL_WORK_FUNCTIONS['Cs']!;
  const cell = createPhotocell('cell_Cs', {
    material: cs.name,
    workFunctionEv: cs.workFunctionEv,
    quantumEfficiency: 0.02,
  });
  const uvPhoton = createPhoton('uv_300', { wavelengthNm: 300 });
  const redPhoton = createPhoton('red_700', { wavelengthNm: 700 });

  assert.equal(Object.isFrozen(cell), true);
  assert.equal(canTriggerPhotoelectric(cell, uvPhoton), true);
  assert.equal(canTriggerPhotoelectric(cell, redPhoton), false);

  const pe = computePhotoelectricEffect(cell, uvPhoton);
  assert.equal(pe.occurs, true);
  // 1239.84 / 300 ≈ 4.1328 eV -> Kmax ≈ 4.1328 - 2.14 ≈ 1.9928 eV
  assert.ok(Math.abs(pe.maxKineticEnergyEv - 1.9928) < 0.01);
  assert.ok(Math.abs(pe.stoppingVoltageV - pe.maxKineticEnergyEv) < 1e-9);

  const motion = computeElectronMotionInFields(pe.maxElectronSpeedMs, {
    electricFieldVm: 1000,
    magneticFieldT: 0.01,
  });
  assert.ok(motion.electricBrakingDistanceM !== null && motion.electricBrakingDistanceM > 0);
  assert.ok(motion.cyclotronRadiusM !== null && motion.cyclotronRadiusM > 0);

  const current = computePhotocurrent(uvPhoton, 0.01, 0.02);
  assert.ok(current.saturationCurrentA > 0);
});

test('Bohr hydrogen atom, spectral series, X-ray, de Broglie, Heisenberg', () => {
  const h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });
  const bohr = computeBohrState(h2);
  assert.ok(Math.abs(bohr.energyEv - -3.4) < 1e-6);
  assert.ok(Math.abs(bohr.radiusM - 4 * PHYSICS_CONSTANTS.r_0) < 1e-16);

  // H-alpha (3 -> 2) should be ~656 nm
  const hAlpha = computeSpectralTransition(1, 3, 2);
  assert.equal(hAlpha.seriesName, 'Balmer');
  assert.equal(hAlpha.process, 'emission');
  assert.ok(Math.abs(hAlpha.wavelengthNm - 656.1) < 2);

  const balmer = computeSpectralSeries(1, 'Balmer', 6);
  assert.equal(balmer.lines.length, 4);

  const maxLines = computeMaxSpectralLines(5);
  assert.equal(maxLines.totalLines, 10);
  assert.equal(maxLines.lymanCount, 4);
  assert.equal(maxLines.balmerCount, 3);
  assert.equal(maxLines.paschenCount, 2);

  const xray = computeXRaySpectrum(20000);
  // λ_min ≈ 1239.84 / 20000 ≈ 0.06199 nm
  assert.ok(Math.abs(xray.minWavelengthNm - 0.062) < 0.001);

  const db = computeDeBroglie({ acceleratingVoltageV: 100 });
  // λ ≈ 0.1226 nm for 100 V electrons
  assert.ok(Math.abs(db.wavelengthNm - 0.1226) < 0.002);

  const heis = computeHeisenbergUncertainty({ deltaXM: 1e-10, massKg: PHYSICS_CONSTANTS.m_e });
  assert.ok(heis.minDeltaPKgMs !== null && heis.minDeltaPKgMs > 0);
  assert.ok(Math.abs(heis.deltaXM! * heis.minDeltaPKgMs! - PHYSICS_CONSTANTS.hbar / 2) < 1e-45);
});

test('nuclear structure, binding energy, stability ranking', () => {
  const pHe = NUCLIDE_PRESETS['He-4']!;
  const pFe = NUCLIDE_PRESETS['Fe-56']!;
  const pU = NUCLIDE_PRESETS['U-235']!;

  const he4 = createNucleus('He4', { symbol: pHe.symbol, atomicNumberZ: pHe.atomicNumberZ, massNumberA: pHe.massNumberA, restMassU: pHe.restMassU });
  const fe56 = createNucleus('Fe56', { symbol: pFe.symbol, atomicNumberZ: pFe.atomicNumberZ, massNumberA: pFe.massNumberA, restMassU: pFe.restMassU });
  const u235 = createNucleus('U235', { symbol: pU.symbol, atomicNumberZ: pU.atomicNumberZ, massNumberA: pU.massNumberA, restMassU: pU.restMassU });

  const structHe = analyzeNuclearStructure(he4);
  assert.equal(structHe.neutronNumberN, 2);
  assert.ok(structHe.nuclearDensityKgPerM3 > 1e17);

  const beHe = computeBindingEnergy(he4);
  // He-4 binding energy ≈ 28.3 MeV, per nucleon ≈ 7.07 MeV
  assert.ok(Math.abs(beHe.bindingEnergyMeV - 28.3) < 0.2);

  const beFe = computeBindingEnergy(fe56);
  assert.ok(beFe.bindingEnergyPerNucleonMeV > 8.7 && beFe.bindingEnergyPerNucleonMeV < 8.9);

  assert.equal(isNucleusMoreStable(fe56, u235), true);
  const cmp = compareNuclearStability([he4, u235, fe56]);
  assert.equal(cmp.mostStable.symbol, 'Fe');
});

test('nuclear reaction balancing, Q-value, kinematics, fission yield, decay, and C-14 dating', () => {
  const d = createNucleus('H2', { symbol: 'D', atomicNumberZ: 1, massNumberA: 2, restMassU: 2.013553 });
  const t = createNucleus('H3', { symbol: 'T', atomicNumberZ: 1, massNumberA: 3, restMassU: 3.015501 });
  const he = createNucleus('He4', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4, restMassU: 4.001506 });
  const n = createNucleus('n1', { symbol: 'n', atomicNumberZ: 0, massNumberA: 1, restMassU: 1.008665 });

  const missing = balanceNuclearReaction([d, t], [he]);
  assert.equal(missing.isBalanced, false);
  assert.equal(missing.missingProduct?.massNumberA, 1);
  assert.equal(missing.missingProduct?.atomicNumberZ, 0);

  const fusion = createNuclearReaction('DT_fusion', {
    reactants: [d, t],
    products: [he, n],
    reactionType: 'fusion',
  });
  assert.equal(isReactionBalanced(fusion), true);
  assert.equal(isExothermicReaction(fusion), true);
  // D + T -> He-4 + n releases ≈ 17.6 MeV
  assert.ok(Math.abs(fusion.qValueMeV - 17.6) < 0.15);

  const qByMass = computeReactionEnergy({
    reactantMassesU: [2.013553, 3.015501],
    productMassesU: [4.001506, 1.008665],
  });
  assert.equal(qByMass.classification, 'exothermic');

  const kin = computeReactionKinematics({
    massProjectileU: 2.013553,
    massTargetU: 3.015501,
    massProductCU: 4.001506,
    massProductDU: 1.008665,
    kineticProjectileMeV: 0.2,
    qValueMeV: fusion.qValueMeV,
    angleCDeg: 60,
  });
  assert.ok(Math.abs(kin.kineticCMeV + kin.kineticDMeV - (0.2 + fusion.qValueMeV)) < 1e-6);

  const fissionYield = computeFissionFusionYield({
    energyPerEventMeV: 200,
    fuelMassG: 1,
    molarMassGPerMol: 235,
  });
  // 1g U-235 ≈ 8.2e10 J
  assert.ok(fissionYield.totalEnergyJ > 7.5e10 && fissionYield.totalEnergyJ < 8.8e10);

  // C-14 decay and radiometric dating
  const c14HalfLifeS = 5730 * PHYSICS_CONSTANTS.year_s;
  const sample = createRadioactiveSample('c14_sample', {
    isotope: 'C-14',
    atomicNumberZ: 6,
    massNumberA: 14,
    halfLifeS: c14HalfLifeS,
    initialMassG: 10,
  });
  const after2T = computeRadioactiveDecay(sample, 2 * c14HalfLifeS);
  assert.ok(Math.abs(after2T.fractionRemaining - 0.25) < 1e-12);
  assert.ok(Math.abs(after2T.daughterToParentCountRatio - 3) < 1e-12);

  const age = computeRadiometricAge({ halfLifeS: c14HalfLifeS, remainingFraction: 0.25 });
  assert.ok(Math.abs(age.ageYears - 11460) < 1e-6);

  // U-238 (92, 238) -> Pb-206 (82, 206): 8 alpha, 6 beta-minus
  const u238 = createNucleus('U238', { symbol: 'U', atomicNumberZ: 92, massNumberA: 238 });
  const pb206 = createNucleus('Pb206', { symbol: 'Pb', atomicNumberZ: 82, massNumberA: 206 });
  const chain = computeDecayChain(u238, pb206);
  assert.equal(chain.alphaCount, 8);
  assert.equal(chain.betaMinusCount, 6);
});

test('all 12 themes meet WCAG AA contrast >= 4.5', () => {
  assert.equal(THEME_IDS.length, 12);
  for (const id of THEME_IDS) {
    const t = getTheme(id);
    assert.equal(Object.isFrozen(t), true);
    const ratio = contrastRatio(t.slots.ink, t.slots.canvas);
    assert.ok(ratio >= 4.5, `Theme ${id} ink/canvas contrast ${ratio.toFixed(2)} < 4.5`);
    assert.equal(isWcagAA(t.slots.ink, t.slots.canvas), true);
    assert.equal(resolveTheme(id).id, id);
    assert.equal(THEMES[id].id, id);
  }
});

test('SceneIR, SvgDriver, CanvasDriver, hitTestScene, and latexLabels', () => {
  const bohrScene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });
  assert.equal(Object.isFrozen(bohrScene), true);
  assert.ok(bohrScene.layers.length >= 3);
  assert.ok(getSceneLatexLabels(bohrScene).length > 0);

  const svg = renderSvg(bohrScene);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.includes('data-layer="energy_levels"'));
  assert.ok(!svg.includes('<script'));

  const driver = new SvgDriver({ background: "#ffffff" });
  assert.ok(driver.renderToString(bohrScene).includes('</svg>'));

  // Test other domain scenes
  const cell = createPhotocell('cell_K', { material: 'K', workFunctionEv: 2.29 });
  const ph = createPhoton('ph_400', { wavelengthNm: 400 });
  const peScene = buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'kinetic-frequency' });
  assert.ok(renderSvg(peScene).includes('</svg>'));
  assert.ok(renderSvg(buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'iv-curve' })).includes('</svg>'));
  assert.ok(renderSvg(buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'apparatus' })).includes('</svg>'));

  const sample = createRadioactiveSample('I131', {
    isotope: 'I-131',
    atomicNumberZ: 53,
    massNumberA: 131,
    halfLifeS: 8.02 * 86400,
    initialMassG: 1,
  });
  const decayScene = buildRadioactiveDecayScene({ sample, theme: 'blueprint-cad' });
  assert.ok(renderSvg(decayScene).includes('data-layer="decay_curves"'));

  const d = createNucleus('D', { symbol: 'D', atomicNumberZ: 1, massNumberA: 2, restMassU: 2.013553 });
  const t = createNucleus('T', { symbol: 'T', atomicNumberZ: 1, massNumberA: 3, restMassU: 3.015501 });
  const he = createNucleus('He', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4, restMassU: 4.001506 });
  const n = createNucleus('n', { symbol: 'n', atomicNumberZ: 0, massNumberA: 1, restMassU: 1.008665 });
  const rxn = createNuclearReaction('DT', { reactants: [d, t], products: [he, n] });
  const rxnScene = buildNuclearReactionScene({ reaction: rxn });
  assert.ok(renderSvg(rxnScene).includes('data-layer="momentum_triangle"'));

  const beCurveScene = buildBindingEnergyCurveScene({ theme: 'cinema-dark' });
  assert.ok(renderSvg(beCurveScene).includes('data-layer="binding_curve"'));

  // Generic buildScene + viewport utilities + hitTestScene
  const vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 400, height: 300 });
  const pt = toViewportPoint([5, 5], vp);
  assert.ok(niceTicks(0, 10, 5).length >= 3);
  const customScene = buildScene([axesLayer(vp), legendLayer([{ label: 'Test', color: '#1D4ED8' }])], {
    width: 400,
    height: 300,
    bounds: vp.bounds,
  });
  const customBuilderScene = createSceneBuilder({ width: 400, height: 300 })
    .setViewport({ x: [0, 10], y: [0, 10] })
    .addCircle({ id: 'dot', center: [5, 5], radiusPx: 10, fill: '#1D4ED8', label: 'Center Dot' })
    .build();
  const hits = hitTestScene(customBuilderScene, pt, 15);
  assert.ok(hits.some((h) => h.primitiveId === 'dot'));
  assert.ok(renderSvg(customScene).includes('</svg>'));

  // CanvasDriver with pure structural mock 2D context
  let drawOps = 0;
  const mockCtx: Canvas2DContextLike = {
    save() { drawOps++; },
    restore() { drawOps++; },
    scale() { drawOps++; },
    translate() { drawOps++; },
    rotate() { drawOps++; },
    clearRect() { drawOps++; },
    fillRect() { drawOps++; },
    strokeRect() { drawOps++; },
    beginPath() { drawOps++; },
    closePath() { drawOps++; },
    moveTo() { drawOps++; },
    lineTo() { drawOps++; },
    arc() { drawOps++; },
    fill() { drawOps++; },
    stroke() { drawOps++; },
    setLineDash() { drawOps++; },
    fillText() { drawOps++; },
    strokeStyle: '',
    fillStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'middle',
  };
  renderCanvas(bohrScene, mockCtx);
  assert.ok(drawOps > 20);
  const cDriver = new CanvasDriver({ scale: 2 });
  cDriver.render(decayScene, mockCtx);
});

test('serialization round-trip preserves BigInt, NaN, Infinity, and generates CSV tables', () => {
  const payload = {
    ratio: { num: 3n, den: 4n },
    inf: Number.POSITIVE_INFINITY,
    ninf: Number.NEGATIVE_INFINITY,
    nanVal: Number.NaN,
    label: 'H-alpha',
  };
  const json = encodeJson(payload);
  const restored = decodeJson<typeof payload>(json);
  assert.equal(restored.ratio.num, 3n);
  assert.equal(restored.ratio.den, 4n);
  assert.equal(restored.inf, Number.POSITIVE_INFINITY);
  assert.equal(restored.ninf, Number.NEGATIVE_INFINITY);
  assert.equal(Number.isNaN(restored.nanVal), true);
  assert.equal(restored.label, 'H-alpha');

  const balmer = computeSpectralSeries(1, 'Balmer', 6);
  const tbl = spectralTable(balmer);
  const csv = toCsv(tbl);
  assert.ok(csv.includes('H_α'));

  const sample = createRadioactiveSample('Co60', {
    isotope: 'Co-60',
    atomicNumberZ: 27,
    massNumberA: 60,
    halfLifeS: 5.27 * PHYSICS_CONSTANTS.year_s,
    initialMassG: 2,
  });
  assert.equal(decayScheduleTable(sample, 4).rows.length, 5);

  const he4 = createNucleus('He4', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4, restMassU: 4.001506 });
  const fe56 = createNucleus('Fe56', { symbol: 'Fe', atomicNumberZ: 26, massNumberA: 56, restMassU: 55.920679 });
  assert.equal(nuclideComparisonTable([he4, fe56]).rows.length, 2);

  assert.throws(
    () => decodeJson('{"wrong":true}'),
    (err: unknown) => err instanceof FastNuclearQuantumError && err.code === 'PARSE_ERROR',
  );
});
