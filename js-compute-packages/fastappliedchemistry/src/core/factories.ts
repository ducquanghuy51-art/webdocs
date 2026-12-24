import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertIdentifier,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  CarbonDegree,
  CombustibleFuel,
  CoordinationComplex,
  CrudeOilFeed,
  Fertilizer,
  FertilizerCategory,
  FertilizerPhNature,
  FireClass,
  FuelState,
  Identifier,
  LigandFieldStrength,
  MoleculeGraph,
  OrganicSubstrate,
  TitrationExperiment,
  TitrationKind,
} from '../types/index.js';

export interface CreateCombustibleFuelOptions {
  readonly name: string;
  readonly formula: string;
  readonly state: FuelState;
  readonly fireClass: FireClass;
  readonly molarMass: number;
  readonly lelPct: number;
  readonly uelPct: number;
  readonly flashPointC: number;
  readonly autoIgnitionC: number;
  readonly enthalpyCombustionKJ: number;
  readonly carbonAtoms: number;
  readonly hydrogenAtoms: number;
  readonly oxygenAtoms?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createCombustibleFuel(
  id: Identifier,
  options: CreateCombustibleFuelOptions
): CombustibleFuel {
  const validId = assertIdentifier(id, 'createCombustibleFuel', 'id');
  const raw = assertPlainObject(options, 'createCombustibleFuel', 'options');
  rejectUnknownKeys(
    raw,
    [
      'name',
      'formula',
      'state',
      'fireClass',
      'molarMass',
      'lelPct',
      'uelPct',
      'flashPointC',
      'autoIgnitionC',
      'enthalpyCombustionKJ',
      'carbonAtoms',
      'hydrogenAtoms',
      'oxygenAtoms',
      'meta',
    ],
    'createCombustibleFuel'
  );

  const molarMass = validatePositive(options.molarMass, 'createCombustibleFuel', 'molarMass');
  const lelPct = validateRange(options.lelPct, 0, 100, 'createCombustibleFuel', 'lelPct');
  const uelPct = validateRange(options.uelPct, 0, 100, 'createCombustibleFuel', 'uelPct');
  if (uelPct < lelPct) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'createCombustibleFuel',
      'Giới hạn nổ trên (uelPct) phải lớn hơn hoặc bằng giới hạn nổ dưới (lelPct).',
      { field: 'uelPct', expected: `>= ${lelPct}`, received: uelPct }
    );
  }
  const flashPointC = validateFinite(options.flashPointC, 'createCombustibleFuel', 'flashPointC');
  const autoIgnitionC = validateFinite(
    options.autoIgnitionC,
    'createCombustibleFuel',
    'autoIgnitionC'
  );
  const enthalpyCombustionKJ = validateFinite(
    options.enthalpyCombustionKJ,
    'createCombustibleFuel',
    'enthalpyCombustionKJ'
  );
  const carbonAtoms = validateRange(options.carbonAtoms, 0, 100, 'createCombustibleFuel', 'carbonAtoms');
  const hydrogenAtoms = validateRange(
    options.hydrogenAtoms,
    0,
    220,
    'createCombustibleFuel',
    'hydrogenAtoms'
  );
  const oxygenAtoms =
    options.oxygenAtoms !== undefined
      ? validateRange(options.oxygenAtoms, 0, 100, 'createCombustibleFuel', 'oxygenAtoms')
      : 0;

  return deepFreeze({
    kind: 'combustible-fuel',
    id: validId,
    name: String(options.name),
    formula: String(options.formula),
    state: options.state,
    fireClass: options.fireClass,
    molarMass,
    lelPct,
    uelPct,
    flashPointC,
    autoIgnitionC,
    enthalpyCombustionKJ,
    carbonAtoms,
    hydrogenAtoms,
    oxygenAtoms,
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateFertilizerOptions {
  readonly name: string;
  readonly chemicalFormula: string;
  readonly category: FertilizerCategory;
  readonly purityPct?: number | undefined;
  readonly nPct?: number | undefined;
  readonly p2o5Pct?: number | undefined;
  readonly k2oPct?: number | undefined;
  readonly phNature?: FertilizerPhNature | undefined;
  readonly containsAmmonium?: boolean | undefined;
  readonly containsNitrate?: boolean | undefined;
  readonly containsWaterSolublePhosphate?: boolean | undefined;
  readonly containsLimeOrAlkali?: boolean | undefined;
  readonly pricePerKg?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createFertilizer(
  id: Identifier,
  options: CreateFertilizerOptions
): Fertilizer {
  const validId = assertIdentifier(id, 'createFertilizer', 'id');
  const raw = assertPlainObject(options, 'createFertilizer', 'options');
  rejectUnknownKeys(
    raw,
    [
      'name',
      'chemicalFormula',
      'category',
      'purityPct',
      'nPct',
      'p2o5Pct',
      'k2oPct',
      'phNature',
      'containsAmmonium',
      'containsNitrate',
      'containsWaterSolublePhosphate',
      'containsLimeOrAlkali',
      'pricePerKg',
      'meta',
    ],
    'createFertilizer'
  );

  const purityPct =
    options.purityPct !== undefined
      ? validateRange(options.purityPct, 0.1, 100, 'createFertilizer', 'purityPct')
      : 100;
  const nPct =
    options.nPct !== undefined ? validateRange(options.nPct, 0, 100, 'createFertilizer', 'nPct') : 0;
  const p2o5Pct =
    options.p2o5Pct !== undefined
      ? validateRange(options.p2o5Pct, 0, 100, 'createFertilizer', 'p2o5Pct')
      : 0;
  const k2oPct =
    options.k2oPct !== undefined
      ? validateRange(options.k2oPct, 0, 100, 'createFertilizer', 'k2oPct')
      : 0;
  const formula = String(options.chemicalFormula);

  return deepFreeze({
    kind: 'fertilizer',
    id: validId,
    name: String(options.name),
    chemicalFormula: formula,
    category: options.category,
    purityPct,
    nPct,
    p2o5Pct,
    k2oPct,
    phNature: options.phNature ?? 'neutral',
    containsAmmonium: options.containsAmmonium ?? /NH4/.test(formula),
    containsNitrate: options.containsNitrate ?? /NO3/.test(formula),
    containsWaterSolublePhosphate:
      options.containsWaterSolublePhosphate ?? /H2PO4/.test(formula),
    containsLimeOrAlkali:
      options.containsLimeOrAlkali ?? /Ca\(OH\)2|CaO|K2CO3|Ash/i.test(formula),
    ...(options.pricePerKg !== undefined
      ? { pricePerKg: validatePositive(options.pricePerKg, 'createFertilizer', 'pricePerKg') }
      : {}),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateCrudeOilFeedOptions {
  readonly name: string;
  readonly apiGravity: number;
  readonly sulfurPct: number;
  readonly massTonnes: number;
  readonly yieldsPct?: Readonly<Record<string, number>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createCrudeOilFeed(
  id: Identifier,
  options: CreateCrudeOilFeedOptions
): CrudeOilFeed {
  const validId = assertIdentifier(id, 'createCrudeOilFeed', 'id');
  const raw = assertPlainObject(options, 'createCrudeOilFeed', 'options');
  rejectUnknownKeys(
    raw,
    ['name', 'apiGravity', 'sulfurPct', 'massTonnes', 'yieldsPct', 'meta'],
    'createCrudeOilFeed'
  );

  const apiGravity = validateRange(options.apiGravity, 5, 65, 'createCrudeOilFeed', 'apiGravity');
  const sulfurPct = validateRange(options.sulfurPct, 0, 10, 'createCrudeOilFeed', 'sulfurPct');
  const massTonnes = validatePositive(options.massTonnes, 'createCrudeOilFeed', 'massTonnes');

  return deepFreeze({
    kind: 'crude-oil-feed',
    id: validId,
    name: String(options.name),
    apiGravity,
    sulfurPct,
    massTonnes,
    ...(options.yieldsPct !== undefined ? { yieldsPct: options.yieldsPct } : {}),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateOrganicSubstrateOptions {
  readonly name: string;
  readonly formula: string;
  readonly degree: CarbonDegree;
  readonly functionalGroup: 'alkane' | 'alkene' | 'haloalkane' | 'arene' | 'carbonyl';
  readonly substituent?: string | undefined;
  readonly leavingGroup?: string | undefined;
  readonly nucleophileOrReagent?: string | undefined;
  readonly solvent?: 'polar-protic' | 'polar-aprotic' | 'nonpolar' | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createOrganicSubstrate(
  id: Identifier,
  options: CreateOrganicSubstrateOptions
): OrganicSubstrate {
  const validId = assertIdentifier(id, 'createOrganicSubstrate', 'id');
  const raw = assertPlainObject(options, 'createOrganicSubstrate', 'options');
  rejectUnknownKeys(
    raw,
    [
      'name',
      'formula',
      'degree',
      'functionalGroup',
      'substituent',
      'leavingGroup',
      'nucleophileOrReagent',
      'solvent',
      'meta',
    ],
    'createOrganicSubstrate'
  );

  return deepFreeze({
    kind: 'organic-substrate',
    id: validId,
    name: String(options.name),
    formula: String(options.formula),
    degree: options.degree,
    functionalGroup: options.functionalGroup,
    ...(options.substituent !== undefined ? { substituent: options.substituent } : {}),
    ...(options.leavingGroup !== undefined ? { leavingGroup: options.leavingGroup } : {}),
    ...(options.nucleophileOrReagent !== undefined
      ? { nucleophileOrReagent: options.nucleophileOrReagent }
      : {}),
    ...(options.solvent !== undefined ? { solvent: options.solvent } : {}),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateCoordinationComplexOptions {
  readonly formula: string;
  readonly centralMetal: string;
  readonly oxidationState: number;
  readonly dElectrons: number;
  readonly ligand: string;
  readonly ligandFieldStrength: LigandFieldStrength;
  readonly coordinationNumber: 2 | 4 | 6;
  readonly denticity?: number | undefined;
  readonly deltaSplittingCm1?: number | undefined;
  readonly pairingEnergyCm1?: number | undefined;
  readonly logBeta?: number | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createCoordinationComplex(
  id: Identifier,
  options: CreateCoordinationComplexOptions
): CoordinationComplex {
  const validId = assertIdentifier(id, 'createCoordinationComplex', 'id');
  const raw = assertPlainObject(options, 'createCoordinationComplex', 'options');
  rejectUnknownKeys(
    raw,
    [
      'formula',
      'centralMetal',
      'oxidationState',
      'dElectrons',
      'ligand',
      'ligandFieldStrength',
      'coordinationNumber',
      'denticity',
      'deltaSplittingCm1',
      'pairingEnergyCm1',
      'logBeta',
      'meta',
    ],
    'createCoordinationComplex'
  );

  const oxidationState = validateRange(
    options.oxidationState,
    -2,
    8,
    'createCoordinationComplex',
    'oxidationState'
  );
  const dElectrons = Math.round(
    validateRange(options.dElectrons, 0, 10, 'createCoordinationComplex', 'dElectrons')
  );
  if (
    options.coordinationNumber !== 2 &&
    options.coordinationNumber !== 4 &&
    options.coordinationNumber !== 6
  ) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'createCoordinationComplex',
      'Số phối trí (coordinationNumber) phải là 2, 4 hoặc 6.',
      { field: 'coordinationNumber', received: options.coordinationNumber }
    );
  }
  const denticity =
    options.denticity !== undefined
      ? Math.round(validateRange(options.denticity, 1, 6, 'createCoordinationComplex', 'denticity'))
      : 1;

  return deepFreeze({
    kind: 'coordination-complex',
    id: validId,
    formula: String(options.formula),
    centralMetal: String(options.centralMetal),
    oxidationState,
    dElectrons,
    ligand: String(options.ligand),
    ligandFieldStrength: options.ligandFieldStrength,
    coordinationNumber: options.coordinationNumber,
    denticity,
    ...(options.deltaSplittingCm1 !== undefined
      ? {
          deltaSplittingCm1: validatePositive(
            options.deltaSplittingCm1,
            'createCoordinationComplex',
            'deltaSplittingCm1'
          ),
        }
      : {}),
    ...(options.pairingEnergyCm1 !== undefined
      ? {
          pairingEnergyCm1: validatePositive(
            options.pairingEnergyCm1,
            'createCoordinationComplex',
            'pairingEnergyCm1'
          ),
        }
      : {}),
    ...(options.logBeta !== undefined
      ? { logBeta: validateFinite(options.logBeta, 'createCoordinationComplex', 'logBeta') }
      : {}),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateTitrationExperimentOptions {
  readonly kindType: TitrationKind;
  readonly analyteName: string;
  readonly titrantName: string;
  readonly analyteVolumeMl: number;
  readonly analyteConcentrationM: number;
  readonly titrantConcentrationM: number;
  readonly pKa?: number | undefined;
  readonly maxTitrantVolumeMl?: number | undefined;
  readonly trialsMl?: readonly number[] | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createTitrationExperiment(
  id: Identifier,
  options: CreateTitrationExperimentOptions
): TitrationExperiment {
  const validId = assertIdentifier(id, 'createTitrationExperiment', 'id');
  const raw = assertPlainObject(options, 'createTitrationExperiment', 'options');
  rejectUnknownKeys(
    raw,
    [
      'kindType',
      'analyteName',
      'titrantName',
      'analyteVolumeMl',
      'analyteConcentrationM',
      'titrantConcentrationM',
      'pKa',
      'maxTitrantVolumeMl',
      'trialsMl',
      'meta',
    ],
    'createTitrationExperiment'
  );

  const analyteVolumeMl = validatePositive(
    options.analyteVolumeMl,
    'createTitrationExperiment',
    'analyteVolumeMl'
  );
  const analyteConcentrationM = validatePositive(
    options.analyteConcentrationM,
    'createTitrationExperiment',
    'analyteConcentrationM'
  );
  const titrantConcentrationM = validatePositive(
    options.titrantConcentrationM,
    'createTitrationExperiment',
    'titrantConcentrationM'
  );

  return deepFreeze({
    kind: 'titration-experiment',
    id: validId,
    kindType: options.kindType,
    analyteName: String(options.analyteName),
    titrantName: String(options.titrantName),
    analyteVolumeMl,
    analyteConcentrationM,
    titrantConcentrationM,
    ...(options.pKa !== undefined
      ? { pKa: validateRange(options.pKa, -2, 14, 'createTitrationExperiment', 'pKa') }
      : {}),
    ...(options.maxTitrantVolumeMl !== undefined
      ? {
          maxTitrantVolumeMl: validatePositive(
            options.maxTitrantVolumeMl,
            'createTitrationExperiment',
            'maxTitrantVolumeMl'
          ),
        }
      : {}),
    ...(options.trialsMl !== undefined ? { trialsMl: [...options.trialsMl] } : {}),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

export interface CreateMoleculeGraphOptions {
  readonly name: string;
  readonly smiles?: string | undefined;
  readonly atoms: readonly { readonly index: number; readonly element: string; readonly implicitH?: number | undefined }[];
  readonly bonds: readonly { readonly from: number; readonly to: number; readonly order: 1 | 2 | 3 | 1.5 }[];
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createMoleculeGraph(
  id: Identifier,
  options: CreateMoleculeGraphOptions
): MoleculeGraph {
  const validId = assertIdentifier(id, 'createMoleculeGraph', 'id');
  const raw = assertPlainObject(options, 'createMoleculeGraph', 'options');
  rejectUnknownKeys(raw, ['name', 'smiles', 'atoms', 'bonds', 'meta'], 'createMoleculeGraph');

  if (!Array.isArray(options.atoms) || options.atoms.length === 0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'createMoleculeGraph',
      'Đồ thị phân tử phải có ít nhất 1 nguyên tử.',
      { field: 'atoms' }
    );
  }

  return deepFreeze({
    kind: 'molecule-graph',
    id: validId,
    name: String(options.name),
    ...(options.smiles !== undefined ? { smiles: options.smiles } : {}),
    atoms: options.atoms.map((a) => ({ ...a })),
    bonds: options.bonds.map((b) => ({ ...b })),
    ...(options.meta !== undefined ? { meta: options.meta } : {}),
  });
}

/**
 * Curated textbook presets for fuels and fertilizers so educators can construct
 * realistic Vietnam high-school / Olympiad applied chemistry examples in 1 call.
 */
export const FUEL_PRESETS: Readonly<Record<'methane' | 'gasoline' | 'ethanol' | 'hydrogen' | 'lpg-propane', CombustibleFuel>> = deepFreeze({
  methane: createCombustibleFuel('fuel_ch4', {
    name: 'Methane (Khí thiên nhiên)',
    formula: 'CH4',
    state: 'gas',
    fireClass: 'C',
    molarMass: 16.04,
    lelPct: 5.0,
    uelPct: 15.0,
    flashPointC: -188,
    autoIgnitionC: 537,
    enthalpyCombustionKJ: -890.4,
    carbonAtoms: 1,
    hydrogenAtoms: 4,
    oxygenAtoms: 0,
  }),
  gasoline: createCombustibleFuel('fuel_gasoline', {
    name: 'Xăng thương phẩm (C8H18 đại diện)',
    formula: 'C8H18',
    state: 'liquid',
    fireClass: 'B',
    molarMass: 114.23,
    lelPct: 1.4,
    uelPct: 7.6,
    flashPointC: -43,
    autoIgnitionC: 280,
    enthalpyCombustionKJ: -5470.5,
    carbonAtoms: 8,
    hydrogenAtoms: 18,
    oxygenAtoms: 0,
  }),
  ethanol: createCombustibleFuel('fuel_ethanol', {
    name: 'Ethanol sinh học',
    formula: 'C2H5OH',
    state: 'liquid',
    fireClass: 'B',
    molarMass: 46.07,
    lelPct: 3.3,
    uelPct: 19.0,
    flashPointC: 13,
    autoIgnitionC: 365,
    enthalpyCombustionKJ: -1366.8,
    carbonAtoms: 2,
    hydrogenAtoms: 6,
    oxygenAtoms: 1,
  }),
  hydrogen: createCombustibleFuel('fuel_h2', {
    name: 'Hydrogen',
    formula: 'H2',
    state: 'gas',
    fireClass: 'C',
    molarMass: 2.016,
    lelPct: 4.0,
    uelPct: 75.0,
    flashPointC: -253,
    autoIgnitionC: 500,
    enthalpyCombustionKJ: -285.8,
    carbonAtoms: 0,
    hydrogenAtoms: 2,
    oxygenAtoms: 0,
  }),
  'lpg-propane': createCombustibleFuel('fuel_c3h8', {
    name: 'Propane (Khí LPG)',
    formula: 'C3H8',
    state: 'gas',
    fireClass: 'C',
    molarMass: 44.1,
    lelPct: 2.1,
    uelPct: 9.5,
    flashPointC: -104,
    autoIgnitionC: 470,
    enthalpyCombustionKJ: -2220.0,
    carbonAtoms: 3,
    hydrogenAtoms: 8,
    oxygenAtoms: 0,
  }),
});

export const FERTILIZER_PRESETS: Readonly<
  Record<
    'urea' | 'ammonium-nitrate' | 'ammonium-sulfate' | 'superphosphate-single' | 'superphosphate-double' | 'fused-phosphate' | 'potassium-chloride' | 'potassium-sulfate' | 'ammophos' | 'nitrophoska' | 'hydrated-lime',
    Fertilizer
  >
> = deepFreeze({
  urea: createFertilizer('fert_urea', {
    name: 'Đạm Urea',
    chemicalFormula: '(NH2)2CO',
    category: 'nitrogen',
    purityPct: 98.6,
    nPct: 46.0,
    p2o5Pct: 0,
    k2oPct: 0,
    phNature: 'neutral',
    containsAmmonium: false,
    containsNitrate: false,
    containsWaterSolublePhosphate: false,
    containsLimeOrAlkali: false,
  }),
  'ammonium-nitrate': createFertilizer('fert_nh4no3', {
    name: 'Đạm Ammonium Nitrate',
    chemicalFormula: 'NH4NO3',
    category: 'nitrogen',
    purityPct: 97.0,
    nPct: 33.95,
    p2o5Pct: 0,
    k2oPct: 0,
    phNature: 'acidic',
    containsAmmonium: true,
    containsNitrate: true,
  }),
  'ammonium-sulfate': createFertilizer('fert_nh4_2so4', {
    name: 'Đạm SA (Ammonium Sulfate)',
    chemicalFormula: '(NH4)2SO4',
    category: 'nitrogen',
    purityPct: 99.0,
    nPct: 21.0,
    p2o5Pct: 0,
    k2oPct: 0,
    phNature: 'acidic',
    containsAmmonium: true,
  }),
  'superphosphate-single': createFertilizer('fert_ssp', {
    name: 'Supephotphat đơn',
    chemicalFormula: 'Ca(H2PO4)2 + 2CaSO4',
    category: 'phosphorus',
    purityPct: 100,
    nPct: 0,
    p2o5Pct: 16.5,
    k2oPct: 0,
    phNature: 'acidic',
    containsWaterSolublePhosphate: true,
  }),
  'superphosphate-double': createFertilizer('fert_dsp', {
    name: 'Supephotphat kép',
    chemicalFormula: 'Ca(H2PO4)2',
    category: 'phosphorus',
    purityPct: 75.0,
    nPct: 0,
    p2o5Pct: 45.5,
    k2oPct: 0,
    phNature: 'acidic',
    containsWaterSolublePhosphate: true,
  }),
  'fused-phosphate': createFertilizer('fert_fmp', {
    name: 'Phân lân nung chảy',
    chemicalFormula: 'Ca3(PO4)2·MgSiO3',
    category: 'phosphorus',
    purityPct: 100,
    nPct: 0,
    p2o5Pct: 16.0,
    k2oPct: 0,
    phNature: 'alkaline',
    containsWaterSolublePhosphate: false,
    containsLimeOrAlkali: true,
  }),
  'potassium-chloride': createFertilizer('fert_kcl', {
    name: 'Phân Kali Clorua (MOP)',
    chemicalFormula: 'KCl',
    category: 'potassium',
    purityPct: 95.0,
    nPct: 0,
    p2o5Pct: 0,
    k2oPct: 60.0,
    phNature: 'neutral',
  }),
  'potassium-sulfate': createFertilizer('fert_k2so4', {
    name: 'Phân Kali Sulfate (SOP)',
    chemicalFormula: 'K2SO4',
    category: 'potassium',
    purityPct: 92.5,
    nPct: 0,
    p2o5Pct: 0,
    k2oPct: 50.0,
    phNature: 'neutral',
  }),
  ammophos: createFertilizer('fert_ammophos', {
    name: 'Phân phức hợp Amophos (MAP/DAP)',
    chemicalFormula: 'NH4H2PO4 + (NH4)2HPO4',
    category: 'npk-complex',
    purityPct: 100,
    nPct: 12.0,
    p2o5Pct: 52.0,
    k2oPct: 0,
    phNature: 'acidic',
    containsAmmonium: true,
    containsWaterSolublePhosphate: true,
  }),
  nitrophoska: createFertilizer('fert_nitrophoska', {
    name: 'Phân hỗn hợp Nitrophoska 16-16-8',
    chemicalFormula: '(NH4)2HPO4 + KNO3',
    category: 'npk-complex',
    purityPct: 100,
    nPct: 16.0,
    p2o5Pct: 16.0,
    k2oPct: 8.0,
    phNature: 'neutral',
    containsAmmonium: true,
    containsNitrate: true,
    containsWaterSolublePhosphate: true,
  }),
  'hydrated-lime': createFertilizer('fert_lime', {
    name: 'Vôi tôi khử chua',
    chemicalFormula: 'Ca(OH)2',
    category: 'amendment',
    purityPct: 92.0,
    nPct: 0,
    p2o5Pct: 0,
    k2oPct: 0,
    phNature: 'alkaline',
    containsLimeOrAlkali: true,
  }),
});
