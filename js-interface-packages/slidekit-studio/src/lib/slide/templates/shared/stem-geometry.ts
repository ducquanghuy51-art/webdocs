/**
 * Shared STEM geometry utilities cho template STEM nội bộ.
 * Vui lòng ưu tiên dùng `@webdocs/domain-visuals` (các `Slide*` component) hoặc
 * `FastSceneView` kết hợp trực tiếp các gói `js-compute-packages` mới.
 *
 * Lộ trình di trú 5 nhóm template (`STEM_GEOMETRY_MIGRATION_MAP`):
 * - `algorithm-trace/*` → `SlideTraceTable` (`src/lib/domains/code`)
 * - `chemistry-molecular/*` → `SlideMoleculeDiagram` (`src/lib/domains/chemistry`)
 * - `chemistry-reaction/*` → `SlideEnergyProfile` (`src/lib/domains/chemistry`)
 * - `function-analysis/*` → `SlideCoordinatePlane` + `SlideVariationTable` (`src/lib/domains/math`)
 * - `physics-force-diagram/*` → `SlideForceVector` (`src/lib/domains/physics`)
 */
export const STEM_GEOMETRY_MIGRATION_MAP = {
  'algorithm-trace': 'SlideTraceTable',
  'chemistry-molecular': 'SlideMoleculeDiagram',
  'chemistry-reaction': 'SlideEnergyProfile',
  'function-analysis': 'SlideCoordinatePlane | SlideVariationTable',
  'physics-force-diagram': 'SlideForceVector',
} as const;

import type {
  AlgorithmTraceFrame,
  ChemAtomNode,
  ChemBondEdge,
  ChemEnergyState,
  FunctionPlotSpec,
  PhysicsForceVector,
} from '../../../core/types';

export interface SvgViewportBox {
  width: number;
  height: number;
  padLeft: number;
  padRight: number;
  padTop: number;
  padBottom: number;
}

export interface MappedPoint {
  x: number;
  y: number;
  mathX: number;
  mathY: number;
}

export interface FunctionCurveGeometry {
  curvePath: string;
  integralAreaPath: string | null;
  axisXPath: string;
  axisYPath: string;
  origin: { x: number; y: number };
  asymptoteX: number | null;
  keyPoints: Array<{
    id: string;
    label: string;
    kind: 'extremum' | 'root' | 'inflection' | 'anchor';
    x: number;
    y: number;
  }>;
  xTicks: Array<{ value: number; pos: number }>;
  yTicks: Array<{ value: number; pos: number }>;
}

/**
 * Pure mathematical evaluator for curated analytical function presets.
 * Avoids `eval`/`Function` for deterministic, zero-injection rendering.
 */
export function evaluateFunctionPreset(
  preset: FunctionPlotSpec['preset'],
  x: number,
): number {
  switch (preset) {
    case 'cubic-extrema':
      // f(x) = x^3 / 3 - x^2 / 2 - 2x + 1  (local max at x=-1, local min at x=2)
      return (x * x * x) / 3 - (x * x) / 2 - 2 * x + 1;
    case 'sine-damped':
      // f(x) = 2.4 * e^(-0.28x) * cos(2.2x)
      return 2.4 * Math.exp(-0.28 * Math.max(0, x)) * Math.cos(2.2 * x);
    case 'gaussian-bell':
      // f(x) = 3.2 * e^(-0.5 * x^2)
      return 3.2 * Math.exp(-0.5 * x * x);
    case 'rational-asymptote':
      // f(x) = (2x + 1) / (x - 1)
      if (Math.abs(x - 1) < 0.08) return Number.NaN;
      return (2 * x + 1) / (x - 1);
  }
}

export function mapMathToSvg(
  mathX: number,
  mathY: number,
  spec: Pick<FunctionPlotSpec, 'xMin' | 'xMax' | 'yMin' | 'yMax'>,
  box: SvgViewportBox,
): { x: number; y: number } {
  const innerW = Math.max(1, box.width - box.padLeft - box.padRight);
  const innerH = Math.max(1, box.height - box.padTop - box.padBottom);
  const spanX = Math.max(1e-6, spec.xMax - spec.xMin);
  const spanY = Math.max(1e-6, spec.yMax - spec.yMin);
  return {
    x: box.padLeft + ((mathX - spec.xMin) / spanX) * innerW,
    y: box.padTop + ((spec.yMax - mathY) / spanY) * innerH,
  };
}

/**
 * Generates clean SVG paths for an analytical curve, coordinate axes,
 * tick marks, optional shaded definite integral area, and annotated key points.
 */
export function sampleFunctionCurve(
  spec: FunctionPlotSpec,
  box: SvgViewportBox,
  samples = 140,
): FunctionCurveGeometry {
  const safeSamples = Math.max(24, samples);
  const segments: string[] = [];
  let currentMove = true;

  for (let i = 0; i <= safeSamples; i += 1) {
    const t = i / safeSamples;
    const mx = spec.xMin + t * (spec.xMax - spec.xMin);
    const my = evaluateFunctionPreset(spec.preset, mx);
    if (!Number.isFinite(my) || my < spec.yMin - 0.8 || my > spec.yMax + 0.8) {
      currentMove = true;
      continue;
    }
    const clampedY = Math.min(spec.yMax, Math.max(spec.yMin, my));
    const pt = mapMathToSvg(mx, clampedY, spec, box);
    segments.push(`${currentMove ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`);
    currentMove = false;
  }

  // Optional shaded definite integral between integralRange[0] and integralRange[1]
  let integralAreaPath: string | null = null;
  if (spec.integralRange && spec.integralRange[1] > spec.integralRange[0]) {
    const [a, b] = spec.integralRange;
    const areaSamples = 48;
    const baselineY = mapMathToSvg(a, 0, spec, box).y;
    const startX = mapMathToSvg(a, 0, spec, box).x;
    const endX = mapMathToSvg(b, 0, spec, box).x;
    const areaParts: string[] = [`M ${startX.toFixed(2)} ${baselineY.toFixed(2)}`];

    for (let i = 0; i <= areaSamples; i += 1) {
      const mx = a + (i / areaSamples) * (b - a);
      const my = evaluateFunctionPreset(spec.preset, mx);
      if (!Number.isFinite(my)) continue;
      const clampedY = Math.min(spec.yMax, Math.max(spec.yMin, my));
      const pt = mapMathToSvg(mx, clampedY, spec, box);
      areaParts.push(`L ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`);
    }
    areaParts.push(`L ${endX.toFixed(2)} ${baselineY.toFixed(2)} Z`);
    integralAreaPath = areaParts.join(' ');
  }

  const origin = mapMathToSvg(
    Math.min(spec.xMax, Math.max(spec.xMin, 0)),
    Math.min(spec.yMax, Math.max(spec.yMin, 0)),
    spec,
    box,
  );
  const axisXPath = `M ${box.padLeft} ${origin.y.toFixed(2)} L ${(box.width - box.padRight).toFixed(2)} ${origin.y.toFixed(2)}`;
  const axisYPath = `M ${origin.x.toFixed(2)} ${box.padTop} L ${origin.x.toFixed(2)} ${(box.height - box.padBottom).toFixed(2)}`;

  const asymptoteX =
    typeof spec.verticalAsymptoteX === 'number'
      ? mapMathToSvg(spec.verticalAsymptoteX, 0, spec, box).x
      : null;

  const keyPoints = spec.keyPoints.map((kp) => {
    const mapped = mapMathToSvg(kp.x, kp.y, spec, box);
    return {
      id: kp.id,
      label: kp.label,
      kind: kp.kind,
      x: Number(mapped.x.toFixed(2)),
      y: Number(mapped.y.toFixed(2)),
    };
  });

  const xTicks: Array<{ value: number; pos: number }> = [];
  for (let v = Math.ceil(spec.xMin); v <= Math.floor(spec.xMax); v += 1) {
    if (v === 0) continue;
    xTicks.push({ value: v, pos: Number(mapMathToSvg(v, 0, spec, box).x.toFixed(2)) });
  }

  const yTicks: Array<{ value: number; pos: number }> = [];
  for (let v = Math.ceil(spec.yMin); v <= Math.floor(spec.yMax); v += 1) {
    if (v === 0) continue;
    yTicks.push({ value: v, pos: Number(mapMathToSvg(0, v, spec, box).y.toFixed(2)) });
  }

  return {
    curvePath: segments.join(' '),
    integralAreaPath,
    axisXPath,
    axisYPath,
    origin,
    asymptoteX,
    keyPoints,
    xTicks,
    yTicks,
  };
}

// ============================================================================
// Physics Free-Body Diagram Vector Geometry
// ============================================================================

export interface ComputedForceArrow {
  id: string;
  symbol: string;
  label: string;
  valueLabel: string;
  unit: string;
  colorRole: NonNullable<PhysicsForceVector['colorRole']>;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  arrowHeadPoints: string;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'middle' | 'end';
}

/**
 * Computes normalized SVG vector arrow endpoints, triangular arrowheads, and
 * collision-safe label anchors from polar physics force vectors.
 */
export function computeForceVectorGeometry(
  vectors: PhysicsForceVector[],
  originX: number,
  originY: number,
  baseLength = 105,
): ComputedForceArrow[] {
  return vectors.map((vec) => {
    const rad = (vec.angleDeg * Math.PI) / 180;
    const clampedMag = Math.min(1.3, Math.max(0.35, vec.magnitude));
    const len = baseLength * clampedMag;
    const dx = Math.cos(rad);
    const dy = -Math.sin(rad); // SVG Y grows downward

    const x2 = originX + dx * len;
    const y2 = originY + dy * len;

    // Arrowhead geometry (11px long, 7px wide)
    const headLen = 11;
    const headHalfW = 4.2;
    const baseAx = x2 - dx * headLen;
    const baseAy = y2 - dy * headLen;
    const perpX = -dy;
    const perpY = dx;

    const p1x = baseAx + perpX * headHalfW;
    const p1y = baseAy + perpY * headHalfW;
    const p2x = baseAx - perpX * headHalfW;
    const p2y = baseAy - perpY * headHalfW;

    const labelOffset = 18;
    const labelX = x2 + dx * labelOffset;
    const labelY = y2 + dy * labelOffset + (dy > 0.4 ? 8 : dy < -0.4 ? -2 : 4);
    const textAnchor: 'start' | 'middle' | 'end' =
      dx > 0.3 ? 'start' : dx < -0.3 ? 'end' : 'middle';

    return {
      id: vec.id,
      symbol: vec.symbol,
      label: vec.label,
      valueLabel: vec.valueLabel,
      unit: vec.unit,
      colorRole: vec.colorRole ?? 'accent',
      x1: Number(originX.toFixed(2)),
      y1: Number(originY.toFixed(2)),
      x2: Number(x2.toFixed(2)),
      y2: Number(y2.toFixed(2)),
      arrowHeadPoints: `${x2.toFixed(2)},${y2.toFixed(2)} ${p1x.toFixed(2)},${p1y.toFixed(2)} ${p2x.toFixed(2)},${p2y.toFixed(2)}`,
      labelX: Number(labelX.toFixed(2)),
      labelY: Number(labelY.toFixed(2)),
      textAnchor,
    };
  });
}

// ============================================================================
// Chemistry Reaction Energy Profile Geometry
// ============================================================================

export interface ReactionEnergyGeometry {
  uncatalyzedPath: string;
  catalyzedPath: string | null;
  reactantsY: number;
  peakY: number;
  catalyzedPeakY: number | null;
  productsY: number;
  peakX: number;
  eaArrowX: number;
  deltaHArrowX: number;
  isExothermic: boolean;
}

/**
 * Generates smooth cubic-Bezier reaction coordinate curves (`Reactants -> Transition State‡ -> Products`)
 * plus exact pixel anchors for activation energy (Ea) and enthalpy (ΔH) dimension arrows.
 */
export function buildReactionEnergyPath(
  state: ChemEnergyState,
  width = 460,
  height = 240,
): ReactionEnergyGeometry {
  const padLeft = 46;
  const padRight = 32;
  const padTop = 34;
  const padBottom = 38;

  const energies = [
    state.reactantsEnergy,
    state.activationEnergy,
    state.productsEnergy,
    ...(typeof state.catalyzedActivationEnergy === 'number'
      ? [state.catalyzedActivationEnergy]
      : []),
  ];
  const minE = Math.min(...energies) - 12;
  const maxE = Math.max(...energies) + 12;
  const spanE = Math.max(1, maxE - minE);

  const mapY = (e: number) =>
    Number((padTop + ((maxE - e) / spanE) * (height - padTop - padBottom)).toFixed(2));

  const x0 = padLeft;
  const xPlateauEnd = padLeft + (width - padLeft - padRight) * 0.24;
  const xPeak = padLeft + (width - padLeft - padRight) * 0.5;
  const xProdStart = padLeft + (width - padLeft - padRight) * 0.76;
  const xEnd = width - padRight;

  const yR = mapY(state.reactantsEnergy);
  const yPeak = mapY(state.activationEnergy);
  const yP = mapY(state.productsEnergy);

  const buildCurve = (targetPeakY: number) =>
    [
      `M ${x0.toFixed(2)} ${yR}`,
      `L ${xPlateauEnd.toFixed(2)} ${yR}`,
      `C ${(xPlateauEnd + 36).toFixed(2)} ${yR}, ${(xPeak - 42).toFixed(2)} ${targetPeakY}, ${xPeak.toFixed(2)} ${targetPeakY}`,
      `C ${(xPeak + 42).toFixed(2)} ${targetPeakY}, ${(xProdStart - 36).toFixed(2)} ${yP}, ${xProdStart.toFixed(2)} ${yP}`,
      `L ${xEnd.toFixed(2)} ${yP}`,
    ].join(' ');

  const catalyzedPeakY =
    typeof state.catalyzedActivationEnergy === 'number'
      ? mapY(state.catalyzedActivationEnergy)
      : null;

  return {
    uncatalyzedPath: buildCurve(yPeak),
    catalyzedPath: catalyzedPeakY !== null ? buildCurve(catalyzedPeakY) : null,
    reactantsY: yR,
    peakY: yPeak,
    catalyzedPeakY,
    productsY: yP,
    peakX: Number(xPeak.toFixed(2)),
    eaArrowX: Number((xPeak - 14).toFixed(2)),
    deltaHArrowX: Number((xEnd - 24).toFixed(2)),
    isExothermic: state.productsEnergy < state.reactantsEnergy,
  };
}

// ============================================================================
// Chemistry Molecular Bond Line Geometry
// ============================================================================

export interface ComputedMoleculeBond {
  id: string;
  order: 1 | 2 | 3;
  dashed: boolean;
  label?: string;
  labelX: number;
  labelY: number;
  segments: Array<{ x1: number; y1: number; x2: number; y2: number }>;
}

/**
 * Computes cleanly trimmed single, double, or triple parallel covalent bond
 * line segments that stop outside each atom's circular badge radius.
 */
export function computeMoleculeBondLines(
  atoms: ChemAtomNode[],
  bonds: ChemBondEdge[],
  atomRadius = 21,
): ComputedMoleculeBond[] {
  const atomMap = new Map(atoms.map((a) => [a.id, a]));
  const result: ComputedMoleculeBond[] = [];

  for (const bond of bonds) {
    const a = atomMap.get(bond.from);
    const b = atomMap.get(bond.to);
    if (!a || !b) continue;

    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1e-3) continue;

    const ux = dx / dist;
    const uy = dy / dist;
    const trim = Math.min(atomRadius, dist * 0.35);

    const sx = a.x + ux * trim;
    const sy = a.y + uy * trim;
    const ex = b.x - ux * trim;
    const ey = b.y - uy * trim;

    // Perpendicular unit vector for parallel double/triple bonds
    const px = -uy;
    const py = ux;
    const spacing = bond.order === 3 ? 4.5 : 3.6;

    const offsets =
      bond.order === 1 ? [0] : bond.order === 2 ? [-spacing, spacing] : [-spacing, 0, spacing];

    const segments = offsets.map((off) => ({
      x1: Number((sx + px * off).toFixed(2)),
      y1: Number((sy + py * off).toFixed(2)),
      x2: Number((ex + px * off).toFixed(2)),
      y2: Number((ey + py * off).toFixed(2)),
    }));

    result.push({
      id: bond.id,
      order: bond.order,
      dashed: Boolean(bond.dashed),
      label: bond.label,
      labelX: Number(((a.x + b.x) / 2 + px * 13).toFixed(2)),
      labelY: Number(((a.y + b.y) / 2 + py * 13).toFixed(2)),
      segments,
    });
  }

  return result;
}

// ============================================================================
// Computer Science Algorithm Trace Frame Resolver
// ============================================================================

export interface ResolvedAlgorithmTrace {
  frameIndex: number;
  totalFrames: number;
  frame: AlgorithmTraceFrame;
  activePointersByCell: Map<number, Array<{ label: string; tone: 'accent' | 'positive' | 'warning' }>>;
  eliminatedCount: number;
  activeWindowSize: number;
}

/**
 * Safely resolves the active algorithm trace frame (clamping out-of-range steps
 * and aggregating multiple pointers per array index).
 */
export function resolveAlgorithmTraceFrame(
  frames: AlgorithmTraceFrame[],
  requestedStep: number,
): ResolvedAlgorithmTrace {
  const safeTotal = Math.max(1, frames.length);
  const frameIndex = Math.min(Math.max(0, requestedStep - 1), safeTotal - 1);
  const frame: AlgorithmTraceFrame = frames[frameIndex] ?? {
    id: 'empty',
    stepLabel: 'Bước 1',
    codeLines: '1',
    explanation: '',
    values: [],
    pointers: [],
    cellStates: [],
    invariantNote: '',
  };

  const activePointersByCell = new Map<
    number,
    Array<{ label: string; tone: 'accent' | 'positive' | 'warning' }>
  >();

  for (const ptr of frame.pointers) {
    if (ptr.index < 0 || ptr.index >= frame.values.length) continue;
    const existing = activePointersByCell.get(ptr.index) ?? [];
    existing.push({ label: ptr.label, tone: ptr.tone ?? 'accent' });
    activePointersByCell.set(ptr.index, existing);
  }

  const eliminatedCount = frame.cellStates.filter((s) => s === 'eliminated').length;
  const activeWindowSize = Math.max(0, frame.values.length - eliminatedCount);

  return {
    frameIndex,
    totalFrames: safeTotal,
    frame,
    activePointersByCell,
    eliminatedCount,
    activeWindowSize,
  };
}
