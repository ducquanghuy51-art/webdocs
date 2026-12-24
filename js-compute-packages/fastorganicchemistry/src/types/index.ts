/**
 * FastOrganicChemistry v2 — Core & Domain Type Contracts
 * Pure TypeScript ESM, zero runtime dependencies, strictly immutable.
 */

export type Identifier = string;

export type AngleUnit = 'deg' | 'rad';

export type LocaleCode = 'vi' | 'en';

export interface BaseEntity<K extends string = string> {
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
  readonly locale?: LocaleCode | undefined;
  readonly theme?: ThemeId | undefined;
  readonly tolerance?: number | undefined;
  readonly seed?: number | null | undefined;
  readonly angleUnit?: AngleUnit | undefined;
  readonly precision?: number | undefined;
}

export interface GlobalSetupState {
  readonly locale: LocaleCode;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

export interface FastOrganicChemistryContext {
  readonly locale: LocaleCode;
  readonly theme: ThemeId;
  readonly tolerance: number;
  readonly seed: number | null;
  readonly angleUnit: AngleUnit;
  readonly precision: number;
}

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
  readonly hint?: string | undefined;
  readonly extra?: Readonly<Record<string, unknown>> | undefined;
  readonly cause?: unknown;
}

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

export type ThemeMode = 'light' | 'dark';

export interface ThemeMeta {
  readonly name: string;
  readonly mode: ThemeMode;
  readonly printSafe: boolean;
  readonly colorblindSafe: boolean;
  readonly category: 'textbook' | 'editorial' | 'technical' | 'studio';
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
  readonly series: readonly string[];
}

export interface ThemeSpec {
  readonly id: ThemeId;
  readonly meta: ThemeMeta;
  readonly showBackground: boolean;
  readonly slots: ThemeSlots;
}

/* ============================================================================
 * SceneIR & Rendering Types
 * ============================================================================ */

export type Point2D = readonly [number, number];

export interface ViewportBounds {
  readonly x: readonly [number, number];
  readonly y: readonly [number, number];
}

export interface InternalViewport {
  readonly bounds: ViewportBounds;
  readonly width: number;
  readonly height: number;
  readonly padding: readonly [number, number, number, number];
}

export interface SceneLinePrimitive {
  readonly type: 'line';
  readonly id: string;
  readonly from: Point2D;
  readonly to: Point2D;
  readonly stroke?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly opacity?: number | undefined;
}

export interface ScenePolylinePrimitive {
  readonly type: 'polyline';
  readonly id: string;
  readonly points: readonly Point2D[];
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly closed?: boolean | undefined;
  readonly opacity?: number | undefined;
}

export interface SceneCirclePrimitive {
  readonly type: 'circle';
  readonly id: string;
  readonly center: Point2D;
  readonly radius: number;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly width?: number | undefined;
  readonly dash?: readonly number[] | undefined;
  readonly opacity?: number | undefined;
}

export interface SceneRectPrimitive {
  readonly type: 'rect';
  readonly id: string;
  readonly at: Point2D;
  readonly width: number;
  readonly height: number;
  readonly rx?: number | undefined;
  readonly stroke?: string | undefined;
  readonly fill?: string | undefined;
  readonly strokeWidth?: number | undefined;
  readonly opacity?: number | undefined;
}

export interface SceneArrowPrimitive {
  readonly type: 'arrow';
  readonly id: string;
  readonly from: Point2D;
  readonly to: Point2D;
  readonly stroke?: string | undefined;
  readonly width?: number | undefined;
  readonly headSize?: number | undefined;
  readonly doubleHead?: boolean | undefined;
  readonly curved?: boolean | undefined;
  readonly curveOffset?: number | undefined;
}

export interface SceneTextPrimitive {
  readonly type: 'text';
  readonly id: string;
  readonly at: Point2D;
  readonly text: string;
  readonly latex?: string | undefined;
  readonly fill?: string | undefined;
  readonly fontSize?: number | undefined;
  readonly fontWeight?: 'normal' | 'medium' | 'bold' | undefined;
  readonly align?: 'start' | 'middle' | 'end' | undefined;
  readonly baseline?: 'alphabetic' | 'middle' | 'hanging' | undefined;
}

export type ScenePrimitive =
  | SceneLinePrimitive
  | ScenePolylinePrimitive
  | SceneCirclePrimitive
  | SceneRectPrimitive
  | SceneArrowPrimitive
  | SceneTextPrimitive;

export interface SceneLayer extends SceneLayerBase {
  readonly kind: 'primitives' | 'latex-labels';
  readonly id: string;
  readonly label?: string | undefined;
  readonly step?: number | undefined;
  readonly labels?: readonly SceneMetadataValue[] | undefined;
  readonly primitives: readonly ScenePrimitive[];
}

export interface SceneLatexLabel {
  readonly id: string;
  readonly layerId: string;
  readonly at: Point2D;
  readonly text: string;
  readonly latex: string;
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
  readonly grid?: boolean | undefined;
  readonly showAxes?: boolean | undefined;
  readonly padding?: readonly [number, number, number, number] | undefined;
  readonly title?: string | undefined;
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

export interface Canvas2DContextLike {
  save(): void;
  restore(): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
  arc(x: number, y: number, r: number, startAngle: number, endAngle: number): void;
  fill(): void;
  stroke(): void;
  fillText(text: string, x: number, y: number): void;
  setLineDash(segments: number[]): void;
  scale(x: number, y: number): void;
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  lineCap: string;
  lineJoin: string;
  globalAlpha: number;
  font: string;
  textAlign: string;
  textBaseline: string;
}

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly align?: 'left' | 'right' | 'center' | undefined;
}

export interface DataTable {
  readonly kind: 'data-table';
  readonly title: string;
  readonly columns: readonly DataTableColumn[];
  readonly rows: readonly Readonly<Record<string, string | number | boolean | null>>[];
}

/* ============================================================================
 * Organic Chemistry Domain Entity & Result Types
 * ============================================================================ */

export type OrganicElementSymbol = 'C' | 'H' | 'O' | 'N' | 'Cl' | 'Br' | 'I' | 'F' | 'S';

export type FunctionalGroupType =
  | 'alkane'
  | 'alkene'
  | 'alkyne'
  | 'arene'
  | 'haloalkane'
  | 'alcohol'
  | 'phenol'
  | 'ether'
  | 'aldehyde'
  | 'ketone'
  | 'carboxylic_acid'
  | 'ester'
  | 'amine'
  | 'amino_acid'
  | 'amide'
  | 'nitro';

export interface ElementCounts {
  readonly C: number;
  readonly H: number;
  readonly O?: number | undefined;
  readonly N?: number | undefined;
  readonly Cl?: number | undefined;
  readonly Br?: number | undefined;
  readonly I?: number | undefined;
  readonly F?: number | undefined;
  readonly S?: number | undefined;
}

export interface FullElementCounts {
  readonly C: number;
  readonly H: number;
  readonly O: number;
  readonly N: number;
  readonly Cl: number;
  readonly Br: number;
  readonly I: number;
  readonly F: number;
  readonly S: number;
}

export interface OrganicFormulaEntity extends BaseEntity<'organic-formula'> {
  readonly counts: FullElementCounts;
  readonly formulaString: string;
  readonly molarMass: number;
  readonly degreeOfUnsaturation: number;
}

export interface FunctionalGroupEntity extends BaseEntity<'functional-group'> {
  readonly groupType: FunctionalGroupType;
  readonly symbol: string;
  readonly iupacSuffix: string;
  readonly iupacPrefix: string;
  readonly position?: number | undefined;
  readonly polarity: 'nonpolar' | 'polar' | 'ionic';
}

export type BondOrder = 1 | 2 | 3 | 'aromatic';

export interface MoleculeAtom {
  readonly id: string;
  readonly element: OrganicElementSymbol | string;
  readonly label?: string | undefined;
  readonly x: number;
  readonly y: number;
  readonly implicitH?: number | undefined;
  readonly highlightGroup?: FunctionalGroupType | undefined;
  readonly carbonDegree?: 1 | 2 | 3 | 4 | undefined;
}

export interface MoleculeBond {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly order: BondOrder;
  readonly highlight?: boolean | undefined;
}

export interface OrganicMoleculeEntity extends BaseEntity<'organic-molecule'> {
  readonly name: string;
  readonly iupacName: string;
  readonly formula: string;
  readonly condensedFormula: string;
  readonly atoms: readonly MoleculeAtom[];
  readonly bonds: readonly MoleculeBond[];
  readonly functionalGroups: readonly FunctionalGroupType[];
  readonly molarMass: number;
  readonly degreeOfUnsaturation: number;
  readonly aromaticRings?: readonly (readonly string[])[] | undefined;
}

export interface IrPeak {
  readonly wavenumber: number;
  readonly transmittance: number;
  readonly width?: number | undefined;
  readonly shape?: 'broad' | 'sharp' | 'medium' | undefined;
  readonly label?: string | undefined;
}

export interface IrSpectrumEntity extends BaseEntity<'ir-spectrum'> {
  readonly compoundName: string;
  readonly peaks: readonly IrPeak[];
}

export interface MsFragment {
  readonly mz: number;
  readonly intensity: number;
  readonly formula?: string | undefined;
  readonly isMolecularIon?: boolean | undefined;
}

export interface MsSpectrumEntity extends BaseEntity<'ms-spectrum'> {
  readonly compoundName: string;
  readonly fragments: readonly MsFragment[];
  readonly molecularIonMz: number;
}

export type PolymerMechanism = 'addition' | 'condensation';
export type PolymerMaterialClass = 'plastic' | 'fiber' | 'rubber' | 'adhesive' | 'composite';

export interface PolymerEntity extends BaseEntity<'polymer'> {
  readonly name: string;
  readonly code: string;
  readonly monomers: readonly string[];
  readonly repeatUnitFormula: string;
  readonly repeatUnitMass: number;
  readonly mechanism: PolymerMechanism;
  readonly materialClass: PolymerMaterialClass;
  readonly degreeOfPolymerization: number;
  readonly averageMolarMass: number;
}

export interface ReactionSchemeStep {
  readonly id: string;
  readonly reactant: string;
  readonly reagent: string;
  readonly condition?: string | undefined;
  readonly product: string;
  readonly reactionType: string;
  readonly equationLatex?: string | undefined;
}

export interface ReactionSchemeEntity extends BaseEntity<'reaction-scheme'> {
  readonly title: string;
  readonly steps: readonly ReactionSchemeStep[];
}

/* --- Domain Compute Results --- */

export interface ClassificationResult {
  readonly kind: 'classification-result';
  readonly formula: string;
  readonly primaryClass: FunctionalGroupType | 'hydrocarbon-derivative';
  readonly functionalGroups: readonly FunctionalGroupType[];
  readonly degreeOfUnsaturation: number;
  readonly piBondsAndRingsSummary: string;
  readonly carbonDegrees: Readonly<{
    readonly primary: number;
    readonly secondary: number;
    readonly tertiary: number;
    readonly quaternary: number;
  }>;
  readonly homologousSeries: string;
}

export interface PurificationInput {
  readonly components: readonly {
    readonly name: string;
    readonly state: 'solid' | 'liquid';
    readonly boilingPointC?: number | undefined;
    readonly solubilityWater?: 'high' | 'low' | 'insoluble' | undefined;
    readonly solubilityOrganic?: 'high' | 'low' | 'insoluble' | undefined;
    readonly polarity?: 'polar' | 'nonpolar' | 'moderate' | undefined;
  }[];
  readonly miscible?: boolean | undefined;
  readonly heatSensitive?: boolean | undefined;
}

export interface PurificationRecommendation {
  readonly kind: 'purification-recommendation';
  readonly method: 'simple-distillation' | 'fractional-distillation' | 'liquid-extraction' | 'recrystallization' | 'column-chromatography';
  readonly methodVi: string;
  readonly rationale: string;
  readonly conditions: readonly string[];
  readonly deltaBoilingPointC: number | null;
}

export interface ElementalAnalysisInput {
  readonly mode: 'percent' | 'combustion';
  readonly percentC?: number | undefined;
  readonly percentH?: number | undefined;
  readonly percentO?: number | undefined;
  readonly percentN?: number | undefined;
  readonly percentCl?: number | undefined;
  readonly percentBr?: number | undefined;
  readonly sampleMassG?: number | undefined;
  readonly massCO2G?: number | undefined;
  readonly massH2OG?: number | undefined;
  readonly volumeN2L_dkc?: number | undefined;
  readonly molarVolumeL?: number | undefined;
}

export interface EmpiricalFormulaResult {
  readonly kind: 'empirical-formula-result';
  readonly empiricalFormula: string;
  readonly counts: Readonly<Record<string, number>>;
  readonly exactRatios: Readonly<Record<string, BigRat>>;
  readonly empiricalMolarMass: number;
  readonly elementalPercents: Readonly<Record<string, number>>;
}

export interface MolecularFormulaResult {
  readonly kind: 'molecular-formula-result';
  readonly empiricalFormula: string;
  readonly molecularFormula: string;
  readonly multiplierN: number;
  readonly molarMass: number;
  readonly degreeOfUnsaturation: number;
  readonly counts: Readonly<Record<string, number>>;
}

export interface IrBandMatch {
  readonly wavenumber: number;
  readonly transmittance: number;
  readonly bond: string;
  readonly functionalGroup: FunctionalGroupType | 'C-H' | 'C=C' | 'C#C';
  readonly description: string;
  readonly confidence: 'high' | 'medium';
}

export interface IrAnalysisResult {
  readonly kind: 'ir-analysis-result';
  readonly compoundName: string;
  readonly matches: readonly IrBandMatch[];
  readonly detectedGroups: readonly string[];
  readonly summary: string;
}

export interface MsAnalysisResult {
  readonly kind: 'ms-analysis-result';
  readonly compoundName: string;
  readonly molecularIonMz: number;
  readonly basePeakMz: number;
  readonly nitrogenRule: 'odd-nitrogens' | 'even-or-zero-nitrogens';
  readonly neutralLosses: readonly {
    readonly deltaMz: number;
    readonly fromMz: number;
    readonly toMz: number;
    readonly candidateLoss: string;
  }[];
}

export interface IsomerRecord {
  readonly id: string;
  readonly iupacName: string;
  readonly condensedFormula: string;
  readonly category: 'chain' | 'position' | 'functional' | 'cis-trans';
  readonly hasCisTrans: boolean;
  readonly functionalGroup: FunctionalGroupType;
}

export interface IsomerEnumerationResult {
  readonly kind: 'isomer-enumeration-result';
  readonly formula: string;
  readonly degreeOfUnsaturation: number;
  readonly totalStructuralIsomers: number;
  readonly totalWithStereoisomers: number;
  readonly isomers: readonly IsomerRecord[];
}

export interface IupacNameSpec {
  readonly classType:
    | 'alkane'
    | 'alkene'
    | 'alkyne'
    | 'alcohol'
    | 'aldehyde'
    | 'ketone'
    | 'carboxylic_acid'
    | 'ester'
    | 'amine'
    | 'arene';
  readonly mainChainCarbons: number;
  readonly principalLocant?: number | undefined;
  readonly substituents?: readonly { readonly locant: number; readonly group: string }[] | undefined;
  readonly stereo?: 'cis' | 'trans' | 'E' | 'Z' | undefined;
  readonly alkoxyCarbons?: number | undefined;
  readonly arenePositions?: readonly ('o' | 'm' | 'p' | number)[] | undefined;
}

export interface IupacNameResult {
  readonly kind: 'iupac-name-result';
  readonly iupacName: string;
  readonly rootChain: string;
  readonly suffix: string;
  readonly numberingRule: string;
}

export interface AlkaneHalogenationResult {
  readonly kind: 'alkane-halogenation-result';
  readonly alkaneName: string;
  readonly halogen: 'Cl2' | 'Br2';
  readonly distinctMonoProducts: number;
  readonly positions: readonly {
    readonly carbonLabel: string;
    readonly carbonDegree: 1 | 2 | 3;
    readonly equivalentHydrogens: number;
    readonly relativeRate: number;
    readonly percentage: number;
    readonly productName: string;
  }[];
  readonly majorProduct: string;
}

export interface CrackingOctaneInput {
  readonly alkaneCarbons?: number | undefined;
  readonly blend?: readonly { readonly name: string; readonly volumeFraction: number; readonly octaneRating: number }[] | undefined;
}

export interface CrackingOctaneResult {
  readonly kind: 'cracking-octane-result';
  readonly crackingPairs: readonly { readonly alkane: string; readonly alkene: string; readonly equation: string }[];
  readonly blendOctaneNumber: MathValue;
  readonly antiknockGrade: string;
}

export interface MarkovnikovInput {
  readonly substrate: string;
  readonly substrateType: 'alkene' | 'alkyne';
  readonly leftSubstituentsH: number;
  readonly rightSubstituentsH: number;
  readonly reagent: 'H2' | 'Br2' | 'Cl2' | 'HBr' | 'HCl' | 'H2O' | 'KMnO4' | 'AgNO3/NH3';
  readonly isTerminalAlkyne?: boolean | undefined;
}

export interface MarkovnikovResult {
  readonly kind: 'markovnikov-result';
  readonly substrate: string;
  readonly reagent: string;
  readonly ruleApplied: string;
  readonly majorProduct: string;
  readonly minorProduct: string | null;
  readonly observation: string;
  readonly equation: string;
}

export interface AreneSubstitutionResult {
  readonly kind: 'arene-substitution-result';
  readonly substituent: string;
  readonly directingEffect: 'ortho-para-activating' | 'ortho-para-deactivating' | 'meta-deactivating';
  readonly reactivityVsBenzene: 'faster' | 'slower' | 'reference';
  readonly majorPositions: readonly ('ortho' | 'meta' | 'para')[];
  readonly majorProducts: readonly string[];
  readonly sideChainOxidationProduct: string | null;
}

export interface ZaitsevInput {
  readonly haloalkaneName: string;
  readonly halogen: 'Cl' | 'Br' | 'I';
  readonly betaCarbonLeftH: number;
  readonly betaCarbonRightH: number;
  readonly medium: 'aqueous-NaOH' | 'alcoholic-KOH';
  readonly majorAlkeneName?: string | undefined;
  readonly minorAlkeneName?: string | undefined;
}

export interface ZaitsevResult {
  readonly kind: 'zaitsev-result';
  readonly mechanism: 'SN-hydrolysis' | 'E-elimination-Zaitsev';
  readonly majorProduct: string;
  readonly minorProduct: string | null;
  readonly ruleExplanation: string;
  readonly equation: string;
}

export interface AlcoholAnalysisInput {
  readonly name: string;
  readonly formula: string;
  readonly carbonCount: number;
  readonly ohCount: number;
  readonly vicinalOh: boolean;
  readonly degree: 1 | 2 | 3;
  readonly moles?: number | undefined;
}

export interface AlcoholAnalysisResult {
  readonly kind: 'alcohol-analysis-result';
  readonly name: string;
  readonly degree: 1 | 2 | 3;
  readonly hBondStrength: 'strong-polyol' | 'moderate-monol';
  readonly estimatedBoilingPointC: number;
  readonly h2MolesWithNa: number;
  readonly cuoOxidationProduct: string;
  readonly dehydration140C: string;
  readonly dehydration170C: string;
  readonly formsCuOH2Complex: boolean;
}

export interface PhenolReactivityResult {
  readonly kind: 'phenol-reactivity-result';
  readonly acidStrengthOrder: readonly string[];
  readonly pKa: number;
  readonly reactsWithNa: boolean;
  readonly reactsWithNaOH: boolean;
  readonly reactsWithNaHCO3: boolean;
  readonly br2WaterProduct: string;
  readonly hno3Product: string;
  readonly mutualInfluenceNote: string;
}

export interface CarbonylTestInput {
  readonly name: string;
  readonly groupType: 'aldehyde' | 'ketone' | 'alcohol';
  readonly isFormaldehyde?: boolean | undefined;
  readonly hasMethylCarbonylOrCarbinol?: boolean | undefined;
  readonly moles?: number | undefined;
}

export interface CarbonylTestResult {
  readonly kind: 'carbonyl-test-result';
  readonly name: string;
  readonly reductionProduct: string;
  readonly tollensPositive: boolean;
  readonly agMolesProduced: number;
  readonly cuOH2HeatedPositive: boolean;
  readonly iodoformPositive: boolean;
  readonly hcnAdditionProduct: string;
}

export interface AcidStrengthItem {
  readonly name: string;
  readonly formula: string;
  readonly pKa: number;
  readonly inductiveNote: string;
}

export interface AcidStrengthComparisonResult {
  readonly kind: 'acid-strength-comparison';
  readonly rankedStrongestToWeakest: readonly (AcidStrengthItem & { readonly Ka: number; readonly rank: number })[];
  readonly strongest: string;
  readonly weakest: string;
}

export interface FischerEsterificationInput {
  readonly acidName: string;
  readonly alcoholName: string;
  readonly acidMoles: number;
  readonly alcoholMoles: number;
  readonly kc?: number | undefined;
  readonly actualEsterMoles?: number | undefined;
}

export interface FischerEsterificationResult {
  readonly kind: 'fischer-esterification-result';
  readonly esterName: string;
  readonly kc: number;
  readonly equilibriumEsterMoles: number;
  readonly equilibriumAcidMoles: number;
  readonly equilibriumAlcoholMoles: number;
  readonly equilibriumWaterMoles: number;
  readonly theoreticalYieldPercent: number;
  readonly actualYieldPercent: number;
  readonly limitingReagent: 'acid' | 'alcohol' | 'stoichiometric';
  readonly shiftStrategies: readonly string[];
}

export interface EsterHydrolysisInput {
  readonly esterName: string;
  readonly esterFormula: string;
  readonly esterMolarMass: number;
  readonly esterMoles: number;
  readonly esterType: 'monoester' | 'diester' | 'triester' | 'phenyl-ester';
  readonly medium: 'acid' | 'alkali';
  readonly alkali?: 'NaOH' | 'KOH' | undefined;
  readonly alkaliMoles?: number | undefined;
  readonly acidPartMass?: number | undefined;
  readonly alcoholPartMass?: number | undefined;
  readonly yieldPercent?: number | undefined;
}

export interface EsterHydrolysisResult {
  readonly kind: 'ester-hydrolysis-result';
  readonly esterName: string;
  readonly medium: 'acid' | 'alkali';
  readonly reversible: boolean;
  readonly stoichiometryRatioAlkaliToEster: number;
  readonly alkaliConsumedMoles: number;
  readonly saltMassG: number;
  readonly alcoholOrWaterMassG: number;
  readonly massConservationCheck: MathValue;
  readonly productsSummary: string;
}

export interface LipidIndicesInput {
  readonly name: string;
  readonly molarMass: number;
  readonly doubleBondsPerMolecule: number;
  readonly freeFattyAcidMgKohPerG?: number | undefined;
  readonly sampleMassG?: number | undefined;
}

export interface LipidIndicesResult {
  readonly kind: 'lipid-indices-result';
  readonly name: string;
  readonly acidValue: number;
  readonly esterValue: number;
  readonly saponificationValue: number;
  readonly iodineValue: number;
  readonly h2MolesForHydrogenation: number;
  readonly h2VolumeDkcl: number;
  readonly stateAtRoomTemp: 'liquid-oil' | 'solid-fat';
}

export interface SurfactantInput {
  readonly name: string;
  readonly formula: string;
  readonly kind: 'soap' | 'synthetic-detergent';
  readonly tailCarbons: number;
  readonly headGroup: string;
}

export interface SurfactantAnalysisResult {
  readonly kind: 'surfactant-analysis-result';
  readonly name: string;
  readonly hydrophilicHead: string;
  readonly hydrophobicTail: string;
  readonly hardWaterPrecipitate: boolean;
  readonly hardWaterNote: string;
  readonly micelleMechanism: readonly string[];
}

export interface CarbohydrateAnalysisResult {
  readonly kind: 'carbohydrate-analysis-result';
  readonly name: string;
  readonly category: 'monosaccharide' | 'disaccharide' | 'polysaccharide';
  readonly formula: string;
  readonly molarMassUnit: number;
  readonly formsSummary: string;
  readonly glycosidicBond: string | null;
  readonly isReducingSugar: boolean;
  readonly dissolvesCuOH2: boolean;
  readonly tollensPositive: boolean;
  readonly decolorizesBr2Water: boolean;
  readonly iodineColorTest: string;
  readonly schweizerSoluble: boolean;
  readonly quantitativeYield?: Readonly<{
    readonly reaction: string;
    readonly inputMassG: number;
    readonly efficiencyPercent: number;
    readonly productName: string;
    readonly productMassG: number;
  }> | undefined;
}

export interface AmineAnalysisResult {
  readonly kind: 'amine-analysis-result';
  readonly name: string;
  readonly formula: string;
  readonly degree: 1 | 2 | 3;
  readonly isAromatic: boolean;
  readonly pKb: number;
  readonly baseStrengthVsAmmonia: 'stronger' | 'weaker' | 'similar';
  readonly litmusColor: 'blue' | 'unchanged';
  readonly hno2Product: string;
  readonly br2WaterObservation: string;
}

export interface AminoAcidIsoelectricInput {
  readonly name: string;
  readonly code: string;
  readonly pKa1: number;
  readonly pKa2: number;
  readonly pKaSideChain?: number | undefined;
  readonly sideChainType?: 'neutral' | 'acidic' | 'basic' | undefined;
  readonly testPh?: number | undefined;
}

export interface AminoAcidIsoelectricResult {
  readonly kind: 'amino-acid-isoelectric-result';
  readonly name: string;
  readonly pI: number;
  readonly dominantFormAtTestPh: 'cation' | 'zwitterion' | 'anion';
  readonly netChargeSign: '+' | '0' | '-';
  readonly testPh: number;
  readonly polyamideCondensationNote: string;
}

export interface PeptideHydrolysisInput {
  readonly sequence: readonly string[];
  readonly peptideMoles: number;
  readonly reagent?: 'H2O' | 'HCl' | 'NaOH' | undefined;
  readonly partialFragmentLength?: number | undefined;
}

export interface PeptideHydrolysisResult {
  readonly kind: 'peptide-hydrolysis-result';
  readonly sequenceLabel: string;
  readonly residueCount: number;
  readonly peptideBondCount: number;
  readonly peptideMolarMass: number;
  readonly biuretPositive: boolean;
  readonly waterConsumedMoles: number;
  readonly reagentConsumedMoles: number;
  readonly totalProductMassG: number;
  readonly possiblePartialFragments: readonly string[];
}

export interface PolymerAnalysisInput {
  readonly name: string;
  readonly code: string;
  readonly repeatUnitMass: number;
  readonly averageMolarMass?: number | undefined;
  readonly degreeN?: number | undefined;
  readonly mechanism: PolymerMechanism;
  readonly materialClass: PolymerMaterialClass;
  readonly copolymerMonomerBMass?: number | undefined;
  readonly copolymerRatioAtoB?: number | undefined;
}

export interface PolymerAnalysisResult {
  readonly kind: 'polymer-analysis-result';
  readonly name: string;
  readonly code: string;
  readonly mechanism: PolymerMechanism;
  readonly materialClass: PolymerMaterialClass;
  readonly degreeOfPolymerization: number;
  readonly averageMolarMass: number;
  readonly copolymerMassFractionA: number | null;
  readonly typicalApplications: readonly string[];
}

/** Canvas element or equivalent host providing a 2D context. */
export interface CanvasLike {
  readonly width: number;
  readonly height: number;
  getContext(contextId: '2d'): Canvas2DContextLike | null;
}
