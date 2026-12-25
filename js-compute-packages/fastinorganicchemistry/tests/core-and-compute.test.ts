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
  createInorganicSubstance,
  createMetalSample,
  createAlloySpec,
  createHardWaterSample,
  createCoordinationComplex,
  lookupSubstance,
  checkSolubility,
  getFlameColor,
  compareReducingPower,
  predictRedoxSpontaneity,
  analyzeHalogenTrends,
  evaluateHalogenReaction,
  predictHalogenDisplacement,
  analyzeHydrogenHalides,
  evaluateHalideWithConcH2SO4,
  identifyHalideWithAgNO3,
  analyzeNitrogenMolecule,
  computeHaberBoschEquilibrium,
  analyzeAmmoniaAndAmmonium,
  analyzeNitricAcidReaction,
  analyzeEnvironmentalImpact,
  analyzeSulfurRedox,
  analyzeSulfuricAcidReaction,
  identifySulfateWithBa2,
  analyzeCrystalLattice,
  solveMetalAcidReaction,
  solveMetalSaltDisplacement,
  solveElectronConservation,
  recommendMetalExtraction,
  analyzeAlloy,
  analyzeCorrosionAndProtection,
  analyzeGroupIA_IIATrends,
  analyzeSolvayProcess,
  solveCo2IntoAlkali,
  solveCarbonateThermolysis,
  classifyHardWater,
  computeWaterSoftening,
  analyzeTransitionMetal,
  solvePermanganateTitration,
  analyzeCoordinationComplex,
  predictLigandSubstitution,
} from '../src/index.js';
import {
  FASTINORGANICCHEMISTRY_ERROR_CODES,
  FastInorganicChemistryError,
  isFastInorganicChemistryError,
  isFastInorganicChemistryErrorCode,
} from '../src/errors/index.js';

test('config, context, immutability and 12 ErrorCodes', () => {
  assert.equal(VERSION, '2.0.0');
  assert.equal(VERSION_DATE, '2026-12-12');
  assert.equal(requireVersion('2.0.0'), true);
  assert.throws(() => requireVersion('3.0.0'), (err: unknown) =>
    isFastInorganicChemistryError(err) && err.code === 'INVALID_OPTION',
  );

  assert.equal(FASTINORGANICCHEMISTRY_ERROR_CODES.length, 18);
  assert.equal(isFastInorganicChemistryErrorCode('INVALID_INPUT'), true);
  assert.equal(isFastInorganicChemistryErrorCode('UNKNOWN_ERR'), false);

  const ctx = createContext({ locale: 'en', precision: 5 });
  assert.equal(Object.isFrozen(ctx), true);
  assert.equal(ctx.locale, 'en');
  assert.equal(defaultContext.locale, 'vi');

  configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });
  assert.equal(getGlobalSetup().theme, 'sgk-vietnam');

  assert.throws(
    () => createMetalSample('123bad', { symbol: 'Fe', massGrams: 5.6 }),
    (err: unknown) => err instanceof FastInorganicChemistryError && err.code === 'INVALID_ID',
  );
});

test('inorganic data queries and factories', () => {
  const s = createInorganicSubstance('SubAgCl', { formula: 'AgCl' });
  assert.equal(Object.isFrozen(s), true);
  assert.equal(s.color, 'Trắng');

  assert.equal(lookupSubstance('Cu2+').substance.color, 'Xanh lam');
  assert.equal(checkSolubility('Ba2+', 'SO4^2-').formsPrecipitate, true);
  assert.equal(checkSolubility('Na+', 'Cl-').formsPrecipitate, false);
  assert.equal(getFlameColor('Na').record.colorVi, 'Vàng tươi');

  const cmp = compareReducingPower(['Cu', 'Fe', 'Mg', 'Ag']);
  assert.equal(cmp.strongestReducer, 'Mg');
  assert.equal(cmp.strongestOxidizerIon, 'Ag+');

  const sp = predictRedoxSpontaneity('Cu', 'Fe');
  assert.equal(sp.spontaneous, true);
  assert.equal(sp.eCellStandardV, 0.78);
});

test('Group VIIA halogens and halides', () => {
  const trends = analyzeHalogenTrends();
  assert.deepEqual(trends.oxidizingOrder, ['F2', 'Cl2', 'Br2', 'I2']);

  assert.equal(evaluateHalogenReaction('Cl2', 'NaOH_cold').isDisproportionation, true);
  assert.equal(evaluateHalogenReaction('F2', 'H2O').isDisproportionation, false);

  assert.equal(predictHalogenDisplacement('Cl2', 'Br-').reactsInAqueous, true);
  assert.equal(predictHalogenDisplacement('Br2', 'Cl-').reactsInAqueous, false);
  assert.equal(predictHalogenDisplacement('F2', 'Cl-').reactsInAqueous, false);

  const hx = analyzeHydrogenHalides();
  assert.equal(hx.acids[0]?.formula, 'HF');
  assert.equal(evaluateHalideWithConcH2SO4('Cl-').isRedox, false);
  assert.equal(evaluateHalideWithConcH2SO4('I-').isRedox, true);
  assert.equal(identifyHalideWithAgNO3('Br-').precipitateFormula, 'AgBr');
  assert.equal(identifyHalideWithAgNO3('F-').precipitateFormula, null);
});

test('Nitrogen and Sulfur modules', () => {
  assert.equal(analyzeNitrogenMolecule().bondEnergyKJmol, 945);
  const hb = computeHaberBoschEquilibrium({ n2Moles: 1, h2Moles: 3, conversionEfficiencyPercent: 25 });
  assert.equal(hb.actualNh3Moles, 0.5);
  assert.equal(hb.remainingN2Moles, 0.75);
  assert.equal(hb.remainingH2Moles, 2.25);

  assert.equal(analyzeAmmoniaAndAmmonium().basicityEquation, 'NH3 + H2O ⇌ NH4+ + OH-');
  assert.equal(analyzeNitricAcidReaction('Fe', 'concentrated-cold').passivated, true);
  assert.equal(analyzeNitricAcidReaction('Cu', 'concentrated-hot').majorGasProduct, 'NO2');
  assert.equal(analyzeEnvironmentalImpact('acid-rain').primaryPollutants.includes('SO2'), true);

  assert.equal(analyzeSulfurRedox('SO2').oxidationState, 4);
  assert.equal(analyzeSulfuricAcidReaction('Cu', 'dilute').reacts, false);
  assert.equal(analyzeSulfuricAcidReaction('Cu', 'concentrated-hot').reacts, true);
  assert.equal(identifySulfateWithBa2(0.1).precipitateMassGrams, 23.339);
});

test('General metallurgy, alloys and corrosion', () => {
  assert.equal(analyzeCrystalLattice('FCC').packingEfficiencyPercent, 74.05);
  const fe = createMetalSample('FeSample', { symbol: 'Fe', massGrams: 5.5845 });
  const acidRes = solveMetalAcidReaction(fe, 'HCl');
  assert.equal(acidRes.reacts, true);
  assert.equal(Math.abs(acidRes.gasMoles - 0.1) < 1e-4, true);

  // Fe into CuSO4: 0.1 mol CuSO4 => 0.1 mol Cu (6.3546 g) replaces 0.1 mol Fe (5.5845 g) => +0.7701 g
  const disp = solveMetalSaltDisplacement({
    stripMetal: 'Fe',
    stripInitialMassGrams: 20,
    saltCationMetal: 'Cu',
    saltMoles: 0.1,
  });
  assert.equal(disp.reacts, true);
  assert.equal(Math.abs(disp.massChangeGrams - 0.7701) < 1e-3, true);

  const eCons = solveElectronConservation({
    metals: [{ symbol: 'Fe', moles: 0.1 }, { symbol: 'Cu', moles: 0.1 }],
    oxygenMolesInOxide: 0.1,
    reductionProduct: 'NO',
  });
  // eLost = 0.3 + 0.2 = 0.5; eO = 0.2; net = 0.3 => nNO = 0.1
  assert.equal(eCons.gasMoles, 0.1);

  assert.equal(recommendMetalExtraction('Al').method, 'molten-electrolysis');
  const steel = createAlloySpec('Inox304', {
    name: 'Thép không gỉ 304',
    alloyType: 'ferrous',
    components: [{ symbol: 'Fe', massPercent: 72 }, { symbol: 'Cr', massPercent: 18 }, { symbol: 'Ni', massPercent: 9.9 }, { symbol: 'C', massPercent: 0.1 }],
  });
  assert.equal(analyzeAlloy(steel).baseMetal, 'Fe');

  const corr = analyzeCorrosionAndProtection({
    primaryMetal: 'Fe',
    secondaryConductiveMaterial: 'C',
    environment: 'seawater',
    protectorMetal: 'Zn',
  });
  assert.equal(corr.corrosionType, 'electrochemical');
  assert.equal(corr.sacrificialProtectionWorks, true);
});

test('Group IA/IIA, CO2 into alkali, and Hard Water', () => {
  assert.equal(analyzeGroupIA_IIATrends('IA').elements.length, 3);
  assert.equal(analyzeSolvayProcess(105.988).requiredCaCO3MassKg, 100.09);

  // 0.3 mol CO2 into 0.2 mol Ca(OH)2 (total OH- = 0.4 mol): nCO3 = 0.4 - 0.3 = 0.1 mol CaCO3 = 10.009 g
  const co2 = solveCo2IntoAlkali({ co2Moles: 0.3, caOrBaOH2Moles: 0.2 });
  assert.equal(co2.precipitateMoles, 0.1);
  assert.equal(co2.precipitateMassGrams, 10.009);

  const therm = solveCarbonateThermolysis('CaCO3', 100.09);
  assert.equal(therm.co2ReleasedMoles, 1);

  const hw = createHardWaterSample('HW1', {
    volumeLiters: 10,
    caMolar: 0.002,
    mgMolar: 0.001,
    hco3Molar: 0.004,
    clMolar: 0.002,
  });
  assert.equal(classifyHardWater(hw).hardnessType, 'total');
  const softNa2CO3 = computeWaterSoftening(hw, 'Na2CO3');
  assert.equal(softNa2CO3.effectiveForSample, true);
  assert.equal(softNa2CO3.reagentMolesRequired, 0.03);
});

test('3d Transition metals, KMnO4 titration, and Coordination complexes', () => {
  const cr = analyzeTransitionMetal('Cr');
  assert.equal(cr.record.isException, true);
  assert.equal(cr.record.shortConfig, '[Ar] 3d5 4s1');

  const titr = solvePermanganateTitration({
    fe2VolumeMl: 25,
    kmno4Molarity: 0.02,
    kmno4VolumeMl: 20,
  });
  // nMnO4 = 0.0004 => nFe2+ = 0.002 => C(Fe2+) = 0.08 M
  assert.equal(titr.fe2Molarity, 0.08);

  const cx = createCoordinationComplex('CuAmm', {
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
  });
  const cxInfo = analyzeCoordinationComplex(cx);
  assert.equal(cxInfo.coordinationNumber, 6);
  assert.equal(cxInfo.geometry, 'octahedral');

  const sub = predictLigandSubstitution('Cu_H2O_to_NH3');
  assert.equal(sub.productComplex.formula, '[Cu(NH3)4(H2O)2]2+');
});
