export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastInorganicChemistryError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { FastInorganicChemistryError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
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

function drawRoundedRect(
  ctx: Canvas2DContextLike,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
}

function drawPrimitive(
  ctx: Canvas2DContextLike,
  p: ScenePrimitive,
  vp: Viewport,
  theme: ThemeSpec,
): void {
  ctx.save();
  try {
  ctx.globalAlpha = p.opacity ?? 1;
  ctx.lineWidth = p.strokeWidth ?? 1.5;
  ctx.strokeStyle = p.stroke ?? theme.slots.ink;
  ctx.setLineDash(p.dash ? [...p.dash] : []);

  switch (p.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    }
    case 'polyline':
    case 'polygon': {
      if (p.points.length === 0) break;
      ctx.beginPath();
      const [x0, y0] = toViewportPoint(p.points[0]!, vp);
      ctx.moveTo(x0, y0);
      for (let i = 1; i < p.points.length; i += 1) {
        const [xi, yi] = toViewportPoint(p.points[i]!, vp);
        ctx.lineTo(xi, yi);
      }
      if (p.kind === 'polygon' || p.closed) {
        ctx.closePath();
      }
      const fill = p.fill ?? (p.kind === 'polygon' ? theme.slots.primary : 'none');
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      ctx.beginPath();
      ctx.arc(cx, cy, p.radiusPx, 0, Math.PI * 2);
      const fill = p.fill ?? theme.slots.primary;
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'ellipse': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.rxPx, p.ryPx, 0, 0, Math.PI * 2);
      const fill = p.fill ?? 'none';
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'rect': {
      const [x, y] = toViewportPoint(p.at, vp);
      drawRoundedRect(ctx, x, y, p.widthPx, p.heightPx);
      const fill = p.fill ?? 'none';
      if (fill !== 'none') {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (p.stroke !== 'none') {
        ctx.stroke();
      }
      break;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const angle = Math.atan2(y2 - y1, x2 - x1);
      const head = p.headSizePx ?? 8;
      const hx1 = x2 - head * Math.cos(angle - Math.PI / 6);
      const hy1 = y2 - head * Math.sin(angle - Math.PI / 6);
      const hx2 = x2 - head * Math.cos(angle + Math.PI / 6);
      const hy2 = y2 - head * Math.sin(angle + Math.PI / 6);
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(hx1, hy1);
      ctx.lineTo(hx2, hy2);
      ctx.closePath();
      ctx.fillStyle = p.stroke ?? theme.slots.ink;
      ctx.fill();
      break;
    }
    case 'text': {
      const [x0, y0] = toViewportPoint(p.at, vp);
      const x = x0 + (p.dxPx ?? 0);
      const y = y0 + (p.dyPx ?? 0);
      const weight = p.fontWeight === 'bold' ? '700' : p.fontWeight === 'semibold' ? '600' : p.fontWeight === 'medium' ? '500' : '400';
      const fontSize = p.fontSize ?? 12;
      ctx.font = `${weight} ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.fillStyle = p.fill ?? theme.slots.ink;
      ctx.textAlign = p.align === 'middle' ? 'center' : p.align === 'end' ? 'right' : 'left';
      ctx.textBaseline = p.baseline === 'hanging' ? 'top' : p.baseline === 'alphabetic' ? 'alphabetic' : 'middle';
      ctx.fillText(p.text, x, y);
      break;
    }
    case 'path': {
      // Minimal deterministic fallback for simple M/L path commands
      const tokens = p.d.match(/[MLZ]|-?\d+(?:\.\d+)?/gi);
      if (tokens) {
        ctx.beginPath();
        let i = 0;
        while (i < tokens.length) {
          const cmd = tokens[i]!;
          if (cmd === 'M' || cmd === 'm') {
            ctx.moveTo(Number(tokens[i + 1] ?? 0), Number(tokens[i + 2] ?? 0));
            i += 3;
          } else if (cmd === 'L' || cmd === 'l') {
            ctx.lineTo(Number(tokens[i + 1] ?? 0), Number(tokens[i + 2] ?? 0));
            i += 3;
          } else if (cmd === 'Z' || cmd === 'z') {
            ctx.closePath();
            i += 1;
          } else {
            i += 1;
          }
        }
        if (p.fill && p.fill !== 'none') {
          ctx.fillStyle = p.fill;
          ctx.fill();
        }
        if (p.stroke !== 'none') {
          ctx.stroke();
        }
      }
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
  const op = 'renderCanvas';
  if (!isCanonicalSceneIR(scene)) {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Expected a canonical fastinorganicchemistry SceneIR v1 envelope.');
  }
  if (!ctx || typeof ctx.beginPath !== 'function') {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Expected a valid Canvas2DContextLike instance.');
  }

  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastInorganicChemistryError('INVALID_OPTION', op, 'scale must be positive and finite.');
  const includeBg = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);
  let drawCalls = 0;
  let layersRendered = 0;

  ctx.save();
  try {
  if (scale !== 1) {
    ctx.scale(scale, scale);
  }
  if (options?.clear ?? true) ctx.clearRect(0, 0, scene.width, scene.height);

  if (includeBg) {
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
  private readonly defaults: CanvasRenderOptions | undefined;
  public constructor(defaultOptions?: CanvasRenderOptions) {
    assertRenderOptions(defaultOptions, 'canvas', 'CanvasDriver'); this.defaults = defaultOptions; }
  public render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(options, 'canvas', 'CanvasDriver.render'); return renderCanvas(scene, target, { ...this.defaults, ...options }); 
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}
