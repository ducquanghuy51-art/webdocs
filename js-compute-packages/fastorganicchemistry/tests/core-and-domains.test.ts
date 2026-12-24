import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VERSION,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
  createContext,
  defaultContext,
  createOrganicFormula,
  createPresetMolecule,
  createIrSpectrum,
  createMsSpectrum,
  createPolymer,
  classifyOrganicCompound,
  selectPurificationMethod,
  determineEmpiricalFormula,
  determineMolecularFormula,
  analyzeIrSpectrum,
  analyzeMsSpectrum,
  enumerateIsomers,
  nameIupac,
  analyzeAlkaneHalogenation,
  computeCrackingAndOctane,
  predictMarkovnikovAddition,
  predictAreneSubstitution,
  predictZaitsevElimination,
  analyzeAlcoholProperties,
  analyzePhenolReactivity,
  analyzeCarbonylTests,
  compareAcidStrength,
  computeFischerEsterification,
  computeEsterHydrolysis,
  analyzeLipidIndices,
  analyzeSurfactantMicelle,
  analyzeCarbohydrate,
  analyzeAmine,
  computeAminoAcidIsoelectric,
  analyzePeptideHydrolysis,
  analyzePolymer,
  hasCisTransIsomerism,
  givesTollensTest,
  givesIodoformTest,
  givesBiuretReaction,
  dissolvesCuOH2,
} from '../src/index.js';

test('config, version & context immutability', () => {
  assert.equal(VERSION, '2.0.0');
  assert.equal(requireVersion('2.0.0'), true);
  assert.equal(Object.isFrozen(defaultContext), true);
  const ctx = createContext({ locale: 'en', precision: 6 });
  assert.equal(ctx.locale, 'en');
  assert.equal(ctx.precision, 6);
  assert.equal(Object.isFrozen(ctx), true);
  configureGlobal({ locale: 'vi', theme: 'sgk-vietnam' });
  assert.equal(getGlobalSetup().locale, 'vi');
});

test('Domain 1: formulas, purification, empirical/molecular, IR/MS, isomers, IUPAC', () => {
  const f = createOrganicFormula('ethylAcetate', { C: 4, H: 8, O: 2 });
  assert.equal(f.formulaString, 'C4H8O2');
  assert.equal(f.molarMass, 88);
  assert.equal(f.degreeOfUnsaturation, 1);
  assert.equal(Object.isFrozen(f), true);

  const cls = classifyOrganicCompound(createPresetMolecule('mol1', 'phenol'));
  assert.equal(cls.degreeOfUnsaturation, 4);
  assert.ok(cls.functionalGroups.includes('phenol'));

  const purif = selectPurificationMethod({
    components: [
      { name: 'Ethanol', state: 'liquid', boilingPointC: 78.3 },
      { name: 'Water', state: 'liquid', boilingPointC: 100 },
    ],
    miscible: true,
  });
  assert.equal(purif.method, 'fractional-distillation');

  const emp = determineEmpiricalFormula({
    mode: 'percent',
    percentC: 54.55,
    percentH: 9.09,
    percentO: 36.36,
  });
  assert.equal(emp.empiricalFormula, 'C2H4O');
  assert.equal(emp.empiricalMolarMass, 44);

  const ms = createMsSpectrum('msEster', 'Ethyl acetate', [
    { mz: 43, intensity: 100, formula: 'CH3CO+' },
    { mz: 61, intensity: 22 },
    { mz: 88, intensity: 18, isMolecularIon: true },
  ]);
  const mf = determineMolecularFormula(emp, ms);
  assert.equal(mf.molecularFormula, 'C4H8O2');
  assert.equal(mf.multiplierN, 2);

  const ir = createIrSpectrum('irAcid', 'Acetic acid', [
    { wavenumber: 3000, transmittance: 28, shape: 'broad' },
    { wavenumber: 1712, transmittance: 12, shape: 'sharp' },
  ]);
  const irRes = analyzeIrSpectrum(ir);
  assert.ok(irRes.detectedGroups.some((g) => g.includes('-COOH')));

  const msRes = analyzeMsSpectrum(ms);
  assert.equal(msRes.molecularIonMz, 88);
  assert.equal(msRes.basePeakMz, 43);

  const iso = enumerateIsomers('C4H8');
  assert.equal(iso.totalStructuralIsomers, 3);
  assert.equal(iso.totalWithStereoisomers, 4);

  const iupac = nameIupac({
    classType: 'alkene',
    mainChainCarbons: 4,
    principalLocant: 2,
    stereo: 'trans',
  });
  assert.equal(iupac.iupacName, 'trans-but-2-ene');
});

test('Domain 2: hydrocarbons (alkane halogenation, octane, Markovnikov, arene)', () => {
  const halo = analyzeAlkaneHalogenation('neopentane', 'Cl2');
  assert.equal(halo.distinctMonoProducts, 1);

  const isopent = analyzeAlkaneHalogenation('isopentane', 'Br2');
  assert.equal(isopent.distinctMonoProducts, 4);
  assert.equal(isopent.majorProduct, '2-bromo-2-methylbutane');

  const crack = computeCrackingAndOctane({
    alkaneCarbons: 4,
    blend: [
      { name: 'Isooctane', volumeFraction: 0.95, octaneRating: 100 },
      { name: 'n-Heptane', volumeFraction: 0.05, octaneRating: 0 },
    ],
  });
  assert.equal(crack.crackingPairs.length, 2);
  assert.equal(crack.blendOctaneNumber.value, 95);

  const markov = predictMarkovnikovAddition({
    substrate: 'CH2=CH-CH3',
    substrateType: 'alkene',
    leftSubstituentsH: 2,
    rightSubstituentsH: 1,
    reagent: 'HBr',
  });
  assert.ok(markov.ruleApplied.includes('Markovnikov'));

  const arene = predictAreneSubstitution('-NO2', 'Br2/FeBr3');
  assert.deepEqual(arene.majorPositions, ['meta']);
});

test('Domain 3 & 4: haloalkane, alcohol, phenol, carbonyl, carboxylic acid', () => {
  const zaitsev = predictZaitsevElimination({
    haloalkaneName: '2-bromobutane',
    halogen: 'Br',
    betaCarbonLeftH: 3,
    betaCarbonRightH: 2,
    medium: 'alcoholic-KOH',
    majorAlkeneName: 'but-2-ene',
    minorAlkeneName: 'but-1-ene',
  });
  assert.equal(zaitsev.majorProduct, 'but-2-ene');

  const glycerol = analyzeAlcoholProperties({
    name: 'Glycerol',
    formula: 'C3H5(OH)3',
    carbonCount: 3,
    ohCount: 3,
    vicinalOh: true,
    degree: 1,
    moles: 0.2,
  });
  assert.equal(glycerol.formsCuOH2Complex, true);
  assert.equal(glycerol.h2MolesWithNa, 0.3);

  const phenol = analyzePhenolReactivity();
  assert.equal(phenol.reactsWithNaOH, true);
  assert.equal(phenol.reactsWithNaHCO3, false);

  const hcho = analyzeCarbonylTests({
    name: 'Formaldehyde',
    groupType: 'aldehyde',
    isFormaldehyde: true,
    moles: 0.1,
  });
  assert.equal(hcho.agMolesProduced, 0.4);

  const rank = compareAcidStrength([
    { name: 'Acetic acid', formula: 'CH3COOH', pKa: 4.76, inductiveNote: '+I' },
    { name: 'Chloroacetic acid', formula: 'ClCH2COOH', pKa: 2.86, inductiveNote: '-I' },
    { name: 'Formic acid', formula: 'HCOOH', pKa: 3.75, inductiveNote: 'ref' },
  ]);
  assert.equal(rank.strongest, 'Chloroacetic acid');

  const fischer = computeFischerEsterification({
    acidName: 'CH3COOH',
    alcoholName: 'C2H5OH',
    acidMoles: 1,
    alcoholMoles: 1,
    kc: 4,
  });
  assert.ok(Math.abs(fischer.theoreticalYieldPercent - 66.67) < 0.05);
});

test('Domain 5, 6, 7, 8 & Predicates: ester, lipid, carb, nitrogen, polymer', () => {
  const phenylEster = computeEsterHydrolysis({
    esterName: 'Phenyl acetate',
    esterFormula: 'CH3COOC6H5',
    esterMolarMass: 136,
    esterMoles: 0.1,
    esterType: 'phenyl-ester',
    medium: 'alkali',
    alkali: 'NaOH',
  });
  assert.equal(phenylEster.stoichiometryRatioAlkaliToEster, 2);
  assert.equal(phenylEster.alkaliConsumedMoles, 0.2);

  const triolein = analyzeLipidIndices({
    name: 'Triolein',
    molarMass: 884,
    doubleBondsPerMolecule: 3,
    sampleMassG: 88.4,
  });
  assert.equal(triolein.stateAtRoomTemp, 'liquid-oil');
  assert.equal(triolein.h2MolesForHydrogenation, 0.3);

  const soap = analyzeSurfactantMicelle({
    name: 'Sodium stearate',
    formula: 'C17H35COONa',
    kind: 'soap',
    tailCarbons: 17,
    headGroup: '-COO⁻Na⁺',
  });
  assert.equal(soap.hardWaterPrecipitate, true);

  const glucose = analyzeCarbohydrate('glucose', {
    reaction: 'fermentation',
    inputMassG: 180,
    efficiencyPercent: 80,
  });
  assert.equal(glucose.decolorizesBr2Water, true);
  assert.equal(glucose.quantitativeYield?.productMassG, 73.6);

  const aniline = analyzeAmine('aniline');
  assert.equal(aniline.baseStrengthVsAmmonia, 'weaker');

  const gly = computeAminoAcidIsoelectric({
    name: 'Glycine',
    code: 'Gly',
    pKa1: 2.34,
    pKa2: 9.6,
    testPh: 6.0,
  });
  assert.equal(gly.pI, 5.97);
  assert.equal(gly.dominantFormAtTestPh, 'zwitterion');

  const pep = analyzePeptideHydrolysis({
    sequence: ['Gly', 'Ala', 'Val'],
    peptideMoles: 0.1,
    reagent: 'H2O',
  });
  assert.equal(pep.peptideBondCount, 2);
  assert.equal(pep.biuretPositive, true);
  assert.equal(pep.peptideMolarMass, 245);

  const pvc = createPolymer('pvc1', {
    name: 'Poly(vinyl chloride)',
    code: 'PVC',
    monomers: ['CH2=CHCl'],
    repeatUnitFormula: '(-CH2-CHCl-)n',
    repeatUnitMass: 62.5,
    mechanism: 'addition',
    materialClass: 'plastic',
    degreeOfPolymerization: 800,
  });
  const polyRes = analyzePolymer({
    name: pvc.name,
    code: pvc.code,
    repeatUnitMass: pvc.repeatUnitMass,
    averageMolarMass: 50000,
    mechanism: 'addition',
    materialClass: 'plastic',
  });
  assert.equal(polyRes.degreeOfPolymerization, 800);

  assert.equal(
    hasCisTransIsomerism({ leftGroupA: 'CH3', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),
    true,
  );
  assert.equal(givesTollensTest({ isFructose: true }), true);
  assert.equal(givesIodoformTest({ hasMethylKetone: true }), true);
  assert.equal(givesBiuretReaction(['Gly', 'Ala']), false);
  assert.equal(givesBiuretReaction(['Gly', 'Ala', 'Val']), true);
  assert.equal(dissolvesCuOH2({ vicinalOhCount: 2 }), true);
});
