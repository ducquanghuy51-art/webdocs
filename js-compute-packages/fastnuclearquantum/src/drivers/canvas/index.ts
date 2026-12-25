export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastNuclearQuantumError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { FastNuclearQuantumError } from '../../errors/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type {
  Canvas2DContextLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  SceneIR,
  ScenePrimitive,
  ThemeSpec,
  Viewport,
} from '../../types/index.js';

function drawArrowHead(
  ctx: Canvas2DContextLike,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  size: number,
  color: string,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 7;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(angle - spread), y2 - size * Math.sin(angle - spread));
  ctx.lineTo(x2 - size * Math.cos(angle + spread), y2 - size * Math.sin(angle + spread));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawPrimitive(ctx: Canvas2DContextLike, prim: ScenePrimitive, viewport: Viewport, theme: ThemeSpec): void {
  ctx.save();
  try {
  ctx.globalAlpha = prim.opacity ?? 1;
  ctx.lineWidth = prim.strokeWidth ?? 1.5;
  ctx.setLineDash(prim.dash ? [...prim.dash] : []);

  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(prim.from, viewport);
      const [x2, y2] = toViewportPoint(prim.to, viewport);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      if (prim.stroke) {
        ctx.strokeStyle = prim.stroke;
        ctx.stroke();
      }
      break;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(prim.from, viewport);
      const [x2, y2] = toViewportPoint(prim.to, viewport);
      const color = prim.stroke ?? theme.slots.ink;
      const head = prim.headSize ?? 7;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.setLineDash([]);
      drawArrowHead(ctx, x1, y1, x2, y2, head, color);
      if (prim.bidirectional) {
        drawArrowHead(ctx, x2, y2, x1, y1, head, color);
      }
      break;
    }
    case 'polyline':
    case 'polygon': {
      if (prim.points.length === 0) break;
      ctx.beginPath();
      prim.points.forEach((pt, idx) => {
        const [sx, sy] = toViewportPoint(pt, viewport);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      if (prim.kind === 'polygon' || (prim.kind === 'polyline' && prim.closed)) {
        ctx.closePath();
      }
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.stroke();
      }
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(prim.center, viewport);
      ctx.beginPath();
      ctx.arc(cx, cy, prim.radiusPx, 0, Math.PI * 2);
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.stroke();
      }
      break;
    }
    case 'arc': {
      const [cx, cy] = toViewportPoint(prim.center, viewport);
      ctx.beginPath();
      ctx.arc(cx, cy, prim.radiusPx, prim.startAngleRad, prim.endAngleRad);
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.stroke();
      }
      break;
    }
    case 'rect': {
      const isScreen = prim.coordinateSpace === 'screen';
      const [x, y] = isScreen ? [prim.x, prim.y] : toViewportPoint([prim.x, prim.y], viewport);
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fillRect(x, y, prim.width, prim.height);
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.strokeRect(x, y, prim.width, prim.height);
      }
      break;
    }
    case 'text': {
      const [tx, ty] =
        prim.coordinateSpace === 'screen' ? prim.at : toViewportPoint(prim.at, viewport);
      const size = prim.fontSize ?? 11;
      const weight =
        prim.fontWeight === 'bold'
          ? '700'
          : prim.fontWeight === 'semibold'
            ? '600'
            : prim.fontWeight === 'medium'
              ? '500'
              : '400';
      ctx.font = `${weight} ${size}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillStyle = prim.fill ?? theme.slots.ink;
      ctx.textAlign = prim.align === 'middle' ? 'center' : prim.align === 'end' ? 'right' : 'left';
      ctx.textBaseline = 'middle';
      if (prim.rotationDeg) {
        ctx.translate(tx, ty);
        ctx.rotate((prim.rotationDeg * Math.PI) / 180);
        ctx.fillText(prim.text, 0, 0);
      } else ctx.fillText(prim.text, tx, ty);
      break;
    }
  }

  } finally { ctx.restore(); }
}

export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options?: CanvasRenderOptions,
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  const ctx = resolveCanvasTarget(target, 'renderCanvas');
  if (!isCanonicalSceneIR(scene)) throw new FastNuclearQuantumError('INVALID_INPUT', 'renderCanvas', 'Expected a canonical fastnuclearquantum SceneIR v1 envelope.');
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastNuclearQuantumError('INVALID_OPTION', 'renderCanvas', 'scale must be positive and finite.');
  const clear = options?.clear ?? true;
  const includeBackground = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);
  let drawCalls = 0;
  let layersRendered = 0;

  ctx.save();
  try {
  if (scale !== 1) {
    ctx.scale(scale, scale);
  }
  if (clear) {
    ctx.clearRect(0, 0, scene.width, scene.height);
  }
  if (includeBackground) {
    ctx.fillStyle = background ?? theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const prim of layer.primitives) {
      drawPrimitive(ctx, prim, viewport, theme);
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
  readonly kind = 'canvas-driver' as const;
  private readonly defaultOptions: CanvasRenderOptions | undefined;

  constructor(options?: CanvasRenderOptions) {
    assertRenderOptions(options, 'canvas', 'CanvasDriver');
    this.defaultOptions = options;
  }

  render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, overrides?: CanvasRenderOptions): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(overrides, 'canvas', 'CanvasDriver.render');
    return renderCanvas(scene, target, { ...this.defaultOptions, ...overrides });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}
