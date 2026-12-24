export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { createSceneIR, getSceneLabels, toInternalViewport } from '../internal/scene-ir.js';
import { resolveTheme } from '../themes/index.js';
import type {
  IrSpectrumEntity,
  MsSpectrumEntity,
  OrganicMoleculeEntity,
  Point2D,
  PolymerEntity,
  ReactionSchemeEntity,
  SceneArrowPrimitive,
  SceneBuilderOptions,
  SceneCirclePrimitive,
  SceneIR,
  SceneLatexLabel,
  SceneLayer,
  SceneLinePrimitive,
  ScenePolylinePrimitive,
  ScenePrimitive,
  SceneRectPrimitive,
  SceneTextPrimitive,
  InternalViewport,
  ThemeId,
  ThemeSpec,
  ViewportBounds,
} from '../types/index.js';

export function fitViewport(
  bounds: ViewportBounds,
  options: {
    readonly width: number;
    readonly height: number;
    readonly padding?: readonly [number, number, number, number] | undefined;
  },
): InternalViewport {
  const padding: readonly [number, number, number, number] = options.padding ?? [42, 32, 46, 56];
  return deepFreeze({
    bounds: {
      x: [bounds.x[0], bounds.x[1]],
      y: [bounds.y[0], bounds.y[1]],
    },
    width: options.width,
    height: options.height,
    padding,
  });
}

export function toViewportPoint(point: Point2D, viewport: InternalViewport): Point2D {
  const [padTop, padRight, padBottom, padLeft] = viewport.padding;
  const plotW = Math.max(1, viewport.width - padLeft - padRight);
  const plotH = Math.max(1, viewport.height - padTop - padBottom);
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const dx = xMax - xMin === 0 ? 1 : xMax - xMin;
  const dy = yMax - yMin === 0 ? 1 : yMax - yMin;

  const px = padLeft + ((point[0] - xMin) / dx) * plotW;
  const py = padTop + ((yMax - point[1]) / dy) * plotH;
  return deepFreeze([Number(px.toFixed(2)), Number(py.toFixed(2))] as const);
}

export function niceTicks(min: number, max: number, targetCount = 6): readonly number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    throw new FastOrganicChemistryError('INVALID_INPUT', 'niceTicks', 'Bounds must be finite.');
  }
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  if (hi - lo < 1e-12) {
    return deepFreeze([lo]);
  }
  const range = hi - lo;
  const roughStep = range / Math.max(2, targetCount);
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  const niceNorm = norm <= 1.5 ? 1 : norm <= 3 ? 2 : norm <= 7 ? 5 : 10;
  const step = niceNorm * mag;
  const start = Math.ceil(lo / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= hi + step * 1e-6; v += step) {
    ticks.push(Number(v.toFixed(6)));
    if (ticks.length > 64) break;
  }
  return deepFreeze(ticks);
}

export function axesLayer(
  viewport: InternalViewport,
  themeOrId?: ThemeId | ThemeSpec,
  options?: {
    readonly xLabel?: string | undefined;
    readonly yLabel?: string | undefined;
    readonly showGrid?: boolean | undefined;
    readonly reverseX?: boolean | undefined;
  },
): SceneLayer {
  const theme = resolveTheme(themeOrId);
  const primitives: ScenePrimitive[] = [];
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;

  const xTicks = niceTicks(Math.min(xMin, xMax), Math.max(xMin, xMax), 6);
  const yTicks = niceTicks(Math.min(yMin, yMax), Math.max(yMin, yMax), 5);

  if (options?.showGrid !== false) {
    for (const xt of xTicks) {
      primitives.push({
        type: 'line',
        id: `grid-x-${xt}`,
        from: [xt, yMin],
        to: [xt, yMax],
        stroke: theme.slots.grid,
        width: 1,
      });
    }
    for (const yt of yTicks) {
      primitives.push({
        type: 'line',
        id: `grid-y-${yt}`,
        from: [xMin, yt],
        to: [xMax, yt],
        stroke: theme.slots.grid,
        width: 1,
      });
    }
  }

  // Bottom X axis and Left Y axis
  primitives.push({
    type: 'line',
    id: 'axis-x',
    from: [xMin, yMin],
    to: [xMax, yMin],
    stroke: theme.slots.axis,
    width: 1.5,
  });
  primitives.push({
    type: 'line',
    id: 'axis-y',
    from: [xMin, yMin],
    to: [xMin, yMax],
    stroke: theme.slots.axis,
    width: 1.5,
  });

  const ySpan = yMax - yMin || 1;
  const xSpan = xMax - xMin || 1;

  for (const xt of xTicks) {
    primitives.push({
      type: 'text',
      id: `tick-x-${xt}`,
      at: [xt, yMin - ySpan * 0.08],
      text: String(xt),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'middle',
      baseline: 'hanging',
    });
  }
  for (const yt of yTicks) {
    primitives.push({
      type: 'text',
      id: `tick-y-${yt}`,
      at: [xMin - xSpan * 0.03, yt],
      text: String(yt),
      fill: theme.slots.muted,
      fontSize: 10,
      align: 'end',
      baseline: 'middle',
    });
  }

  if (options?.xLabel) {
    primitives.push({
      type: 'text',
      id: 'axis-x-label',
      at: [(xMin + xMax) / 2, yMin - ySpan * 0.17],
      text: options.xLabel,
      fill: theme.slots.ink,
      fontSize: 11,
      fontWeight: 'medium',
      align: 'middle',
      baseline: 'hanging',
    });
  }
  if (options?.yLabel) {
    primitives.push({
      type: 'text',
      id: 'axis-y-label',
      at: [xMin, yMax + ySpan * 0.035],
      text: options.yLabel,
      fill: theme.slots.ink,
      fontSize: 10.5,
      fontWeight: 'medium',
      align: 'start',
      baseline: 'alphabetic',
    });
  }

  return deepFreeze({ kind: 'primitives', 
    id: 'axes',
    label: 'Hệ trục tọa độ',
    step: 1,
    visible: true,
    primitives,
  });
}

export function legendLayer(
  entries: readonly { readonly label: string; readonly color: string }[],
  viewport: InternalViewport,
  themeOrId?: ThemeId | ThemeSpec,
): SceneLayer {
  const theme = resolveTheme(themeOrId);
  const [xMin, xMax] = viewport.bounds.x;
  const [yMin, yMax] = viewport.bounds.y;
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;

  const primitives: ScenePrimitive[] = [];
  entries.forEach((entry, i) => {
    const lx = xMin + xSpan * 0.72;
    const ly = yMax - ySpan * (0.06 + i * 0.085);
    primitives.push({
      type: 'line',
      id: `legend-line-${i}`,
      from: [lx, ly],
      to: [lx + xSpan * 0.05, ly],
      stroke: entry.color,
      width: 2.5,
    });
    primitives.push({
      type: 'text',
      id: `legend-text-${i}`,
      at: [lx + xSpan * 0.065, ly],
      text: entry.label,
      fill: theme.slots.ink,
      fontSize: 10.5,
      align: 'start',
      baseline: 'middle',
    });
  });

  return deepFreeze({ kind: 'primitives', 
    id: 'legend',
    label: 'Chú giải',
    visible: true,
    primitives,
  });
}

export function getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[] {
  return getSceneLabels(scene) as unknown as readonly SceneLatexLabel[];
}

export function hitTestScene(
  scene: SceneIR,
  pixelPoint: Point2D,
  tolerancePx = 12,
): Readonly<{ readonly layerId: string; readonly primitiveId: string; readonly type: ScenePrimitive['type'] }> | null {
  const [qx, qy] = pixelPoint;
  const viewport = toInternalViewport(scene);
  for (let li = scene.layers.length - 1; li >= 0; li--) {
    const layer = scene.layers[li]!;
    if (layer.visible === false) continue;
    for (let pi = layer.primitives.length - 1; pi >= 0; pi--) {
      const prim = layer.primitives[pi]!;
      if (prim.type === 'circle') {
        const [cx, cy] = toViewportPoint(prim.center, viewport);
        const dist = Math.hypot(qx - cx, qy - cy);
        if (dist <= Math.max(tolerancePx, prim.radius)) {
          return deepFreeze({ layerId: layer.id, primitiveId: prim.id, type: prim.type });
        }
      } else if (prim.type === 'text') {
        const [tx, ty] = toViewportPoint(prim.at, viewport);
        if (Math.hypot(qx - tx, qy - ty) <= tolerancePx * 2) {
          return deepFreeze({ layerId: layer.id, primitiveId: prim.id, type: prim.type });
        }
      } else if (prim.type === 'line' || prim.type === 'arrow') {
        const [x1, y1] = toViewportPoint(prim.from, viewport);
        const [x2, y2] = toViewportPoint(prim.to, viewport);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lenSq = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((qx - x1) * dx + (qy - y1) * dy) / lenSq));
        const dist = Math.hypot(qx - (x1 + t * dx), qy - (y1 + t * dy));
        if (dist <= tolerancePx) {
          return deepFreeze({ layerId: layer.id, primitiveId: prim.id, type: prim.type });
        }
      }
    }
  }
  return null;
}

export interface SceneBuilder {
  setViewport(bounds: ViewportBounds): SceneBuilder;
  addLayer(layer: SceneLayer): SceneBuilder;
  addLine(prim: Omit<SceneLinePrimitive, 'type'>): SceneBuilder;
  addPolyline(prim: Omit<ScenePolylinePrimitive, 'type'>): SceneBuilder;
  addCircle(prim: Omit<SceneCirclePrimitive, 'type'>): SceneBuilder;
  addRect(prim: Omit<SceneRectPrimitive, 'type'>): SceneBuilder;
  addArrow(prim: Omit<SceneArrowPrimitive, 'type'>): SceneBuilder;
  addText(prim: Omit<SceneTextPrimitive, 'type'>): SceneBuilder;
  build(): SceneIR;
}

export function createSceneBuilder(options: SceneBuilderOptions = {}): SceneBuilder {
  const width = options.width ?? 560;
  const height = options.height ?? 340;
  const theme = resolveTheme(options.theme);
  const padding: readonly [number, number, number, number] = options.padding ?? [36, 28, 42, 48];
  let bounds: ViewportBounds = { x: [-5, 5], y: [-3, 3] };
  const extraLayers: SceneLayer[] = [];
  const defaultPrimitives: ScenePrimitive[] = [];

  const builder: SceneBuilder = {
    setViewport(nextBounds: ViewportBounds): SceneBuilder {
      bounds = { x: [nextBounds.x[0], nextBounds.x[1]], y: [nextBounds.y[0], nextBounds.y[1]] };
      return builder;
    },
    addLayer(layer: SceneLayer): SceneBuilder {
      extraLayers.push(layer);
      return builder;
    },
    addLine(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'line', ...prim });
      return builder;
    },
    addPolyline(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'polyline', ...prim });
      return builder;
    },
    addCircle(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'circle', ...prim });
      return builder;
    },
    addRect(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'rect', ...prim });
      return builder;
    },
    addArrow(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'arrow', ...prim });
      return builder;
    },
    addText(prim): SceneBuilder {
      defaultPrimitives.push({ type: 'text', ...prim });
      return builder;
    },
    build(): SceneIR {
      const viewport = fitViewport(bounds, { width, height, padding });
      const layers: SceneLayer[] = [];

      if (options.showAxes) {
        layers.push(axesLayer(viewport, theme, { showGrid: options.grid !== false }));
      }
      layers.push(...extraLayers);
      if (defaultPrimitives.length > 0) {
        layers.push({ kind: 'primitives', 
          id: 'main',
          label: 'Lớp chính',
          visible: true,
          primitives: defaultPrimitives,
        });
      }

      const latexLabels: SceneLatexLabel[] = [];
      for (const layer of layers) {
        for (const prim of layer.primitives) {
          if (prim.type === 'text' && prim.latex) {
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

      return createSceneIR({ width, height, themeId: theme.id, viewport, layers, labels: latexLabels, title: options.title ?? null });
    },
  };

  return builder;
}

/* ============================================================================
 * Domain-Specific Organic Chemistry SceneIR Builders
 * ============================================================================ */

export function moleculeLayer(
  molecule: OrganicMoleculeEntity,
  themeOrId?: ThemeId | ThemeSpec,
  options?: { readonly skeletal?: boolean | undefined },
): readonly SceneLayer[] {
  const theme = resolveTheme(themeOrId);
  const atomMap = new Map(molecule.atoms.map((a) => [a.id, a]));
  const bondPrims: ScenePrimitive[] = [];
  const atomPrims: ScenePrimitive[] = [];
  const highlightPrims: ScenePrimitive[] = [];

  for (const bond of molecule.bonds) {
    const a = atomMap.get(bond.from);
    const b = atomMap.get(bond.to);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const color = bond.highlight ? theme.slots.accent : theme.slots.ink;
    const target = bond.highlight ? highlightPrims : bondPrims;

    if (bond.order === 1 || bond.order === 'aromatic') {
      target.push({
        type: 'line',
        id: bond.id,
        from: [a.x, a.y],
        to: [b.x, b.y],
        stroke: color,
        width: bond.highlight ? 2.6 : 2.1,
      });
    } else if (bond.order === 2) {
      const off = 0.085;
      target.push(
        {
          type: 'line',
          id: `${bond.id}-a`,
          from: [a.x + nx * off, a.y + ny * off],
          to: [b.x + nx * off, b.y + ny * off],
          stroke: color,
          width: 2.2,
        },
        {
          type: 'line',
          id: `${bond.id}-b`,
          from: [a.x - nx * off, a.y - ny * off],
          to: [b.x - nx * off, b.y - ny * off],
          stroke: color,
          width: 2.2,
        },
      );
    } else if (bond.order === 3) {
      const off = 0.12;
      target.push(
        {
          type: 'line',
          id: `${bond.id}-mid`,
          from: [a.x, a.y],
          to: [b.x, b.y],
          stroke: color,
          width: 2.2,
        },
        {
          type: 'line',
          id: `${bond.id}-top`,
          from: [a.x + nx * off, a.y + ny * off],
          to: [b.x + nx * off, b.y + ny * off],
          stroke: color,
          width: 2.0,
        },
        {
          type: 'line',
          id: `${bond.id}-bot`,
          from: [a.x - nx * off, a.y - ny * off],
          to: [b.x - nx * off, b.y - ny * off],
          stroke: color,
          width: 2.0,
        },
      );
    }
  }

  // Aromatic ring inner delocalization circles
  for (let ri = 0; ri < (molecule.aromaticRings?.length ?? 0); ri++) {
    const ringIds = molecule.aromaticRings![ri]!;
    let cx = 0;
    let cy = 0;
    let count = 0;
    for (const aid of ringIds) {
      const atom = atomMap.get(aid);
      if (atom) {
        cx += atom.x;
        cy += atom.y;
        count += 1;
      }
    }
    if (count >= 3) {
      cx /= count;
      cy /= count;
      const first = atomMap.get(ringIds[0]!)!;
      const r = Math.hypot(first.x - cx, first.y - cy) * 0.62;
      bondPrims.push({
        type: 'circle',
        id: `aromatic-ring-${ri}`,
        center: [cx, cy],
        radius: r * 26, // scaled in SVG/Canvas pixels for crisp ring circle
        stroke: theme.slots.primary,
        width: 1.8,
        dash: [4, 3],
      });
    }
  }

  for (const atom of molecule.atoms) {
    const showCarbon = !options?.skeletal || atom.element !== 'C' || Boolean(atom.highlightGroup);
    if (!showCarbon) continue;
    const isFunctional = Boolean(atom.highlightGroup) || atom.element !== 'C';
    const textLabel = atom.label ?? atom.element;
    const target = isFunctional ? highlightPrims : atomPrims;
    target.push({
      type: 'circle',
      id: `atom-bg-${atom.id}`,
      center: [atom.x, atom.y],
      radius: textLabel.length > 2 ? 17 : 12,
      fill: theme.slots.canvas,
      stroke: isFunctional ? theme.slots.accent : theme.slots.grid,
      width: isFunctional ? 1.5 : 1,
    });
    target.push({
      type: 'text',
      id: `atom-lbl-${atom.id}`,
      at: [atom.x, atom.y],
      text: textLabel,
      fill: isFunctional ? theme.slots.accent : theme.slots.ink,
      fontSize: textLabel.length > 3 ? 10 : 12,
      fontWeight: 'bold',
      align: 'middle',
      baseline: 'middle',
    });
  }

  return deepFreeze([
    { kind: 'primitives', 
      id: 'carbon-skeleton',
      label: 'Bước 1: Khung carbon & liên kết nền',
      step: 1,
      visible: true,
      primitives: [...bondPrims, ...atomPrims],
    },
    { kind: 'primitives', 
      id: 'functional-groups',
      label: 'Bước 2: Nhóm chức & tâm phản ứng',
      step: 2,
      visible: true,
      primitives: highlightPrims,
    },
  ]);
}

export function buildMoleculeScene(
  molecule: OrganicMoleculeEntity,
  options: SceneBuilderOptions & { readonly skeletal?: boolean | undefined } = {},
): SceneIR {
  const theme = resolveTheme(options.theme);
  const xs = molecule.atoms.map((a) => a.x);
  const ys = molecule.atoms.map((a) => a.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = Math.max(3.6, maxX - minX + 2.8);
  const spanY = Math.max(2.6, maxY - minY + 2.4);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const layers = moleculeLayer(molecule, theme, { skeletal: options.skeletal });
  const annotationLayer: SceneLayer = { kind: 'primitives', 
    id: 'annotations',
    label: 'Bước 3: Danh pháp IUPAC & Công thức phân tử',
    step: 3,
    visible: true,
    primitives: [
      {
        type: 'text',
        id: 'mol-title',
        at: [cx, cy + spanY * 0.46],
        text: `${molecule.name} (${molecule.iupacName})`,
        latex: `\\text{${molecule.name}} \\quad (${molecule.formula})`,
        fill: theme.slots.ink,
        fontSize: 13.5,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'middle',
      },
      {
        type: 'text',
        id: 'mol-sub',
        at: [cx, cy - spanY * 0.45],
        text: `${molecule.condensedFormula}  ·  M = ${molecule.molarMass} g/mol  ·  k = ${molecule.degreeOfUnsaturation}`,
        latex: `\\mathrm{${molecule.formula}},\\; M = ${molecule.molarMass},\\; k = ${molecule.degreeOfUnsaturation}`,
        fill: theme.slots.muted,
        fontSize: 11,
        align: 'middle',
        baseline: 'middle',
      },
    ],
  };

  const builder = createSceneBuilder({
    width: options.width ?? 560,
    height: options.height ?? 340,
    theme: theme.id,
    padding: [28, 24, 28, 24],
    title: options.title ?? `${molecule.name} — Cấu trúc phân tử 2D`,
  }).setViewport({
    x: [cx - spanX / 2, cx + spanX / 2],
    y: [cy - spanY / 2, cy + spanY / 2],
  });

  for (const l of layers) builder.addLayer(l);
  builder.addLayer(annotationLayer);
  return builder.build();
}

export function buildIrSpectrumScene(
  spectrum: IrSpectrumEntity,
  options: SceneBuilderOptions = {},
): SceneIR {
  const theme = resolveTheme(options.theme);
  const width = options.width ?? 600;
  const height = options.height ?? 340;
  // Standard IR convention: 4000 cm⁻¹ on left -> 400 cm⁻¹ on right
  const viewport = fitViewport(
    { x: [4000, 400], y: [0, 105] },
    { width, height, padding: [58, 28, 52, 56] },
  );

  // Sample smooth inverted Gaussian troughs from 4000 down to 400
  const curvePoints: Point2D[] = [];
  for (let wn = 4000; wn >= 400; wn -= 12) {
    let transmittance = 96;
    for (const p of spectrum.peaks) {
      const sigma = p.shape === 'broad' ? (p.width ?? 140) : (p.width ?? 36);
      const depth = Math.max(0, 96 - p.transmittance);
      const dip = depth * Math.exp(-0.5 * ((wn - p.wavenumber) / sigma) ** 2);
      transmittance -= dip;
    }
    transmittance = Math.max(4, Math.min(98, transmittance));
    curvePoints.push([wn, Number(transmittance.toFixed(2))]);
  }

  const curveLayer: SceneLayer = { kind: 'primitives', 
    id: 'ir-curve',
    label: 'Bước 2: Đường cong truyền qua phổ hồng ngoại IR',
    step: 2,
    visible: true,
    primitives: [
      {
        type: 'polyline',
        id: 'ir-transmittance-curve',
        points: curvePoints,
        stroke: theme.slots.primary,
        width: 2.1,
      },
    ],
  };

  const labelPrims: ScenePrimitive[] = [
    {
      type: 'text',
      id: 'ir-title',
      at: [2200, 121],
      text: `Phổ hồng ngoại IR — ${spectrum.compoundName}`,
      latex: `\\text{IR: ${spectrum.compoundName}} \\; (\\tilde{\\nu},\\, \\mathrm{cm}^{-1})`,
      fill: theme.slots.ink,
      fontSize: 13,
      fontWeight: 'bold',
      align: 'middle',
      baseline: 'alphabetic',
    },
  ];

  spectrum.peaks.forEach((p, idx) => {
    const lblY = Math.max(8, p.transmittance - 9);
    labelPrims.push(
      {
        type: 'line',
        id: `ir-marker-${idx}`,
        from: [p.wavenumber, p.transmittance],
        to: [p.wavenumber, lblY + 3],
        stroke: theme.slots.accent,
        width: 1.2,
        dash: [3, 2],
      },
      {
        type: 'text',
        id: `ir-peak-lbl-${idx}`,
        at: [p.wavenumber, lblY],
        text: p.label ? `${p.label} (${p.wavenumber})` : `${p.wavenumber} cm⁻¹`,
        latex: `${p.wavenumber}\\,\\mathrm{cm}^{-1}`,
        fill: theme.slots.accent,
        fontSize: 10,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'hanging',
      },
    );
  });

  // Mirror world coordinates to preserve the conventional descending IR axis.
  const mirror = (primitive: ScenePrimitive): ScenePrimitive => {
    const flip = ([x, y]: Point2D): Point2D => [4400 - x, y];
    switch (primitive.type) {
      case 'line': return { ...primitive, from: flip(primitive.from), to: flip(primitive.to) };
      case 'polyline': return { ...primitive, points: primitive.points.map(flip) };
      case 'text': return { ...primitive, at: flip(primitive.at) };
      default: return primitive;
    }
  };
  const mirrorLayer = (layer: SceneLayer): SceneLayer => ({ ...layer, primitives: layer.primitives.map(mirror) });
  const builder = createSceneBuilder({
    width,
    height,
    theme: theme.id,
    padding: viewport.padding,
    title: options.title ?? `Phổ IR — ${spectrum.compoundName}`,
  }).setViewport({ x: [400, 4000], y: viewport.bounds.y });

  builder.addLayer(
    mirrorLayer(axesLayer(viewport, theme, {
      xLabel: 'Số sóng ν̃ (cm⁻¹)',
      yLabel: 'Độ truyền qua T (%)',
      showGrid: true,
    })),
  );
  builder.addLayer(mirrorLayer(curveLayer));
  builder.addLayer({ kind: 'primitives', 
    id: 'ir-annotations',
    label: 'Bước 3: Đánh dấu dải hấp thụ nhóm chức',
    step: 3,
    visible: true,
    primitives: labelPrims.map(mirror),
  });

  return builder.build();
}

export function buildMsSpectrumScene(
  spectrum: MsSpectrumEntity,
  options: SceneBuilderOptions = {},
): SceneIR {
  const theme = resolveTheme(options.theme);
  const width = options.width ?? 600;
  const height = options.height ?? 340;
  const maxMz = Math.max(60, Math.ceil((spectrum.molecularIonMz + 15) / 10) * 10);
  const viewport = fitViewport(
    { x: [0, maxMz], y: [0, 110] },
    { width, height, padding: [58, 28, 52, 56] },
  );

  const stickPrims: ScenePrimitive[] = [];
  const highlightPrims: ScenePrimitive[] = [
    {
      type: 'text',
      id: 'ms-title',
      at: [maxMz / 2, 127],
      text: `Phổ khối lượng MS — ${spectrum.compoundName} ([M]⁺ = ${spectrum.molecularIonMz})`,
      latex: `\\text{MS: ${spectrum.compoundName}},\\; [M]^+ = ${spectrum.molecularIonMz}`,
      fill: theme.slots.ink,
      fontSize: 13,
      fontWeight: 'bold',
      align: 'middle',
      baseline: 'alphabetic',
    },
  ];

  spectrum.fragments.forEach((f, idx) => {
    const isMol = f.isMolecularIon || f.mz === spectrum.molecularIonMz;
    const isBase = f.intensity >= 99;
    const color = isMol ? theme.slots.accent : isBase ? theme.slots.secondary : theme.slots.primary;
    stickPrims.push({
      type: 'line',
      id: `ms-bar-${idx}`,
      from: [f.mz, 0],
      to: [f.mz, f.intensity],
      stroke: color,
      width: isMol || isBase ? 3.5 : 2.2,
    });
    if (isMol || isBase || f.intensity >= 25) {
      highlightPrims.push({
        type: 'text',
        id: `ms-lbl-${idx}`,
        at: [f.mz, f.intensity + 4],
        text: isMol ? `[M]⁺ ${f.mz}` : f.formula ? `${f.mz} (${f.formula})` : String(f.mz),
        latex: isMol ? `[M]^+ = ${f.mz}` : `m/z = ${f.mz}`,
        fill: color,
        fontSize: 10,
        fontWeight: isMol || isBase ? 'bold' : 'normal',
        align: 'middle',
        baseline: 'alphabetic',
      });
    }
  });

  const builder = createSceneBuilder({
    width,
    height,
    theme: theme.id,
    padding: viewport.padding,
    title: options.title ?? `Phổ MS — ${spectrum.compoundName}`,
  }).setViewport(viewport.bounds);

  builder.addLayer(
    axesLayer(viewport, theme, {
      xLabel: 'Tỉ số khối lượng / điện tích (m/z)',
      yLabel: 'Cường độ tương đối (%)',
      showGrid: true,
    }),
  );
  builder.addLayer({ kind: 'primitives', 
    id: 'ms-fragments',
    label: 'Bước 2: Các mảnh ion trên phổ khối lượng MS',
    step: 2,
    visible: true,
    primitives: stickPrims,
  });
  builder.addLayer({ kind: 'primitives', 
    id: 'ms-highlights',
    label: 'Bước 3: Đỉnh ion phân tử [M]⁺ và mảnh cơ sở',
    step: 3,
    visible: true,
    primitives: highlightPrims,
  });

  return builder.build();
}

export type MechanismDiagramType =
  | 'markovnikov'
  | 'zaitsev'
  | 'fischer-esterification'
  | 'saponification'
  | 'micelle'
  | 'polymer-chain'
  | 'conversion-chain';

export function buildMechanismScene(
  mechanism: MechanismDiagramType | ReactionSchemeEntity | PolymerEntity,
  options: SceneBuilderOptions = {},
): SceneIR {
  const theme = resolveTheme(options.theme);
  const width = options.width ?? 620;
  const height = options.height ?? 340;
  const builder = createSceneBuilder({
    width,
    height,
    theme: theme.id,
    padding: [24, 24, 24, 24],
  }).setViewport({ x: [0, 100], y: [0, 60] });

  if (typeof mechanism !== 'string' && mechanism.kind === 'reaction-scheme') {
    const steps = mechanism.steps;
    const stepW = 88 / Math.max(1, steps.length);
    const basePrims: ScenePrimitive[] = [
      {
        type: 'text',
        id: 'scheme-title',
        at: [50, 55],
        text: mechanism.title,
        fill: theme.slots.ink,
        fontSize: 13.5,
        fontWeight: 'bold',
        align: 'middle',
      },
    ];
    const arrowPrims: ScenePrimitive[] = [];
    steps.forEach((s, i) => {
      const xStart = 6 + i * stepW;
      const xMid = xStart + stepW * 0.45;
      const xEnd = xStart + stepW * 0.9;
      if (i === 0) {
        basePrims.push(
          {
            type: 'rect',
            id: `node-reactant-${i}`,
            at: [xStart, 25],
            width: stepW * 0.36,
            height: 12,
            rx: 5,
            fill: theme.slots.canvas,
            stroke: theme.slots.primary,
            strokeWidth: 1.6,
          },
          {
            type: 'text',
            id: `txt-reactant-${i}`,
            at: [xStart + stepW * 0.18, 31],
            text: s.reactant,
            fill: theme.slots.ink,
            fontSize: 10.5,
            fontWeight: 'bold',
            align: 'middle',
            baseline: 'middle',
          },
        );
      }
      arrowPrims.push(
        {
          type: 'arrow',
          id: `arr-${i}`,
          from: [xStart + stepW * 0.38, 31],
          to: [xEnd - stepW * 0.34, 31],
          stroke: theme.slots.accent,
          width: 2,
          headSize: 7,
        },
        {
          type: 'text',
          id: `reag-${i}`,
          at: [xMid, 37],
          text: s.reagent,
          latex: s.equationLatex ?? `${s.reactant} \\xrightarrow{\\text{${s.reagent}}} ${s.product}`,
          fill: theme.slots.accent,
          fontSize: 9.5,
          align: 'middle',
        },
        {
          type: 'rect',
          id: `node-prod-${i}`,
          at: [xEnd - stepW * 0.32, 25],
          width: stepW * 0.36,
          height: 12,
          rx: 5,
          fill: theme.slots.canvas,
          stroke: theme.slots.secondary,
          strokeWidth: 1.6,
        },
        {
          type: 'text',
          id: `txt-prod-${i}`,
          at: [xEnd - stepW * 0.14, 31],
          text: s.product,
          fill: theme.slots.ink,
          fontSize: 10.5,
          fontWeight: 'bold',
          align: 'middle',
          baseline: 'middle',
        },
      );
    });
    builder.addLayer({ kind: 'primitives',  id: 'scheme-nodes', label: 'Bước 1: Các chất trong chuỗi chuyển hóa', step: 1, visible: true, primitives: basePrims });
    builder.addLayer({ kind: 'primitives',  id: 'scheme-arrows', label: 'Bước 2: Tác nhân & điều kiện phản ứng', step: 2, visible: true, primitives: arrowPrims });
    return builder.build();
  }

  if (typeof mechanism !== 'string' && mechanism.kind === 'polymer') {
    const unitPrims: ScenePrimitive[] = [
      {
        type: 'text',
        id: 'poly-title',
        at: [50, 54],
        text: `Cấu trúc mạch Polymer: ${mechanism.name} (${mechanism.code})`,
        latex: `\\text{${mechanism.repeatUnitFormula}}_n,\\; n = ${mechanism.degreeOfPolymerization}`,
        fill: theme.slots.ink,
        fontSize: 13,
        fontWeight: 'bold',
        align: 'middle',
      },
    ];
    for (let i = 0; i < 4; i++) {
      const bx = 14 + i * 20;
      unitPrims.push(
        {
          type: 'rect',
          id: `poly-unit-${i}`,
          at: [bx, 25],
          width: 15,
          height: 12,
          rx: 4,
          fill: theme.slots.canvas,
          stroke: i % 2 === 0 ? theme.slots.primary : theme.slots.secondary,
          strokeWidth: 2,
        },
        {
          type: 'text',
          id: `poly-unit-lbl-${i}`,
          at: [bx + 7.5, 31],
          text: mechanism.code,
          fill: theme.slots.ink,
          fontSize: 11,
          fontWeight: 'bold',
          align: 'middle',
          baseline: 'middle',
        },
      );
      if (i < 3) {
        unitPrims.push({
          type: 'line',
          id: `poly-link-${i}`,
          from: [bx + 15, 31],
          to: [bx + 20, 31],
          stroke: theme.slots.accent,
          width: 2.5,
        });
      }
    }
    unitPrims.push(
      {
        type: 'line',
        id: 'poly-left-tail',
        from: [6, 31],
        to: [14, 31],
        stroke: theme.slots.muted,
        width: 2,
        dash: [3, 3],
      },
      {
        type: 'line',
        id: 'poly-right-tail',
        from: [89, 31],
        to: [96, 31],
        stroke: theme.slots.muted,
        width: 2,
        dash: [3, 3],
      },
      {
        type: 'text',
        id: 'poly-meta',
        at: [50, 12],
        text: `Mắt xích: ${mechanism.repeatUnitFormula}  ·  Cơ chế: ${mechanism.mechanism}  ·  n = ${mechanism.degreeOfPolymerization}  ·  M̄ = ${mechanism.averageMolarMass.toLocaleString('en-US')} g/mol`,
        fill: theme.slots.muted,
        fontSize: 10.5,
        align: 'middle',
      },
    );
    builder.addLayer({ kind: 'primitives',  id: 'polymer-backbone', label: 'Mạch lặp lại polymer', step: 1, visible: true, primitives: unitPrims });
    return builder.build();
  }

  // Named mechanism diagrams
  const mechKey = typeof mechanism === 'string' ? mechanism : 'markovnikov';

  if (mechKey === 'micelle') {
    const corePrims: ScenePrimitive[] = [
      {
        type: 'text',
        id: 'micelle-title',
        at: [50, 55],
        text: 'Cấu trúc hạt Micelle xà phòng & cơ chế nhũ hóa dầu mỡ',
        latex: `\\text{RCOO}^-\\text{Na}^+ \\text{ (Đuôi kỵ nước bên trong, đầu ưa nước hướng ra H}_2\\text{O)}`,
        fill: theme.slots.ink,
        fontSize: 13,
        fontWeight: 'bold',
        align: 'middle',
      },
      {
        type: 'circle',
        id: 'oil-droplet',
        center: [50, 28],
        radius: 36,
        fill: theme.slots.highlight,
        stroke: theme.slots.accent,
        width: 1.5,
        opacity: 0.25,
      },
      {
        type: 'text',
        id: 'oil-label',
        at: [50, 28],
        text: 'Giọt dầu mỡ',
        fill: theme.slots.ink,
        fontSize: 11,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'middle',
      },
    ];
    const amphiphilePrims: ScenePrimitive[] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const xIn = 50 + 8 * Math.cos(a);
      const yIn = 28 + 8 * Math.sin(a);
      const xOut = 50 + 21 * Math.cos(a);
      const yOut = 28 + 18 * Math.sin(a);
      amphiphilePrims.push(
        {
          type: 'line',
          id: `tail-${i}`,
          from: [xIn, yIn],
          to: [xOut, yOut],
          stroke: theme.slots.secondary,
          width: 2,
        },
        {
          type: 'circle',
          id: `head-${i}`,
          center: [xOut, yOut],
          radius: 7,
          fill: theme.slots.primary,
          stroke: theme.slots.canvas,
          width: 1.2,
        },
      );
    }
    amphiphilePrims.push(
      {
        type: 'text',
        id: 'micelle-note-1',
        at: [18, 12],
        text: '● Đầu ưa nước (-COO⁻)',
        fill: theme.slots.primary,
        fontSize: 10.5,
        fontWeight: 'bold',
      },
      {
        type: 'text',
        id: 'micelle-note-2',
        at: [66, 12],
        text: '— Đuôi kỵ nước (mạch R)',
        fill: theme.slots.secondary,
        fontSize: 10.5,
        fontWeight: 'bold',
      },
    );
    builder.addLayer({ kind: 'primitives',  id: 'oil-core', label: 'Bước 1: Giọt dầu mỡ kỵ nước', step: 1, visible: true, primitives: corePrims });
    builder.addLayer({ kind: 'primitives',  id: 'surfactant-shell', label: 'Bước 2: Lớp phân tử xà phòng tạo hạt Micelle', step: 2, visible: true, primitives: amphiphilePrims });
    return builder.build();
  }

  const diagrams: Record<
    string,
    {
      readonly title: string;
      readonly latex: string;
      readonly left: string;
      readonly reagent: string;
      readonly middle: string;
      readonly right: string;
      readonly footer: string;
    }
  > = {
    markovnikov: {
      title: 'Cơ chế cộng Electrophile (A_E) — Quy tắc Markovnikov',
      latex: `\\mathrm{CH_3-CH=CH_2 + HBr \\longrightarrow CH_3-CHBr-CH_3\\ (chính)}`,
      left: 'CH3-CH=CH2 + H⁺',
      reagent: 'Bước 1: Tạo carbocation',
      middle: 'CH3-CH⁺-CH3 (bậc II bền)',
      right: 'CH3-CHBr-CH3 (Sản phẩm chính)',
      footer: 'Carbocation bậc II bền hơn carbocation bậc I nên Br⁻ ưu tiên tấn công vào C bậc cao hơn.',
    },
    zaitsev: {
      title: 'Cơ chế tách HX (E2) — Quy tắc Zaitsev',
      latex: `\\mathrm{CH_3-CHBr-CH_2-CH_3 \\xrightarrow{KOH/EtOH,\\, t^\\circ} CH_3-CH=CH-CH_3\\ (chính)}`,
      left: '2-bromobutane',
      reagent: 'KOH / EtOH, t°',
      middle: 'Tách H ở C3 (ít H hơn)',
      right: 'but-2-ene (chính) + KBr + H2O',
      footer: 'Alkene có nhiều nhóm thế ở hai C nối đôi bền hơn (quy tắc Zaitsev).',
    },
    'fischer-esterification': {
      title: 'Phản ứng Ester hóa Fischer (Thuận nghịch, H2SO4 đặc)',
      latex: `\\mathrm{CH_3COOH + C_2H_5OH \\xrightleftharpoons{H_2SO_4\\text{ đặc},\\, t^\\circ} CH_3COOC_2H_5 + H_2O}`,
      left: 'CH3COOH + C2H5OH',
      reagent: 'H2SO4 đặc, t° (⇌)',
      middle: 'Tách -OH từ acid & -H từ alcohol',
      right: 'CH3COOC2H5 + H2O',
      footer: 'Phản ứng thuận nghịch (Kc ≈ 4); tăng hiệu suất bằng cách dùng dư chất đầu hoặc hút nước.',
    },
    saponification: {
      title: 'Phản ứng Xà phòng hóa Ester (1 chiều trong kiềm)',
      latex: `\\mathrm{RCOOR' + NaOH \\xrightarrow{t^\\circ} RCOONa + R'OH}`,
      left: 'Ester (RCOOR′) + NaOH',
      reagent: 't° (1 chiều)',
      middle: 'OH⁻ tấn công C=O',
      right: 'Muối RCOONa + Alcohol R′OH',
      footer: 'Phản ứng xảy ra một chiều hoàn toàn; bảo toàn khối lượng: m_ester + m_NaOH = m_muối + m_alcohol.',
    },
    'polymer-chain': {
      title: 'Sơ đồ Trùng hợp Ethylene tạo Polyethylene (PE)',
      latex: `n\\,\\mathrm{CH_2=CH_2 \\xrightarrow{t^\\circ,\\, p,\\, xt} (-CH_2-CH_2-)_n}`,
      left: 'n CH2=CH2',
      reagent: 't°, p, xt (phá vỡ liên kết π)',
      middle: 'Mạch gốc tự do phát triển',
      right: '(-CH2-CH2-)n (PE)',
      footer: 'Trùng hợp cộng hợp nhiều monomer có liên kết bội không giải phóng phân tử nhỏ.',
    },
    'conversion-chain': {
      title: 'Chuỗi chuyển hóa Hữu cơ Trọng tâm (Tinh bột → Ester)',
      latex: `\\mathrm{(C_6H_{10}O_5)_n \\to C_6H_{12}O_6 \\to C_2H_5OH \\to CH_3COOH \\to CH_3COOC_2H_5}`,
      left: 'Tinh bột → Glucose',
      reagent: 'Thủy phân / Lên men',
      middle: 'C2H5OH → CH3COOH',
      right: 'CH3COOC2H5 (Ethyl acetate)',
      footer: 'Liên kết trực tiếp 4 chương lớn: Carbohydrate → Alcohol → Carboxylic Acid → Ester.',
    },
  };

  const d = diagrams[mechKey] ?? diagrams['markovnikov']!;
  builder.addLayer({ kind: 'primitives', 
    id: 'mech-step-1',
    label: 'Bước 1: Chất đầu & tác nhân',
    step: 1,
    visible: true,
    primitives: [
      {
        type: 'text',
        id: 'mech-title',
        at: [50, 54],
        text: d.title,
        latex: d.latex,
        fill: theme.slots.ink,
        fontSize: 13,
        fontWeight: 'bold',
        align: 'middle',
      },
      {
        type: 'rect',
        id: 'box-left',
        at: [4, 24],
        width: 24,
        height: 13,
        rx: 5,
        fill: theme.slots.canvas,
        stroke: theme.slots.primary,
        strokeWidth: 1.8,
      },
      {
        type: 'text',
        id: 'txt-left',
        at: [16, 30.5],
        text: d.left,
        fill: theme.slots.ink,
        fontSize: 10.5,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'middle',
      },
    ],
  });

  builder.addLayer({ kind: 'primitives', 
    id: 'mech-step-2',
    label: 'Bước 2: Trạng thái trung gian & mũi tên chuyển hóa',
    step: 2,
    visible: true,
    primitives: [
      {
        type: 'arrow',
        id: 'arr-1',
        from: [28, 30.5],
        to: [37, 30.5],
        stroke: theme.slots.accent,
        width: 2.2,
        headSize: 7,
      },
      {
        type: 'text',
        id: 'reag-lbl',
        at: [32.5, 41],
        text: d.reagent,
        fill: theme.slots.accent,
        fontSize: 9.5,
        fontWeight: 'medium',
        align: 'middle',
      },
      {
        type: 'rect',
        id: 'box-mid',
        at: [37, 24],
        width: 26,
        height: 13,
        rx: 5,
        fill: theme.slots.canvas,
        stroke: theme.slots.highlight,
        strokeWidth: 1.8,
      },
      {
        type: 'text',
        id: 'txt-mid',
        at: [50, 30.5],
        text: d.middle,
        fill: theme.slots.ink,
        fontSize: 10,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'middle',
      },
    ],
  });

  builder.addLayer({ kind: 'primitives', 
    id: 'mech-step-3',
    label: 'Bước 3: Sản phẩm chính & giải thích quy tắc',
    step: 3,
    visible: true,
    primitives: [
      {
        type: 'arrow',
        id: 'arr-2',
        from: [63, 30.5],
        to: [71, 30.5],
        stroke: theme.slots.secondary,
        width: 2.2,
        headSize: 7,
      },
      {
        type: 'rect',
        id: 'box-right',
        at: [71, 24],
        width: 25,
        height: 13,
        rx: 5,
        fill: theme.slots.canvas,
        stroke: theme.slots.secondary,
        strokeWidth: 2,
      },
      {
        type: 'text',
        id: 'txt-right',
        at: [83.5, 30.5],
        text: d.right,
        fill: theme.slots.secondary,
        fontSize: 10,
        fontWeight: 'bold',
        align: 'middle',
        baseline: 'middle',
      },
      {
        type: 'text',
        id: 'mech-footer',
        at: [50, 11],
        text: d.footer,
        fill: theme.slots.muted,
        fontSize: 10,
        align: 'middle',
      },
    ],
  });

  return builder.build();
}

export function buildScene(
  input:
    | readonly SceneLayer[]
    | OrganicMoleculeEntity
    | IrSpectrumEntity
    | MsSpectrumEntity
    | ReactionSchemeEntity
    | PolymerEntity,
  options: SceneBuilderOptions & { readonly bounds?: ViewportBounds | undefined } = {},
): SceneIR {
  if (Array.isArray(input)) {
    const builder = createSceneBuilder(options);
    if (options.bounds) {
      builder.setViewport(options.bounds);
    }
    for (const layer of input) {
      builder.addLayer(layer);
    }
    return builder.build();
  }
  const entity = input as
    | OrganicMoleculeEntity
    | IrSpectrumEntity
    | MsSpectrumEntity
    | ReactionSchemeEntity
    | PolymerEntity;
  if (entity.kind === 'organic-molecule') {
    return buildMoleculeScene(entity, options);
  }
  if (entity.kind === 'ir-spectrum') {
    return buildIrSpectrumScene(entity, options);
  }
  if (entity.kind === 'ms-spectrum') {
    return buildMsSpectrumScene(entity, options);
  }
  if (entity.kind === 'reaction-scheme' || entity.kind === 'polymer') {
    return buildMechanismScene(entity, options);
  }
  throw new FastOrganicChemistryError(
    'WRONG_KIND',
    'buildScene',
    'Unsupported input entity for buildScene().',
  );
}
