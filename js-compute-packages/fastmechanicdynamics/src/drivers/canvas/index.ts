export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastMechanicDynamicsError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { FastMechanicDynamicsError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/core.js';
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

function worldScaleX(vp: Viewport): number {
  const innerW = Math.max(1, vp.width - vp.padding.left - vp.padding.right);
  return innerW / (vp.bounds.x[1] - vp.bounds.x[0]);
}

function worldScaleY(vp: Viewport): number {
  const innerH = Math.max(1, vp.height - vp.padding.top - vp.padding.bottom);
  return innerH / (vp.bounds.y[1] - vp.bounds.y[0]);
}

function drawPrimitive(
  ctx: Canvas2DContextLike,
  prim: ScenePrimitive,
  vp: Viewport,
  defaultInk: string,
): void {
  const st = prim.style;
  const stroke = st?.stroke ?? defaultInk;
  const fill = st?.fill ?? 'none';
  const sw = st?.strokeWidth ?? 1.5;

  ctx.save();
  try {
  if (st?.opacity !== undefined) {
    ctx.globalAlpha = st.opacity;
  }
  ctx.lineWidth = sw;
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.setLineDash(st?.dash ? [...st.dash] : []);

  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const angle = Math.atan2(y2 - y1, x2 - x1);
      const head = prim.headSize ?? 8;
      ctx.setLineDash([]);
      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'polyline': {
      if (prim.points.length < 2) break;
      ctx.beginPath();
      prim.points.forEach((pt, idx) => {
        const [px, py] = toViewportPoint(pt, vp);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (prim.closed) ctx.closePath();
      if (fill !== 'none') ctx.fill();
      if (stroke !== 'none') ctx.stroke();
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(prim.center, vp);
      const r = prim.radiusInPixels ? prim.radius : prim.radius * Math.min(worldScaleX(vp), worldScaleY(vp));
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(0.5, r), 0, Math.PI * 2);
      if (fill !== 'none') ctx.fill();
      if (stroke !== 'none') ctx.stroke();
      break;
    }
    case 'rect': {
      const [cx, cy] = toViewportPoint([prim.x, prim.y], vp);
      const rw = prim.width * worldScaleX(vp);
      const rh = prim.height * worldScaleY(vp);
      ctx.translate(cx, cy);
      if (prim.rotationDeg) {
        ctx.rotate((-prim.rotationDeg * Math.PI) / 180);
      }
      if (fill !== 'none') ctx.fillRect(-rw / 2, -rh / 2, rw, rh);
      if (stroke !== 'none') ctx.strokeRect(-rw / 2, -rh / 2, rw, rh);
      break;
    }
    case 'arc': {
      const [cx, cy] = toViewportPoint(prim.center, vp);
      const r = prim.radius * Math.min(worldScaleX(vp), worldScaleY(vp));
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(0.5, r), -prim.startAngleRad, -prim.endAngleRad, prim.endAngleRad >= prim.startAngleRad);
      ctx.stroke();
      break;
    }
    case 'text': {
      const [tx, ty] = toViewportPoint(prim.at, vp);
      const x = tx + (prim.dx ?? 0);
      const y = ty + (prim.dy ?? 0);
      const fontSize = st?.fontSize ?? 11;
      const fontWeight = st?.fontWeight ?? 500;
      ctx.fillStyle = st?.fill ?? defaultInk;
      ctx.font = `${fontWeight} ${fontSize}px "DM Sans", system-ui, sans-serif`;
      ctx.textAlign = st?.textAnchor === 'middle' ? 'center' : st?.textAnchor === 'end' ? 'right' : 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(prim.text, x, y);
      break;
    }
  }
  } finally { ctx.restore(); }
}

export class CanvasDriver {
  public readonly name = 'CanvasDriver';
  private readonly defaultOptions: CanvasRenderOptions | undefined;

  public constructor(defaultOptions?: CanvasRenderOptions) {
    assertRenderOptions(defaultOptions, 'canvas', 'CanvasDriver'); this.defaultOptions = defaultOptions; }

  public render(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(options, 'canvas', 'CanvasDriver.render');
    const ctx = resolveCanvasTarget(target, 'CanvasDriver.render');
    if (!isCanonicalSceneIR(scene)) {
      throw new FastMechanicDynamicsError('INVALID_INPUT', 'CanvasDriver.render', 'Expected a canonical fastmechanicdynamics SceneIR v1 envelope.');
    }
    const merged = { ...this.defaultOptions, ...options };
    const theme = resolveTheme(merged.themeId ?? scene.themeId);
    const scale = merged.scale ?? 1;
    if (!Number.isFinite(scale) || scale <= 0) throw new FastMechanicDynamicsError('INVALID_OPTION', 'CanvasDriver.render', 'scale must be positive and finite.');
    const includeBg = merged.background === undefined ? theme.showBackground : merged.background !== null;
    const background = merged.background === undefined ? theme.slots.canvas : merged.background;
    const viewport = toInternalViewport(scene);
    let drawCalls = 0;
    let layersRendered = 0;

    ctx.save();
  try {
    if (scale !== 1) {
      ctx.scale(scale, scale);
    }
    if (merged.clear ?? true) {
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
        drawPrimitive(ctx, prim, viewport, theme.slots.ink);
        drawCalls += 1;
      }
    }
    } finally { ctx.restore(); }
    return Object.freeze({ width: scene.width * scale, height: scene.height * scale, drawCalls, layersRendered });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}

const defaultCanvasDriver = new CanvasDriver();

export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options?: CanvasRenderOptions,
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  const ctx = resolveCanvasTarget(target, 'renderCanvas');
  return defaultCanvasDriver.render(scene, ctx, options);

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderCanvas', 'Rendering failed.', { cause });
  }
}
