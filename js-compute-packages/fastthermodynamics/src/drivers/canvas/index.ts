export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastThermodynamicsError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { toViewportPoint } from '../../ir/index.js';
import { FastThermodynamicsError } from '../../errors/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type {
  Canvas2DContextLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  Point2D,
  Primitive,
  SceneIR,
  Viewport,
} from '../../types/index.js';

function mapPoint(pt: Point2D, coordSpace: 'world' | 'screen' | undefined, vp: Viewport): Point2D {
  return coordSpace === 'screen' ? pt : toViewportPoint(pt, vp);
}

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
  const a1 = angle - Math.PI / 6.5;
  const a2 = angle + Math.PI / 6.5;
  ctx.save();
  try {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(a1), y2 - size * Math.sin(a1));
  ctx.lineTo(x2 - size * Math.cos(a2), y2 - size * Math.sin(a2));
  ctx.closePath();
  ctx.fill();
  } finally { ctx.restore(); }
}

function renderPrimitiveCanvas(
  prim: Primitive,
  ctx: Canvas2DContextLike,
  vp: Viewport,
  defaultInk: string,
): void {
  ctx.save();
  try {

  if (prim.kind === 'line') {
    const [x1, y1] = mapPoint(prim.from, prim.coordSpace, vp);
    const [x2, y2] = mapPoint(prim.to, prim.coordSpace, vp);
    const color = prim.stroke?.color ?? defaultInk;
    ctx.strokeStyle = color;
    ctx.lineWidth = prim.stroke?.width ?? 1.5;
    ctx.globalAlpha = prim.stroke?.opacity ?? 1;
    ctx.setLineDash(prim.stroke?.dash ? [...prim.stroke.dash] : []);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    if (prim.arrowEnd) drawArrowHead(ctx, x1, y1, x2, y2, color);
    if (prim.arrowStart) drawArrowHead(ctx, x2, y2, x1, y1, color);
  } else if (prim.kind === 'polyline') {
    const mapped = prim.points.map((pt) => mapPoint(pt, prim.coordSpace, vp));
    if (mapped.length > 0) {
      ctx.beginPath();
      ctx.moveTo(mapped[0]![0], mapped[0]![1]);
      for (let i = 1; i < mapped.length; i++) {
        ctx.lineTo(mapped[i]![0], mapped[i]![1]);
      }
      if (prim.closed) ctx.closePath();
      if (prim.fill?.color) {
        ctx.fillStyle = prim.fill.color;
        ctx.globalAlpha = prim.fill.opacity ?? 1;
        ctx.fill();
      }
      const color = prim.stroke?.color ?? defaultInk;
      ctx.strokeStyle = color;
      ctx.lineWidth = prim.stroke?.width ?? 2;
      ctx.globalAlpha = prim.stroke?.opacity ?? 1;
      ctx.setLineDash(prim.stroke?.dash ? [...prim.stroke.dash] : []);
      ctx.stroke();
      if (prim.arrowMid && mapped.length >= 2) {
        const midIdx = Math.max(1, Math.floor(mapped.length / 2));
        drawArrowHead(ctx, mapped[midIdx - 1]![0], mapped[midIdx - 1]![1], mapped[midIdx]![0], mapped[midIdx]![1], color, 8.5);
      }
    }
  } else if (prim.kind === 'polygon') {
    const mapped = prim.points.map((pt) => mapPoint(pt, prim.coordSpace, vp));
    if (mapped.length > 0) {
      ctx.beginPath();
      ctx.moveTo(mapped[0]![0], mapped[0]![1]);
      for (let i = 1; i < mapped.length; i++) {
        ctx.lineTo(mapped[i]![0], mapped[i]![1]);
      }
      ctx.closePath();
      if (prim.fill?.color) {
        ctx.fillStyle = prim.fill.color;
        ctx.globalAlpha = prim.fill.opacity ?? 1;
        ctx.fill();
      }
      if (prim.stroke?.color) {
        ctx.strokeStyle = prim.stroke.color;
        ctx.lineWidth = prim.stroke.width ?? 1;
        ctx.globalAlpha = prim.stroke.opacity ?? 1;
        ctx.stroke();
      }
    }
  } else if (prim.kind === 'rect') {
    const [x, y] = mapPoint([prim.x, prim.y], prim.coordSpace, vp);
    if (prim.fill?.color) {
      ctx.fillStyle = prim.fill.color;
      ctx.globalAlpha = prim.fill.opacity ?? 1;
      ctx.fillRect(x, y, prim.width, prim.height);
    }
    if (prim.stroke?.color) {
      ctx.strokeStyle = prim.stroke.color;
      ctx.lineWidth = prim.stroke.width ?? 1.5;
      ctx.globalAlpha = prim.stroke.opacity ?? 1;
      ctx.strokeRect(x, y, prim.width, prim.height);
    }
  } else if (prim.kind === 'circle') {
    const [cx, cy] = mapPoint([prim.cx, prim.cy], prim.coordSpace, vp);
    ctx.beginPath();
    ctx.arc(cx, cy, prim.r, 0, Math.PI * 2);
    if (prim.fill?.color) {
      ctx.fillStyle = prim.fill.color;
      ctx.globalAlpha = prim.fill.opacity ?? 1;
      ctx.fill();
    }
    if (prim.stroke?.color) {
      ctx.strokeStyle = prim.stroke.color;
      ctx.lineWidth = prim.stroke.width ?? 1.5;
      ctx.globalAlpha = prim.stroke.opacity ?? 1;
      ctx.stroke();
    }
  } else if (prim.kind === 'text') {
    const [tx, ty] = mapPoint(prim.at, prim.coordSpace, vp);
    const weight =
      prim.fontWeight === 'bold'
        ? '700'
        : prim.fontWeight === 'semibold'
          ? '600'
          : prim.fontWeight === 'medium'
            ? '500'
            : '400';
    ctx.fillStyle = prim.color ?? defaultInk;
    ctx.font = `${weight} ${prim.fontSize ?? 12}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign =
      prim.align === 'middle' ? 'center' : prim.align === 'end' ? 'right' : 'left';
    ctx.textBaseline =
      prim.baseline === 'top' ? 'top' : prim.baseline === 'bottom' ? 'bottom' : 'middle';
    ctx.fillText(prim.text, tx, ty);
  }

  } finally { ctx.restore(); }
}

/**
 * Render an immutable SceneIR to any Canvas 2D compatible context.
 */
export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options?: CanvasRenderOptions,
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  const ctx = resolveCanvasTarget(target, 'renderCanvas');
  if (!isCanonicalSceneIR(scene)) throw new FastThermodynamicsError('INVALID_INPUT', 'renderCanvas', 'Expected a canonical fastthermodynamics SceneIR v1 envelope.');
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastThermodynamicsError('INVALID_OPTION', 'renderCanvas', 'scale must be positive and finite.');
  const includeBg = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);
  let drawCalls = 0;
  let layersRendered = 0;

  ctx.save();
  try {
  if (scale !== 1) ctx.scale(scale, scale);
  if (options?.clear ?? true) ctx.clearRect(0, 0, scene.width, scene.height);
  if (includeBg) {
    ctx.fillStyle = background ?? theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const prim of layer.primitives) {
      renderPrimitiveCanvas(prim, ctx, viewport, theme.slots.ink);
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
  public readonly name = 'canvas' as const;
  private readonly defaults: CanvasRenderOptions | undefined;

  public constructor(defaultOptions?: CanvasRenderOptions) {
    assertRenderOptions(defaultOptions, 'canvas', 'CanvasDriver'); this.defaults = defaultOptions; }

  public render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(options, 'canvas', 'CanvasDriver.render');
    return renderCanvas(scene, target, { ...this.defaults, ...options });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}
