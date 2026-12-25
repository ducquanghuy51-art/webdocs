export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastGeneralChemistryError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
// ============================================================================
// fastgeneralchemistry — Canvas 2D Rendering Driver (./canvas)
// Zero DOM imports · Uses structural Canvas2DContextLike contract
// ============================================================================

import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type {
  Canvas2DContextLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  SceneIR,
  ScenePrimitive,
  Viewport,
} from '../../types/index.js';

function drawArrowHead(
  ctx: Canvas2DContextLike,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  size = 8,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 6.5;
  ctx.save();
  try {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(angle - spread), y2 - size * Math.sin(angle - spread));
  ctx.lineTo(x2 - size * Math.cos(angle + spread), y2 - size * Math.sin(angle + spread));
  ctx.closePath();
  ctx.fill();
  } finally { ctx.restore(); }
}

function drawPrimitiveCanvas(
  ctx: Canvas2DContextLike,
  prim: ScenePrimitive,
  vp: Viewport,
  defaultInk: string,
): void {
  ctx.save();
  if (prim.kind !== 'text' && prim.opacity !== undefined) {
    ctx.globalAlpha = prim.opacity;
  }

  if (prim.kind === 'line') {
    const [x1, y1] = toViewportPoint(prim.from, vp);
    const [x2, y2] = toViewportPoint(prim.to, vp);
    const stroke = prim.stroke ?? defaultInk;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = prim.width ?? 1.5;
    ctx.setLineDash(prim.dash ? [...prim.dash] : []);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (prim.arrowEnd) drawArrowHead(ctx, x1, y1, x2, y2, stroke);
    if (prim.arrowStart) drawArrowHead(ctx, x2, y2, x1, y1, stroke);
    ctx.restore();
    return;
  }

  if (prim.kind === 'polyline') {
    if (prim.points.length === 0) {
      ctx.restore();
      return;
    }
    ctx.beginPath();
    prim.points.forEach((pt, idx) => {
      const [x, y] = toViewportPoint(pt, vp);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    if (prim.closed) ctx.closePath();
    if (prim.fill && prim.fill !== 'none') {
      ctx.fillStyle = prim.fill;
      ctx.fill();
    }
    ctx.strokeStyle = prim.stroke ?? defaultInk;
    ctx.lineWidth = prim.width ?? 2;
    ctx.setLineDash(prim.dash ? [...prim.dash] : []);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (prim.kind === 'circle') {
    const [cx, cy] = toViewportPoint(prim.center, vp);
    const r = prim.radius * Math.min(vp.scaleX, vp.scaleY);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(0.5, r), 0, Math.PI * 2);
    if (prim.fill && prim.fill !== 'none') {
      ctx.fillStyle = prim.fill;
      ctx.fill();
    }
    if (prim.stroke && prim.stroke !== 'none') {
      ctx.strokeStyle = prim.stroke;
      ctx.lineWidth = prim.width ?? 1.5;
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (prim.kind === 'rect') {
    const [x1, yTop] = toViewportPoint([prim.x, prim.y + prim.height], vp);
    const [x2, yBot] = toViewportPoint([prim.x + prim.width, prim.y], vp);
    const w = Math.max(0, x2 - x1);
    const h = Math.max(0, yBot - yTop);
    if (prim.fill && prim.fill !== 'none') {
      ctx.fillStyle = prim.fill;
      ctx.fillRect(x1, yTop, w, h);
    }
    if (prim.stroke && prim.stroke !== 'none') {
      ctx.strokeStyle = prim.stroke;
      ctx.lineWidth = prim.strokeWidth ?? 1.5;
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.strokeRect(x1, yTop, w, h);
    }
    ctx.restore();
    return;
  }

  if (prim.kind === 'arc') {
    const [cx, cy] = toViewportPoint(prim.center, vp);
    const r = prim.radius * Math.min(vp.scaleX, vp.scaleY);
    ctx.strokeStyle = prim.stroke ?? defaultInk;
    ctx.lineWidth = prim.width ?? 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(0.5, r), -prim.startAngle, -prim.endAngle, true);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // text primitive
  const [tx, ty] = toViewportPoint(prim.at, vp);
  const weight =
    prim.fontWeight === 'bold'
      ? '700'
      : prim.fontWeight === 'semibold'
        ? '600'
        : prim.fontWeight === 'medium'
          ? '500'
          : '400';
  const size = prim.fontSize ?? 12;
  const family =
    prim.fontFamily === 'mono'
      ? "'IBM Plex Mono', ui-monospace, monospace"
      : "'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.fillStyle = prim.color ?? defaultInk;
  ctx.textAlign = prim.anchor === 'middle' ? 'center' : prim.anchor === 'end' ? 'right' : 'left';
  ctx.textBaseline =
    prim.baseline === 'middle' ? 'middle' : prim.baseline === 'top' ? 'top' : 'alphabetic';
  ctx.fillText(prim.text, tx, ty);
  ctx.restore();
}

export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options: CanvasRenderOptions = {},
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  const ctx = resolveCanvasTarget(target, 'renderCanvas');
  if (!isCanonicalSceneIR(scene)) throw new Error('Expected a canonical fastgeneralchemistry SceneIR v1 envelope.');
  const theme = resolveTheme(options.themeId ?? scene.themeId);
  const scale = options.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new Error('scale must be positive and finite.');
  const includeBg = options.background === undefined ? theme.showBackground : options.background !== null;
  const background = options.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);
  let drawCalls = 0;
  let layersRendered = 0;

  ctx.save();
  try {
  if (scale !== 1) {
    ctx.scale(scale, scale);
  }
  if (options.clear ?? true) {
    ctx.clearRect(0, 0, scene.width, scene.height);
  }
  if (includeBg) {
    ctx.fillStyle = background ?? theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const prim of layer.primitives) {
      drawPrimitiveCanvas(ctx, prim, viewport, theme.slots.ink);
      drawCalls += 1;
    }
  }
  } finally { ctx.restore(); }
  return Object.freeze({ width: scene.width * scale, height: scene.height * scale, drawCalls, layersRendered });

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderCanvas', 'Rendering failed.', { cause });
  }
}

export class CanvasDriver {
  public readonly kind = 'canvas-driver' as const;
  private readonly defaultOptions: CanvasRenderOptions;

  constructor(defaultOptions: CanvasRenderOptions = {}) {
    assertRenderOptions(defaultOptions, 'canvas', 'CanvasDriver');
    this.defaultOptions = { ...defaultOptions };
    Object.freeze(this);
  }

  public render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(options, 'canvas', 'CanvasDriver.render');
    return renderCanvas(scene, target, { ...this.defaultOptions, ...options });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}
