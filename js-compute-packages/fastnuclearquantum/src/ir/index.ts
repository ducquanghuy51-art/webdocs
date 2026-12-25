export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { computeBindingEnergy } from '../compute/nuclear.js';
import { computePhotoelectricEffect, computeSpectralTransition } from '../compute/quantum.js';
import { computeRadioactiveDecay, computeReactionKinematics } from '../compute/reactions.js';
import { NUCLIDE_PRESETS, PHYSICS_CONSTANTS } from '../core/constants.js';
import { createNucleus } from '../core/factories.js';
import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { createSceneIR, getSceneLabels, toInternalViewport } from '../internal/scene-ir.js';
import { assertKind, validateFinite, validateInteger, validatePositive } from '../internal/validation/index.js';
import { resolveTheme } from '../themes/index.js';
import type {
  Bounds2D,
  HitTestResult,
  Identifier,
  LatexLabel,
  NuclearReactionEntity,
  NucleusEntity,
  PhotocellEntity,
  PhotonEntity,
  Point2D,
  RadioactiveSampleEntity,
  SceneBuilderOptions,
  SceneIR,
  SceneLayer,
  ScenePrimitive,
  ThemeId,
  ThemeSpec,
  Viewport,
} from '../types/index.js';

export function fitViewport(
  bounds: Bounds2D,
  size: { readonly width: number; readonly height: number },
  padding?: Partial<Viewport['padding']>,
): Viewport {
  const width = validatePositive(size.width, 'fitViewport', 'width');
  const height = validatePositive(size.height, 'fitViewport', 'height');
  const [xMin, xMax] = bounds.x;
  const [yMin, yMax] = bounds.y;
  validateFinite(xMin, 'fitViewport', 'bounds.x[0]');
  validateFinite(xMax, 'fitViewport', 'bounds.x[1]');
  validateFinite(yMin, 'fitViewport', 'bounds.y[0]');
  validateFinite(yMax, 'fitViewport', 'bounds.y[1]');

  if (xMax <= xMin || yMax <= yMin) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      'fitViewport',
      'Viewport bounds must satisfy xMax > xMin and yMax > yMin.',
      { field: 'bounds', received: bounds },
    );
  }

  return deepFreeze({
    width,
    height,
    padding: {
      top: padding?.top ?? 38,
      right: padding?.right ?? 28,
      bottom: padding?.bottom ?? 44,
      left: padding?.left ?? 56,
    },
    bounds: {
      x: [xMin, xMax] as const,
      y: [yMin, yMax] as const,
    },
  });
}

export function toViewportPoint(point: Point2D, viewport: Viewport): Point2D {
  const [wx, wy] = point;
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const innerW = Math.max(1, viewport.width - viewport.padding.left - viewport.padding.right);
  const innerH = Math.max(1, viewport.height - viewport.padding.top - viewport.padding.bottom);

  const sx = viewport.padding.left + ((wx - xMin) / (xMax - xMin)) * innerW;
  const sy = viewport.height - viewport.padding.bottom - ((wy - yMin) / (yMax - yMin)) * innerH;
  return [sx, sy] as const;
}

export function niceTicks(min: number, max: number, count = 5): readonly number[] {
  validateFinite(min, 'niceTicks', 'min');
  validateFinite(max, 'niceTicks', 'max');
  const targetCount = validateInteger(count, 'niceTicks', 'count', 2, 20);
  if (max <= min) {
    return deepFreeze([min]);
  }

  const range = max - min;
  const roughStep = range / (targetCount - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const normalized = roughStep / magnitude;
  const niceNorm = normalized <= 1.5 ? 1 : normalized <= 3 ? 2 : normalized <= 7 ? 5 : 10;
  const step = niceNorm * magnitude;

  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-6; v += step) {
    const rounded = Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(10));
    ticks.push(rounded);
    if (ticks.length > 50) break;
  }
  return deepFreeze(ticks);
}

export interface AxesLayerOptions {
  readonly grid?: boolean | undefined;
  readonly xLabel?: string | undefined;
  readonly yLabel?: string | undefined;
  readonly xTickCount?: number | undefined;
  readonly yTickCount?: number | undefined;
  readonly xFormatter?: ((v: number) => string) | undefined;
  readonly yFormatter?: ((v: number) => string) | undefined;
}

export function axesLayer(
  viewport: Viewport,
  theme?: ThemeId | ThemeSpec,
  options?: AxesLayerOptions,
): SceneLayer {
  const t = resolveTheme(theme);
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const xTicks = niceTicks(xMin, xMax, options?.xTickCount ?? 6);
  const yTicks = niceTicks(yMin, yMax, options?.yTickCount ?? 5);
  const showGrid = options?.grid ?? true;
  const fmtX = options?.xFormatter ?? ((v: number) => (Math.abs(v) >= 1e4 || (Math.abs(v) > 0 && Math.abs(v) < 1e-2) ? v.toExponential(1) : String(Number(v.toFixed(2)))));
  const fmtY = options?.yFormatter ?? ((v: number) => (Math.abs(v) >= 1e4 || (Math.abs(v) > 0 && Math.abs(v) < 1e-2) ? v.toExponential(1) : String(Number(v.toFixed(2)))));

  const primitives: ScenePrimitive[] = [];

  if (showGrid) {
    for (let i = 0; i < xTicks.length; i++) {
      const tx = xTicks[i]!;
      primitives.push({
        kind: 'line',
        id: `grid_x_${i}`,
        from: [tx, yMin],
        to: [tx, yMax],
        stroke: t.slots.grid,
        strokeWidth: 1,
        dash: [3, 3],
      });
    }
    for (let i = 0; i < yTicks.length; i++) {
      const ty = yTicks[i]!;
      primitives.push({
        kind: 'line',
        id: `grid_y_${i}`,
        from: [xMin, ty],
        to: [xMax, ty],
        stroke: t.slots.grid,
        strokeWidth: 1,
        dash: [3, 3],
      });
    }
  }

  const xAxisY = yMin <= 0 && yMax >= 0 ? 0 : yMin;
  const yAxisX = xMin <= 0 && xMax >= 0 ? 0 : xMin;

  primitives.push({
    kind: 'arrow',
    id: 'axis_x',
    from: [xMin, xAxisY],
    to: [xMax, xAxisY],
    stroke: t.slots.axis,
    strokeWidth: 1.5,
    headSize: 7,
  });

  primitives.push({
    kind: 'arrow',
    id: 'axis_y',
    from: [yAxisX, yMin],
    to: [yAxisX, yMax],
    stroke: t.slots.axis,
    strokeWidth: 1.5,
    headSize: 7,
  });

  for (let i = 0; i < xTicks.length; i++) {
    const tx = xTicks[i]!;
    const [sx] = toViewportPoint([tx, xAxisY], viewport);
    const [, sy] = toViewportPoint([tx, yMin], viewport);
    primitives.push({
      kind: 'text',
      id: `tick_x_${i}`,
      at: [sx, sy + 16],
      text: fmtX(tx),
      fill: t.slots.muted,
      fontSize: 10.5,
      align: 'middle',
      coordinateSpace: 'screen',
    });
  }

  for (let i = 0; i < yTicks.length; i++) {
    const ty = yTicks[i]!;
    const [sx] = toViewportPoint([xMin, ty], viewport);
    const [, sy] = toViewportPoint([xMin, ty], viewport);
    primitives.push({
      kind: 'text',
      id: `tick_y_${i}`,
      at: [sx - 8, sy + 3],
      text: fmtY(ty),
      fill: t.slots.muted,
      fontSize: 10.5,
      align: 'end',
      coordinateSpace: 'screen',
    });
  }

  if (options?.xLabel) {
    primitives.push({
      kind: 'text',
      id: 'axis_x_label',
      at: [viewport.width - viewport.padding.right, viewport.height - 8],
      text: options.xLabel,
      fill: t.slots.ink,
      fontSize: 11.5,
      fontWeight: 'semibold',
      align: 'end',
      coordinateSpace: 'screen',
    });
  }

  if (options?.yLabel) {
    primitives.push({
      kind: 'text',
      id: 'axis_y_label',
      at: [viewport.padding.left + 4, viewport.padding.top - 12],
      text: options.yLabel,
      fill: t.slots.ink,
      fontSize: 11.5,
      fontWeight: 'semibold',
      align: 'start',
      coordinateSpace: 'screen',
    });
  }

  return deepFreeze({ kind: 'primitives', visible: true, 
    id: 'axes',
    label: 'Hệ trục & Lưới tọa độ',
    step: 0,
    primitives,
  });
}

export interface LegendItem {
  readonly label: string;
  readonly color: string;
  readonly dash?: readonly number[] | undefined;
}

export function legendLayer(
  items: readonly LegendItem[],
  theme?: ThemeId | ThemeSpec,
  options?: { readonly x?: number | undefined; readonly y?: number | undefined; readonly id?: Identifier | undefined },
): SceneLayer {
  const t = resolveTheme(theme);
  const startX = options?.x ?? 360;
  const startY = options?.y ?? 20;
  const rowH = 18;
  const boxW = 172;
  const boxH = Math.max(24, items.length * rowH + 12);

  const primitives: ScenePrimitive[] = [
    {
      kind: 'rect',
      id: 'legend_bg',
      x: startX,
      y: startY,
      width: boxW,
      height: boxH,
      rx: 6,
      fill: t.slots.canvas,
      stroke: t.slots.grid,
      strokeWidth: 1,
      opacity: 0.94,
      coordinateSpace: 'screen',
    },
  ];

  items.forEach((item, idx) => {
    const cy = startY + 15 + idx * rowH;
    primitives.push({
      kind: 'rect',
      id: `legend_swatch_${idx}`,
      x: startX + 10,
      y: cy - 4,
      width: 14,
      height: 8,
      rx: 2,
      fill: item.color,
      coordinateSpace: 'screen',
    });
    primitives.push({
      kind: 'text',
      id: `legend_text_${idx}`,
      at: [startX + 30, cy + 3],
      text: item.label,
      fill: t.slots.ink,
      fontSize: 10.5,
      align: 'start',
      coordinateSpace: 'screen',
    });
  });

  return deepFreeze({ kind: 'primitives', visible: true, 
    id: options?.id ?? 'legend',
    label: 'Chú giải',
    step: 99,
    primitives,
  });
}

export interface SceneBuilder {
  setViewport(bounds: Bounds2D): SceneBuilder;
  addLayer(layer: SceneLayer): SceneBuilder;
  addLine(p: Omit<Extract<ScenePrimitive, { kind: 'line' }>, 'kind'>): SceneBuilder;
  addPolyline(p: Omit<Extract<ScenePrimitive, { kind: 'polyline' }>, 'kind'>): SceneBuilder;
  addCircle(p: Omit<Extract<ScenePrimitive, { kind: 'circle' }>, 'kind'>): SceneBuilder;
  addRect(p: Omit<Extract<ScenePrimitive, { kind: 'rect' }>, 'kind'>): SceneBuilder;
  addPolygon(p: Omit<Extract<ScenePrimitive, { kind: 'polygon' }>, 'kind'>): SceneBuilder;
  addArrow(p: Omit<Extract<ScenePrimitive, { kind: 'arrow' }>, 'kind'>): SceneBuilder;
  addArc(p: Omit<Extract<ScenePrimitive, { kind: 'arc' }>, 'kind'>): SceneBuilder;
  addText(p: Omit<Extract<ScenePrimitive, { kind: 'text' }>, 'kind'>): SceneBuilder;
  addLatexLabel(label: LatexLabel): SceneBuilder;
  build(): SceneIR;
}

export function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder {
  const width = options?.width ?? 560;
  const height = options?.height ?? 340;
  const theme = resolveTheme(options?.theme);
  const title = options?.title;
  const showAxes = options?.showAxes ?? false;
  const showGrid = options?.grid ?? true;

  let bounds: Bounds2D = { x: [0, 10], y: [0, 10] };
  const extraLayers: SceneLayer[] = [];
  const defaultPrimitives: ScenePrimitive[] = [];
  const latexLabels: LatexLabel[] = [];

  const builder: SceneBuilder = {
    setViewport(nextBounds: Bounds2D): SceneBuilder {
      bounds = {
        x: [nextBounds.x[0], nextBounds.x[1]],
        y: [nextBounds.y[0], nextBounds.y[1]],
      };
      return builder;
    },
    addLayer(layer: SceneLayer): SceneBuilder {
      extraLayers.push(layer);
      for (const p of layer.primitives) {
        if (p.kind === 'text' && p.latex) {
          latexLabels.push({
            id: p.id,
            at: p.at,
            text: p.text,
            latex: p.latex,
            color: p.fill,
            align: p.align,
            fontSize: p.fontSize,
          });
        }
      }
      return builder;
    },
    addLine(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'line', ...p });
      return builder;
    },
    addPolyline(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'polyline', ...p });
      return builder;
    },
    addCircle(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'circle', ...p });
      return builder;
    },
    addRect(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'rect', ...p });
      return builder;
    },
    addPolygon(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'polygon', ...p });
      return builder;
    },
    addArrow(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'arrow', ...p });
      return builder;
    },
    addArc(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'arc', ...p });
      return builder;
    },
    addText(p): SceneBuilder {
      defaultPrimitives.push({ kind: 'text', ...p });
      if (p.latex) {
        latexLabels.push({
          id: p.id,
          at: p.at,
          text: p.text,
          latex: p.latex,
          color: p.fill,
          align: p.align,
          fontSize: p.fontSize,
        });
      }
      return builder;
    },
    addLatexLabel(label: LatexLabel): SceneBuilder {
      latexLabels.push(label);
      return builder;
    },
    build(): SceneIR {
      const viewport = fitViewport(bounds, { width, height }, options?.padding);
      const layers: SceneLayer[] = [];

      if (showAxes) {
        layers.push(
          axesLayer(viewport, theme, {
            grid: showGrid,
            xLabel: options?.xLabel,
            yLabel: options?.yLabel,
          }),
        );
      }

      if (title) {
        layers.push({ kind: 'primitives', visible: true, 
          id: 'title_layer',
          label: 'Tiêu đề',
          step: 0,
          primitives: [
            {
              kind: 'text',
              id: 'scene_title',
              at: [viewport.padding.left, 20],
              text: title,
              fill: theme.slots.ink,
              fontSize: 13,
              fontWeight: 'bold',
              align: 'start',
              coordinateSpace: 'screen',
            },
          ],
        });
      }

      for (const layer of extraLayers) {
        layers.push(layer);
      }

      if (defaultPrimitives.length > 0) {
        layers.push({ kind: 'primitives', visible: true, 
          id: 'main',
          label: 'Nội dung chính',
          step: extraLayers.length + 1,
          primitives: defaultPrimitives,
        });
      }

      return createSceneIR({ width, height, themeId: theme.id, viewport, layers, title: title ?? null, labels: latexLabels });
    },
  };

  return builder;
}

export function getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[] {
  return getSceneLabels(scene) as unknown as readonly LatexLabel[];
}

function distPointToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function hitTestScene(
  scene: SceneIR,
  screenPoint: Point2D,
  tolerancePx = 12,
): readonly HitTestResult[] {
  assertKind(scene, 'scene-ir', 'hitTestScene', 'scene');
  const [px, py] = screenPoint;
  const tol = validatePositive(tolerancePx, 'hitTestScene', 'tolerancePx');
  const viewport = toInternalViewport(scene);
  const hits: HitTestResult[] = [];

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    for (const prim of layer.primitives) {
      let dist = Number.POSITIVE_INFINITY;
      if (prim.kind === 'circle' || prim.kind === 'arc') {
        const [cx, cy] = toViewportPoint(prim.center, viewport);
        dist = Math.max(0, Math.hypot(px - cx, py - cy) - prim.radiusPx);
      } else if (prim.kind === 'line' || prim.kind === 'arrow') {
        const [x1, y1] = toViewportPoint(prim.from, viewport);
        const [x2, y2] = toViewportPoint(prim.to, viewport);
        dist = distPointToSegment(px, py, x1, y1, x2, y2);
      } else if (prim.kind === 'polyline' || prim.kind === 'polygon') {
        for (let i = 0; i < prim.points.length - 1; i++) {
          const [x1, y1] = toViewportPoint(prim.points[i]!, viewport);
          const [x2, y2] = toViewportPoint(prim.points[i + 1]!, viewport);
          dist = Math.min(dist, distPointToSegment(px, py, x1, y1, x2, y2));
        }
      } else if (prim.kind === 'text') {
        const [tx, ty] =
          prim.coordinateSpace === 'screen' ? prim.at : toViewportPoint(prim.at, viewport);
        dist = Math.hypot(px - tx, py - ty);
      } else if (prim.kind === 'rect') {
        const rx = prim.coordinateSpace === 'screen' ? prim.x : toViewportPoint([prim.x, prim.y], viewport)[0];
        const ry = prim.coordinateSpace === 'screen' ? prim.y : toViewportPoint([prim.x, prim.y], viewport)[1];
        const clampedX = Math.max(rx, Math.min(px, rx + prim.width));
        const clampedY = Math.max(ry, Math.min(py, ry + prim.height));
        dist = Math.hypot(px - clampedX, py - clampedY);
      }

      if (dist <= tol) {
        hits.push({
          layerId: layer.id,
          primitiveId: prim.id,
          kind: prim.kind,
          distancePx: dist,
          label: prim.label ?? (prim.kind === 'text' ? prim.text : undefined),
        });
      }
    }
  }

  hits.sort((a, b) => a.distancePx - b.distancePx);
  return deepFreeze(hits);
}

// ============================================================================
// Domain-Specific Multi-Layer SceneIR Builders (Quantum & Nuclear)
// ============================================================================

export interface BohrSceneOptions {
  readonly atomicNumberZ?: number | undefined;
  readonly maxLevelN?: number | undefined;
  readonly transitions?: readonly (readonly [number, number])[] | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | ThemeSpec | undefined;
}

export function buildBohrEnergyScene(options?: BohrSceneOptions): SceneIR {
  const Z = validateInteger(options?.atomicNumberZ ?? 1, 'buildBohrEnergyScene', 'atomicNumberZ', 1, 20);
  const maxN = validateInteger(options?.maxLevelN ?? 6, 'buildBohrEnergyScene', 'maxLevelN', 3, 8);
  const width = options?.width ?? 600;
  const height = options?.height ?? 380;
  const theme = resolveTheme(options?.theme);

  const defaultTransitions: readonly (readonly [number, number])[] = options?.transitions ?? [
    [2, 1],
    [3, 1],
    [3, 2],
    [4, 2],
    [5, 2],
    [6, 2],
    [4, 3],
    [5, 3],
  ];

  // Visually balanced non-linear spacing so levels n = 1..maxN never crowd or overlap
  const levelY = (n: number): number => {
    const t = Math.log(n) / Math.log(maxN + 0.6);
    return 0.9 + t * 7.8;
  };

  const levelPrimitives: ScenePrimitive[] = [];
  const levelNames = ['', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R'];

  // Ionization continuum line n = infinity
  levelPrimitives.push({
    kind: 'line',
    id: 'level_inf',
    from: [1.0, 9.4],
    to: [9.3, 9.4],
    stroke: theme.slots.muted,
    strokeWidth: 1.2,
    dash: [5, 4],
  });
  levelPrimitives.push({
    kind: 'text',
    id: 'lbl_inf',
    at: [0.85, 9.4],
    text: 'n = ∞ (0 eV)',
    latex: 'E_{\\infty} = 0\\,\\text{eV}',
    fill: theme.slots.muted,
    fontSize: 10,
    align: 'end',
  });

  for (let n = 1; n <= maxN; n++) {
    const y = levelY(n);
    const eEv = (-PHYSICS_CONSTANTS.E_0_H_eV * Z * Z) / (n * n);
    levelPrimitives.push({
      kind: 'line',
      id: `level_n_${n}`,
      from: [1.0, y],
      to: [9.3, y],
      stroke: n === 1 ? theme.slots.ink : theme.slots.axis,
      strokeWidth: n === 1 ? 2.2 : 1.35,
      label: `Mức n=${n} (${eEv.toFixed(2)} eV)`,
    });
    levelPrimitives.push({
      kind: 'text',
      id: `lbl_n_${n}`,
      at: [0.85, y],
      text: `${levelNames[n] ?? ''} (n=${n})`,
      fill: theme.slots.ink,
      fontSize: 10.5,
      fontWeight: n <= 2 ? 'semibold' : 'normal',
      align: 'end',
    });
    levelPrimitives.push({
      kind: 'text',
      id: `lbl_e_${n}`,
      at: [9.45, y],
      text: `${eEv.toFixed(2)} eV`,
      latex: `E_${n} = ${eEv.toFixed(2)}\\,\\text{eV}`,
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'start',
    });
  }

  const transitionPrimitives: ScenePrimitive[] = [];
  const labelPrimitives: ScenePrimitive[] = [];
  const count = defaultTransitions.length;
  let lastGroundArrowX = 1;

  defaultTransitions.forEach((pair, idx) => {
    const [fromN, toN] = pair;
    if (fromN > maxN || toN > maxN || fromN === toN) return;
    const tr = computeSpectralTransition(Z, fromN, toN);
    const xPos = 1.45 + (idx / Math.max(1, count - 1)) * 7.15;
    const yFrom = levelY(fromN);
    const yTo = levelY(toN);
    if (Math.min(fromN, toN) === 1) lastGroundArrowX = Math.max(lastGroundArrowX, xPos);
    const color =
      tr.region === 'visible'
        ? tr.displayColor
        : tr.seriesName === 'Lyman'
          ? theme.slots.primary
          : theme.slots.accent;

    transitionPrimitives.push({
      kind: 'arrow',
      id: `tr_${fromN}_${toN}_${idx}`,
      from: [xPos, yFrom],
      to: [xPos, yTo],
      stroke: color,
      strokeWidth: 2,
      headSize: 7,
      label: `${tr.lineName}: ${tr.wavelengthNm.toFixed(1)} nm`,
    });

    const labelText =
      tr.wavelengthNm >= 1000
        ? `${(tr.wavelengthNm / 1000).toFixed(2)}µm`
        : `${Math.round(tr.wavelengthNm)}nm`;
    // Arrows sit only ~45px apart, so each label runs vertically along its own
    // arrow, centred in the band just above the destination level.
    const lowN = Math.min(fromN, toN);
    const bandCentre = (levelY(lowN) + levelY(Math.min(maxN, lowN + 1))) / 2;
    labelPrimitives.push({
      kind: 'text',
      id: `tr_wl_${idx}`,
      at: [xPos - 0.14, bandCentre],
      text: labelText,
      fill: color,
      fontSize: 9,
      fontWeight: 'bold',
      align: 'middle',
      rotationDeg: -90,
    });
  });

  // The legend sits between n = 1 and n = 2, right of the arrows that reach n = 1,
  // where no other transition is drawn.
  const padding = { top: 44, right: 76, bottom: 26, left: 78 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const legendX = padding.left + (lastGroundArrowX / 10) * plotWidth + 16;
  const legendY = height - padding.bottom - (levelY(2) / 10.1) * plotHeight + 8;

  return createSceneBuilder({
    width,
    height,
    theme,
    title: `Giản đồ mức năng lượng Bohr (Z = ${Z}, Eₙ = -13.6·Z²/n² eV)`,
    padding,
  })
    .setViewport({ x: [0, 10], y: [0, 10.1] })
    .addLayer({ kind: 'primitives', visible: true,  id: 'energy_levels', label: 'Các quỹ đạo dừng Eₙ', step: 1, primitives: levelPrimitives })
    .addLayer({ kind: 'primitives', visible: true,  id: 'transitions', label: 'Mũi tên chuyển mức lượng tử', step: 2, primitives: transitionPrimitives })
    .addLayer({ kind: 'primitives', visible: true,  id: 'wavelength_labels', label: 'Bước sóng vạch phổ λ', step: 3, primitives: labelPrimitives })
    .addLayer(
      legendLayer(
        [
          { label: 'Lyman (Tử ngoại)', color: theme.slots.primary },
          { label: 'Balmer (Khả kiến)', color: '#DC2626' },
          { label: 'Paschen (Hồng ngoại)', color: theme.slots.accent },
        ],
        theme,
        { x: legendX, y: legendY },
      ),
    )
    .build();
}

export interface PhotoelectricSceneOptions {
  readonly photocell: PhotocellEntity;
  readonly photon?: PhotonEntity | undefined;
  readonly mode?: 'kinetic-frequency' | 'iv-curve' | 'apparatus' | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | ThemeSpec | undefined;
}

export function buildPhotoelectricScene(options: PhotoelectricSceneOptions): SceneIR {
  assertKind(options.photocell, 'photocell', 'buildPhotoelectricScene', 'photocell');
  const mode = options.mode ?? 'kinetic-frequency';
  const width = options.width ?? 580;
  const height = options.height ?? 360;
  const theme = resolveTheme(options.theme);
  const cell = options.photocell;

  if (mode === 'iv-curve') {
    const pe = options.photon ? computePhotoelectricEffect(cell, options.photon) : null;
    const uh = pe && pe.occurs ? pe.stoppingVoltageV : 1.8;
    const ibh = 12; // mA normalized for clear V-A characteristic
    const pts1: Point2D[] = [];
    const pts2: Point2D[] = [];
    for (let i = 0; i <= 70; i++) {
      const u = -uh + ((uh + 6) * i) / 70;
      const frac = 1 / (1 + Math.exp(-1.4 * (u + uh * 0.45)));
      const normalized = u <= -uh ? 0 : Math.min(1, (frac - 1 / (1 + Math.exp(0.77 * uh))) / (1 - 1 / (1 + Math.exp(0.77 * uh))));
      pts1.push([u, Math.max(0, ibh * normalized)]);
      pts2.push([u, Math.max(0, ibh * 0.6 * normalized)]);
    }

    return createSceneBuilder({
      width,
      height,
      theme,
      showAxes: true,
      grid: true,
      xLabel: 'U_AK (V)',
      yLabel: 'I (mA)',
      title: `Đặc trưng Vôn–Ampe tế bào quang điện (${cell.material}, U_h = ${uh.toFixed(2)} V)`,
    })
      .setViewport({ x: [-(uh + 1.2), 6.2], y: [-0.8, 14] })
      .addLayer({ kind: 'primitives', visible: true, 
        id: 'iv_curves',
        label: 'Đường cong I(U_AK)',
        step: 1,
        primitives: [
          {
            kind: 'polyline',
            id: 'curve_high_flux',
            points: pts1,
            stroke: theme.slots.primary,
            strokeWidth: 2.5,
            label: 'Cường độ sáng P₁',
          },
          {
            kind: 'polyline',
            id: 'curve_low_flux',
            points: pts2,
            stroke: theme.slots.secondary,
            strokeWidth: 2,
            dash: [6, 4],
            label: 'Cường độ sáng P₂ = 0.6·P₁',
          },
          {
            kind: 'line',
            id: 'sat_line',
            from: [-(uh + 1.2), ibh],
            to: [6, ibh],
            stroke: theme.slots.muted,
            strokeWidth: 1.1,
            dash: [4, 4],
          },
        ],
      })
      .addLayer({ kind: 'primitives', visible: true, 
        id: 'stopping_annotations',
        label: 'Điểm hãm -U_h & Dòng bão hòa I_bh',
        step: 2,
        primitives: [
          {
            kind: 'circle',
            id: 'pt_uh',
            center: [-uh, 0],
            radiusPx: 5,
            fill: theme.slots.accent,
            stroke: theme.slots.canvas,
            strokeWidth: 1.5,
            label: `-U_h = -${uh.toFixed(2)} V`,
          },
          {
            kind: 'text',
            id: 'lbl_uh',
            at: [-uh, 1.3],
            text: `-U_h = -${uh.toFixed(2)} V`,
            latex: `-U_h = -${uh.toFixed(2)}\\,\\text{V}`,
            fill: theme.slots.accent,
            fontSize: 11,
            fontWeight: 'semibold',
            align: 'middle',
          },
          {
            kind: 'text',
            id: 'lbl_ibh',
            at: [4.2, ibh + 0.7],
            text: 'I_bh (bão hòa)',
            latex: 'I_{\\text{bh}} = n_e \\cdot |e|',
            fill: theme.slots.primary,
            fontSize: 11,
            fontWeight: 'semibold',
            align: 'middle',
          },
        ],
      })
      .addLayer(
        legendLayer(
          [
            { label: 'Chùm sáng P₁', color: theme.slots.primary },
            { label: 'Chùm sáng P₂ < P₁', color: theme.slots.secondary },
          ],
          theme,
          { x: width - 186, y: 42 },
        ),
      )
      .build();
  }

  if (mode === 'apparatus') {
    return createSceneBuilder({
      width,
      height,
      theme,
      title: `Sơ đồ thí nghiệm tế bào quang điện (${cell.material}, A = ${cell.workFunctionEv.toFixed(2)} eV)`,
      padding: { top: 40, right: 24, bottom: 24, left: 24 },
    })
      .setViewport({ x: [0, 10], y: [0, 6] })
      .addLayer({ kind: 'primitives', visible: true, 
        id: 'tube_shell',
        label: 'Bóng chân không & Điện cực K–A',
        step: 1,
        primitives: [
          { kind: 'circle', id: 'vacuum_bulb', center: [5, 3.6], radiusPx: 88, stroke: theme.slots.axis, strokeWidth: 2, fill: 'none' },
          { kind: 'arc', id: 'cathode_K', center: [4.4, 3.6], radiusPx: 44, startAngleRad: -0.9, endAngleRad: 0.9, stroke: theme.slots.primary, strokeWidth: 5, label: 'Catốt K' },
          { kind: 'circle', id: 'anode_A', center: [6.0, 3.6], radiusPx: 7, fill: theme.slots.accent, stroke: theme.slots.ink, strokeWidth: 1.5, label: 'Anốt A' },
          { kind: 'text', id: 'lbl_K', at: [3.1, 3.6], text: `Catốt K (${cell.material})`, fill: theme.slots.primary, fontSize: 11, fontWeight: 'bold', align: 'end' },
          { kind: 'text', id: 'lbl_A', at: [6.4, 3.9], text: 'Anốt A', fill: theme.slots.accent, fontSize: 11, fontWeight: 'bold', align: 'start' },
        ],
      })
      .addLayer({ kind: 'primitives', visible: true, 
        id: 'photons_electrons',
        label: 'Chùm phôtôn hν & Electron quang điện e⁻',
        step: 2,
        primitives: [
          { kind: 'arrow', id: 'photon_1', from: [7.6, 5.1], to: [4.3, 4.0], stroke: theme.slots.highlight, strokeWidth: 2, headSize: 7, dash: [5, 3] },
          { kind: 'arrow', id: 'photon_2', from: [7.9, 4.6], to: [4.4, 3.5], stroke: theme.slots.highlight, strokeWidth: 2, headSize: 7, dash: [5, 3] },
          { kind: 'text', id: 'lbl_hv', at: [7.6, 5.4], text: 'Chùm sáng hν (λ ≤ λ₀)', latex: '\\varepsilon = hf = \\frac{hc}{\\lambda}', fill: theme.slots.highlight, fontSize: 11, fontWeight: 'semibold', align: 'middle' },
          { kind: 'arrow', id: 'e_1', from: [4.4, 3.8], to: [5.8, 3.7], stroke: theme.slots.secondary, strokeWidth: 1.8, headSize: 6 },
          { kind: 'arrow', id: 'e_2', from: [4.4, 3.4], to: [5.8, 3.5], stroke: theme.slots.secondary, strokeWidth: 1.8, headSize: 6 },
          { kind: 'text', id: 'lbl_e', at: [5.1, 2.9], text: 'e⁻ (v_max)', latex: 'W_{\\text{đ},\\max} = hf - A', fill: theme.slots.secondary, fontSize: 10.5, fontWeight: 'semibold', align: 'middle' },
        ],
      })
      .addLayer({ kind: 'primitives', visible: true, 
        id: 'external_circuit',
        label: 'Mạch ngoài (Ampe kế & Nguồn U_AK)',
        step: 3,
        primitives: [
          { kind: 'polyline', id: 'wire_left', points: [[3.7, 3.6], [2.0, 3.6], [2.0, 1.0], [4.5, 1.0]], stroke: theme.slots.ink, strokeWidth: 1.6 },
          { kind: 'polyline', id: 'wire_right', points: [[6.0, 3.6], [8.0, 3.6], [8.0, 1.0], [5.5, 1.0]], stroke: theme.slots.ink, strokeWidth: 1.6 },
          { kind: 'circle', id: 'ammeter', center: [8.0, 2.2], radiusPx: 14, fill: theme.slots.canvas, stroke: theme.slots.ink, strokeWidth: 1.6 },
          { kind: 'text', id: 'lbl_ammeter', at: [8.0, 2.2], text: 'μA', fill: theme.slots.ink, fontSize: 10.5, fontWeight: 'bold', align: 'middle' },
          { kind: 'text', id: 'lbl_source', at: [5.0, 0.55], text: `Nguồn U_AK = ${cell.anodeVoltageV.toFixed(1)} V · λ₀ = ${cell.thresholdWavelengthNm.toFixed(0)} nm`, fill: theme.slots.muted, fontSize: 10.5, align: 'middle' },
        ],
      })
      .build();
  }

  // Default: kinetic-frequency graph W_d,max(f) = h*f - A
  const f0_14 = cell.thresholdFrequencyHz / 1e14; // in 10^14 Hz
  const fMax_14 = Math.max(f0_14 * 2.2, options.photon ? (options.photon.frequencyHz / 1e14) * 1.25 : 15);
  const wMaxEv = (PHYSICS_CONSTANTS.h * fMax_14 * 1e14) / PHYSICS_CONSTANTS.e - cell.workFunctionEv;
  const pe = options.photon ? computePhotoelectricEffect(cell, options.photon) : null;

  const linePrimitives: ScenePrimitive[] = [
    {
      kind: 'line',
      id: 'extrapolation_negA',
      from: [0, -cell.workFunctionEv],
      to: [f0_14, 0],
      stroke: theme.slots.muted,
      strokeWidth: 1.6,
      dash: [5, 4],
    },
    {
      kind: 'line',
      id: 'einstein_line',
      from: [f0_14, 0],
      to: [fMax_14, wMaxEv],
      stroke: theme.slots.primary,
      strokeWidth: 2.6,
      label: 'W_đ,max = h·f - A',
    },
    {
      kind: 'circle',
      id: 'threshold_f0',
      center: [f0_14, 0],
      radiusPx: 5,
      fill: theme.slots.accent,
      stroke: theme.slots.canvas,
      strokeWidth: 1.5,
      label: `f₀ = ${f0_14.toFixed(2)}×10¹⁴ Hz`,
    },
    {
      kind: 'circle',
      id: 'intercept_negA',
      center: [0, -cell.workFunctionEv],
      radiusPx: 4.5,
      fill: theme.slots.secondary,
      label: `-A = -${cell.workFunctionEv.toFixed(2)} eV`,
    },
  ];

  const annotPrimitives: ScenePrimitive[] = [
    {
      kind: 'text',
      id: 'lbl_f0',
      at: [f0_14, -cell.workFunctionEv * 0.25],
      text: `f₀ = ${f0_14.toFixed(2)}×10¹⁴ Hz`,
      latex: `f_0 = ${f0_14.toFixed(2)}\\times 10^{14}\\,\\text{Hz}`,
      fill: theme.slots.accent,
      fontSize: 10.5,
      fontWeight: 'semibold',
      align: 'start',
    },
    {
      kind: 'text',
      id: 'lbl_negA',
      at: [fMax_14 * 0.06, -cell.workFunctionEv],
      text: `-A = -${cell.workFunctionEv.toFixed(2)} eV`,
      latex: `-A = -${cell.workFunctionEv.toFixed(2)}\\,\\text{eV}`,
      fill: theme.slots.secondary,
      fontSize: 10.5,
      align: 'start',
    },
    {
      kind: 'text',
      id: 'lbl_einstein',
      at: [f0_14 + (fMax_14 - f0_14) * 0.55, wMaxEv * 0.72],
      text: 'W_đ,max = hf - A (hệ số góc h)',
      latex: 'W_{\\text{đ},\\max} = h(f - f_0)',
      fill: theme.slots.primary,
      fontSize: 11,
      fontWeight: 'semibold',
      align: 'middle',
    },
  ];

  if (options.photon && pe) {
    const fp = options.photon.frequencyHz / 1e14;
    const wp = pe.occurs ? pe.maxKineticEnergyEv : 0;
    annotPrimitives.push(
      {
        kind: 'line',
        id: 'photon_drop_x',
        from: [fp, 0],
        to: [fp, wp],
        stroke: theme.slots.highlight,
        strokeWidth: 1.3,
        dash: [4, 3],
      },
      {
        kind: 'circle',
        id: 'photon_point',
        center: [fp, wp],
        radiusPx: 5.5,
        fill: theme.slots.highlight,
        stroke: theme.slots.canvas,
        strokeWidth: 1.5,
        label: `f = ${fp.toFixed(2)}×10¹⁴ Hz, W_đ,max = ${wp.toFixed(2)} eV`,
      },
    );
  }

  return createSceneBuilder({
    width,
    height,
    theme,
    showAxes: true,
    grid: true,
    xLabel: 'Tần số f (×10¹⁴ Hz)',
    yLabel: 'W_đ,max (eV)',
    title: `Đồ thị động năng cực đại quang electron (${cell.material})`,
  })
    .setViewport({ x: [0, fMax_14], y: [-(cell.workFunctionEv + 0.8), Math.max(4, wMaxEv + 0.8)] })
    .addLayer({ kind: 'primitives', visible: true,  id: 'einstein_curve', label: 'Đường thẳng Einstein W_đ,max(f)', step: 1, primitives: linePrimitives })
    .addLayer({ kind: 'primitives', visible: true,  id: 'annotations', label: 'Ngưỡng f₀, công thoát A & điểm khảo sát', step: 2, primitives: annotPrimitives })
    .build();
}

export interface RadioactiveDecaySceneOptions {
  readonly sample: RadioactiveSampleEntity;
  readonly maxHalfLives?: number | undefined;
  readonly showDaughterCurve?: boolean | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | ThemeSpec | undefined;
}

export function buildRadioactiveDecayScene(options: RadioactiveDecaySceneOptions): SceneIR {
  assertKind(options.sample, 'radioactive-sample', 'buildRadioactiveDecayScene', 'sample');
  const maxT = validateInteger(options.maxHalfLives ?? 4, 'buildRadioactiveDecayScene', 'maxHalfLives', 2, 8);
  const showDaughter = options.showDaughterCurve ?? true;
  const width = options.width ?? 580;
  const height = options.height ?? 360;
  const theme = resolveTheme(options.theme);
  const sample = options.sample;

  const parentPts: Point2D[] = [];
  const daughterPts: Point2D[] = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const xT = (maxT * i) / steps;
    const res = computeRadioactiveDecay(sample, xT * sample.halfLifeS);
    parentPts.push([xT, res.fractionRemaining * 100]);
    daughterPts.push([xT, res.fractionDecayed * 100]);
  }

  const curvePrims: ScenePrimitive[] = [
    {
      kind: 'polyline',
      id: 'parent_curve',
      points: parentPts,
      stroke: theme.slots.primary,
      strokeWidth: 2.5,
      label: `Hạt nhân mẹ ${sample.isotope} N(t)/N₀`,
    },
  ];
  if (showDaughter) {
    curvePrims.push({
      kind: 'polyline',
      id: 'daughter_curve',
      points: daughterPts,
      stroke: theme.slots.accent,
      strokeWidth: 2.2,
      dash: [6, 4],
      label: 'Hạt nhân con ΔN(t)/N₀',
    });
  }

  const milestonePrims: ScenePrimitive[] = [];
  for (let k = 1; k <= maxT; k++) {
    const pct = Math.pow(2, -k) * 100;
    milestonePrims.push(
      {
        kind: 'line',
        id: `drop_v_${k}`,
        from: [k, 0],
        to: [k, pct],
        stroke: theme.slots.muted,
        strokeWidth: 1,
        dash: [3, 3],
      },
      {
        kind: 'line',
        id: `drop_h_${k}`,
        from: [0, pct],
        to: [k, pct],
        stroke: theme.slots.muted,
        strokeWidth: 1,
        dash: [3, 3],
      },
      {
        kind: 'circle',
        id: `pt_T_${k}`,
        center: [k, pct],
        radiusPx: 4.5,
        fill: theme.slots.primary,
        stroke: theme.slots.canvas,
        strokeWidth: 1.5,
        label: `t = ${k}T: ${pct.toFixed(1)}%`,
      },
      {
        kind: 'text',
        id: `lbl_T_${k}`,
        at: [k + 0.08, pct + 4],
        text: `${k}T (${pct >= 10 ? pct.toFixed(0) : pct.toFixed(1)}%)`,
        latex: `N(${k}T) = \\frac{N_0}{${Math.pow(2, k)}}`,
        fill: theme.slots.ink,
        fontSize: 9.5,
        align: 'start',
      },
    );
  }

  const legendItems: LegendItem[] = [
    { label: `Mẹ N(t) = N₀·2^(-t/T)`, color: theme.slots.primary },
  ];
  if (showDaughter) {
    legendItems.push({ label: 'Con ΔN(t) = N₀(1 - 2^(-t/T))', color: theme.slots.accent });
  }

  return createSceneBuilder({
    width,
    height,
    theme,
    showAxes: true,
    grid: true,
    xLabel: 'Thời gian (t / T)',
    yLabel: 'Tỉ lệ (%)',
    title: `Đồ thị phân rã phóng xạ ${sample.isotope} theo chu kỳ bán rã T`,
  })
    .setViewport({ x: [0, maxT + 0.3], y: [0, 108] })
    .addLayer({ kind: 'primitives', visible: true,  id: 'decay_curves', label: 'Đường cong N(t) và ΔN(t)', step: 1, primitives: curvePrims })
    .addLayer({ kind: 'primitives', visible: true,  id: 'half_life_markers', label: 'Các mốc chu kỳ T, 2T, 3T...', step: 2, primitives: milestonePrims })
    .addLayer(legendLayer(legendItems, theme, { x: width - 196, y: 42 }))
    .build();
}

export interface NuclearReactionSceneOptions {
  readonly reaction: NuclearReactionEntity;
  readonly kineticProjectileMeV?: number | undefined;
  readonly angleCDeg?: number | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | ThemeSpec | undefined;
}

export function buildNuclearReactionScene(options: NuclearReactionSceneOptions): SceneIR {
  assertKind(options.reaction, 'nuclear-reaction', 'buildNuclearReactionScene', 'reaction');
  const width = options.width ?? 600;
  const height = options.height ?? 360;
  const theme = resolveTheme(options.theme);
  const rxn = options.reaction;

  const r0 = rxn.reactants[0]!;
  const r1 = rxn.reactants[1];
  const p0 = rxn.products[0]!;
  const p1 = rxn.products[1];

  const kA = options.kineticProjectileMeV ?? Math.max(2.0, rxn.qValueMeV < 0 ? Math.abs(rxn.qValueMeV) * 2.5 : 4.0);
  const kin =
    r1 && p1
      ? computeReactionKinematics({
          massProjectileU: r0.restMassU,
          massTargetU: r1.restMassU,
          massProductCU: p0.restMassU,
          massProductDU: p1.restMassU,
          kineticProjectileMeV: kA,
          qValueMeV: rxn.qValueMeV,
          angleCDeg: options.angleCDeg ?? 60,
        })
      : null;

  const eqLeft = rxn.reactants.map((n) => `${n.massNumberA}${n.symbol}`).join(' + ');
  const eqRight = rxn.products.map((n) => `${n.massNumberA}${n.symbol}`).join(' + ');
  const qSign = rxn.qValueMeV >= 0 ? `+${rxn.qValueMeV.toFixed(2)}` : rxn.qValueMeV.toFixed(2);

  // Layer 1: Reaction diagram (left half: x in [0.5, 4.8])
  const diagramPrims: ScenePrimitive[] = [
    { kind: 'circle', id: 'nuc_proj', center: [1.2, 3.6], radiusPx: 14, fill: theme.slots.primary, stroke: theme.slots.ink, strokeWidth: 1.5, label: `${r0.symbol}-${r0.massNumberA}` },
    { kind: 'text', id: 'lbl_proj', at: [1.2, 4.4], text: `${r0.massNumberA}${r0.symbol}`, fill: theme.slots.primary, fontSize: 11, fontWeight: 'bold', align: 'middle' },
    { kind: 'arrow', id: 'arrow_in', from: [1.7, 3.6], to: [2.7, 3.6], stroke: theme.slots.primary, strokeWidth: 2, headSize: 7 },
    { kind: 'circle', id: 'nuc_target', center: [3.2, 3.6], radiusPx: 20, fill: theme.slots.secondary, stroke: theme.slots.ink, strokeWidth: 1.5, label: r1 ? `${r1.symbol}-${r1.massNumberA}` : 'Bia' },
    { kind: 'text', id: 'lbl_target', at: [3.2, 4.55], text: r1 ? `${r1.massNumberA}${r1.symbol}` : '', fill: theme.slots.secondary, fontSize: 11, fontWeight: 'bold', align: 'middle' },
    { kind: 'text', id: 'lbl_eq', at: [2.6, 1.3], text: `${eqLeft} → ${eqRight}`, latex: `${eqLeft} \\to ${eqRight},\\; \\Delta E = ${qSign}\\,\\text{MeV}`, fill: theme.slots.ink, fontSize: 11.5, fontWeight: 'semibold', align: 'middle' },
    { kind: 'text', id: 'lbl_q', at: [2.6, 0.7], text: `ΔE = ${qSign} MeV (${rxn.classification === 'exothermic' ? 'Tỏa năng lượng' : rxn.classification === 'endothermic' ? 'Thu năng lượng' : 'Trung hòa'})`, fill: rxn.qValueMeV >= 0 ? theme.slots.secondary : theme.slots.accent, fontSize: 10.5, fontWeight: 'semibold', align: 'middle' },
  ];

  // Outgoing arrows on reaction diagram
  const radC = ((kin?.angleCDeg ?? 45) * Math.PI) / 180;
  const radD = ((kin?.angleDDeg ?? 35) * Math.PI) / 180;
  diagramPrims.push(
    { kind: 'arrow', id: 'out_C', from: [3.5, 3.8], to: [3.5 + 1.15 * Math.cos(radC), 3.8 + 1.15 * Math.sin(radC)], stroke: theme.slots.accent, strokeWidth: 2, headSize: 7 },
    { kind: 'text', id: 'lbl_out_C', at: [3.5 + 1.35 * Math.cos(radC), 3.8 + 1.35 * Math.sin(radC)], text: `${p0.massNumberA}${p0.symbol}`, fill: theme.slots.accent, fontSize: 11, fontWeight: 'bold', align: 'middle' },
  );
  if (p1) {
    diagramPrims.push(
      { kind: 'arrow', id: 'out_D', from: [3.5, 3.4], to: [3.5 + 1.15 * Math.cos(radD), 3.4 - 1.15 * Math.sin(radD)], stroke: theme.slots.highlight, strokeWidth: 2, headSize: 7 },
      { kind: 'text', id: 'lbl_out_D', at: [3.5 + 1.35 * Math.cos(radD), 3.4 - 1.35 * Math.sin(radD)], text: `${p1.massNumberA}${p1.symbol}`, fill: theme.slots.highlight, fontSize: 11, fontWeight: 'bold', align: 'middle' },
    );
  }

  // Layer 2: Momentum Vector Triangle (right half: x in [5.6, 9.6])
  const trianglePrims: ScenePrimitive[] = [];
  if (kin) {
    const maxP = Math.max(kin.momentumProjectileMeVPerC, kin.momentumCMeVPerC, kin.momentumDMeVPerC, 1);
    const scale = 2.8 / maxP;
    const ox = 6.0;
    const oy = 3.0;
    const pAx = ox + kin.momentumProjectileMeVPerC * scale;
    const pAy = oy;
    const pCx = ox + kin.momentumCMeVPerC * scale * Math.cos(radC);
    const pCy = oy + kin.momentumCMeVPerC * scale * Math.sin(radC);

    trianglePrims.push(
      { kind: 'line', id: 'divider', from: [5.3, 0.5], to: [5.3, 5.6], stroke: theme.slots.grid, strokeWidth: 1.2, dash: [4, 4] },
      { kind: 'arrow', id: 'vec_pA', from: [ox, oy], to: [pAx, pAy], stroke: theme.slots.primary, strokeWidth: 2.5, headSize: 8, label: `p_A = ${kin.momentumProjectileMeVPerC.toFixed(1)} MeV/c` },
      { kind: 'arrow', id: 'vec_pC', from: [ox, oy], to: [pCx, pCy], stroke: theme.slots.accent, strokeWidth: 2.4, headSize: 8, label: `p_C = ${kin.momentumCMeVPerC.toFixed(1)} MeV/c` },
      { kind: 'arrow', id: 'vec_pD', from: [pCx, pCy], to: [pAx, pAy], stroke: theme.slots.highlight, strokeWidth: 2.4, headSize: 8, label: `p_D = ${kin.momentumDMeVPerC.toFixed(1)} MeV/c` },
      { kind: 'text', id: 'lbl_pA', at: [(ox + pAx) / 2, oy - 0.45], text: `p_A (${kin.momentumProjectileMeVPerC.toFixed(0)} MeV/c)`, latex: '\\vec{p}_A = \\vec{p}_C + \\vec{p}_D', fill: theme.slots.primary, fontSize: 10.5, fontWeight: 'semibold', align: 'middle' },
      { kind: 'text', id: 'lbl_pC', at: [(ox + pCx) / 2 - 0.45, (oy + pCy) / 2 + 0.25], text: `p_C (K=${kin.kineticCMeV.toFixed(2)} MeV)`, fill: theme.slots.accent, fontSize: 10, fontWeight: 'semibold', align: 'end' },
      { kind: 'text', id: 'lbl_pD', at: [(pCx + pAx) / 2 + 0.35, (pCy + pAy) / 2 + 0.25], text: `p_D (K=${kin.kineticDMeV.toFixed(2)} MeV)`, fill: theme.slots.highlight, fontSize: 10, fontWeight: 'semibold', align: 'start' },
      { kind: 'text', id: 'lbl_angles', at: [7.6, 1.0], text: `θ_C = ${kin.angleCDeg.toFixed(1)}° · θ_D = ${kin.angleDDeg.toFixed(1)}° · φ = ${kin.openingAngleDeg.toFixed(1)}°`, latex: `\\varphi = ${kin.openingAngleDeg.toFixed(1)}^\\circ`, fill: theme.slots.ink, fontSize: 10.5, align: 'middle' },
    );
  }

  return createSceneBuilder({
    width,
    height,
    theme,
    title: `Sơ đồ phản ứng hạt nhân & Tam giác động lượng`,
    padding: { top: 42, right: 20, bottom: 20, left: 20 },
  })
    .setViewport({ x: [0, 10], y: [0, 6] })
    .addLayer({ kind: 'primitives', visible: true,  id: 'reaction_schematic', label: 'Sơ đồ va chạm & Phương trình phản ứng', step: 1, primitives: diagramPrims })
    .addLayer({ kind: 'primitives', visible: true,  id: 'momentum_triangle', label: 'Tam giác bảo toàn động lượng', step: 2, primitives: trianglePrims })
    .build();
}

export interface BindingCurveSceneOptions {
  readonly nuclei?: readonly NucleusEntity[] | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly theme?: ThemeId | ThemeSpec | undefined;
}

export function buildBindingEnergyCurveScene(options?: BindingCurveSceneOptions): SceneIR {
  const width = options?.width ?? 600;
  const height = options?.height ?? 360;
  const theme = resolveTheme(options?.theme);

  const defaultKeys = ['H-2', 'H-3', 'He-4', 'Li-7', 'Be-9', 'C-12', 'O-16', 'Na-24', 'Fe-56', 'I-131', 'Pb-206', 'U-235', 'U-238'];
  const nuclei: readonly NucleusEntity[] =
    options?.nuclei ??
    defaultKeys.map((k, idx) => {
      const p = NUCLIDE_PRESETS[k]!;
      return createNucleus(`nuc_${idx}`, {
        symbol: p.symbol,
        atomicNumberZ: p.atomicNumberZ,
        massNumberA: p.massNumberA,
        restMassU: p.restMassU,
      });
    });

  const sorted = [...nuclei].sort((a, b) => a.massNumberA - b.massNumberA);
  const data = sorted.map((n) => ({
    nuc: n,
    be: computeBindingEnergy(n),
  }));

  const curvePts: Point2D[] = data.map((d) => [d.nuc.massNumberA, d.be.bindingEnergyPerNucleonMeV]);
  const markerPrims: ScenePrimitive[] = [];

  data.forEach((d, idx) => {
    const isPeak = d.nuc.symbol === 'Fe' && d.nuc.massNumberA === 56;
    const isHe4 = d.nuc.symbol === 'He' && d.nuc.massNumberA === 4;
    markerPrims.push({
      kind: 'circle',
      id: `pt_be_${idx}`,
      center: [d.nuc.massNumberA, d.be.bindingEnergyPerNucleonMeV],
      radiusPx: isPeak ? 6 : 4,
      fill: isPeak ? theme.slots.accent : theme.slots.primary,
      stroke: theme.slots.canvas,
      strokeWidth: 1.5,
      label: `${d.nuc.symbol}-${d.nuc.massNumberA}: ${d.be.bindingEnergyPerNucleonMeV.toFixed(2)} MeV/nuclôn`,
    });
    if (isPeak || isHe4 || d.nuc.massNumberA === 2 || d.nuc.massNumberA === 16 || d.nuc.massNumberA === 235) {
      markerPrims.push({
        kind: 'text',
        id: `lbl_be_${idx}`,
        at: [d.nuc.massNumberA + (isHe4 ? 10 : 0), d.be.bindingEnergyPerNucleonMeV + (isPeak ? 0.55 : -0.6)],
        text: `${d.nuc.massNumberA}${d.nuc.symbol} (${d.be.bindingEnergyPerNucleonMeV.toFixed(2)})`,
        latex: `\\varepsilon_{\\text{lk}}(^{${d.nuc.massNumberA}}\\text{${d.nuc.symbol}}) = ${d.be.bindingEnergyPerNucleonMeV.toFixed(2)}\\,\\text{MeV}`,
        fill: isPeak ? theme.slots.accent : theme.slots.ink,
        fontSize: 9.5,
        fontWeight: isPeak ? 'bold' : 'normal',
        align: 'middle',
      });
    }
  });

  return createSceneBuilder({
    width,
    height,
    theme,
    showAxes: true,
    grid: true,
    xLabel: 'Số khối A',
    yLabel: 'ε_lk (MeV/nuclôn)',
    title: 'Đường cong năng lượng liên kết riêng theo số khối A',
  })
    .setViewport({ x: [0, 255], y: [0, 10.2] })
    .addLayer({ kind: 'primitives', visible: true, 
      id: 'binding_curve',
      label: 'Đường cong ε_lk(A)',
      step: 1,
      primitives: [
        {
          kind: 'polyline',
          id: 'be_polyline',
          points: curvePts,
          stroke: theme.slots.primary,
          strokeWidth: 2.3,
        },
      ],
    })
    .addLayer({ kind: 'primitives', visible: true,  id: 'nuclide_markers', label: 'Các hạt nhân tiêu biểu', step: 2, primitives: markerPrims })
    .addLayer({ kind: 'primitives', visible: true, 
      id: 'region_arrows',
      label: 'Vùng Nhiệt hạch & Phân hạch',
      step: 3,
      primitives: [
        { kind: 'arrow', id: 'fusion_arrow', from: [8, 2.2], to: [45, 7.6], stroke: theme.slots.secondary, strokeWidth: 2, headSize: 7 },
        { kind: 'text', id: 'lbl_fusion', at: [28, 3.4], text: 'Nhiệt hạch', fill: theme.slots.secondary, fontSize: 10.5, fontWeight: 'semibold', align: 'start' },
        { kind: 'arrow', id: 'fission_arrow', from: [232, 6.2], to: [125, 7.8], stroke: theme.slots.highlight, strokeWidth: 2, headSize: 7 },
        { kind: 'text', id: 'lbl_fission', at: [182, 6.0], text: 'Phân hạch', fill: theme.slots.highlight, fontSize: 10.5, fontWeight: 'semibold', align: 'middle' },
      ],
    })
    .build();
}

export function buildScene(
  input:
    | readonly SceneLayer[]
    | RadioactiveSampleEntity
    | NuclearReactionEntity
    | PhotocellEntity,
  options?: SceneBuilderOptions & { readonly bounds?: Bounds2D | undefined },
): SceneIR {
  if (Array.isArray(input)) {
    const builder = createSceneBuilder(options);
    if (options?.bounds) {
      builder.setViewport(options.bounds);
    }
    for (const layer of input) {
      builder.addLayer(layer);
    }
    return builder.build();
  }

  if (input !== null && typeof input === 'object' && 'kind' in input) {
    if (input.kind === 'radioactive-sample') {
      return buildRadioactiveDecayScene({
        sample: input,
        width: options?.width,
        height: options?.height,
        theme: options?.theme,
      });
    }
    if (input.kind === 'nuclear-reaction') {
      return buildNuclearReactionScene({
        reaction: input,
        width: options?.width,
        height: options?.height,
        theme: options?.theme,
      });
    }
    if (input.kind === 'photocell') {
      return buildPhotoelectricScene({
        photocell: input,
        width: options?.width,
        height: options?.height,
        theme: options?.theme,
      });
    }
  }

  throw new FastNuclearQuantumError(
    'INVALID_INPUT',
    'buildScene',
    'Unsupported input for buildScene. Pass SceneLayer[], RadioactiveSampleEntity, NuclearReactionEntity, or PhotocellEntity.',
    { field: 'input' },
  );
}
