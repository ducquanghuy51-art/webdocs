export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastElectromagneticsError as RenderError } from '../../errors/index.js';
import type { CanvasLike } from '../../types/index.js';
import { assertSceneIR, assertRenderOptions, resolveCanvasTarget } from '../../internal/scene-ir.js';
import { FastElectromagneticsError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import { resolveTheme } from '../../themes/index.js';
import type {
  Canvas2DContextLike,
  CanvasRenderSummary,
  CanvasRenderOptions,
  SceneIR,
  ScenePrimitive,
  SymbolPrimitive,
  ThemeSpec,
  Vector2D,
} from '../../types/index.js';

function resolveScreen(pt: Vector2D, space: 'world' | 'screen' | undefined, scene: SceneIR): Vector2D {
  return space === 'screen' ? pt : toViewportPoint(pt, toInternalViewport(scene));
}

function drawSymbolCanvas(
  prim: SymbolPrimitive,
  ctx: Canvas2DContextLike,
  scene: SceneIR,
  theme: ThemeSpec,
): void {
  const [x, y] = resolveScreen(prim.at, prim.coordinateSpace, scene);
  const s = prim.size;
  const stroke = prim.stroke ?? theme.slots.ink;
  const fill = prim.fill ?? theme.slots.canvas;
  const sw = prim.width ?? 1.8;

  ctx.save();
  try {
  if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
  ctx.translate(x, y);
  if (prim.angleRad) ctx.rotate(prim.angleRad);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.lineWidth = sw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (prim.symbol) {
    case 'b-into': {
      const d = s * 0.62;
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-d, -d);
      ctx.lineTo(d, d);
      ctx.moveTo(d, -d);
      ctx.lineTo(-d, d);
      ctx.stroke();
      break;
    }
    case 'b-out': {
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = stroke;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(2, s * 0.28), 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'charge-plus': {
      const arm = s * 0.48;
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm);
      ctx.lineTo(0, arm);
      ctx.stroke();
      break;
    }
    case 'charge-minus': {
      const arm = s * 0.48;
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.stroke();
      break;
    }
    case 'resistor': {
      const w = s * 1.9;
      const h = s * 0.72;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      break;
    }
    case 'capacitor': {
      const gap = s * 0.24;
      const h = s * 0.9;
      ctx.fillStyle = theme.slots.canvas;
      ctx.fillRect(-gap, -h, gap * 2, h * 2);
      ctx.lineWidth = sw * 1.25;
      ctx.beginPath();
      ctx.moveTo(-gap, -h);
      ctx.lineTo(-gap, h);
      ctx.moveTo(gap, -h);
      ctx.lineTo(gap, h);
      ctx.stroke();
      break;
    }
    case 'inductor': {
      const coils = 4;
      const span = s * 2.1;
      const r = span / (coils * 2);
      const startX = -span / 2;
      ctx.fillStyle = theme.slots.canvas;
      ctx.fillRect(startX, -r - 2, span, r * 2 + 4);
      ctx.beginPath();
      for (let i = 0; i < coils; i += 1) {
        const cx = startX + r + i * 2 * r;
        ctx.arc(cx, 0, r, Math.PI, 0, false);
      }
      ctx.stroke();
      break;
    }
    case 'dc-source': {
      const gap = s * 0.28;
      ctx.fillStyle = theme.slots.canvas;
      ctx.fillRect(-gap - 2, -s, gap * 2 + 4, s * 2);
      ctx.beginPath();
      ctx.moveTo(-gap, -s * 0.9);
      ctx.lineTo(-gap, s * 0.9);
      ctx.stroke();
      ctx.lineWidth = sw * 1.6;
      ctx.beginPath();
      ctx.moveTo(gap, -s * 0.45);
      ctx.lineTo(gap, s * 0.45);
      ctx.stroke();
      break;
    }
    case 'ac-source': {
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const w = s * 0.52;
      const h = s * 0.42;
      ctx.beginPath();
      for (let i = 0; i <= 20; i += 1) {
        const t = i / 20;
        const px = -w + 2 * w * t;
        const py = -h * Math.sin(t * Math.PI * 2);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      break;
    }
    case 'ground': {
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, 0);
      ctx.lineTo(s * 0.7, 0);
      ctx.moveTo(-s * 0.45, 5);
      ctx.lineTo(s * 0.45, 5);
      ctx.moveTo(-s * 0.2, 10);
      ctx.lineTo(s * 0.2, 10);
      ctx.stroke();
      break;
    }
  }

  } finally { ctx.restore(); }
}

function drawPrimitiveCanvas(
  prim: ScenePrimitive,
  ctx: Canvas2DContextLike,
  scene: SceneIR,
  theme: ThemeSpec,
  fontFamily: string,
): void {
  if (prim.kind === 'symbol') {
    drawSymbolCanvas(prim, ctx, scene, theme);
    return;
  }

  ctx.save();
  try {
  if (prim.opacity !== undefined) ctx.globalAlpha = prim.opacity;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (prim.dash && prim.dash.length > 0) {
    ctx.setLineDash([...prim.dash]);
  }

  switch (prim.kind) {
    case 'line': {
      const a = resolveScreen(prim.from, prim.coordinateSpace, scene);
      const b = resolveScreen(prim.to, prim.coordinateSpace, scene);
      ctx.strokeStyle = prim.stroke ?? (prim.role ? theme.slots[prim.role] : theme.slots.ink);
      ctx.lineWidth = prim.width ?? 1.5;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
      break;
    }
    case 'arrow': {
      const a = resolveScreen(prim.from, prim.coordinateSpace, scene);
      const b = resolveScreen(prim.to, prim.coordinateSpace, scene);
      const color = prim.stroke ?? (prim.role ? theme.slots[prim.role] : theme.slots.primary);
      const head = prim.headSize ?? 7;
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = prim.width ?? 1.8;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0] - head * 0.65 * Math.cos(angle), b[1] - head * 0.65 * Math.sin(angle));
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(b[0], b[1]);
      ctx.lineTo(b[0] - head * Math.cos(angle - Math.PI / 6), b[1] - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(b[0] - head * Math.cos(angle + Math.PI / 6), b[1] - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'polyline':
    case 'polygon': {
      if (prim.points.length === 0) break;
      ctx.beginPath();
      prim.points.forEach((pt, idx) => {
        const s = resolveScreen(pt, prim.coordinateSpace, scene);
        if (idx === 0) ctx.moveTo(s[0], s[1]);
        else ctx.lineTo(s[0], s[1]);
      });
      if (prim.kind === 'polygon' || prim.closed) ctx.closePath();
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
      }
      ctx.strokeStyle = prim.stroke ?? (prim.role ? theme.slots[prim.role] : theme.slots.primary);
      ctx.lineWidth = prim.width ?? 2;
      ctx.stroke();
      break;
    }
    case 'circle': {
      const c = resolveScreen(prim.center, prim.coordinateSpace, scene);
      const rPx = prim.radiusSpace === 'screen'
        ? prim.radius
        : Math.abs(toViewportPoint([prim.center[0] + prim.radius, prim.center[1]], toInternalViewport(scene))[0] - c[0]);
      ctx.beginPath();
      ctx.arc(c[0], c[1], Math.max(0.5, rPx), 0, Math.PI * 2);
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
    case 'arc': {
      const c = resolveScreen(prim.center, prim.coordinateSpace, scene);
      const rPx = prim.radiusSpace === 'screen'
        ? prim.radius
        : Math.abs(toViewportPoint([prim.center[0] + prim.radius, prim.center[1]], toInternalViewport(scene))[0] - c[0]);
      ctx.beginPath();
      ctx.arc(c[0], c[1], Math.max(0.5, rPx), -prim.startAngle, -prim.endAngle, prim.endAngle > prim.startAngle);
      ctx.strokeStyle = prim.stroke ?? theme.slots.secondary;
      ctx.lineWidth = prim.width ?? 1.8;
      ctx.stroke();
      break;
    }
    case 'rect': {
      const p = resolveScreen(prim.at, prim.coordinateSpace, scene);
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fillRect(p[0], p[1], prim.rectWidth, prim.rectHeight);
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.lineWidth = prim.width ?? 1;
        ctx.strokeRect(p[0], p[1], prim.rectWidth, prim.rectHeight);
      }
      break;
    }
    case 'text': {
      const p = resolveScreen(prim.at, prim.coordinateSpace, scene);
      const weight = prim.fontWeight === 'bold' ? '700' : prim.fontWeight === 'semibold' ? '600' : prim.fontWeight === 'medium' ? '500' : '400';
      ctx.font = `${weight} ${prim.fontSize ?? 11.5}px ${fontFamily}`;
      ctx.fillStyle = prim.fill ?? theme.slots.ink;
      ctx.textAlign = prim.align === 'middle' ? 'center' : prim.align === 'end' ? 'right' : 'left';
      ctx.textBaseline = prim.baseline ?? 'alphabetic';
      ctx.fillText(prim.text, p[0], p[1]);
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
  if (!isCanonicalSceneIR(scene)) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'renderCanvas', 'Expected a valid fastelectromagnetics SceneIR v1 envelope.');
  }
  if (typeof ctx !== 'object' || ctx === null || typeof ctx.save !== 'function') {
    throw new FastElectromagneticsError('INVALID_CANVAS_TARGET', 'renderCanvas', 'Expected a valid 2D rendering context.');
  }
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastElectromagneticsError('INVALID_OPTION', 'renderCanvas', 'Scale must be finite and greater than zero.');
  const includeBg = options?.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const fontFamily = "'Plus Jakarta Sans', sans-serif";

  let layersRendered = 0;
  let drawCalls = 0;
  ctx.save();
  try {
  ctx.scale(scale, scale);
  if (options?.clear ?? true) ctx.clearRect(0, 0, scene.width, scene.height);
  if (includeBg && background !== null) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, scene.width, scene.height);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    layersRendered += 1;
    for (const prim of layer.primitives) {
      drawPrimitiveCanvas(prim, ctx, scene, theme, fontFamily);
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
  private readonly defaultOptions: CanvasRenderOptions | undefined;

  public constructor(options?: CanvasRenderOptions) {
    assertRenderOptions(options, 'canvas', 'CanvasDriver');
    this.defaultOptions = options;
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
