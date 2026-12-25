import type {
  VariationSign,
  VariationTableViewProps,
  NumberLineInterval,
  NumberLineViewProps,
} from '../math/index.js';
import type {
  BoxPlotGroup,
  HeatmapMatrixViewProps,
  PieDonutChartViewProps,
  PieDonutSlice,
  ScatterPoint,
  ScatterRegressionViewProps,
} from '../charts/index.js';
import type { BohrAtomViewProps } from '../chemistry/index.js';
import type {
  HessCycleDiagramViewProps,
  HessStepArrow,
} from '../chemistry/index.js';
import type {
  EnergyLevelItem,
  EnergyLevelViewProps,
  NuclearDecayCurveViewProps,
  PhasorDiagramViewProps,
  PhasorVectorSpec,
} from '../physics/index.js';
import type { TraceTableStep, TraceTableViewProps } from '../code/index.js';
import type { DomainVisualBaseProps } from '../theme.js';

export interface VariationModelLike {
  readonly xValues: readonly string[];
  readonly derivativeSigns: readonly string[];
  readonly yValues: readonly string[];
  /** Cột của `buildVariationModel`: cho biết ký hiệu đạo hàm tại từng mốc. */
  readonly columns?: readonly { readonly derivativeSign: string }[];
}

/** fastcalc ghi `undef` cho khoảng hoặc phía mà hàm số không xác định. */
function readIntervalSign(sign: string): VariationSign {
  if (sign === '+' || sign === '-' || sign === '0') return sign;
  return '||';
}

function readVariationValue(value: string, x: string, index: number, last: number): string {
  const text = value.replace(/undef/g, '').trim();
  if (text === '') return '||';
  const infinite = (label: string) => /^[+\-−](?:∞|\\infty)$/.test(label);
  // Giá trị vô cực ở mút hữu hạn là giới hạn một bên.
  if (!infinite(text) || infinite(x)) return text;
  return index === 0 ? `|| ${text}` : index === last ? `${text} ||` : text;
}

/**
 * Adapt a fastcalc VariationModel into VariationTableViewProps.
 */
export function adaptVariationModelToProps(
  { xValues, derivativeSigns, yValues, columns }: VariationModelLike,
  overrides: Partial<DomainVisualBaseProps> & {
    readonly variableLabel?: string;
    readonly derivativeLabel?: string;
    readonly functionLabel?: string;
  } = {},
): VariationTableViewProps {
  const intervals = derivativeSigns.map(readIntervalSign);
  const last = xValues.length - 1;
  const signAtPoint = (index: number): VariationSign => (columns?.[index].derivativeSign.includes('|') ? '||' : '0');
  return {
    xValues,
    derivativeSigns:
      columns && intervals.length === last
        ? intervals.flatMap((sign, index) => (index === 0 ? [sign] : [signAtPoint(index), sign]))
        : intervals,
    yValues: yValues.map((value, index) => readVariationValue(value, xValues[index], index, last)),
    ...overrides,
  };
}

export interface DomainIntervalLike {
  readonly start?: number;
  readonly end?: number;
  readonly min?: number;
  readonly max?: number;
  readonly startInclusive?: boolean;
  readonly endInclusive?: boolean;
  readonly label?: string;
}

export interface DomainLike {
  readonly min?: number;
  readonly max?: number;
  readonly intervals?: readonly DomainIntervalLike[];
}

/**
 * Adapt a fastcalc domain object into NumberLineViewProps.
 */
export function adaptDomainToNumberLineProps(
  domain: DomainLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): NumberLineViewProps {
  const finite = (value: number | undefined) => (Number.isFinite(value) ? value : undefined);
  const intervals: NumberLineInterval[] = (domain.intervals ?? []).map((iv) => {
    // fastcalc ghi `±Infinity` cho phía kéo dài mãi; trục số để trống đầu mút đó.
    const start = finite(iv.start ?? iv.min);
    const end = finite(iv.end ?? iv.max);
    return {
      ...(start === undefined ? {} : { start, startInclusive: iv.startInclusive ?? true }),
      ...(end === undefined ? {} : { end, endInclusive: iv.endInclusive ?? true }),
      ...(iv.label === undefined ? {} : { label: iv.label }),
    };
  });
  const ends = intervals.flatMap(({ start, end }) => [start, end].filter((value) => value !== undefined));
  const margin = ends.length > 1 ? 1 : 5;

  return {
    min: finite(domain.min) ?? (ends.length ? Math.min(...ends) - margin : -5),
    max: finite(domain.max) ?? (ends.length ? Math.max(...ends) + margin : 5),
    intervals,
    ...overrides,
  };
}

export interface StatsSummaryLike {
  readonly min: number;
  readonly q1: number;
  readonly median: number;
  readonly q3: number;
  readonly max: number;
  /** Điểm ngoại lai; khi có thì `min`, `max` là đầu râu chứ không phải cực trị của mẫu. */
  readonly outliers?: readonly number[];
}

/**
 * Adapt a faststats summary into a BoxPlotGroup.
 */
export function adaptStatsSummaryToBoxGroup(
  label: string,
  summary: StatsSummaryLike,
): BoxPlotGroup {
  return {
    label,
    min: summary.min,
    q1: summary.q1,
    median: summary.median,
    q3: summary.q3,
    max: summary.max,
    ...(summary.outliers?.length ? { outliers: summary.outliers } : {}),
  };
}

export interface StatsRegressionLike {
  readonly slope: number;
  readonly intercept: number;
  readonly rSquared?: number;
}

/**
 * Adapt faststats regression parameters and points into ScatterRegressionViewProps.
 */
export function adaptStatsRegressionToScatterProps(
  points: readonly ScatterPoint[],
  regression: StatsRegressionLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ScatterRegressionViewProps {
  return {
    points,
    slope: regression.slope,
    intercept: regression.intercept,
    rSquared: regression.rSquared,
    ...overrides,
  };
}

export interface ElectronConfigLike {
  readonly symbol: string;
  readonly atomicNumber: number;
  readonly shells: readonly number[];
  readonly charge?: number;
  readonly condensedNotation?: string;
}

/**
 * Adapt fastgeneralchemistry ElectronConfigEntity into BohrAtomViewProps.
 */
export function adaptBohrConfigToProps(
  config: ElectronConfigLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): BohrAtomViewProps {
  return {
    symbol: config.symbol,
    atomicNumber: config.atomicNumber,
    shells: config.shells,
    charge: config.charge,
    condensedNotation: config.condensedNotation,
    ...overrides,
  };
}

export interface BohrLevelLike {
  readonly n?: number;
  readonly label?: string;
  readonly energyEv: number;
}

/**
 * Adapt fastatomic/fastquantum energy levels into EnergyLevelViewProps.
 */
export function adaptBohrLevelsToEnergyProps(
  levels: readonly BohrLevelLike[],
  overrides: Partial<DomainVisualBaseProps> = {},
): EnergyLevelViewProps {
  const mapped: EnergyLevelItem[] = levels.map((lvl, idx) => ({
    label: lvl.label ?? `n = ${lvl.n ?? idx + 1}`,
    energyEv: lvl.energyEv,
  }));
  return {
    levels: mapped,
    ...overrides,
  };
}

export interface GraphTraceLike {
  readonly visited?: readonly (string | number)[];
  readonly steps?: readonly {
    readonly step?: number | string;
    readonly current?: string | number;
    readonly frontier?: readonly (string | number)[];
    readonly distances?: Readonly<Record<string, number>>;
  }[];
}

/**
 * Adapt fastgraph traversal trace into TraceTableViewProps.
 */
export function adaptGraphTraceToTableProps(
  trace: GraphTraceLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): TraceTableViewProps {
  const steps: TraceTableStep[] = (trace.steps ?? []).map((st, idx) => ({
    step: st.step ?? idx + 1,
    values: {
      current: st.current ?? '',
      frontier: st.frontier ? st.frontier.join(', ') : '',
      distances: st.distances ? JSON.stringify(st.distances) : '',
    },
  }));

  if (steps.length === 0 && trace.visited) {
    trace.visited.forEach((node, idx) => {
      steps.push({
        step: idx + 1,
        values: { current: String(node), frontier: '', distances: '' },
      });
    });
  }

  return {
    columns: ['current', 'frontier', 'distances'],
    steps,
    ...overrides,
  };
}

import type { GeometryCanvasViewProps, GeometryPoint } from '../math/index.js';
import type {
  CircuitElement,
  ElectricCircuitViewProps,
  ForceVectorItem,
  ForceVectorViewProps,
  ThermoCycleDiagramViewProps,
  ThermoProcessKind,
  ThermoStatePoint,
} from '../physics/index.js';
import type {
  ElectrochemicalCellViewProps,
  MoleculeAtomNode,
  MoleculeBondEdge,
  MoleculeDiagramViewProps,
  TitrationBenchViewProps,
  TitrationPoint,
} from '../chemistry/index.js';

export interface GeoElementLike {
  readonly kind?: string;
  readonly id?: string;
  readonly label?: string;
  readonly x?: number;
  readonly y?: number;
  readonly cx?: number;
  readonly cy?: number;
  readonly r?: number;
  readonly from?: string;
  readonly to?: string;
}

/**
 * Adapt fastgeo geometric entities into GeometryCanvasViewProps.
 */
export function adaptGeoSceneToGeometryProps(
  elements: readonly GeoElementLike[],
  overrides: Partial<DomainVisualBaseProps> = {},
): GeometryCanvasViewProps {
  const points: GeometryPoint[] = [];
  const segments: { from: string; to: string }[] = [];
  const circles: { cx: number; cy: number; r: number }[] = [];

  for (const el of elements) {
    if (el.kind === 'point' || (typeof el.x === 'number' && typeof el.y === 'number')) {
      points.push({
        id: el.id ?? `P${points.length + 1}`,
        x: el.x ?? 0,
        y: el.y ?? 0,
        label: el.label ?? el.id,
      });
    } else if (el.kind === 'circle' && typeof el.cx === 'number' && typeof el.cy === 'number' && typeof el.r === 'number') {
      circles.push({ cx: el.cx, cy: el.cy, r: el.r });
    } else if (el.from && el.to) {
      segments.push({ from: el.from, to: el.to });
    }
  }

  return {
    points,
    segments,
    circles,
    ...overrides,
  };
}

export interface MechanicsForceLike {
  readonly label: string;
  readonly fx?: number;
  readonly fy?: number;
  readonly angleDeg?: number;
  readonly magnitude?: number;
}

/**
 * Adapt fastmechanicdynamics force vectors into ForceVectorViewProps.
 */
export function adaptMechanicsForcesToProps(
  forces: readonly MechanicsForceLike[],
  bodyLabel = 'm',
  overrides: Partial<DomainVisualBaseProps> = {},
): ForceVectorViewProps {
  const vectors: ForceVectorItem[] = forces.map((f) => {
    if (typeof f.angleDeg === 'number' && typeof f.magnitude === 'number') {
      return { label: f.label, angleDeg: f.angleDeg, magnitude: f.magnitude };
    }
    const fx = f.fx ?? 0;
    const fy = f.fy ?? 0;
    return {
      label: f.label,
      angleDeg: (Math.atan2(fy, fx) * 180) / Math.PI,
      magnitude: Math.hypot(fx, fy),
    };
  });

  return {
    vectors,
    bodyLabel,
    ...overrides,
  };
}

export interface ThermoCycleLike {
  readonly states?: readonly {
    readonly label?: string;
    readonly V?: number;
    readonly p?: number;
    readonly volume?: number;
    readonly pressure?: number;
  }[];
  /** Quá trình thứ i đi từ trạng thái thứ i sang trạng thái kế tiếp. */
  readonly processes?: readonly { readonly processType: ThermoProcessKind }[];
  readonly label?: string;
}

/**
 * Adapt fastthermodynamics Carnot/Otto cycle into ThermoCycleDiagramViewProps.
 * Trạng thái thiếu số liệu thành `NaN` để hình báo lỗi thay vì vẽ số bịa.
 */
export function adaptThermoCycleToProps(
  cycle: ThermoCycleLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ThermoCycleDiagramViewProps {
  const states: ThermoStatePoint[] = (cycle.states ?? []).map((st, idx) => ({
    label: st.label ?? `${idx + 1}`,
    volume: st.volume ?? st.V ?? Number.NaN,
    pressure: st.pressure ?? st.p ?? Number.NaN,
    nextProcess: cycle.processes?.[idx]?.processType,
  }));

  return {
    states,
    cycleLabel: cycle.label,
    // Gói tính toán trả về đơn vị SI.
    ...(cycle.processes ? { pressureUnit: 'Pa', volumeUnit: 'm³' } : {}),
    ...overrides,
  };
}

export interface EmCircuitInputLike {
  readonly elements?: readonly CircuitElement[];
  readonly currentLabel?: string;
  readonly resistanceOhm?: number;
  readonly voltageV?: number;
}

/**
 * Adapt fastelectromagnetics circuit/RLC values into ElectricCircuitViewProps.
 */
export function adaptEmCircuitToProps(
  input: EmCircuitInputLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ElectricCircuitViewProps {
  const elements: CircuitElement[] =
    input.elements && input.elements.length > 0
      ? [...input.elements]
      : [
          {
            id: 'src',
            kind: 'source',
            label: 'U',
            value: input.voltageV === undefined ? undefined : `${input.voltageV} V`,
          },
          {
            id: 'res',
            kind: 'resistor',
            label: 'R',
            value: input.resistanceOhm === undefined ? undefined : `${input.resistanceOhm} Ω`,
          },
        ];

  return {
    elements,
    currentLabel: input.currentLabel ?? 'I',
    ...overrides,
  };
}

export interface InorganicComplexLike {
  readonly centralMetal: string;
  readonly ligands: readonly { readonly formula: string; readonly count: number }[];
}

/**
 * Adapt fastinorganicchemistry coordination complex into MoleculeDiagramViewProps.
 */
export function adaptInorganicComplexToMoleculeProps(
  complex: InorganicComplexLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): MoleculeDiagramViewProps {
  const cx = 240;
  const cy = 140;
  const atoms: MoleculeAtomNode[] = [
    { id: 'metal', element: complex.centralMetal, x: cx, y: cy, emphasis: true },
  ];
  const bonds: MoleculeBondEdge[] = [];

  const ligandLabels = complex.ligands.flatMap((l) =>
    Array.from({ length: Math.max(1, l.count) }, () => l.formula),
  );
  const total = Math.max(1, ligandLabels.length);
  ligandLabels.forEach((label, idx) => {
    const angle = (2 * Math.PI * idx) / total - Math.PI / 2;
    const id = `lig-${idx}`;
    // `Cl-`, `SO₄²⁻`: phần điện tích đứng riêng ở góc trên của phối tử.
    const [, formula, charge] = label.normalize('NFKC').match(/^(.+?)\^?(\d?[+\-−])?$/) ?? [label, label];
    atoms.push({
      id,
      element: formula,
      charge,
      x: Math.round(cx + Math.cos(angle) * 86),
      y: Math.round(cy + Math.sin(angle) * 86),
    });
    bonds.push({ from: 'metal', to: id, order: 1 });
  });

  return {
    atoms,
    bonds,
    ...overrides,
  };
}

export interface OrganicMoleculeLike {
  readonly atoms: readonly {
    readonly id: string;
    readonly element: string;
    readonly x: number;
    readonly y: number;
  }[];
  readonly bonds: readonly {
    readonly from: string;
    readonly to: string;
    readonly order?: 1 | 2 | 3;
  }[];
}

/**
 * Adapt fastorganicchemistry 2D molecule into MoleculeDiagramViewProps.
 */
export function adaptOrganicMoleculeToProps(
  molecule: OrganicMoleculeLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): MoleculeDiagramViewProps {
  return {
    atoms: molecule.atoms.map((a) => ({
      id: a.id,
      element: a.element,
      x: a.x,
      y: a.y,
    })),
    bonds: molecule.bonds.map((b) => ({
      from: b.from,
      to: b.to,
      order: b.order ?? 1,
    })),
    ...overrides,
  };
}

export interface AppliedTitrationLike {
  readonly curve: readonly { readonly volumeMl: number; readonly ph: number }[];
  readonly equivalenceVolumeMl?: number;
  readonly equivalencePh?: number;
}

/**
 * Adapt fastappliedchemistry titration curve into TitrationBenchViewProps.
 */
export function adaptAppliedTitrationToProps(
  titration: AppliedTitrationLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): TitrationBenchViewProps {
  const points: TitrationPoint[] = titration.curve.map((pt) => ({
    volumeMl: pt.volumeMl,
    ph: pt.ph,
  }));

  return {
    points,
    ...(typeof titration.equivalenceVolumeMl === 'number' &&
    typeof titration.equivalencePh === 'number'
      ? {
          equivalencePoint: {
            volumeMl: titration.equivalenceVolumeMl,
            ph: titration.equivalencePh,
          },
        }
      : {}),
    ...overrides,
  };
}

export interface AppliedCellLike {
  readonly anode: string;
  readonly cathode: string;
  readonly eCellV?: number;
}

/**
 * Adapt fastappliedchemistry galvanic cell into ElectrochemicalCellViewProps.
 */
export function adaptAppliedCellToProps(
  cell: AppliedCellLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ElectrochemicalCellViewProps {
  return {
    anodeLabel: cell.anode,
    cathodeLabel: cell.cathode,
    cellPotentialV: cell.eCellV,
    ...overrides,
  };
}

export interface StatsTableLike {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly (string | number | boolean | null | undefined)[])[];
  readonly alignments?: readonly ('left' | 'center' | 'right')[];
  readonly caption?: string;
}

export interface FastTableAdaptedProps {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly (string | number | boolean | null | undefined)[])[];
  readonly alignments: readonly ('left' | 'center' | 'right')[];
  readonly caption?: string;
}

/**
 * Adapt a faststats/fastgraph tabular output into unified FastTableData props.
 */
export function adaptStatsTableToProps(
  table: StatsTableLike,
  caption?: string,
): FastTableAdaptedProps {
  const alignments =
    table.alignments && table.alignments.length >= table.headers.length
      ? table.headers.map((_, idx) => table.alignments![idx] ?? 'left')
      : table.headers.map((_, colIdx) =>
          table.rows.some((row) => typeof row[colIdx] === 'number') ? 'right' : 'left',
        );

  return {
    headers: [...table.headers],
    rows: table.rows.map((r) => [...r]),
    alignments,
    ...(caption ?? table.caption ? { caption: caption ?? table.caption } : {}),
  };
}

import type {
  ConfidenceIntervalPlotViewProps,
  ContingencyTableViewProps,
  DiscretePMFChartViewProps,
  SummaryStatsPanelViewProps,
} from '../charts/index.js';
import type { ReactionKineticsPlotViewProps } from '../chemistry/index.js';

export interface StatsConfidenceIntervalLike {
  readonly label?: string;
  readonly estimate?: number;
  readonly mean?: number;
  readonly lower: number;
  readonly upper: number;
}

/**
 * Adapt faststats confidence interval outputs into ConfidenceIntervalPlotViewProps.
 */
export function adaptStatsConfidenceIntervalToProps(
  intervals: readonly StatsConfidenceIntervalLike[],
  overrides: Partial<DomainVisualBaseProps> & {
    readonly referenceValue?: number;
    readonly confidenceLabel?: string;
  } = {},
): ConfidenceIntervalPlotViewProps {
  return {
    intervals: intervals.map((iv, idx) => ({
      label: iv.label ?? `Nhóm ${idx + 1}`,
      estimate: iv.estimate ?? iv.mean ?? (iv.lower + iv.upper) / 2,
      lower: iv.lower,
      upper: iv.upper,
    })),
    ...overrides,
  };
}

export interface StatsDistributionLike {
  readonly pmf: readonly {
    readonly k: number | string;
    readonly p?: number;
    readonly probability?: number;
  }[];
}

/**
 * Adapt faststats discrete distribution (binomial/Poisson pmf table) into DiscretePMFChartViewProps.
 */
export function adaptStatsPmfToProps(
  dist: StatsDistributionLike,
  overrides: Partial<DomainVisualBaseProps> & {
    readonly highlightKs?: readonly (number | string)[];
    readonly showCumulative?: boolean;
  } = {},
): DiscretePMFChartViewProps {
  return {
    points: dist.pmf.map((row) => ({ k: row.k, probability: row.probability ?? row.p ?? 0 })),
    ...overrides,
  };
}

export interface StatsDescriptiveLike {
  readonly n?: number;
  readonly mean?: number;
  readonly median?: number;
  readonly stdDev?: number;
  readonly variance?: number;
  readonly min?: number;
  readonly max?: number;
  /** Mẫu số của phương sai; bỏ trống là n − 1, mặc định của `statSummary` cho mẫu số liệu. */
  readonly divisor?: 'n' | 'n-1';
}

/**
 * Adapt faststats descriptive statistics into SummaryStatsPanelViewProps.
 */
export function adaptStatsDescriptiveToPanelProps(
  summary: StatsDescriptiveLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): SummaryStatsPanelViewProps {
  const defs: readonly (readonly [string, number | undefined])[] = [
    ['n', summary.n],
    ['Trung bình', summary.mean],
    ['Trung vị', summary.median],
    ['Độ lệch chuẩn', summary.stdDev],
    ['Phương sai', summary.variance],
    ['Min', summary.min],
    ['Max', summary.max],
  ];
  const stats: { label: string; value: number }[] = [];
  for (const [label, value] of defs) {
    if (typeof value === 'number') stats.push({ label, value });
  }
  const spread = summary.stdDev !== undefined || summary.variance !== undefined;
  return { stats, ...(spread ? { divisor: summary.divisor ?? 'n-1' } : {}), ...overrides };
}

export interface StatsContingencyLike {
  readonly rowLabels?: readonly string[];
  readonly columnLabels?: readonly string[];
  readonly observed: readonly (readonly number[])[];
  readonly expected?: readonly (readonly number[])[];
}

/**
 * Adapt faststats chi-square contingency result into ContingencyTableViewProps.
 */
export function adaptStatsContingencyToProps(
  table: StatsContingencyLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ContingencyTableViewProps {
  const nCols = Math.max(0, ...table.observed.map((r) => r.length));
  return {
    rowLabels: table.rowLabels ?? table.observed.map((_, i) => `Hàng ${i + 1}`),
    columnLabels: table.columnLabels ?? Array.from({ length: nCols }, (_, i) => `Cột ${i + 1}`),
    counts: table.observed,
    ...(table.expected ? { expected: table.expected } : {}),
    ...overrides,
  };
}

export interface AppliedKineticsLike {
  readonly species?: string;
  readonly times: readonly number[];
  readonly concentrations: readonly number[];
  readonly order?: 0 | 1 | 2;
  readonly halfLife?: number;
}

/**
 * Adapt fastappliedchemistry/fastgeneralchemistry kinetics data into ReactionKineticsPlotViewProps.
 */
export function adaptKineticsToPlotProps(
  data: AppliedKineticsLike,
  overrides: Partial<DomainVisualBaseProps> = {},
): ReactionKineticsPlotViewProps {
  const n = Math.min(data.times.length, data.concentrations.length);
  return {
    series: [
      {
        label: data.species ?? '[A]',
        points: Array.from({ length: n }, (_, i) => ({
          time: data.times[i],
          concentration: data.concentrations[i],
        })),
      },
    ],
    ...(data.order !== undefined ? { order: data.order } : {}),
    ...(typeof data.halfLife === 'number' ? { halfLife: data.halfLife } : {}),
    ...overrides,
  };
}

/**
 * Adapt RLC / AC phasor list into PhasorDiagramViewProps.
 */
export function adaptPhasorToProps(
  phasors: readonly PhasorVectorSpec[],
  overrides: Partial<DomainVisualBaseProps> & {
    readonly referenceLabel?: string;
    readonly phaseAngleLabel?: string;
  } = {},
): PhasorDiagramViewProps {
  return {
    phasors,
    ...overrides,
  };
}

/**
 * Adapt nuclear decay parameters into NuclearDecayCurveViewProps.
 */
export function adaptDecayCurveToProps(
  params: {
    readonly halfLife: number;
    readonly initialAmount?: number;
    readonly unit?: string;
    readonly timeUnit?: string;
  },
  overrides: Partial<DomainVisualBaseProps> = {},
): NuclearDecayCurveViewProps {
  return {
    ...params,
    ...overrides,
  };
}

/**
 * Adapt Hess cycle states and steps into HessCycleDiagramViewProps.
 */
export function adaptHessCycleToProps(
  states: readonly string[],
  steps: readonly HessStepArrow[],
  overrides: Partial<DomainVisualBaseProps> = {},
): HessCycleDiagramViewProps {
  return {
    states,
    steps,
    ...overrides,
  };
}

/**
 * Adapt correlation/intensity matrix into HeatmapMatrixViewProps.
 */
export function adaptHeatmapMatrixToProps(
  rowLabels: readonly string[],
  columnLabels: readonly string[],
  values: readonly (readonly number[])[],
  overrides: Partial<DomainVisualBaseProps> = {},
): HeatmapMatrixViewProps {
  return {
    rowLabels,
    columnLabels,
    values,
    ...overrides,
  };
}

/**
 * Adapt proportional category slices into PieDonutChartViewProps.
 */
export function adaptPieDonutToProps(
  slices: readonly PieDonutSlice[],
  overrides: Partial<DomainVisualBaseProps> & {
    readonly innerRadiusRatio?: number;
    readonly centerLabel?: string;
  } = {},
): PieDonutChartViewProps {
  return {
    slices,
    ...overrides,
  };
}
