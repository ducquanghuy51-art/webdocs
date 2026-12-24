// ============================================================================
// fastappliedchemistry/types — Shared Contracts, Domain Entities & SceneIR Types
// ============================================================================

export type Identifier = string;
export type AngleUnit = 'deg' | 'rad';
export type Locale = 'vi' | 'en';

export interface BaseEntity<K extends string> {
  readonly kind: K;
  readonly id: Identifier;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export type Payload<K extends string, T extends Record<string, unknown>> = Readonly<
  { readonly kind: K } & T
>;

export interface MathValue {
  readonly value: number | null;
  readonly exact?: string | undefined;
  readonly display: string;
}

export interface BigRat {
  readonly num: bigint;
  readonly den: bigint;
}

export interface GlobalSetupOptions {
  readonly locale?: Locale | undefined;
  readonly theme?: ThemeId | undefined;
  readonly tolerance?: number | undefined;
  readonly seed?: number | null | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly precision?: number | undefined;
}

export interface FastAppliedChemistryContext {
  readonly kind: 'context';
  readonly locale: Locale;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

// ============================================================================
// Error Contracts (12 standard ErrorCodes)
// ============================================================================

export type ErrorCode =
  | 'INVALID_OPTION'
  | 'INVALID_ID'
  | 'MISSING_FIELD'
  | 'NOT_FOUND'
  | 'DUPLICATE_ID'
  | 'WRONG_KIND'
  | 'INVALID_INPUT'
  | 'PARSE_ERROR'
  | 'COMPUTATION_FAILED'
  | 'LIMIT_EXCEEDED'
  | 'ABORTED'
  | 'IO_ERROR'
  | 'INVALID_SCENE'
  | 'SCHEMA_VERSION_UNSUPPORTED'
  | 'PACKAGE_ID_MISMATCH'
  | 'INVALID_CANVAS_TARGET'
  | 'UNSUPPORTED_LAYER'
  | 'RENDER_FAILED';

export interface ErrorDetails {
  readonly field?: string | undefined;
  readonly expected?: string | undefined;
  readonly received?: unknown;
  readonly unknownKeys?: readonly string[] | undefined;
  readonly hint?: string | undefined;
  readonly cause?: unknown;
}

// ============================================================================
// Theme Contracts (12 WCAG AA ThemeIds)
// ============================================================================

export type ThemeId =
  | 'sgk-vietnam'
  | 'nordic-textbook'
  | 'ams-classic'
  | 'swiss-editorial'
  | 'architect-sketch'
  | 'manuscript-parchment'
  | 'exam-universal'
  | 'blueprint-cad'
  | 'chalkboard-atelier'
  | 'cinema-dark'
  | 'obsidian-glass'
  | 'risograph-studio';

export interface ThemeMeta {
  readonly name: string;
  readonly mode: 'light' | 'dark';
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: 'book' | 'editorial' | 'technical' | 'presentation';
}

export interface ThemeSlots {
  readonly canvas: string;
  readonly grid: string;
  readonly axis: string;
  readonly ink: string;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly highlight: string;
  readonly muted: string;
  readonly series: readonly [string, string, string, string, string, string];
}

export interface ThemeSpec {
  readonly id: ThemeId;
  readonly meta: ThemeMeta;
  readonly showBackground: boolean;
  readonly slots: ThemeSlots;
}

// ============================================================================
// Domain 1: Fire & Explosion Chemistry
// ============================================================================

export type FireClass = 'A' | 'B' | 'C' | 'D' | 'F';
export type FuelState = 'solid' | 'liquid' | 'gas' | 'metal' | 'cooking-oil' | 'dust';
export type ExtinguishingAgent =
  | 'water'
  | 'foam'
  | 'co2'
  | 'dry-powder-abc'
  | 'class-d-powder'
  | 'wet-chemical';

export interface CombustibleFuel extends BaseEntity<'combustible-fuel'> {
  readonly name: string;
  readonly formula: string;
  readonly state: FuelState;
  readonly fireClass: FireClass;
  readonly molarMass: number; // g/mol
  readonly lelPct: number; // % vol lower explosion limit
  readonly uelPct: number; // % vol upper explosion limit
  readonly flashPointC: number; // °C
  readonly autoIgnitionC: number; // °C
  readonly enthalpyCombustionKJ: number; // kJ/mol (negative for exothermic)
  readonly carbonAtoms: number;
  readonly hydrogenAtoms: number;
  readonly oxygenAtoms: number;
}

export interface FireTriangleInput {
  readonly fuel: CombustibleFuel;
  readonly fuelConcentrationPct: number;
  readonly oxygenPct: number;
  readonly ambientTempC: number;
  readonly ignitionSourceTempC?: number | undefined;
  readonly hasSpark?: boolean | undefined;
}

export type ExplosionZone = 'below-lel-lean' | 'explosive-range' | 'above-uel-rich';

export type FireTriangleResult = Payload<
  'fire-triangle-analysis',
  {
    readonly fuelId: Identifier;
    readonly fuelName: string;
    readonly hasFuel: boolean;
    readonly hasOxidizer: boolean;
    readonly hasHeat: boolean;
    readonly ignitionPossible: boolean;
    readonly explosionRisk: boolean;
    readonly zone: ExplosionZone;
    readonly lelPct: number;
    readonly uelPct: number;
    readonly fuelConcentrationPct: number;
    readonly flashPointC: number;
    readonly autoIgnitionC: number;
    readonly oxygenPct: number;
    readonly safetyMarginToLelPct: number;
    readonly explanation: string;
    readonly preventionMeasures: readonly string[];
  }
>;

export interface FireClassificationInput {
  readonly material: string;
  readonly fireClass?: FireClass | undefined;
  readonly proposedAgent?: ExtinguishingAgent | undefined;
  readonly electricalHazard?: boolean | undefined;
}

export interface HazardWarning {
  readonly severity: 'critical' | 'warning' | 'info';
  readonly agent: ExtinguishingAgent;
  readonly reason: string;
  readonly reactionEquation?: string | undefined;
}

export type FireClassificationResult = Payload<
  'fire-classification',
  {
    readonly fireClass: FireClass;
    readonly classDescription: string;
    readonly recommendedAgents: readonly ExtinguishingAgent[];
    readonly forbiddenAgents: readonly ExtinguishingAgent[];
    readonly proposedAgentSafe: boolean | null;
    readonly warnings: readonly HazardWarning[];
  }
>;

export interface CombustionExplosionOptions {
  readonly massGrams: number;
  readonly chamberVolumeLiters?: number | undefined;
  readonly initialTempC?: number | undefined;
  readonly initialPressureAtm?: number | undefined;
  readonly particleDiameterMicron?: number | undefined;
  readonly turbulenceFactor?: number | undefined;
}

export type CombustionExplosionResult = Payload<
  'combustion-explosion',
  {
    readonly fuelName: string;
    readonly formula: string;
    readonly balancedEquation: string;
    readonly molesBurned: MathValue;
    readonly heatReleasedKJ: MathValue;
    readonly o2RequiredMol: MathValue;
    readonly airVolumeSTP_L: MathValue;
    readonly productGasMol: MathValue;
    readonly estimatedPeakTempK: MathValue;
    readonly estimatedPeakPressureAtm: MathValue;
    readonly overpressureBar: MathValue;
    readonly dustExplosionIndex: string;
    readonly rateFactors: readonly string[];
  }
>;

// ============================================================================
// Domain 2: Fertilizers & Agrochemistry
// ============================================================================

export type FertilizerCategory = 'nitrogen' | 'phosphorus' | 'potassium' | 'npk-complex' | 'micronutrient' | 'amendment';
export type FertilizerPhNature = 'acidic' | 'neutral' | 'alkaline';

export interface Fertilizer extends BaseEntity<'fertilizer'> {
  readonly name: string;
  readonly chemicalFormula: string;
  readonly category: FertilizerCategory;
  readonly purityPct: number;
  readonly nPct: number;
  readonly p2o5Pct: number;
  readonly k2oPct: number;
  readonly phNature: FertilizerPhNature;
  readonly containsAmmonium: boolean;
  readonly containsNitrate: boolean;
  readonly containsWaterSolublePhosphate: boolean;
  readonly containsLimeOrAlkali: boolean;
  readonly pricePerKg?: number | undefined;
}

export type FertilizerNutritionResult = Payload<
  'fertilizer-nutrition',
  {
    readonly fertilizerId: Identifier;
    readonly name: string;
    readonly formula: string;
    readonly purityPct: number;
    readonly nPct: MathValue;
    readonly p2o5Pct: MathValue;
    readonly k2oPct: MathValue;
    readonly totalNutritionPct: MathValue;
    readonly gradeLabel: string;
    readonly classification: string;
  }
>;

export interface NpkBlendInput {
  readonly nitrogenSource: Fertilizer;
  readonly phosphorusSource: Fertilizer;
  readonly potassiumSource: Fertilizer;
  readonly targetN_Kg: number;
  readonly targetP2O5_Kg: number;
  readonly targetK2O_Kg: number;
  readonly totalBatchKg?: number | undefined;
}

export type NpkBlendResult = Payload<
  'npk-blend',
  {
    readonly feasible: boolean;
    readonly components: readonly {
      readonly fertilizerId: Identifier;
      readonly name: string;
      readonly massKg: number;
      readonly massFractionPct: number;
    }[];
    readonly fillerMassKg: number;
    readonly totalMassKg: number;
    readonly achievedN_Pct: MathValue;
    readonly achievedP2O5_Pct: MathValue;
    readonly achievedK2O_Pct: MathValue;
    readonly npkRatio: string;
    readonly warnings: readonly string[];
  }
>;

export interface FertilizerIncompatibility {
  readonly pair: readonly [string, string];
  readonly severity: 'critical' | 'caution';
  readonly mechanism: string;
  readonly reactionEquation?: string | undefined;
  readonly recommendation: string;
}

export type FertilizerCompatibilityResult = Payload<
  'fertilizer-compatibility',
  {
    readonly compatible: boolean;
    readonly checkedCount: number;
    readonly issues: readonly FertilizerIncompatibility[];
    readonly summary: string;
  }
>;

export interface CropFertilizerPlanInput {
  readonly cropName: string;
  readonly areaHectares: number;
  readonly targetN_KgPerHa: number;
  readonly targetP2O5_KgPerHa: number;
  readonly targetK2O_KgPerHa: number;
  readonly soilRainfallMmPerYear?: number | undefined;
  readonly fertilizers: readonly [Fertilizer, Fertilizer, Fertilizer];
}

export type CropFertilizerPlanResult = Payload<
  'crop-fertilizer-plan',
  {
    readonly cropName: string;
    readonly areaHectares: number;
    readonly totalN_Kg: MathValue;
    readonly totalP2O5_Kg: MathValue;
    readonly totalK2O_Kg: MathValue;
    readonly recommendedDoses: readonly {
      readonly fertilizerName: string;
      readonly massKg: number;
      readonly kgPerHa: number;
    }[];
    readonly nitrateLeachingRisk: 'low' | 'moderate' | 'high';
    readonly eutrophicationRisk: 'low' | 'moderate' | 'high';
    readonly environmentalNotes: readonly string[];
  }
>;

// ============================================================================
// Domain 3: Petroleum & Refining
// ============================================================================

export interface CrudeOilFeed extends BaseEntity<'crude-oil-feed'> {
  readonly name: string;
  readonly apiGravity: number;
  readonly sulfurPct: number;
  readonly massTonnes: number;
  readonly yieldsPct?: Readonly<Record<string, number>> | undefined;
}

export interface DistillationFraction {
  readonly id: string;
  readonly name: string;
  readonly boilingRangeC: readonly [number, number];
  readonly carbonRange: string;
  readonly yieldPct: number;
  readonly massTonnes: number;
  readonly trayLevel: number; // 1 (bottom) to 7 (top)
  readonly primaryUses: string;
}

export type FractionalDistillationResult = Payload<
  'fractional-distillation',
  {
    readonly feedName: string;
    readonly apiGravity: number;
    readonly crudeGrade: 'light' | 'medium' | 'heavy';
    readonly sulfurClass: 'sweet' | 'sour';
    readonly totalMassTonnes: number;
    readonly furnaceTempC: number;
    readonly fractions: readonly DistillationFraction[];
  }
>;

export type RefiningProcessType = 'thermal-cracking' | 'catalytic-cracking' | 'catalytic-reforming' | 'hydrodesulfurization';

export interface RefiningProcessInput {
  readonly feedMassTonnes: number;
  readonly feedCarbonLength?: number | undefined;
  readonly sulfurPct?: number | undefined;
  readonly initialOctane?: number | undefined;
  readonly temperatureC?: number | undefined;
  readonly catalyst?: string | undefined;
}

export type RefiningProcessResult = Payload<
  'refining-process',
  {
    readonly processType: RefiningProcessType;
    readonly processLabel: string;
    readonly conditions: string;
    readonly representativeReaction: string;
    readonly feedMassTonnes: number;
    readonly gasolineYieldPct: MathValue;
    readonly octaneGain: MathValue;
    readonly resultingOctane: MathValue;
    readonly sulfurRemovedPct: MathValue;
    readonly h2ConsumedOrProducedKg: MathValue;
    readonly productDistribution: readonly { readonly product: string; readonly pct: number; readonly massTonnes: number }[];
  }
>;

export interface FuelBlendComponent {
  readonly name: string;
  readonly volumePct: number;
  readonly octaneNumber?: number | undefined;
  readonly densityKgPerL?: number | undefined;
  readonly carbonMassFraction?: number | undefined;
}

export interface OctaneBiofuelOptions {
  readonly fuelConsumptionLPer100Km?: number | undefined;
  readonly distanceKm?: number | undefined;
  readonly fuelVolumeLiters?: number | undefined;
}

export type OctaneBiofuelResult = Payload<
  'octane-biofuel',
  {
    readonly blendLabel: string;
    readonly isBiofuel: boolean;
    readonly ethanolPct: number;
    readonly researchOctaneNumber: MathValue;
    readonly antiKnockGrade: string;
    readonly co2PerLiterKg: MathValue;
    readonly totalCo2Kg: MathValue;
    readonly co2ReductionVsPureGasolinePct: MathValue;
    readonly components: readonly {
      readonly name: string;
      readonly volumePct: number;
      readonly octane: number;
      readonly co2KgPerL: number;
    }[];
  }
>;

// ============================================================================
// Domain 4: Organic Reaction Mechanisms
// ============================================================================

export type BondCleavageType = 'homolytic' | 'heterolytic';
export type IntermediateType = 'radical' | 'carbocation' | 'carbanion';
export type CarbonDegree = 'methyl' | 'primary' | 'secondary' | 'tertiary' | 'allylic' | 'benzylic';

export interface OrganicSpeciesSpec {
  readonly label: string;
  readonly formula: string;
  readonly intermediateType: IntermediateType;
  readonly degree: CarbonDegree;
  readonly alphaHydrogens: number;
  readonly electronDonatingGroups?: number | undefined;
  readonly electronWithdrawingGroups?: number | undefined;
  readonly resonanceStructures?: number | undefined;
}

export interface OrganicSubstrate extends BaseEntity<'organic-substrate'> {
  readonly name: string;
  readonly formula: string;
  readonly degree: CarbonDegree;
  readonly functionalGroup: 'alkane' | 'alkene' | 'haloalkane' | 'arene' | 'carbonyl';
  readonly substituent?: string | undefined;
  readonly leavingGroup?: string | undefined;
  readonly nucleophileOrReagent?: string | undefined;
  readonly solvent?: 'polar-protic' | 'polar-aprotic' | 'nonpolar' | undefined;
}

export type BondCleavageStabilityResult = Payload<
  'bond-cleavage-stability',
  {
    readonly cleavageType: BondCleavageType;
    readonly intermediateType: IntermediateType;
    readonly rankedSpecies: readonly {
      readonly rank: number;
      readonly label: string;
      readonly formula: string;
      readonly stabilityScore: number;
      readonly hyperconjugationCount: number;
      readonly factors: readonly string[];
    }[];
    readonly orderExpression: string;
    readonly electronicSummary: string;
  }
>;

export type MechanismKind = 'S_R' | 'A_E' | 'S_N1' | 'S_N2' | 'E1' | 'E2' | 'S_EAr' | 'A_N';

export interface MechanismStep {
  readonly stepNumber: number;
  readonly title: string;
  readonly equation: string;
  readonly rateDetermining: boolean;
  readonly arrowFlow: string;
  readonly intermediate: string;
  readonly description: string;
}

export interface OrganicMechanismInput {
  readonly substrate: OrganicSubstrate;
  readonly reagent: string;
  readonly condition?: string | undefined;
}

export type OrganicMechanismResult = Payload<
  'organic-mechanism',
  {
    readonly mechanism: MechanismKind;
    readonly mechanismName: string;
    readonly substrateName: string;
    readonly reagent: string;
    readonly rateLaw: string;
    readonly stereochemistry: string;
    readonly selectivityRule: string;
    readonly majorProduct: string;
    readonly directingEffect?: 'ortho/para' | 'meta' | undefined;
    readonly steps: readonly MechanismStep[];
  }
>;

// ============================================================================
// Domain 5: Advanced Coordination Chemistry
// ============================================================================

export type LigandFieldStrength = 'weak' | 'moderate' | 'strong';
export type ComplexGeometry = 'linear' | 'tetrahedral' | 'square-planar' | 'octahedral';
export type HybridizationType = 'sp' | 'sp3' | 'dsp2' | 'd2sp3' | 'sp3d2';

export interface CoordinationComplex extends BaseEntity<'coordination-complex'> {
  readonly formula: string;
  readonly centralMetal: string;
  readonly oxidationState: number;
  readonly dElectrons: number;
  readonly ligand: string;
  readonly ligandFieldStrength: LigandFieldStrength;
  readonly coordinationNumber: 2 | 4 | 6;
  readonly denticity: number;
  readonly deltaSplittingCm1?: number | undefined; // Δ_o or Δ_t in cm^-1
  readonly pairingEnergyCm1?: number | undefined; // P in cm^-1
  readonly logBeta?: number | undefined;
}

export type ComplexVBResult = Payload<
  'complex-vb-analysis',
  {
    readonly formula: string;
    readonly centralMetalIon: string;
    readonly dElectrons: number;
    readonly hybridization: HybridizationType;
    readonly geometry: ComplexGeometry;
    readonly orbitalType: 'inner-orbital' | 'outer-orbital' | 'standard';
    readonly unpairedElectrons: number;
    readonly magnetism: 'paramagnetic' | 'diamagnetic';
    readonly spinOnlyMagneticMomentBM: MathValue;
    readonly explanation: string;
  }
>;

export type ComplexCFTResult = Payload<
  'complex-cft-analysis',
  {
    readonly formula: string;
    readonly geometry: 'octahedral' | 'tetrahedral' | 'square-planar';
    readonly spinState: 'high-spin' | 'low-spin' | 'unique';
    readonly dElectrons: number;
    readonly configuration: string;
    readonly lowerOrbitalsElectrons: number;
    readonly upperOrbitalsElectrons: number;
    readonly unpairedElectrons: number;
    readonly deltaCm1: MathValue;
    readonly deltaKJPerMol: MathValue;
    readonly cfseInDelta: MathValue;
    readonly cfseKJPerMol: MathValue;
    readonly absorbedWavelengthNm: MathValue;
    readonly absorbedColor: string;
    readonly observedColor: string;
    readonly observedHex: string;
  }
>;

export interface ComplexEquilibriumInput {
  readonly metalName: string;
  readonly ligandName: string;
  readonly metalConcentrationM: number;
  readonly ligandConcentrationM: number;
  readonly stoichiometryN: number;
  readonly logBeta: number;
  readonly isChelate?: boolean | undefined;
  readonly analyteVolumeMl?: number | undefined;
}

export type ComplexEquilibriumResult = Payload<
  'complex-equilibrium',
  {
    readonly complexFormula: string;
    readonly logBeta: number;
    readonly betaValue: MathValue;
    readonly freeMetalConcentrationM: MathValue;
    readonly complexConcentrationM: MathValue;
    readonly pM: MathValue;
    readonly formationPct: MathValue;
    readonly chelateStabilization: string;
    readonly equivalenceVolumeMl?: MathValue | undefined;
    readonly applications: readonly string[];
  }
>;

// ============================================================================
// Domain 6: Lab Practice, GHS & Cheminformatics
// ============================================================================

export type TitrationKind = 'strong-acid-strong-base' | 'weak-acid-strong-base' | 'redox-fe2-kmno4';

export interface TitrationExperiment extends BaseEntity<'titration-experiment'> {
  readonly kindType: TitrationKind;
  readonly analyteName: string;
  readonly titrantName: string;
  readonly analyteVolumeMl: number;
  readonly analyteConcentrationM: number;
  readonly titrantConcentrationM: number;
  readonly pKa?: number | undefined;
  readonly maxTitrantVolumeMl?: number | undefined;
  readonly trialsMl?: readonly number[] | undefined;
}

export interface TitrationPoint {
  readonly volumeMl: number;
  readonly yValue: number; // pH or E (V)
}

export type TitrationCurveResult = Payload<
  'titration-curve',
  {
    readonly experimentId: Identifier;
    readonly kindType: TitrationKind;
    readonly yAxisLabel: string;
    readonly equivalenceVolumeMl: MathValue;
    readonly equivalenceYValue: MathValue;
    readonly recommendedIndicator: string;
    readonly points: readonly TitrationPoint[];
    readonly trialStats?: {
      readonly meanMl: MathValue;
      readonly stdDevMl: MathValue;
      readonly relativeErrorPct: MathValue;
    } | undefined;
  }
>;

export type LabExperimentKind = 'ester-synthesis' | 'saponification' | 'qualitative-id' | 'error-analysis' | 'ghs-safety';

export interface LabExperimentInput {
  readonly kind: LabExperimentKind;
  readonly acidMol?: number | undefined;
  readonly alcoholMol?: number | undefined;
  readonly equilibriumK?: number | undefined;
  readonly esterFormula?: string | undefined;
  readonly esterMassGrams?: number | undefined;
  readonly naohMol?: number | undefined;
  readonly measuredValues?: readonly number[] | undefined;
  readonly trueValue?: number | undefined;
  readonly chemicalName?: string | undefined;
  readonly observedTest?: string | undefined;
}

export type LabExperimentResult = Payload<
  'lab-experiment',
  {
    readonly experimentKind: LabExperimentKind;
    readonly title: string;
    readonly primaryMetric: MathValue;
    readonly secondaryMetric?: MathValue | undefined;
    readonly procedureSteps: readonly string[];
    readonly ghsPictograms: readonly string[];
    readonly safetyPrecautions: readonly string[];
    readonly conclusions: readonly string[];
  }
>;

export type BalancedEquationResult = Payload<
  'balanced-equation',
  {
    readonly input: string;
    readonly balanced: string;
    readonly reactants: readonly { readonly formula: string; readonly coefficient: number }[];
    readonly products: readonly { readonly formula: string; readonly coefficient: number }[];
    readonly coefficientsRat: readonly BigRat[];
    readonly elementsConserved: readonly string[];
    readonly method: 'linear-algebra-nullspace-bigrat';
  }
>;

export type MolecularMassResult = Payload<
  'molecular-mass',
  {
    readonly formula: string;
    readonly averageMass: MathValue;
    readonly monoisotopicMass: MathValue;
    readonly atomCounts: Readonly<Record<string, number>>;
    readonly elementalCompositionPct: readonly {
      readonly element: string;
      readonly count: number;
      readonly massPct: number;
    }[];
  }
>;

export interface MoleculeGraph extends BaseEntity<'molecule-graph'> {
  readonly name: string;
  readonly smiles?: string | undefined;
  readonly atoms: readonly { readonly index: number; readonly element: string; readonly implicitH?: number | undefined }[];
  readonly bonds: readonly { readonly from: number; readonly to: number; readonly order: 1 | 2 | 3 | 1.5 }[];
}

export type MolecularGraphAnalysisResult = Payload<
  'molecular-graph-analysis',
  {
    readonly name: string;
    readonly smiles: string;
    readonly molecularFormula: string;
    readonly heavyAtomCount: number;
    readonly bondCount: number;
    readonly ringCount: number;
    readonly degreeOfUnsaturation: number;
    readonly vertexDegrees: readonly number[];
    readonly maxDegree: number;
    readonly wienerIndex: number;
    readonly isAromatic: boolean;
  }
>;

// ============================================================================
// SceneIR & Drivers Contracts (./ir, ./svg, ./canvas)
// ============================================================================

export type Point2D = readonly [number, number];

export interface Bounds2D {
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
}

export interface Viewport2D {
  readonly width: number;
  readonly height: number;
  readonly padding: {
    readonly top: number;
    readonly right: number;
    readonly bottom: number;
    readonly left: number;
  };
  readonly bounds: Bounds2D;
}

export interface SceneLatexLabel {
  readonly id: string;
  readonly at: Point2D;
  readonly text: string;
  readonly latex: string;
  readonly layerId: string;
}

export type PrimitiveStyle = {
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly strokeWidth?: number | undefined;
  readonly strokeDasharray?: string | undefined;
  readonly opacity?: number | undefined;
  readonly fontSize?: number | undefined;
  readonly fontWeight?: string | number | undefined;
  readonly fontFamily?: string | undefined;
  readonly textAnchor?: 'start' | 'middle' | 'end' | undefined;
  readonly dominantBaseline?: 'auto' | 'middle' | 'hanging' | 'alphabetic' | undefined;
  readonly cornerRadius?: number | undefined;
};

export type ScenePrimitive =
  | ({
      readonly kind: 'line';
      readonly id: string;
      readonly from: Point2D;
      readonly to: Point2D;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'polyline';
      readonly id: string;
      readonly points: readonly Point2D[];
      readonly closed?: boolean | undefined;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'polygon';
      readonly id: string;
      readonly points: readonly Point2D[];
    } & PrimitiveStyle)
  | ({
      readonly kind: 'rect';
      readonly id: string;
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'circle';
      readonly id: string;
      readonly center: Point2D;
      readonly radius: number;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'ellipse';
      readonly id: string;
      readonly center: Point2D;
      readonly rx: number;
      readonly ry: number;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'arrow';
      readonly id: string;
      readonly from: Point2D;
      readonly to: Point2D;
      readonly headSize?: number | undefined;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'curved-arrow';
      readonly id: string;
      readonly from: Point2D;
      readonly control: Point2D;
      readonly to: Point2D;
      readonly headSize?: number | undefined;
      readonly doubleBarbed?: boolean | undefined;
    } & PrimitiveStyle)
  | ({
      readonly kind: 'text';
      readonly id: string;
      readonly at: Point2D;
      readonly text: string;
      readonly latex?: string | undefined;
      readonly rotationDeg?: number | undefined;
    } & PrimitiveStyle);

export interface SceneLayer extends SceneLayerBase {
  readonly kind: 'primitives' | 'latex-labels';
  readonly id: string;
  readonly label?: string | undefined;
  readonly labels?: readonly SceneMetadataValue[] | undefined;
  readonly primitives: readonly ScenePrimitive[];
}

export type PackageId = 'fastgeo' | 'fastcalc' | 'fastgraph' | 'faststats' | 'fastmechanicdynamics' | 'fastthermodynamics' | 'fastelectromagnetics' | 'fastnuclearquantum' | 'fastgeneralchemistry' | 'fastinorganicchemistry' | 'fastorganicchemistry' | 'fastappliedchemistry';

export interface SceneViewport {
  readonly x: readonly [min: number, max: number];
  readonly y: readonly [min: number, max: number];
  readonly padding: readonly [top: number, right: number, bottom: number, left: number];
}

export type SceneMetadataValue = string | number | boolean | null | readonly SceneMetadataValue[] | { readonly [key: string]: SceneMetadataValue };

export interface SceneLayerBase {
  readonly id: string;
  readonly kind: string;
  readonly visible: boolean;
}

export interface SceneIR {
  readonly kind: 'scene-ir';
  readonly schemaVersion: 1;
  readonly packageId: PackageId;
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: SceneViewport;
  readonly layers: readonly SceneLayer[];
  readonly title: string | null;
  readonly metadata: Readonly<Record<string, SceneMetadataValue>>;
}

export interface SceneBuilderOptions {
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | undefined;
  readonly title?: string | undefined;
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
  readonly bounds?: Bounds2D | undefined;
  readonly padding?: Partial<Viewport2D['padding']> | undefined;
  readonly metadata?: Readonly<Record<string, SceneMetadataValue>> | undefined;
}

export interface RenderOptions {
  readonly themeId?: string | undefined;
  readonly background?: string | null | undefined;
  readonly scale?: number | undefined;
}

export interface SvgRenderOptions extends RenderOptions {
  readonly title?: string | null | undefined;
  readonly description?: string | null | undefined;
}

export interface CanvasRenderOptions extends RenderOptions {
  readonly clear?: boolean | undefined;
}

export interface CanvasRenderSummary {
  readonly width: number;
  readonly height: number;
  readonly drawCalls: number;
  readonly layersRendered: number;
}



/**
 * Minimal pure-TS Canvas 2D interface so ./canvas has zero DOM dependencies.
 */
export interface Canvas2DContextLike {
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  globalAlpha: number;
  font: string;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
  save(): void;
  restore(): void;
  scale(x: number, y: number): void;
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number): void;
  ellipse(
    x: number,
    y: number,
    radiusX: number,
    radiusY: number,
    rotation: number,
    startAngle: number,
    endAngle: number
  ): void;
  setLineDash(segments: number[]): void;
  fill(): void;
  stroke(): void;
  fillText(text: string, x: number, y: number): void;
}

export interface HitTestMatch {
  readonly layerId: string;
  readonly primitiveId: string;
  readonly kind: ScenePrimitive['kind'];
  readonly distance: number;
}

// ============================================================================
// Serialization & Data Table Contracts (./serialization)
// ============================================================================

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly align?: 'left' | 'right' | 'center' | undefined;
  readonly unit?: string | undefined;
}

export interface DataTable {
  readonly kind: 'data-table';
  readonly title: string;
  readonly columns: readonly DataTableColumn[];
  readonly rows: readonly Readonly<Record<string, string | number | boolean | null>>[];
}

export interface SerializedEnvelope<T = unknown> {
  readonly schemaVersion: '2.0';
  readonly package: 'fastappliedchemistry';
  readonly data: T;
}

/** Canvas element or equivalent host providing a 2D context. */
export interface CanvasLike {
  readonly width: number;
  readonly height: number;
  getContext(contextId: '2d'): Canvas2DContextLike | null;
}
