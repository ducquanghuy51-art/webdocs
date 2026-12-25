export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastAppliedChemistryError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { FastAppliedChemistryError } from '../../errors/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR } from '../../internal/scene-ir.js';
import type {
  Canvas2DContextLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  Point2D,
  SceneIR,
  ScenePrimitive,
} from '../../types/index.js';

function drawRoundedRectPath(
  ctx: Canvas2DContextLike,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawArrowHead(
  ctx: Canvas2DContextLike,
  from: Point2D,
  to: Point2D,
  headSize: number,
  doubleBarbed = true
): void {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const spread = Math.PI / 6.5;
  const x1 = to[0] - headSize * Math.cos(angle - spread);
  const y1 = to[1] - headSize * Math.sin(angle - spread);
  const x2 = to[0] - headSize * Math.cos(angle + spread);
  const y2 = to[1] - headSize * Math.sin(angle + spread);

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(to[0], to[1]);
  if (doubleBarbed) {
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
}

function applyDash(ctx: Canvas2DContextLike, dashStr?: string): void {
  if (!dashStr) {
    ctx.setLineDash([]);
    return;
  }
  const nums = dashStr
    .trim()
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => Number.isFinite(n) && n >= 0);
  ctx.setLineDash(nums);
}

function drawPrimitive(ctx: Canvas2DContextLike, p: ScenePrimitive, defaultInk: string): void {
  ctx.save();
  try {
  ctx.globalAlpha = p.opacity ?? 1;
  ctx.lineWidth = p.strokeWidth ?? 1.6;
  applyDash(ctx, p.strokeDasharray);

  const hasStroke = p.stroke !== undefined && p.stroke !== 'none';
  const hasFill = p.fill !== undefined && p.fill !== 'none';

  switch (p.kind) {
    case 'line':
      ctx.strokeStyle = p.stroke ?? defaultInk;
      ctx.beginPath();
      ctx.moveTo(p.from[0], p.from[1]);
      ctx.lineTo(p.to[0], p.to[1]);
      ctx.stroke();
      break;

    case 'polyline':
      if (p.points.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(p.points[0]![0], p.points[0]![1]);
        for (let i = 1; i < p.points.length; i += 1) {
          ctx.lineTo(p.points[i]![0], p.points[i]![1]);
        }
        if (p.closed) ctx.closePath();
        if (hasFill) {
          ctx.fillStyle = p.fill!;
          ctx.fill();
        }
        ctx.strokeStyle = p.stroke ?? defaultInk;
        ctx.stroke();
      }
      break;

    case 'polygon':
      if (p.points.length >= 3) {
        ctx.beginPath();
        ctx.moveTo(p.points[0]![0], p.points[0]![1]);
        for (let i = 1; i < p.points.length; i += 1) {
          ctx.lineTo(p.points[i]![0], p.points[i]![1]);
        }
        ctx.closePath();
        if (hasFill) {
          ctx.fillStyle = p.fill!;
          ctx.fill();
        }
        if (hasStroke) {
          ctx.strokeStyle = p.stroke!;
          ctx.stroke();
        }
      }
      break;

    case 'rect':
      if (p.cornerRadius && p.cornerRadius > 0) {
        drawRoundedRectPath(ctx, p.x, p.y, p.width, p.height, p.cornerRadius);
        if (hasFill) {
          ctx.fillStyle = p.fill!;
          ctx.fill();
        }
        if (hasStroke) {
          ctx.strokeStyle = p.stroke!;
          ctx.stroke();
        }
      } else {
        if (hasFill) {
          ctx.fillStyle = p.fill!;
          ctx.fillRect(p.x, p.y, p.width, p.height);
        }
        if (hasStroke) {
          ctx.strokeStyle = p.stroke!;
          ctx.strokeRect(p.x, p.y, p.width, p.height);
        }
      }
      break;

    case 'circle':
      ctx.beginPath();
      ctx.arc(p.center[0], p.center[1], p.radius, 0, Math.PI * 2);
      if (hasFill) {
        ctx.fillStyle = p.fill!;
        ctx.fill();
      }
      if (hasStroke) {
        ctx.strokeStyle = p.stroke!;
        ctx.stroke();
      }
      break;

    case 'ellipse':
      ctx.beginPath();
      ctx.ellipse(p.center[0], p.center[1], p.rx, p.ry, 0, 0, Math.PI * 2);
      if (hasFill) {
        ctx.fillStyle = p.fill!;
        ctx.fill();
      }
      if (hasStroke) {
        ctx.strokeStyle = p.stroke!;
        ctx.stroke();
      }
      break;

    case 'arrow':
      ctx.strokeStyle = p.stroke ?? defaultInk;
      ctx.beginPath();
      ctx.moveTo(p.from[0], p.from[1]);
      ctx.lineTo(p.to[0], p.to[1]);
      ctx.stroke();
      ctx.setLineDash([]);
      drawArrowHead(ctx, p.from, p.to, p.headSize ?? 8, true);
      break;

    case 'curved-arrow':
      ctx.strokeStyle = p.stroke ?? defaultInk;
      ctx.beginPath();
      ctx.moveTo(p.from[0], p.from[1]);
      ctx.quadraticCurveTo(p.control[0], p.control[1], p.to[0], p.to[1]);
      ctx.stroke();
      ctx.setLineDash([]);
      drawArrowHead(ctx, p.control, p.to, p.headSize ?? 8, p.doubleBarbed ?? true);
      break;

    case 'text': {
      ctx.fillStyle = p.fill ?? defaultInk;
      const size = p.fontSize ?? 12;
      const weight = p.fontWeight ?? 400;
      const family = p.fontFamily ?? 'DM Sans, Plus Jakarta Sans, sans-serif';
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.textAlign =
        p.textAnchor === 'middle' ? 'center' : p.textAnchor === 'end' ? 'right' : 'left';
      ctx.textBaseline = 'alphabetic';
      if (p.rotationDeg !== undefined) {
        ctx.translate(p.at[0], p.at[1]);
        ctx.rotate((p.rotationDeg * Math.PI) / 180);
        ctx.fillText(p.text, 0, 0);
      } else {
        ctx.fillText(p.text, p.at[0], p.at[1]);
      }
      break;
    }
  }

  } finally { ctx.restore(); }
}

/**
 * Pure TypeScript Canvas 2D driver that renders any SceneIR onto a Canvas2DContextLike
 * without depending on DOM globals.
 */
export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options?: CanvasRenderOptions
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  const ctx = resolveCanvasTarget(target, 'renderCanvas');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      'renderCanvas',
      'Đối tượng truyền vào renderCanvas phải là SceneIR hợp lệ.'
    );
  }
  if (!ctx || typeof ctx.beginPath !== 'function') {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'renderCanvas',
      'Tham số ctx phải hỗ trợ giao diện Canvas2DContextLike.'
    );
  }

  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastAppliedChemistryError('INVALID_OPTION', 'renderCanvas', 'scale must be positive and finite.');
  const includeBg = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  let drawCalls = 0;
  let layersRendered = 0;

  ctx.save();
  try {
  ctx.scale(scale, scale);
  if (options?.clear ?? true) ctx.clearRect(0, 0, scene.width, scene.height);

  if (includeBg) {
    ctx.fillStyle = background ?? theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const p of layer.primitives) {
      drawPrimitive(ctx, p, theme.slots.ink);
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

  render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary {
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
