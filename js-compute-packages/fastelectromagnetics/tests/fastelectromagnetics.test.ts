import assert from 'node:assert/strict';
import test from 'node:test';
import {
  analyzeEmWave,
  classifyEmSpectrum,
  combineCapacitors,
  combineSources,
  computeAcGenerator,
  computeAmpereForce,
  computeCoulombForce,
  computeElectricField,
  computeElectricPotential,
  computeFaradayElectrolysis,
  computeInducedEmf,
  computeLorentzForce,
  computeMagneticFlux,
  computeMagneticTorque,
  computeParallelPlateCapacitor,
  computeParallelWiresForce,
  computeSelfInductance,
  computeWireMagneticField,
  configureGlobal,
  convertUnit,
  createAcGenerator,
  createCapacitor,
  createChargedParticle,
  createCoilLoop,
  createContext,
  createCurrentWire,
  createElectricDipole,
  createEmWave,
  createLcOscillator,
  createMagneticField,
  createPointCharge,
  createResistor,
  createRlcCircuit,
  createTransformer,
  createVoltageSource,
  defaultContext,
  findZeroElectricField,
  getGlobalSetup,
  isRlcResonant,
  isWheatstoneBalanced,
  PHYSICAL_CONSTANTS,
  requireVersion,
  simulateParticleInElectricField,
  solveCapacitorRedistribution,
  solveChargeEquilibrium,
  solveChargedPendulum,
  solveCircuitBranch,
  solveDcNetwork,
  solveLcOscillator,
  solveOhmsLawClosedCircuit,
  solvePowerTransmission,
  solveRlcSeries,
  solveSlidingRodOnRails,
  solveTransformer,
  solveVelocitySelector,
  superposeMagneticFields,
  VERSION,
  VERSION_DATE,
} from '../src/index.js';
import {
  axesLayer,
  buildCircuitSchematicScene,
  buildElectricFieldScene,
  buildEmWaveScene,
  buildLorentzOrbitScene,
  buildRlcFresnelScene,
  buildScene,
  buildWaveformPlotScene,
  createSceneBuilder,
  fitViewport,
  getSceneLatexLabels,
  hitTestScene,
  legendLayer,
  niceTicks,
  toViewportPoint,
} from '../src/ir/index.js';
import { toInternalViewport } from '../src/internal/scene-ir.js';
import { renderSvg, SvgDriver } from '../src/drivers/svg/index.js';
import { CanvasDriver, renderCanvas } from '../src/drivers/canvas/index.js';
import {
  contrastRatio,
  getTheme,
  isWcagAaCompliant,
  listThemes,
  resolveTheme,
  THEME_IDS,
  THEMES,
} from '../src/themes/index.js';
import {
  FASTELECTROMAGNETICS_ERROR_CODES,
  FastElectromagneticsError,
  isFastElectromagneticsError,
  isFastElectromagneticsErrorCode,
} from '../src/errors/index.js';
import { decodeJson, decodeJsonEnvelope, encodeJson, toCsv, toTable } from '../src/serialization/index.js';
import type { Canvas2DContextLike } from '../src/types/index.js';

function approx(actual: number, expected: number, relTol = 1e-4): void {
  const diff = Math.abs(actual - expected);
  const bound = Math.max(1e-9, Math.abs(expected) * relTol);
  assert.ok(diff <= bound, `Expected ${actual} ≈ ${expected} (diff ${diff} > ${bound})`);
}

test('core config, version, context, constants & unit conversions', () => {
  assert.equal(VERSION, '2.0.0');
  assert.equal(VERSION_DATE, '2026-12-12');
  assert.equal(requireVersion('2.0.0'), true);
  assert.throws(() => requireVersion('3.0.0'), (err) => isFastElectromagneticsError(err) && err.code === 'INVALID_OPTION');

  const setup = configureGlobal({ locale: 'vi', precision: 5 });
  assert.equal(setup.precision, 5);
  assert.equal(getGlobalSetup().locale, 'vi');
  assert.ok(Object.isFrozen(defaultContext));

  const ctx = createContext({ mediumPermittivity: 2.5, theme: 'blueprint-cad' });
  assert.equal(ctx.mediumPermittivity, 2.5);
  assert.equal(ctx.theme, 'blueprint-cad');
  assert.ok(Object.isFrozen(ctx));

  approx(PHYSICAL_CONSTANTS.k, 8.9875517923e9, 1e-9);
  approx(convertUnit(5, 'uC', 'C').value, 5e-6, 1e-12);
  approx(convertUnit(250, 'mT', 'G').value, 2500, 1e-9);
  approx(convertUnit(100, 'MHz', 'Hz').value, 1e8, 1e-12);
  assert.throws(() => convertUnit(1, 'C', 'T'), (err) => isFastElectromagneticsError(err) && err.code === 'INVALID_INPUT');
});

test('12 error codes & fail-fast input validation', () => {
  assert.equal(FASTELECTROMAGNETICS_ERROR_CODES.length, 18);
  for (const code of FASTELECTROMAGNETICS_ERROR_CODES) {
    assert.equal(isFastElectromagneticsErrorCode(code), true);
  }
  const err = new FastElectromagneticsError('INVALID_ID', 'testOp', 'bad id', { field: 'id' });
  assert.equal(isFastElectromagneticsError(err), true);
  assert.equal(err.message, '[INVALID_ID] testOp: bad id');
  assert.ok(Object.isFrozen(err.details));

  assert.throws(() => createPointCharge('1bad', 1e-6, [0, 0]), (e) => isFastElectromagneticsError(e) && e.code === 'INVALID_ID');
  assert.throws(() => createResistor('R1', -5), (e) => isFastElectromagneticsError(e) && e.code === 'INVALID_INPUT');
});

test('all 12 themes meet WCAG AA >= 4.5 contrast ratio', () => {
  assert.equal(THEME_IDS.length, 12);
  assert.equal(listThemes().length, 12);
  assert.equal(listThemes('light').length, 7);
  assert.equal(listThemes('dark').length, 5);
  for (const id of THEME_IDS) {
    const theme = getTheme(id);
    assert.equal(resolveTheme(id).id, id);
    assert.ok(Object.isFrozen(THEMES[id]));
    const cr = contrastRatio(theme.slots.ink, theme.slots.canvas);
    assert.ok(cr >= 4.5, `Theme ${id} ink/canvas contrast ${cr} < 4.5`);
    assert.equal(isWcagAaCompliant(theme.slots.ink, theme.slots.canvas), true);
  }
});

test('electrostatics: Coulomb, equilibrium, pendulum, E-field, potential, particle & capacitors', () => {
  const q1 = createPointCharge('q1', 4e-6, [0, 0]);
  const q2 = createPointCharge('q2', 1e-6, [0.3, 0]);
  const dipole = createElectricDipole('dip1', { q: 2e-6, separation: 0.1 });
  assert.ok(Object.isFrozen(q1));
  approx(dipole.moment, 2e-7, 1e-9);

  const f12 = computeCoulombForce(q2, [q1]);
  approx(f12.magnitude, (PHYSICAL_CONSTANTS.k * 4e-6 * 1e-6) / 0.09, 1e-6);
  assert.equal(f12.components[0]?.interaction, 'repulsive');

  const eq = solveChargeEquilibrium(q1, q2);
  approx(eq.distanceFromFirst, 0.2, 1e-6);
  approx(eq.distanceFromSecond, 0.1, 1e-6);
  approx(eq.equilibriumCharge, -4e-6 / 9, 1e-6);

  const zeroE = findZeroElectricField(q1, q2);
  assert.equal(zeroE.exists, true);
  assert.ok((zeroE.residualFieldMagnitude ?? 1) < 1e-6);

  const pend = solveChargedPendulum({ mass: 0.01, charge: 1e-5, electricField: [9806.65, 0], length: 1 });
  approx(pend.equilibriumAngleDeg, 45, 1e-3);

  const work = computeElectricPotential({ charge: 2e-6, electricField: [1000, 0], pointM: [0, 0], pointN: [0.5, 0] });
  approx(work.voltageMN, 500, 1e-6);
  approx(work.work, 1e-3, 1e-6);

  const electron = createChargedParticle('e1', {
    mass: PHYSICAL_CONSTANTS.m_e,
    charge: -PHYSICAL_CONSTANTS.e,
    position: [0, 0, 0],
    velocity: [2e7, 0, 0],
  });
  const motion = simulateParticleInElectricField(electron, {
    electricField: [0, -1e4],
    plateLength: 0.05,
    plateSeparation: 0.04,
  });
  assert.equal(motion.hitPlate, false);
  assert.ok(motion.exitPosition[1] > 0);

  const pCap = computeParallelPlateCapacitor({ area: 0.02, distance: 0.001, permittivity: 2, voltage: 100 });
  approx(pCap.capacitance, (2 * PHYSICAL_CONSTANTS.epsilon0 * 0.02) / 0.001, 1e-9);
  approx(pCap.energy, 0.5 * pCap.capacitance * 10000, 1e-9);

  const c1 = createCapacitor('C1', { capacitance: 4e-6, voltage: 100 });
  const c2 = createCapacitor('C2', { capacitance: 6e-6, voltage: 50 });
  const c3 = createCapacitor('C3', { capacitance: 5e-6 });
  const combo = combineCapacitors(
    { topology: 'series', children: [{ topology: 'parallel', children: [c1, c2] }, c3] },
    30,
  );
  // (4 + 6) = 10 uF in series with 5 uF => 10/3 uF
  approx(combo.equivalentCapacitance, (10 / 3) * 1e-6, 1e-6);

  const redist = solveCapacitorRedistribution(c1, c2, 'same');
  // Q1 = 400 uC, Q2 = 300 uC => Qtotal = 700 uC, Ctotal = 10 uF => U' = 70 V
  approx(redist.finalVoltage, 70, 1e-6);
  assert.ok(redist.energyLoss > 0);
});

test('DC circuits: closed circuit, generalized branch, sources, Wheatstone nodal solver & electrolysis', () => {
  const src = createVoltageSource('E1', 12, 2);
  const closed = solveOhmsLawClosedCircuit(src, 4, { durationSeconds: 60 });
  approx(closed.current, 2, 1e-9);
  approx(closed.terminalVoltage, 8, 1e-9);
  approx(closed.maxExternalPower, 18, 1e-9);
  approx(closed.resistanceForMaxPower, 2, 1e-9);
  approx(closed.jouleHeat, 16 * 60, 1e-9);

  const receiver = createVoltageSource('M1', 3, 1, { isReceiver: true });
  const br = solveCircuitBranch({
    voltageAB: 9,
    resistances: [2],
    sources: [{ source: receiver, orientation: 'opposing' }],
  });
  approx(br.current, (9 - 3) / (2 + 1), 1e-9);

  const mixed = combineSources([src], 'mixed', { parallelBranches: 2, seriesPerBranch: 3 });
  approx(mixed.equivalentEmf, 36, 1e-9);
  approx(mixed.equivalentInternalResistance, 3, 1e-9);

  // Balanced Wheatstone bridge: R1=2, R2=4, R3=3, R4=6 => current through bridge R5 = 0
  assert.equal(isWheatstoneBalanced(2, 4, 3, 6), true);
  assert.equal(isWheatstoneBalanced(2, 4, 3, 5), false);
  const bridge = solveDcNetwork(
    [
      { id: 'Vs', fromNode: 'GND', toNode: 'A', resistance: 0.001, emf: 12 },
      { id: 'R1', fromNode: 'A', toNode: 'C', resistance: 2 },
      { id: 'R2', fromNode: 'A', toNode: 'D', resistance: 4 },
      { id: 'R3', fromNode: 'C', toNode: 'GND', resistance: 3 },
      { id: 'R4', fromNode: 'D', toNode: 'GND', resistance: 6 },
      { id: 'R5', fromNode: 'C', toNode: 'D', resistance: 10 },
    ],
    'GND',
  );
  const r5 = bridge.branchResults.find((b) => b.id === 'R5');
  assert.ok(r5 !== undefined);
  assert.ok(Math.abs(r5.current) < 1e-9, `Expected balanced bridge current ~0, got ${r5.current}`);

  const elec = computeFaradayElectrolysis({ atomicMass: 64, valence: 2, current: 2, durationSeconds: 965 });
  approx(elec.massGrams, (64 * 2 * 965) / (PHYSICAL_CONSTANTS.faraday * 2), 1e-4);
});

test('magnetostatics, Lorentz, velocity selector & electromagnetic induction', () => {
  const straight = createCurrentWire('W1', { geometry: 'straight', current: 10, position: [0, 0] });
  const bStraight = computeWireMagneticField(straight, [0.1, 0]);
  approx(bStraight.magnitude, 2e-5, 1e-9);

  const loop = createCurrentWire('W2', { geometry: 'circular-loop', current: 5, radius: 0.1, turns: 10 });
  const bLoop = computeWireMagneticField(loop);
  approx(bLoop.magnitude, 2 * Math.PI * 1e-7 * 10 * 5 / 0.1, 1e-9);

  const solenoid = createCurrentWire('W3', { geometry: 'solenoid', current: 2, turns: 1000, length: 0.5 });
  const bSol = computeWireMagneticField(solenoid);
  approx(bSol.magnitude, PHYSICAL_CONSTANTS.mu0 * 2000 * 2, 1e-9);

  const sup = superposeMagneticFields([straight, loop], [0.1, 0]);
  assert.equal(sup.contributions.length, 2);

  const B = createMagneticField('B1', [0, 0, -0.5]);
  const amp = computeAmpereForce({ current: 4, lengthVector: [0.25, 0, 0], magneticField: B });
  approx(amp.magnitude, 0.5, 1e-9);

  const parWires = computeParallelWiresForce({ current1: 5, current2: 5, distance: 0.1, length: 2 });
  approx(parWires.forcePerMeter, 5e-5, 1e-9);
  assert.equal(parWires.interaction, 'attractive');

  const coil = createCoilLoop('Coil1', { turns: 100, area: 0.02, angleRad: Math.PI / 6, resistance: 4 });
  const torque = computeMagneticTorque(coil, 2, 0.5);
  approx(torque.torque, 100 * 2 * 0.02 * 0.5 * 0.5, 1e-9);

  const proton = createChargedParticle('p1', {
    mass: PHYSICAL_CONSTANTS.m_p,
    charge: PHYSICAL_CONSTANTS.e,
    position: [0, 0, 0],
    velocity: [1e6, 0, 0],
  });
  const lor = computeLorentzForce(proton, B);
  approx(lor.orbitRadius ?? 0, (PHYSICAL_CONSTANTS.m_p * 1e6) / (PHYSICAL_CONSTANTS.e * 0.5), 1e-6);
  assert.equal(lor.trajectoryType, 'circular');

  const selector = solveVelocitySelector({ electricField: 5e5, magneticField: 0.5, particle: proton });
  approx(selector.selectedVelocity, 1e6, 1e-9);
  assert.equal(selector.isUndeflected, true);

  const flux = computeMagneticFlux(coil, 0.4, 0);
  approx(flux.flux, 0.8, 1e-9);

  const ind = computeInducedEmf(coil, { initialB: 0.1, finalB: 0.5, deltaTime: 0.04, initialAngleRad: 0, finalAngleRad: 0 });
  approx(ind.magnitude, (100 * 0.4 * 0.02) / 0.04, 1e-9);
  assert.equal(ind.lenzDirection, 'opposes-increase');

  const rod = solveSlidingRodOnRails({ magneticField: 0.5, rodLength: 0.4, velocity: 5, resistance: 2, externalForce: 0.2 });
  approx(rod.inducedEmf, 1, 1e-9);
  approx(rod.inducedCurrent, 0.5, 1e-9);
  approx(rod.terminalVelocity ?? 0, 10, 1e-6);

  const selfL = computeSelfInductance({ inductance: 0.2, current: 3, deltaCurrent: -3, deltaTime: 0.1 });
  approx(selfL.selfInducedEmf, 6, 1e-9);
  approx(selfL.magneticEnergy, 0.9, 1e-9);
});

test('AC RLC, generator, transformer, power transmission, LC oscillator & EM wave', () => {
  const rlc = createRlcCircuit('RLC1', {
    resistance: 30,
    inductance: 0.1 / Math.PI,
    capacitance: 1e-4 / Math.PI,
    voltageRms: 100,
    frequency: 50,
  });
  // omega = 100*pi => ZL = 10, ZC = 100 => |ZL - ZC| = 90
  const rlcRes = solveRlcSeries(rlc);
  approx(rlcRes.zL, 10, 1e-6);
  approx(rlcRes.zC, 100, 1e-6);
  approx(rlcRes.impedance, Math.hypot(30, -90), 1e-6);
  assert.equal(isRlcResonant(rlc), false);

  const rlcResonant = createRlcCircuit('RLC_res', {
    resistance: 50,
    inductance: 1 / Math.PI,
    capacitance: 1e-4 / Math.PI,
    voltageRms: 200,
    frequency: 50,
  });
  assert.equal(isRlcResonant(rlcResonant), true);

  const gen = createAcGenerator('Gen1', {
    phases: 3,
    polePairs: 2,
    speedRps: 25,
    coilTurns: 100,
    magneticField: 0.2,
    coilArea: 0.05,
    connection: 'star',
  });
  const genRes = computeAcGenerator(gen);
  approx(genRes.frequency, 50, 1e-9);
  approx(genRes.lineVoltageRms, genRes.phaseVoltageRms * Math.sqrt(3), 1e-6);

  const tr = createTransformer('T1', { primaryTurns: 500, secondaryTurns: 100, primaryVoltage: 220, loadResistance: 11 });
  const trRes = solveTransformer(tr);
  approx(trRes.secondaryVoltage, 44, 1e-9);
  approx(trRes.secondaryCurrent ?? 0, 4, 1e-9);
  assert.equal(trRes.mode, 'step-down');

  const tx = solvePowerTransmission({
    transmittedPower: 1e6,
    lineVoltage: 1e4,
    lineResistance: 5,
    targetLossReductionFactor: 100,
  });
  approx(tx.powerLoss, 5e4, 1e-6);
  approx(tx.requiredVoltageBoostForTargetLoss ?? 0, 10, 1e-9);

  const lc = createLcOscillator('LC1', { inductance: 1e-3, capacitance: 1e-9, maxCharge: 1e-6 });
  const lcRes = solveLcOscillator(lc);
  approx(lcRes.angularFrequency, 1e6, 1e-6);
  assert.equal(lcRes.regime, 'ideal');

  const wave = createEmWave('W_vis', { frequency: 5e14, electricAmplitude: 100 });
  const waveRes = analyzeEmWave(wave);
  assert.equal(waveRes.band, 'visible');
  assert.equal(classifyEmSpectrum(100e6), 'radio');
  approx(waveRes.wavelength, PHYSICAL_CONSTANTS.c / 5e14, 1e-6);
});

test('SceneIR, multi-layer builders, SvgDriver, CanvasDriver & serialization', () => {
  const vp = fitViewport({ x: [-2, 2], y: [-1, 1] }, { width: 520, height: 320 });
  const sp = toViewportPoint([0, 0], vp);
  assert.ok(sp[0] > 0 && sp[1] > 0);
  assert.ok(niceTicks(-2, 2, 5).length >= 3);

  const customScene = createSceneBuilder({ width: 520, height: 320, theme: 'sgk-vietnam', grid: true, showAxes: true })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addArrow({ id: 'v1', from: [0, 0], to: [1, 1] })
    .addText({ id: 't1', at: [1, 1.2], text: 'E', latex: '\\vec{E}' })
    .build();
  assert.ok(Object.isFrozen(customScene));
  assert.equal(getSceneLatexLabels(customScene).length, 1);
  assert.equal(hitTestScene(customScene, toViewportPoint([0.5, 0.5], toInternalViewport(customScene))).hit, true);

  const combinedScene = buildScene([
    axesLayer(vp, 'blueprint-cad'),
    legendLayer([{ label: 'E', color: '#60A5FA' }], vp, 'blueprint-cad'),
  ]);
  assert.equal(combinedScene.layers.length, 2);

  const q1 = createPointCharge('q1', 2e-6, [-0.1, 0]);
  const q2 = createPointCharge('q2', -2e-6, [0.1, 0]);
  const eScene = buildElectricFieldScene([q1, q2]);
  const svgStr = new SvgDriver().renderToString(eScene);
  assert.ok(svgStr.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svgStr.includes('data-layer="field-lines"'));
  assert.ok(!svgStr.includes('<script'));

  const proton = createChargedParticle('p1', { mass: 1e-27, charge: 1.6e-19, velocity: [1e5, 0, 0] });
  const B = createMagneticField('B1', [0, 0, -0.2]);
  const lorScene = buildLorentzOrbitScene(proton, B);
  assert.ok(renderSvg(lorScene).includes('data-symbol="b-into"'));

  const rlc = solveRlcSeries(createRlcCircuit('R1', { resistance: 40, inductance: 0.2, capacitance: 5e-5, voltageRms: 100, frequency: 50 }));
  const fresnelScene = buildRlcFresnelScene(rlc);
  assert.ok(renderSvg(fresnelScene).includes('data-layer="phasors"'));

  const emScene = buildEmWaveScene(analyzeEmWave(createEmWave('EM1', { frequency: 1e8, electricAmplitude: 50 })));
  assert.ok(renderSvg(emScene).includes('data-layer="electric-wave"'));

  const circuitScene = buildCircuitSchematicScene('transformer');
  assert.ok(renderSvg(circuitScene).includes('data-symbol="inductor"'));

  const wavePlot = buildWaveformPlotScene([{ id: 'u', label: 'u(t)', points: rlc.waveform.map((w) => [w.t, w.u] as const) }]);
  assert.ok(renderSvg(wavePlot).includes('<polyline'));

  // Test CanvasDriver with a pure mock Canvas2DContextLike context
  let drawCalls = 0;
  const mockCtx: Canvas2DContextLike = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalAlpha: 1,
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    lineCap: 'butt',
    lineJoin: 'miter',
    save() { drawCalls += 1; },
    restore() { drawCalls += 1; },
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
    arc() {},
    stroke() { drawCalls += 1; },
    fill() { drawCalls += 1; },
    setLineDash() {},
    fillText() { drawCalls += 1; },
  };
  new CanvasDriver().render(eScene, mockCtx);
  renderCanvas(fresnelScene, mockCtx);
  assert.ok(drawCalls > 40);

  // Serialization with BigInt & special numbers
  const encoded = encodeJson({ ratio: { num: 3n, den: 4n }, inf: Number.POSITIVE_INFINITY, nan: Number.NaN });
  const env = decodeJsonEnvelope<{ ratio: { num: bigint; den: bigint }; inf: number; nan: number }>(encoded);
  assert.equal(env.package, 'fastelectromagnetics');
  const decoded = decodeJson<{ ratio: { num: bigint; den: bigint }; inf: number; nan: number }>(encoded);
  assert.equal(decoded.ratio.num, 3n);
  assert.equal(decoded.inf, Number.POSITIVE_INFINITY);
  assert.ok(Number.isNaN(decoded.nan));

  const tbl = toTable([{ param: 'Z', value: 50 }, { param: 'I', value: 2 }], { title: 'RLC Metrics' });
  const csv = toCsv(tbl);
  assert.ok(csv.includes('param,value'));
  assert.ok(csv.includes('Z,50'));
});
