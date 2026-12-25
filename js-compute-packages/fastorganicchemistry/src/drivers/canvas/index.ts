export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastOrganicChemistryError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { FastOrganicChemistryError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type {
  Canvas2DContextLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  InternalViewport,
  SceneIR,
  ScenePrimitive,
} from '../../types/index.js';

function drawPrimitiveCanvas(
  prim: ScenePrimitive,
  viewport: InternalViewport,
  ctx: Canvas2DContextLike,
  fallbackInk: string,
): void {
  const vp = viewport;
  ctx.save();
  try {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (prim.type) {
    case 'line': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      ctx.strokeStyle = prim.stroke ?? fallbackInk;
      ctx.lineWidth = prim.width ?? 1.8;
      if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    }
    case 'polyline': {
      if (prim.points.length === 0) break;
      ctx.strokeStyle = prim.stroke ?? fallbackInk;
      ctx.lineWidth = prim.width ?? 2;
      if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.beginPath();
      prim.points.forEach((p, idx) => {
        const [px, py] = toViewportPoint(p, vp);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (prim.closed) ctx.closePath();
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
      }
      ctx.stroke();
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(prim.center, vp);
      if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.beginPath();
      ctx.arc(cx, cy, prim.radius, 0, Math.PI * 2);
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.lineWidth = prim.width ?? 1.5;
        ctx.stroke();
      }
      break;
    }
    case 'rect': {
      const [x1, y1] = toViewportPoint([prim.at[0], prim.at[1] + prim.height], vp);
      const [x2, y2] = toViewportPoint([prim.at[0] + prim.width, prim.at[1]], vp);
      const rx = Math.min(x1, x2);
      const ry = Math.min(y1, y2);
      const rw = Math.abs(x2 - x1);
      const rh = Math.abs(y2 - y1);
      if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fillRect(rx, ry, rw, rh);
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.lineWidth = prim.strokeWidth ?? 1.5;
        ctx.strokeRect(rx, ry, rw, rh);
      }
      break;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      const color = prim.stroke ?? fallbackInk;
      const head = prim.headSize ?? 7;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = prim.width ?? 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      if (prim.curved) {
        ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 - (prim.curveOffset ?? 22), x2, y2);
      } else {
        ctx.lineTo(x2, y2);
      }
      ctx.stroke();

      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'text': {
      const [tx, ty] = toViewportPoint(prim.at, vp);
      const weight = prim.fontWeight === 'bold' ? '700' : prim.fontWeight === 'medium' ? '600' : '400';
      ctx.fillStyle = prim.fill ?? fallbackInk;
      ctx.font = `${weight} ${prim.fontSize ?? 12}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.textAlign =
        prim.align === 'middle' ? 'center' : prim.align === 'end' ? 'right' : 'left';
      ctx.textBaseline =
        prim.baseline === 'middle'
          ? 'middle'
          : prim.baseline === 'hanging'
            ? 'top'
            : 'alphabetic';
      ctx.fillText(prim.text, tx, ty);
      break;
    }
  }

  } finally { ctx.restore(); }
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
  if (!isCanonicalSceneIR(scene)) {
    throw new FastOrganicChemistryError(
      'WRONG_KIND',
      'renderCanvas',
      'Expected a valid SceneIR object.',
    );
  }
  if (!ctx || typeof ctx.beginPath !== 'function') {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'renderCanvas',
      'Expected a Canvas 2D rendering context.',
    );
  }

  const theme = resolveTheme(options.themeId ?? scene.themeId);
  const scale = options.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastOrganicChemistryError('INVALID_OPTION', 'renderCanvas', 'scale must be positive and finite.');
  const includeBackground = options.background === undefined ? theme.showBackground : options.background !== null;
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
  if (includeBackground) {
    ctx.fillStyle = background ?? theme.slots.canvas;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const prim of layer.primitives) {
      drawPrimitiveCanvas(prim, viewport, ctx, theme.slots.ink);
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
