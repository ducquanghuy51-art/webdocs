export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { solveCo2IntoAlkali, type Co2IntoAlkaliInput } from '../compute/alkaliAlkalineEarth.js';
import { analyzeCrystalLattice } from '../compute/metallurgy.js';
import { solvePermanganateTitration, type PermanganateTitrationInput } from '../compute/transitionComplexes.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { createSceneIR, getSceneLabels, isCanonicalSceneIR, toInternalViewport } from '../internal/scene-ir.js';
import { roundTo } from '../internal/validation/index.js';
import { resolveTheme } from '../themes/index.js';
import type {
  ArrowPrimitive,
  Bounds2D,
  CirclePrimitive,
  CoordinationComplex,
  CrystalLatticeType,
  HitTestResult,
  LatexLabel,
  LinePrimitive,
  Point2D,
  PolygonPrimitive,
  PolylinePrimitive,
  RectPrimitive,
  SceneBuilderOptions,
  SceneIR,
  SceneLayer,
  ScenePrimitive,
  TextPrimitive,
  ThemeId,
  Viewport,
} from '../types/index.js';

// ============================================================================
// Core SceneIR Utilities (guide-003 §5.2)
// ============================================================================

export function fitViewport(
  bounds: Bounds2D,
  options?: {
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly padding?: Partial<Viewport['padding']> | undefined;
  },
): Viewport {
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;
  const padding = {
    top: options?.padding?.top ?? 40,
    right: options?.padding?.right ?? 36,
    bottom: options?.padding?.bottom ?? 48,
    left: options?.padding?.left ?? 56,
  };
  const [xmin, xmax] = bounds.x;
  const [ymin, ymax] = bounds.y;
  if (xmax <= xmin || ymax <= ymin) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      'fitViewport',
      'Bounds must satisfy x[1] > x[0] and y[1] > y[0].',
      { received: bounds },
    );
  }
  return deepFreeze({
    width,
    height,
    padding,
    bounds: { x: [xmin, xmax], y: [ymin, ymax] },
  });
}

export function toViewportPoint(point: Point2D, viewport: Viewport): Point2D {
  const [x, y] = point;
  const [xmin, xmax] = viewport.bounds.x;
  const [ymin, ymax] = viewport.bounds.y;
  const plotW = viewport.width - viewport.padding.left - viewport.padding.right;
  const plotH = viewport.height - viewport.padding.top - viewport.padding.bottom;
  const px = viewport.padding.left + ((x - xmin) / (xmax - xmin)) * plotW;
  const py = viewport.padding.top + ((ymax - y) / (ymax - ymin)) * plotH;
  return [roundTo(px, 2), roundTo(py, 2)];
}

export function niceTicks(min: number, max: number, targetCount = 6): readonly number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
    throw new FastInorganicChemistryError('INVALID_INPUT', 'niceTicks', 'Expected finite min < max.');
  }
  const count = Math.max(2, Math.min(20, Math.round(targetCount)));
  const range = max - min;
  const roughStep = range / (count - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  const niceNorm = norm <= 1.5 ? 1 : norm <= 3 ? 2 : norm <= 7 ? 5 : 10;
  const step = niceNorm * mag;

  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-6; v += step) {
    ticks.push(roundTo(Math.abs(v) < 1e-12 ? 0 : v, 6));
  }
  return deepFreeze(ticks);
}

export function axesLayer(
  viewport: Viewport,
  themeId: ThemeId = 'sgk-vietnam',
  options?: {
    readonly grid?: boolean | undefined;
    readonly xLabel?: string | undefined;
    readonly yLabel?: string | undefined;
    readonly xLatex?: string | undefined;
    readonly yLatex?: string | undefined;
  },
): SceneLayer {
  const theme = resolveTheme(themeId);
  const [xmin, xmax] = viewport.bounds.x;
  const [ymin, ymax] = viewport.bounds.y;
  const showGrid = options?.grid ?? true;

  const primitives: ScenePrimitive[] = [];
  const xTicks = niceTicks(xmin, xmax, 6);
  const yTicks = niceTicks(ymin, ymax, 5);

  if (showGrid) {
    for (const xt of xTicks) {
      primitives.push({
        kind: 'line',
        id: `grid-x-${xt}`,
        from: [xt, ymin],
        to: [xt, ymax],
        stroke: theme.slots.grid,
        strokeWidth: 1,
      });
    }
    for (const yt of yTicks) {
      primitives.push({
        kind: 'line',
        id: `grid-y-${yt}`,
        from: [xmin, yt],
        to: [xmax, yt],
        stroke: theme.slots.grid,
        strokeWidth: 1,
      });
    }
  }

  const xAxisY = ymin <= 0 && ymax >= 0 ? 0 : ymin;
  const yAxisX = xmin <= 0 && xmax >= 0 ? 0 : xmin;

  primitives.push({
    kind: 'arrow',
    id: 'axis-x',
    from: [xmin, xAxisY],
    to: [xmax, xAxisY],
    stroke: theme.slots.axis,
    strokeWidth: 1.8,
    headSizePx: 8,
  });

  primitives.push({
    kind: 'arrow',
    id: 'axis-y',
    from: [yAxisX, ymin],
    to: [yAxisX, ymax],
    stroke: theme.slots.axis,
    strokeWidth: 1.8,
    headSizePx: 8,
  });

  for (const xt of xTicks) {
    primitives.push({
      kind: 'text',
      id: `tick-x-${xt}`,
      at: [xt, xAxisY],
      text: String(xt),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'middle',
      dyPx: 14,
    });
  }

  for (const yt of yTicks) {
    primitives.push({
      kind: 'text',
      id: `tick-y-${yt}`,
      at: [yAxisX, yt],
      text: String(yt),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'end',
      dxPx: -8,
    });
  }

  if (options?.xLabel) {
    primitives.push({
      kind: 'text',
      id: 'label-x',
      at: [xmax, xAxisY],
      text: options.xLabel,
      latex: options.xLatex,
      fill: theme.slots.ink,
      fontSize: 12,
      fontWeight: 'semibold',
      align: 'end',
      dyPx: 28,
    });
  }

  if (options?.yLabel) {
    primitives.push({
      kind: 'text',
      id: 'label-y',
      at: [yAxisX, ymax],
      text: options.yLabel,
      latex: options.yLatex,
      fill: theme.slots.ink,
      fontSize: 12,
      fontWeight: 'semibold',
      align: 'start',
      dxPx: 8,
      dyPx: -12,
    });
  }

  return deepFreeze({ kind: 'primitives', 
    id: 'axes',
    label: 'Hệ trục tọa độ & lưới',
    visible: true,
    primitives,
  });
}

export function legendLayer(
  entries: readonly { readonly label: string; readonly color: string; readonly latex?: string | undefined }[],
  viewport: Viewport,
  themeId: ThemeId = 'sgk-vietnam',
): SceneLayer {
  const theme = resolveTheme(themeId);
  const [xmin, xmax] = viewport.bounds.x;
  const [ymin, ymax] = viewport.bounds.y;
  const xStart = xmin + (xmax - xmin) * 0.68;
  const yStart = ymax - (ymax - ymin) * 0.08;
  const stepY = (ymax - ymin) * 0.08;

  const primitives: ScenePrimitive[] = [];
  entries.forEach((entry, idx) => {
    const y = yStart - idx * stepY;
    primitives.push({
      kind: 'circle',
      id: `legend-dot-${idx}`,
      center: [xStart, y],
      radiusPx: 4.5,
      fill: entry.color,
      stroke: theme.slots.ink,
      strokeWidth: 0.8,
    });
    primitives.push({
      kind: 'text',
      id: `legend-lbl-${idx}`,
      at: [xStart, y],
      text: entry.label,
      latex: entry.latex,
      fill: theme.slots.ink,
      fontSize: 11,
      dxPx: 10,
    });
  });

  return deepFreeze({ kind: 'primitives', 
    id: 'legend',
    label: 'Chú giải',
    visible: true,
    primitives,
  });
}

export interface SceneBuilder {
  setViewport(bounds: Bounds2D): SceneBuilder;
  addLayer(layer: SceneLayer): SceneBuilder;
  addLine(p: Omit<LinePrimitive, 'kind'>): SceneBuilder;
  addPolyline(p: Omit<PolylinePrimitive, 'kind'>): SceneBuilder;
  addPolygon(p: Omit<PolygonPrimitive, 'kind'>): SceneBuilder;
  addCircle(p: Omit<CirclePrimitive, 'kind'>): SceneBuilder;
  addRect(p: Omit<RectPrimitive, 'kind'>): SceneBuilder;
  addArrow(p: Omit<ArrowPrimitive, 'kind'>): SceneBuilder;
  addText(p: Omit<TextPrimitive, 'kind'>): SceneBuilder;
  build(): SceneIR;
}

export function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder {
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;
  const themeId: ThemeId = options?.theme ?? 'sgk-vietnam';
  const showGrid = options?.grid ?? false;
  const showAxes = options?.showAxes ?? false;
  let bounds: Bounds2D = { x: [0, 10], y: [0, 10] };

  const customLayers: SceneLayer[] = [];
  const defaultPrimitives: ScenePrimitive[] = [];

  const builder: SceneBuilder = {
    setViewport(nextBounds: Bounds2D) {
      bounds = nextBounds;
      return builder;
    },
    addLayer(layer: SceneLayer) {
      customLayers.push(layer);
      return builder;
    },
    addLine(p) {
      defaultPrimitives.push({ kind: 'line', ...p });
      return builder;
    },
    addPolyline(p) {
      defaultPrimitives.push({ kind: 'polyline', ...p });
      return builder;
    },
    addPolygon(p) {
      defaultPrimitives.push({ kind: 'polygon', ...p });
      return builder;
    },
    addCircle(p) {
      defaultPrimitives.push({ kind: 'circle', ...p });
      return builder;
    },
    addRect(p) {
      defaultPrimitives.push({ kind: 'rect', ...p });
      return builder;
    },
    addArrow(p) {
      defaultPrimitives.push({ kind: 'arrow', ...p });
      return builder;
    },
    addText(p) {
      defaultPrimitives.push({ kind: 'text', ...p });
      return builder;
    },
    build(): SceneIR {
      const vp = fitViewport(bounds, { width, height, padding: options?.padding });
      const allLayers: SceneLayer[] = [];
      if (showAxes || showGrid) {
        allLayers.push(
          axesLayer(vp, themeId, {
            grid: showGrid,
            xLabel: options?.xLabel,
            yLabel: options?.yLabel,
          }),
        );
      }
      allLayers.push(...customLayers);
      if (defaultPrimitives.length > 0) {
        allLayers.push({ kind: 'primitives', 
          id: 'main',
          label: 'Nội dung chính',
          visible: true,
          primitives: defaultPrimitives,
        });
      }
      return buildScene(allLayers, {
        width,
        height,
        theme: themeId,
        bounds: vp.bounds,
        padding: vp.padding,
        title: options?.title,
      });
    },
  };

  return builder;
}

export function buildScene(
  layers: readonly SceneLayer[],
  options?: {
    readonly width?: number | undefined;
    readonly height?: number | undefined;
    readonly theme?: ThemeId | undefined;
    readonly bounds?: Bounds2D | undefined;
    readonly padding?: Partial<Viewport['padding']> | undefined;
    readonly title?: string | undefined;
    readonly meta?: Readonly<Record<string, unknown>> | undefined;
  },
): SceneIR {
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam').id;
  const bounds = options?.bounds ?? { x: [0, 10], y: [0, 10] };
  const viewport = fitViewport(bounds, { width, height, padding: options?.padding });

  const latexLabels: LatexLabel[] = [];
  for (const layer of layers) {
    for (const prim of layer.primitives) {
      if (prim.kind === 'text' && prim.latex) {
        latexLabels.push({
          id: prim.id,
          layerId: layer.id,
          at: prim.at,
          text: prim.text,
          latex: prim.latex,
        });
      }
    }
  }

  return createSceneIR({ width, height, themeId: theme, viewport, layers, labels: latexLabels, title: options?.title ?? null, ...(options?.meta !== undefined ? { metadata: options.meta } : {}) });
}

export function getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[] {
  return getSceneLabels(scene) as unknown as readonly LatexLabel[];
}

export function hitTestScene(
  scene: SceneIR,
  pixelPoint: Point2D,
  tolerancePx = 14,
): HitTestResult | null {
  if (!isCanonicalSceneIR(scene)) {
    throw new FastInorganicChemistryError('WRONG_KIND', 'hitTestScene', 'Expected a SceneIR.');
  }
  const [px, py] = pixelPoint;
  const viewport = toInternalViewport(scene);
  let best: HitTestResult | null = null;

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    for (const p of layer.primitives) {
      let dist = Number.POSITIVE_INFINITY;
      if (p.kind === 'circle') {
        const [cx, cy] = toViewportPoint(p.center, viewport);
        dist = Math.max(0, Math.hypot(px - cx, py - cy) - p.radiusPx);
      } else if (p.kind === 'text') {
        const [tx, ty] = toViewportPoint(p.at, viewport);
        dist = Math.hypot(px - (tx + (p.dxPx ?? 0)), py - (ty + (p.dyPx ?? 0)));
      } else if (p.kind === 'line' || p.kind === 'arrow') {
        const [x1, y1] = toViewportPoint(p.from, viewport);
        const [x2, y2] = toViewportPoint(p.to, viewport);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len2 = dx * dx + dy * dy;
        const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
        dist = Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
      } else if (p.kind === 'rect') {
        const [rx, ry] = toViewportPoint(p.at, viewport);
        const cx = Math.max(rx, Math.min(px, rx + p.widthPx));
        const cy = Math.max(ry, Math.min(py, ry + p.heightPx));
        dist = Math.hypot(px - cx, py - cy);
      }

      if (dist <= tolerancePx && (!best || dist < best.distancePx)) {
        best = {
          layerId: layer.id,
          primitiveId: p.id,
          kind: p.kind,
          distancePx: roundTo(dist, 2),
        };
      }
    }
  }

  return best ? deepFreeze(best) : null;
}

// ============================================================================
// 3D Isometric Projection Helper (Pure Math)
// ============================================================================

function project3D(x: number, y: number, z: number): Point2D {
  const cosA = 0.88;
  const sinA = 0.42;
  const px = x - 0.55 * z * cosA;
  const py = y - 0.55 * z * sinA;
  return [roundTo(px, 4), roundTo(py, 4)];
}

// ============================================================================
// Domain SceneIR Builders (Multi-layer for Step-by-Step Presentation)
// ============================================================================

export function buildCrystalLatticeScene(
  lattice: CrystalLatticeType,
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const info = analyzeCrystalLattice(lattice);
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;

  const wirePrims: ScenePrimitive[] = [];
  const backAtoms: ScenePrimitive[] = [];
  const innerAtoms: ScenePrimitive[] = [];
  const frontAtoms: ScenePrimitive[] = [];
  const labelPrims: ScenePrimitive[] = [];

  if (lattice === 'BCC' || lattice === 'FCC') {
    const corners: readonly (readonly [number, number, number])[] = [
      [0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0],
      [0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2],
    ];
    const edges: readonly (readonly [number, number, boolean])[] = [
      [0, 1, true], [1, 2, false], [2, 3, false], [3, 0, true],
      [4, 5, false], [5, 6, false], [6, 7, false], [7, 4, false],
      [0, 4, true], [1, 5, false], [2, 6, false], [3, 7, false],
    ];

    edges.forEach(([a, b, dashed], i) => {
      const ca = corners[a]!;
      const cb = corners[b]!;
      wirePrims.push({
        kind: 'line',
        id: `cell-edge-${i}`,
        from: project3D(ca[0], ca[1], ca[2]),
        to: project3D(cb[0], cb[1], cb[2]),
        stroke: theme.slots.axis,
        strokeWidth: dashed ? 1.2 : 1.7,
        dash: dashed ? [5, 4] : undefined,
        opacity: dashed ? 0.55 : 0.9,
      });
    });

    corners.forEach(([x, y, z], i) => {
      const target = z === 0 ? backAtoms : frontAtoms;
      target.push({
        kind: 'circle',
        id: `corner-atom-${i}`,
        center: project3D(x, y, z),
        radiusPx: z === 0 ? 11 : 13,
        fill: theme.slots.primary,
        stroke: theme.slots.ink,
        strokeWidth: 1.5,
        opacity: z === 0 ? 0.75 : 0.96,
      });
    });

    if (lattice === 'BCC') {
      // Diagonal coordination lines
      wirePrims.push({
        kind: 'line',
        id: 'bcc-diag-1',
        from: project3D(0, 0, 0),
        to: project3D(2, 2, 2),
        stroke: theme.slots.accent,
        strokeWidth: 1.1,
        dash: [4, 3],
        opacity: 0.7,
      });
      innerAtoms.push({
        kind: 'circle',
        id: 'bcc-center-atom',
        center: project3D(1, 1, 1),
        radiusPx: 16,
        fill: theme.slots.accent,
        stroke: theme.slots.ink,
        strokeWidth: 2,
      });
    } else {
      const faceCenters: readonly (readonly [number, number, number])[] = [
        [1, 1, 0], [1, 1, 2], [1, 0, 1], [1, 2, 1], [0, 1, 1], [2, 1, 1],
      ];
      faceCenters.forEach(([x, y, z], i) => {
        innerAtoms.push({
          kind: 'circle',
          id: `fcc-face-${i}`,
          center: project3D(x, y, z),
          radiusPx: 13.5,
          fill: theme.slots.secondary,
          stroke: theme.slots.ink,
          strokeWidth: 1.6,
        });
      });
    }
  } else {
    // HCP hexagonal prism
    const hexPts = (y: number): readonly Point2D[] =>
      Array.from({ length: 6 }, (_, i) => {
        const ang = (i * Math.PI) / 3;
        return project3D(1 + 1.15 * Math.cos(ang), y, 1 + 1.15 * Math.sin(ang));
      });
    const bot = hexPts(0);
    const top = hexPts(2.1);

    for (let i = 0; i < 6; i += 1) {
      const next = (i + 1) % 6;
      wirePrims.push({
        kind: 'line',
        id: `hcp-bot-${i}`,
        from: bot[i]!,
        to: bot[next]!,
        stroke: theme.slots.axis,
        strokeWidth: 1.5,
      });
      wirePrims.push({
        kind: 'line',
        id: `hcp-top-${i}`,
        from: top[i]!,
        to: top[next]!,
        stroke: theme.slots.axis,
        strokeWidth: 1.7,
      });
      wirePrims.push({
        kind: 'line',
        id: `hcp-col-${i}`,
        from: bot[i]!,
        to: top[i]!,
        stroke: theme.slots.axis,
        strokeWidth: 1.2,
        dash: i === 1 || i === 2 ? [4, 4] : undefined,
        opacity: 0.75,
      });
    }

    bot.forEach((pt, i) =>
      backAtoms.push({ kind: 'circle', id: `hcp-b-${i}`, center: pt, radiusPx: 10.5, fill: theme.slots.primary, stroke: theme.slots.ink, strokeWidth: 1.4 }),
    );
    backAtoms.push({ kind: 'circle', id: 'hcp-b-center', center: project3D(1, 0, 1), radiusPx: 11, fill: theme.slots.primary, stroke: theme.slots.ink, strokeWidth: 1.4 });

    // Mid-plane triangle (3 atoms)
    const midAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    midAngles.forEach((ang, i) => {
      innerAtoms.push({
        kind: 'circle',
        id: `hcp-mid-${i}`,
        center: project3D(1 + 0.65 * Math.cos(ang), 1.05, 1 + 0.65 * Math.sin(ang)),
        radiusPx: 12.5,
        fill: theme.slots.highlight,
        stroke: theme.slots.ink,
        strokeWidth: 1.6,
      });
    });

    top.forEach((pt, i) =>
      frontAtoms.push({ kind: 'circle', id: `hcp-t-${i}`, center: pt, radiusPx: 11.5, fill: theme.slots.primary, stroke: theme.slots.ink, strokeWidth: 1.5 }),
    );
    frontAtoms.push({ kind: 'circle', id: 'hcp-t-center', center: project3D(1, 2.1, 1), radiusPx: 12, fill: theme.slots.secondary, stroke: theme.slots.ink, strokeWidth: 1.5 });
  }

  const shortTitle =
    lattice === 'BCC'
      ? 'Lập phương tâm khối (LPTK)'
      : lattice === 'FCC'
        ? 'Lập phương tâm diện (LPTD)'
        : 'Lục phương chặt khít (HCP)';
  const subtitleEn =
    lattice === 'BCC'
      ? 'Body-Centered Cubic (BCC)'
      : lattice === 'FCC'
        ? 'Face-Centered Cubic (FCC)'
        : 'Hexagonal Close-Packed (HCP)';

  labelPrims.push(
    {
      kind: 'text',
      id: 'lattice-title',
      at: [2.45, 2.32],
      text: shortTitle,
      latex: `\\text{${lattice}}: Z=${info.atomsPerUnitCell},\\; \\text{CN}=${info.coordinationNumber}`,
      fill: theme.slots.ink,
      fontSize: 12.5,
      fontWeight: 'bold',
    },
    {
      kind: 'text',
      id: 'lattice-subtitle',
      at: [2.45, 1.98],
      text: subtitleEn,
      fill: theme.slots.muted,
      fontSize: 10.5,
    },
    {
      kind: 'text',
      id: 'lattice-packing',
      at: [2.45, 1.56],
      text: `Độ đặc khít: ${info.packingEfficiencyPercent}% (rỗng ${info.voidPercent}%)`,
      latex: `\\eta = ${info.packingEfficiencyPercent}\\%`,
      fill: theme.slots.primary,
      fontSize: 11.5,
      fontWeight: 'semibold',
    },
    {
      kind: 'text',
      id: 'lattice-relation',
      at: [2.45, 1.18],
      text: `Hệ thức: ${info.edgeToRadiusRelation}`,
      latex: lattice === 'BCC' ? 'a = \\frac{4r}{\\sqrt{3}}' : lattice === 'FCC' ? 'a = 2\\sqrt{2}\\,r' : 'a = 2r,\\; c \\approx 1.633a',
      fill: theme.slots.ink,
      fontSize: 11,
    },
    {
      kind: 'text',
      id: 'lattice-cn',
      at: [2.45, 0.8],
      text: `Z = ${info.atomsPerUnitCell} nguyên tử/ô · CN = ${info.coordinationNumber}`,
      fill: theme.slots.muted,
      fontSize: 11,
    },
    {
      kind: 'text',
      id: 'lattice-examples',
      at: [2.45, 0.42],
      text: `Tiêu biểu: ${info.exampleMetals.slice(0, 5).join(', ')}`,
      fill: theme.slots.secondary,
      fontSize: 11,
      fontWeight: 'medium',
    },
  );

  return buildScene(
    [
      { kind: 'primitives', visible: true,  id: 'unit-cell', label: 'Khung ô mạng cơ sở', primitives: wirePrims },
      { kind: 'primitives', visible: true,  id: 'back-atoms', label: 'Nguyên tử mặt sau / đáy', primitives: backAtoms },
      { kind: 'primitives', visible: true,  id: 'interior-atoms', label: 'Nguyên tử tâm khối / tâm diện', primitives: innerAtoms },
      { kind: 'primitives', visible: true,  id: 'front-atoms', label: 'Nguyên tử mặt trước / đỉnh', primitives: frontAtoms },
      { kind: 'primitives', visible: true,  id: 'annotations', label: 'Thông số mạng tinh thể', primitives: labelPrims },
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: { x: [-1.5, 7.2], y: [-1.15, 2.75] },
      padding: { top: 20, right: 20, bottom: 20, left: 20 },
      title: `Mạng tinh thể kim loại ${lattice}`,
      meta: { lattice, packingEfficiencyPercent: info.packingEfficiencyPercent },
    },
  );
}

export function buildComplexGeometryScene(
  complex: CoordinationComplex,
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;

  // Flatten ligand list to CN slots
  const ligandLabels: string[] = [];
  for (const lig of complex.ligands) {
    for (let c = 0; c < lig.count; c += 1) {
      ligandLabels.push(lig.formula);
    }
  }

  let coords3D: readonly (readonly [number, number, number])[];
  let polyEdges: readonly (readonly [number, number])[] = [];
  let angleLatex = '90^\\circ';

  if (complex.geometry === 'linear') {
    coords3D = [[-1.8, 0, 0], [1.8, 0, 0]];
    angleLatex = '180^\\circ';
  } else if (complex.geometry === 'tetrahedral') {
    coords3D = [
      [0, 1.75, 0],
      [1.55, -0.65, 0.7],
      [-1.55, -0.65, 0.7],
      [0, -0.55, -1.65],
    ];
    polyEdges = [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]];
    angleLatex = '109.5^\\circ';
  } else if (complex.geometry === 'square-planar') {
    coords3D = [
      [1.65, 0, 0.9],
      [-1.65, 0, 0.9],
      [-1.65, 0, -0.9],
      [1.65, 0, -0.9],
    ];
    polyEdges = [[0, 1], [1, 2], [2, 3], [3, 0]];
    angleLatex = '90^\\circ';
  } else {
    coords3D = [
      [0, 1.8, 0],
      [0, -1.8, 0],
      [1.6, 0, 0.9],
      [-1.6, 0, 0.9],
      [-1.6, 0, -0.9],
      [1.6, 0, -0.9],
    ];
    polyEdges = [[2, 3], [3, 4], [4, 5], [5, 2], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5]];
    angleLatex = '90^\\circ';
  }

  const center2D = project3D(0, 0, 0);
  const pts2D = coords3D.map(([x, y, z]) => project3D(x, y, z));

  const outlinePrims: ScenePrimitive[] = polyEdges.map(([a, b], i) => ({
    kind: 'line',
    id: `poly-edge-${i}`,
    from: pts2D[a]!,
    to: pts2D[b]!,
    stroke: theme.slots.grid,
    strokeWidth: 1.2,
    dash: [4, 4],
  }));

  const bondPrims: ScenePrimitive[] = pts2D.map((pt, i) => ({
    kind: 'arrow',
    id: `coord-bond-${i}`,
    from: pt,
    to: [center2D[0] + (pt[0] - center2D[0]) * 0.28, center2D[1] + (pt[1] - center2D[1]) * 0.28],
    stroke: theme.slots.axis,
    strokeWidth: 2,
    headSizePx: 7,
  }));

  const atomPrims: ScenePrimitive[] = [
    {
      kind: 'circle',
      id: 'central-metal',
      center: center2D,
      radiusPx: 22,
      fill: complex.colorHex,
      stroke: theme.slots.ink,
      strokeWidth: 2,
    },
    {
      kind: 'text',
      id: 'central-metal-lbl',
      at: center2D,
      text: `${complex.centralMetal}${complex.oxidationState > 0 ? `${complex.oxidationState}+` : ''}`,
      fill: '#FFFFFF',
      fontSize: 12,
      fontWeight: 'bold',
      align: 'middle',
    },
  ];

  pts2D.forEach((pt, i) => {
    const lbl = ligandLabels[i] ?? ligandLabels[0] ?? 'L';
    const isAmmonia = lbl === 'NH3';
    const isChloride = lbl === 'Cl-';
    const fill = isAmmonia ? theme.slots.primary : isChloride ? theme.slots.secondary : theme.slots.highlight;
    atomPrims.push({
      kind: 'circle',
      id: `ligand-node-${i}`,
      center: pt,
      radiusPx: 16,
      fill,
      stroke: theme.slots.ink,
      strokeWidth: 1.5,
    });
    atomPrims.push({
      kind: 'text',
      id: `ligand-lbl-${i}`,
      at: pt,
      text: lbl,
      fill: '#FFFFFF',
      fontSize: 10,
      fontWeight: 'semibold',
      align: 'middle',
    });
  });

  const geometryLabelVi =
    complex.geometry === 'linear'
      ? 'Tuyến tính'
      : complex.geometry === 'tetrahedral'
        ? 'Tứ diện'
        : complex.geometry === 'square-planar'
          ? 'Vuông phẳng'
          : 'Bát diện';

  const infoPrims: ScenePrimitive[] = [
    {
      kind: 'text',
      id: 'complex-formula',
      at: [2.75, 1.5],
      align: 'start',
      text: complex.formula,
      latex: `\\text{${complex.formula}}`,
      fill: theme.slots.ink,
      fontSize: 13.5,
      fontWeight: 'bold',
    },
    {
      kind: 'text',
      id: 'complex-geo',
      at: [2.75, 1.02],
      align: 'start',
      text: `Hình học: ${geometryLabelVi} (CN = ${complex.coordinationNumber})`,
      latex: `\\text{CN} = ${complex.coordinationNumber},\\; \\angle = ${angleLatex}`,
      fill: theme.slots.primary,
      fontSize: 11.5,
      fontWeight: 'semibold',
    },
    {
      kind: 'text',
      id: 'complex-center',
      at: [2.75, 0.54],
      align: 'start',
      text: `Ion trung tâm: ${complex.centralMetal}(+${complex.oxidationState})`,
      fill: theme.slots.ink,
      fontSize: 11,
    },
    {
      kind: 'text',
      id: 'complex-color',
      at: [2.75, 0.08],
      align: 'start',
      text: `Màu dung dịch: ${complex.color}`,
      fill: theme.slots.muted,
      fontSize: 11,
    },
    {
      kind: 'text',
      id: 'complex-arrow-note',
      at: [2.75, -0.42],
      align: 'start',
      text: 'Mũi tên: liên kết cho–nhận',
      fill: theme.slots.secondary,
      fontSize: 10.5,
      fontWeight: 'medium',
    },
    {
      kind: 'text',
      id: 'complex-arrow-note-2',
      at: [2.75, -0.78],
      align: 'start',
      text: '(phối tử → ion trung tâm)',
      fill: theme.slots.secondary,
      fontSize: 10.5,
    },
  ];

  return buildScene(
    [
      { kind: 'primitives', visible: true,  id: 'polyhedron', label: 'Khung hình học phức chất', primitives: outlinePrims },
      { kind: 'primitives', visible: true,  id: 'coordinate-bonds', label: 'Liên kết phối trí (cho–nhận)', primitives: bondPrims },
      { kind: 'primitives', visible: true,  id: 'atoms', label: 'Nguyên tử trung tâm & phối tử', primitives: atomPrims },
      { kind: 'primitives', visible: true,  id: 'labels', label: 'Nhãn công thức & thông số', primitives: infoPrims },
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: { x: [-2.4, 7.8], y: [-2.3, 2.3] },
      padding: { top: 20, right: 20, bottom: 20, left: 20 },
      title: `Cấu trúc hình học phức chất ${complex.formula}`,
      meta: { formula: complex.formula, geometry: complex.geometry, cn: complex.coordinationNumber },
    },
  );
}

export function buildElectrochemicalCorrosionScene(options?: {
  readonly theme?: ThemeId | undefined;
  readonly environment?: 'moist-air' | 'acid-solution' | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
}): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const env = options?.environment ?? 'moist-air';
  const width = options?.width ?? 620;
  const height = options?.height ?? 380;

  const substrateLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'metal-substrate',
    label: 'Hợp kim nền Fe và tạp chất C (gang/thép)',
    primitives: [
      { kind: 'polygon', id: 'fe-block', points: [[0.5, 0.6], [9.5, 0.6], [9.5, 3.4], [0.5, 3.4]], fill: theme.slots.muted, stroke: theme.slots.ink, strokeWidth: 1.6, opacity: 0.35 },
      { kind: 'polygon', id: 'c-inclusion', points: [[5.8, 2.1], [7.8, 2.1], [7.8, 3.4], [5.8, 3.4]], fill: theme.slots.ink, stroke: theme.slots.ink, strokeWidth: 1.5, opacity: 0.8 },
      { kind: 'text', id: 'lbl-fe-anode', at: [2.6, 2.0], text: 'Fe — Anot (-)', latex: '\\text{Anot } (-): \\text{Fe}', fill: theme.slots.accent, fontSize: 13, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: 'lbl-c-cathode', at: [6.8, 2.75], text: 'C — Catot (+)', latex: '\\text{Catot } (+): \\text{C}', fill: theme.slots.canvas, fontSize: 12, fontWeight: 'bold', align: 'middle' },
    ],
  };

  const dropletLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'electrolyte-droplet',
    label: 'Màng dung dịch chất điện li (ẩm + O2, CO2)',
    primitives: [
      { kind: 'ellipse', id: 'droplet', center: [5.0, 3.5], rxPx: 205, ryPx: 88, fill: theme.slots.primary, stroke: theme.slots.primary, strokeWidth: 1.8, opacity: 0.14 },
      { kind: 'text', id: 'lbl-electrolyte', at: [5.0, 6.2], text: env === 'acid-solution' ? 'Dung dịch acid (H+)' : 'Giọt nước ẩm hòa tan O2, CO2', fill: theme.slots.primary, fontSize: 12, fontWeight: 'semibold', align: 'middle' },
    ],
  };

  const electronFlowLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'anode-oxidation',
    label: 'Oxi hóa Fe tại Anot & dòng electron',
    primitives: [
      { kind: 'arrow', id: 'e-flow', from: [3.2, 2.7], to: [5.7, 2.7], stroke: theme.slots.highlight, strokeWidth: 2.5, headSizePx: 9 },
      { kind: 'text', id: 'lbl-e-flow', at: [4.45, 2.95], text: '2e⁻ chuyển từ Fe → C', latex: '2e^-', fill: theme.slots.highlight, fontSize: 11.5, fontWeight: 'bold', align: 'middle' },
      { kind: 'arrow', id: 'fe2-release', from: [2.7, 3.4], to: [2.7, 4.9], stroke: theme.slots.accent, strokeWidth: 2, headSizePx: 8 },
      { kind: 'text', id: 'lbl-anode-rxn', at: [1.0, 5.2], text: 'Fe → Fe²⁺ + 2e⁻', latex: '\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-', fill: theme.slots.accent, fontSize: 12, fontWeight: 'bold' },
    ],
  };

  const cathodeLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'cathode-reduction',
    label: 'Khử tại Catot & tạo gỉ sắt Fe2O3·nH2O',
    primitives: [
      { kind: 'arrow', id: 'o2-in', from: [7.6, 5.5], to: [7.0, 3.6], stroke: theme.slots.secondary, strokeWidth: 2, headSizePx: 8 },
      {
        kind: 'text',
        id: 'lbl-cathode-rxn',
        at: [5.4, 5.4],
        text: env === 'acid-solution' ? '2H⁺ + 2e⁻ → H₂↑' : 'O₂ + 2H₂O + 4e⁻ → 4OH⁻',
        latex: env === 'acid-solution' ? '2\\text{H}^+ + 2e^- \\to \\text{H}_2\\uparrow' : '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\to 4\\text{OH}^-',
        fill: theme.slots.secondary,
        fontSize: 12,
        fontWeight: 'bold',
      },
      { kind: 'text', id: 'lbl-rust', at: [5.0, 7.25], text: 'Gỉ sắt: Fe²⁺ + OH⁻ + O₂ → Fe(OH)₃ → Fe₂O₃·nH₂O', latex: '\\text{Fe}_2\\text{O}_3 \\cdot n\\text{H}_2\\text{O}', fill: theme.slots.ink, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
    ],
  };

  return buildScene([substrateLayer, dropletLayer, electronFlowLayer, cathodeLayer], {
    width,
    height,
    theme: theme.id,
    bounds: { x: [0, 10], y: [0, 8] },
    padding: { top: 20, right: 20, bottom: 20, left: 20 },
    title: 'Sơ đồ Ăn mòn điện hóa hợp kim Fe–C',
    meta: { environment: env },
  });
}

export function buildMetalExtractionScene(
  method: 'pyrometallurgy' | 'molten-electrolysis' | 'hydrometallurgy',
  metal: string,
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 620;
  const height = options?.height ?? 380;

  if (method === 'molten-electrolysis') {
    const tankLayer: SceneLayer = { kind: 'primitives', visible: true, 
      id: 'cell-body',
      label: 'Bể điện phân nóng chảy',
      primitives: [
        { kind: 'rect', id: 'bath', at: [1.5, 5.4], widthPx: 370, heightPx: 185, rx: 8, fill: theme.slots.grid, stroke: theme.slots.ink, strokeWidth: 2, opacity: 0.45 },
        { kind: 'rect', id: 'anode-block', at: [3.4, 6.2], widthPx: 60, heightPx: 110, rx: 4, fill: theme.slots.ink, stroke: theme.slots.ink, strokeWidth: 1.5, opacity: 0.85 },
        { kind: 'rect', id: 'anode-block-2', at: [5.6, 6.2], widthPx: 60, heightPx: 110, rx: 4, fill: theme.slots.ink, stroke: theme.slots.ink, strokeWidth: 1.5, opacity: 0.85 },
        { kind: 'polygon', id: 'molten-metal', points: [[1.6, 1.5], [8.4, 1.5], [8.4, 2.3], [1.6, 2.3]], fill: theme.slots.primary, stroke: theme.slots.primary, strokeWidth: 1.2, opacity: 0.7 },
      ],
    };
    const rxnLayer: SceneLayer = { kind: 'primitives', visible: true, 
      id: 'electrode-reactions',
      label: 'Phản ứng tại Catot (-) & Anot (+)',
      primitives: [
        { kind: 'text', id: 'ext-title', at: [5.0, 7.3], text: `Điện phân nóng chảy tách ${metal}`, latex: metal === 'Al' ? '2\\text{Al}_2\\text{O}_3 \\xrightarrow{\\text{đpnc, criolit}} 4\\text{Al} + 3\\text{O}_2\\uparrow' : `2\\text{${metal}Cl}_n \\xrightarrow{\\text{đpnc}} 2\\text{${metal}} + n\\text{Cl}_2\\uparrow`, fill: theme.slots.ink, fontSize: 14, fontWeight: 'bold', align: 'middle' },
        { kind: 'text', id: 'anode-txt', at: [5.0, 6.6], text: 'Anot (+) than chì: O²⁻ / Cl⁻ bị oxi hóa', fill: theme.slots.accent, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
        { kind: 'text', id: 'bath-txt', at: [5.0, 3.1], text: metal === 'Al' ? 'Hỗn hợp nóng chảy Al₂O₃ + Na₃AlF₆ (~950°C)' : `Muối ${metal} halide nóng chảy`, fill: theme.slots.ink, fontSize: 11.5, align: 'middle' },
        { kind: 'text', id: 'cathode-txt', at: [5.0, 1.85], text: `Catot (-): ${metal}ⁿ⁺ + ne⁻ → ${metal} (lỏng lắng đáy)`, fill: '#FFFFFF', fontSize: 11.5, fontWeight: 'bold', align: 'middle' },
      ],
    };
    return buildScene([tankLayer, rxnLayer], {
      width,
      height,
      theme: theme.id,
      bounds: { x: [0, 10], y: [0, 8] },
      title: `Điện phân nóng chảy điều chế ${metal}`,
    });
  }

  // Pyrometallurgy / Hydrometallurgy 3-stage process flowchart
  const stages =
    method === 'pyrometallurgy'
      ? [
          { title: '1. Nguyên liệu', sub: `Quặng ${metal === 'Fe' ? 'Fe2O3' : `${metal}O`} + Cốc`, eq: 'C + O₂ → CO₂ → 2CO' },
          { title: '2. Vùng khử', sub: 'CO / H₂ khử (500–900°C)', eq: metal === 'Fe' ? 'Fe₂O₃ + 3CO → 2Fe + 3CO₂' : `${metal}O + CO → ${metal} + CO₂` },
          { title: '3. Thu kim loại', sub: 'Tách xỉ CaSiO₃ (1500°C)', eq: `${metal} nóng chảy` },
        ]
      : [
          { title: '1. Hòa tan', sub: `Dung môi tách ion ${metal}ⁿ⁺`, eq: 'Quặng → Muối / Phức tan' },
          { title: '2. Lọc dung dịch', sub: 'Loại tạp chất không tan', eq: `Dung dịch chứa ${metal}ⁿ⁺` },
          { title: '3. Khử ion', sub: 'Kim loại mạnh (Fe, Zn)', eq: `M + ${metal}ⁿ⁺ → Mᵐ⁺ + ${metal}↓` },
        ];

  const boxPrims: ScenePrimitive[] = [];
  const textPrims: ScenePrimitive[] = [];
  stages.forEach((st, idx) => {
    const x = 0.25 + idx * 3.3;
    boxPrims.push({
      kind: 'rect',
      id: `stage-box-${idx}`,
      at: [x, 5.4],
      widthPx: 168,
      heightPx: 140,
      rx: 8,
      fill: theme.slots.canvas,
      stroke: idx === 1 ? theme.slots.primary : theme.slots.axis,
      strokeWidth: idx === 1 ? 2.2 : 1.5,
    });
    if (idx < 2) {
      boxPrims.push({
        kind: 'arrow',
        id: `stage-arrow-${idx}`,
        from: [x + 2.98, 3.7],
        to: [x + 3.26, 3.7],
        stroke: theme.slots.primary,
        strokeWidth: 2.2,
        headSizePx: 8,
      });
    }
    textPrims.push(
      { kind: 'text', id: `st-t-${idx}`, at: [x + 1.47, 4.85], text: st.title, fill: theme.slots.primary, fontSize: 12, fontWeight: 'bold', align: 'middle' },
      { kind: 'text', id: `st-s-${idx}`, at: [x + 1.47, 3.85], text: st.sub, fill: theme.slots.ink, fontSize: 10.5, align: 'middle' },
      { kind: 'text', id: `st-e-${idx}`, at: [x + 1.47, 2.75], text: st.eq, latex: `\\text{${st.eq}}`, fill: theme.slots.secondary, fontSize: 10, fontWeight: 'semibold', align: 'middle' },
    );
  });

  textPrims.push({
    kind: 'text',
    id: 'proc-title',
    at: [5.0, 6.8],
    text: method === 'pyrometallurgy' ? `Quy trình Nhiệt luyện tách ${metal}` : `Quy trình Thủy luyện tách ${metal}`,
    fill: theme.slots.ink,
    fontSize: 14,
    fontWeight: 'bold',
    align: 'middle',
  });

  return buildScene(
    [
      { kind: 'primitives', visible: true,  id: 'stages', label: 'Các công đoạn tách kim loại', primitives: boxPrims },
      { kind: 'primitives', visible: true,  id: 'equations', label: 'Phương trình & điều kiện', primitives: textPrims },
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: { x: [0, 10], y: [0, 8] },
      padding: { top: 22, right: 22, bottom: 22, left: 22 },
      title: `Sơ đồ điều chế kim loại ${metal}`,
    },
  );
}

export function buildCo2PrecipitateScene(
  input: Co2IntoAlkaliInput,
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const res = solveCo2IntoAlkali(input);
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;

  if (res.vertices.length < 2) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      'buildCo2PrecipitateScene',
      'Provide positive caOrBaOH2Moles to plot the CO2 precipitate curve.',
    );
  }

  const maxX = Math.max(res.totalOHMoles * 1.2, res.co2Moles * 1.15, 0.2);
  const maxY = Math.max(res.alkalineEarthMoles * 1.35, 0.1);
  const vp = fitViewport({ x: [0, roundTo(maxX, 3)], y: [0, roundTo(maxY, 3)] }, { width, height });

  const ptsArea: Point2D[] = res.vertices.map((v) => [v.nCO2, v.nPrecipitate]);
  const ptsLine: Point2D[] = res.vertices.map((v) => [v.nCO2, v.nPrecipitate]);
  const curveLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'precipitate-curve',
    label: 'Đồ thị số mol kết tủa theo n(CO2)',
    primitives: [
      { kind: 'polygon', id: 'ppt-area', points: ptsArea, fill: theme.slots.primary, stroke: 'none', opacity: 0.12 },
      { kind: 'polyline', id: 'ppt-line', points: ptsLine, stroke: theme.slots.primary, strokeWidth: 2.6 },
    ],
  };

  const markerPrims: ScenePrimitive[] = [];
  res.vertices.forEach((v, idx) => {
    markerPrims.push({
      kind: 'circle',
      id: `vertex-${idx}`,
      center: [v.nCO2, v.nPrecipitate],
      radiusPx: 4.5,
      fill: theme.slots.secondary,
      stroke: theme.slots.canvas,
      strokeWidth: 1.5,
    });
    if (v.nPrecipitate > 0) {
      markerPrims.push({
        kind: 'line',
        id: `drop-x-${idx}`,
        from: [v.nCO2, 0],
        to: [v.nCO2, v.nPrecipitate],
        stroke: theme.slots.muted,
        strokeWidth: 1,
        dash: [4, 3],
      });
    }
  });

  const opOnRight = res.co2Moles > maxX * 0.48;
  // Current operating point
  markerPrims.push(
    {
      kind: 'line',
      id: 'op-drop-x',
      from: [res.co2Moles, 0],
      to: [res.co2Moles, res.precipitateMoles],
      stroke: theme.slots.accent,
      strokeWidth: 1.3,
      dash: [3, 3],
    },
    {
      kind: 'line',
      id: 'op-drop-y',
      from: [0, res.precipitateMoles],
      to: [res.co2Moles, res.precipitateMoles],
      stroke: theme.slots.accent,
      strokeWidth: 1.3,
      dash: [3, 3],
    },
    {
      kind: 'circle',
      id: 'operating-point',
      center: [res.co2Moles, res.precipitateMoles],
      radiusPx: 6,
      fill: theme.slots.accent,
      stroke: theme.slots.canvas,
      strokeWidth: 2,
    },
    {
      kind: 'text',
      id: 'op-label',
      at: [res.co2Moles, res.precipitateMoles],
      text: `(${res.co2Moles}; ${res.precipitateMoles}) → ${res.precipitateMassGrams} g ${res.precipitateFormula}`,
      latex: `n_{\\text{CO}_2}=${res.co2Moles},\\; n_{\\downarrow}=${res.precipitateMoles}\\text{ mol}`,
      fill: theme.slots.accent,
      fontSize: 11,
      fontWeight: 'bold',
      align: opOnRight ? 'end' : 'start',
      dxPx: opOnRight ? -10 : 10,
      dyPx: -14,
    },
  );

  return buildScene(
    [
      axesLayer(vp, theme.id, {
        grid: true,
        xLabel: 'n(CO₂) (mol)',
        yLabel: `n(${res.precipitateFormula ?? 'kết tủa'}) (mol)`,
        xLatex: 'n_{\\text{CO}_2}\\,(\\text{mol})',
        yLatex: 'n_{\\downarrow}\\,(\\text{mol})',
      }),
      curveLayer,
      { kind: 'primitives', visible: true,  id: 'markers', label: 'Điểm cực trị & điểm đang xét', primitives: markerPrims },
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: vp.bounds,
      title: `Đồ thị sục CO₂ vào kiềm (${res.precipitateFormula})`,
      meta: { precipitateMoles: res.precipitateMoles, precipitateMassGrams: res.precipitateMassGrams },
    },
  );
}

export function buildTitrationCurveScene(
  input: PermanganateTitrationInput,
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const res = solvePermanganateTitration(input);
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;

  const vEq = input.kmno4VolumeMl;
  const vMax = roundTo(vEq * 1.8, 2);
  const vp = fitViewport({ x: [0, vMax], y: [0.5, 1.7] }, { width, height });

  // Nernst redox titration curve E(V) vs V(KMnO4)
  const points: Point2D[] = [];
  const steps = 60;
  for (let i = 1; i <= steps; i += 1) {
    const v = (i / steps) * vMax;
    let eV: number;
    if (Math.abs(v - vEq) < vMax * 0.015) {
      eV = (0.77 + 5 * 1.51) / 6; // Equivalence potential ~1.387 V
    } else if (v < vEq) {
      const f = Math.min(0.995, Math.max(0.01, v / vEq));
      eV = 0.77 + 0.0591 * Math.log10(f / (1 - f));
    } else {
      const excess = Math.max(0.01, (v - vEq) / vEq);
      eV = 1.51 + (0.0591 / 5) * Math.log10(excess);
    }
    points.push([roundTo(v, 3), roundTo(Math.max(0.55, Math.min(1.62, eV)), 4)]);
  }

  const eqE = 1.387;
  const curveLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'titration-curve',
    label: 'Đường cong chuẩn độ thế E(V) theo V(KMnO4)',
    primitives: [
      { kind: 'polyline', id: 'nernst-curve', points, stroke: theme.slots.primary, strokeWidth: 2.5 },
    ],
  };

  const eqLayer: SceneLayer = { kind: 'primitives', visible: true, 
    id: 'equivalence-point',
    label: 'Điểm tương đương & bước nhảy thế',
    primitives: [
      { kind: 'line', id: 'eq-vline', from: [vEq, 0.5], to: [vEq, eqE], stroke: theme.slots.accent, strokeWidth: 1.4, dash: [5, 4] },
      { kind: 'circle', id: 'eq-dot', center: [vEq, eqE], radiusPx: 6, fill: '#7E22CE', stroke: theme.slots.canvas, strokeWidth: 2 },
      {
        kind: 'text',
        id: 'eq-label',
        at: [vEq, eqE],
        text: `Tương đương: V = ${vEq} mL`,
        latex: `V_{\\text{KMnO}_4} = ${vEq}\\,\\text{mL},\\; C_{\\text{Fe}^{2+}} = ${res.fe2Molarity}\\,\\text{M}`,
        fill: theme.slots.accent,
        fontSize: 11,
        fontWeight: 'bold',
        align: 'end',
        dxPx: -10,
        dyPx: -8,
      },
      {
        kind: 'text',
        id: 'eq-label-conc',
        at: [vEq, eqE],
        text: `C(Fe²⁺) = ${res.fe2Molarity} M`,
        fill: theme.slots.primary,
        fontSize: 11,
        fontWeight: 'semibold',
        align: 'end',
        dxPx: -10,
        dyPx: 8,
      },
      {
        kind: 'text',
        id: 'rxn-banner',
        at: [vMax * 0.04, 1.63],
        text: '5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O',
        latex: '5\\text{Fe}^{2+} + \\text{MnO}_4^- + 8\\text{H}^+ \\to 5\\text{Fe}^{3+} + \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}',
        fill: theme.slots.ink,
        fontSize: 11,
        fontWeight: 'semibold',
      },
    ],
  };

  return buildScene(
    [
      axesLayer(vp, theme.id, {
        grid: true,
        xLabel: 'V(KMnO₄) (mL)',
        yLabel: 'Thế E (V)',
        xLatex: 'V_{\\text{KMnO}_4}\\,(\\text{mL})',
        yLatex: 'E\\,(\\text{V})',
      }),
      curveLayer,
      eqLayer,
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: vp.bounds,
      title: 'Đồ thị chuẩn độ Fe²⁺ bằng KMnO₄ trong môi trường H₂SO₄',
      meta: { fe2Molarity: res.fe2Molarity, equivalenceVolumeMl: vEq },
    },
  );
}

export function buildConversionChainScene(
  family: 'nitrogen' | 'sulfur' | 'halogen',
  options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined },
): SceneIR {
  const op = 'buildConversionChainScene';
  const theme = resolveTheme(options?.theme ?? 'sgk-vietnam');
  const width = options?.width ?? 640;
  const height = options?.height ?? 340;

  const chains: Record<
    'nitrogen' | 'sulfur' | 'halogen',
    {
      title: string;
      nodes: readonly { formula: string; ox: string; latex: string; colorIdx: number }[];
      reagents: readonly string[];
    }
  > = {
    nitrogen: {
      title: 'Chuỗi chuyển hóa Nitrogen & Hợp chất (Nhóm VA)',
      nodes: [
        { formula: 'NH₃', ox: '-3', latex: '\\text{NH}_3\\;(-3)', colorIdx: 0 },
        { formula: 'N₂', ox: '0', latex: '\\text{N}_2\\;(0)', colorIdx: 1 },
        { formula: 'NO', ox: '+2', latex: '\\text{NO}\\;(+2)', colorIdx: 2 },
        { formula: 'NO₂', ox: '+4', latex: '\\text{NO}_2\\;(+4)', colorIdx: 3 },
        { formula: 'HNO₃', ox: '+5', latex: '\\text{HNO}_3\\;(+5)', colorIdx: 4 },
      ],
      reagents: ['+O₂ (t°)', '+O₂ (3000°C)', '+O₂ (kk)', '+O₂ + H₂O'],
    },
    sulfur: {
      title: 'Chuỗi chuyển hóa Sulfur & Hợp chất (Nhóm VIA)',
      nodes: [
        { formula: 'H₂S', ox: '-2', latex: '\\text{H}_2\\text{S}\\;(-2)', colorIdx: 0 },
        { formula: 'S', ox: '0', latex: '\\text{S}\\;(0)', colorIdx: 3 },
        { formula: 'SO₂', ox: '+4', latex: '\\text{SO}_2\\;(+4)', colorIdx: 1 },
        { formula: 'SO₃', ox: '+6', latex: '\\text{SO}_3\\;(+6)', colorIdx: 2 },
        { formula: 'H₂SO₄', ox: '+6', latex: '\\text{H}_2\\text{SO}_4\\;(+6)', colorIdx: 4 },
      ],
      reagents: ['+SO₂', '+O₂ (t°)', '+O₂ (V₂O₅)', '+H₂O (oleum)'],
    },
    halogen: {
      title: 'Chuỗi chuyển hóa Chlorine & Halogen (Nhóm VIIA)',
      nodes: [
        { formula: 'NaCl', ox: '-1', latex: '\\text{NaCl}\\;(-1)', colorIdx: 0 },
        { formula: 'Cl₂', ox: '0', latex: '\\text{Cl}_2\\;(0)', colorIdx: 1 },
        { formula: 'NaClO', ox: '+1', latex: '\\text{NaClO}\\;(+1)', colorIdx: 2 },
        { formula: 'KClO₃', ox: '+5', latex: '\\text{KClO}_3\\;(+5)', colorIdx: 3 },
        { formula: 'AgCl↓', ox: '-1', latex: '\\text{AgCl}\\downarrow', colorIdx: 4 },
      ],
      reagents: ['đpdd có MN', '+NaOH nguội', '+KOH nóng', '+AgNO₃'],
    },
  };

  const spec = chains[family];
  if (!spec) {
    throw new FastInorganicChemistryError('INVALID_OPTION', op, `Unknown conversion chain family "${String(family)}".`);
  }

  const arrowPrims: ScenePrimitive[] = [];
  const nodePrims: ScenePrimitive[] = [];
  const labelPrims: ScenePrimitive[] = [
    {
      kind: 'text',
      id: 'chain-title',
      at: [5.0, 6.8],
      text: spec.title,
      fill: theme.slots.ink,
      fontSize: 14,
      fontWeight: 'bold',
      align: 'middle',
    },
  ];

  spec.nodes.forEach((node, idx) => {
    const cx = 1.0 + idx * 2.0;
    const cy = 3.8;
    const fill = theme.slots.series[node.colorIdx % theme.slots.series.length] ?? theme.slots.primary;

    nodePrims.push(
      {
        kind: 'circle',
        id: `node-circle-${idx}`,
        center: [cx, cy],
        radiusPx: 30,
        fill,
        stroke: theme.slots.ink,
        strokeWidth: 1.6,
      },
      {
        kind: 'text',
        id: `node-formula-${idx}`,
        at: [cx, cy],
        text: node.formula,
        latex: node.latex,
        fill: '#FFFFFF',
        fontSize: 12.5,
        fontWeight: 'bold',
        align: 'middle',
      },
    );

    labelPrims.push({
      kind: 'text',
      id: `node-ox-${idx}`,
      at: [cx, 5.4],
      text: `Số oxi hóa: ${node.ox}`,
      fill: theme.slots.muted,
      fontSize: 10.5,
      align: 'middle',
    });

    if (idx < spec.nodes.length - 1) {
      const reagent = spec.reagents[idx] ?? '';
      arrowPrims.push(
        {
          kind: 'arrow',
          id: `step-arrow-${idx}`,
          from: [cx + 0.56, cy],
          to: [cx + 1.44, cy],
          stroke: theme.slots.axis,
          strokeWidth: 2,
          headSizePx: 8,
        },
        {
          kind: 'text',
          id: `step-reagent-${idx}`,
          at: [cx + 1.0, cy - 0.9],
          text: reagent,
          fill: theme.slots.primary,
          fontSize: 10.5,
          fontWeight: 'semibold',
          align: 'middle',
        },
      );
    }
  });

  return buildScene(
    [
      { kind: 'primitives', visible: true,  id: 'transitions', label: 'Mũi tên chuyển hóa & tác nhân', primitives: arrowPrims },
      { kind: 'primitives', visible: true,  id: 'species', label: 'Các chất vô cơ trong chuỗi', primitives: nodePrims },
      { kind: 'primitives', visible: true,  id: 'oxidation-states', label: 'Mức oxi hóa & tiêu đề', primitives: labelPrims },
    ],
    {
      width,
      height,
      theme: theme.id,
      bounds: { x: [0, 10], y: [0, 8] },
      padding: { top: 18, right: 18, bottom: 18, left: 18 },
      title: spec.title,
      meta: { family },
    },
  );
}
