export type { CanvasRenderOptions, CanvasRenderSummary, CanvasLike, Canvas2DContextLike, RenderOptions } from '../../types/index.js';
import { FastGeoError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-viewport.js';
import { circleRadiusPx } from '../../internal/scene-viewport.js';
import { FastGeoError, FASTGEO_ERROR_CODES } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { toInternalViewport } from '../../internal/scene-viewport.js';
import { resolveTheme } from '../../themes/index.js';
import type {
  Canvas2DContextLike,
  CanvasLike,
  CanvasRenderOptions,
  CanvasRenderSummary,
  SceneIR,
  ScenePrimitive,
  Viewport,
} from '../../types/index.js';
import { assertPlainObject, rejectUnknownKeys } from '../../internal/validation/index.js';
import { isCanonicalSceneIR } from '../../internal/scene-viewport.js';

function isCanvasElement(target: unknown): target is CanvasLike {
  return target !== null && typeof target === 'object' && typeof (target as CanvasLike).getContext === 'function';
}

function isContext2D(target: unknown): target is Canvas2DContextLike {
  if (target === null || typeof target !== 'object') return false;
  const t = target as Partial<Canvas2DContextLike>;
  return (
    typeof t.save === 'function' &&
    typeof t.restore === 'function' &&
    typeof t.setTransform === 'function' &&
    typeof t.beginPath === 'function' &&
    typeof t.moveTo === 'function' &&
    typeof t.lineTo === 'function' &&
    typeof t.stroke === 'function'
  );
}

function drawPrimitiveCanvas(
  ctx: Canvas2DContextLike,
  prim: ScenePrimitive,
  vp: Viewport,
  defaultInk: string,
): number {
  let calls = 0;
  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(vp, prim.from);
      const [x2, y2] = toViewportPoint(vp, prim.to);
      ctx.beginPath();
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      ctx.strokeStyle = prim.stroke ?? defaultInk;
      ctx.lineWidth = prim.width ?? 1.5;
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      calls += 1;
      break;
    }
    case 'polyline': {
      if (prim.points.length === 0) break;
      ctx.beginPath();
      ctx.setLineDash(prim.dash ? [...prim.dash] : []);
      const first = prim.points[0];
      if (!first) break;
      const [x0, y0] = toViewportPoint(vp, first);
      ctx.moveTo(x0, y0);
      for (let i = 1; i < prim.points.length; i += 1) {
        const pt = prim.points[i];
        if (!pt) continue;
        const [x, y] = toViewportPoint(vp, pt);
        ctx.lineTo(x, y);
      }
      if (prim.closed) ctx.closePath();
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
        calls += 1;
      }
      ctx.strokeStyle = prim.stroke ?? defaultInk;
      ctx.lineWidth = prim.width ?? 1.8;
      ctx.stroke();
      calls += 1;
      break;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(vp, prim.center);
      ctx.beginPath();
      ctx.setLineDash([]);
      ctx.arc(cx, cy, circleRadiusPx(vp, prim), 0, Math.PI * 2);
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fill();
        calls += 1;
      }
      ctx.strokeStyle = prim.stroke ?? defaultInk;
      ctx.lineWidth = prim.width ?? 1.5;
      ctx.stroke();
      calls += 1;
      break;
    }
    case 'rect': {
      const rx = prim.isPixelSpace ? prim.x : toViewportPoint(vp, [prim.x, prim.y])[0];
      const ry = prim.isPixelSpace ? prim.y : toViewportPoint(vp, [prim.x, prim.y])[1];
      if (prim.fill && prim.fill !== 'none') {
        ctx.fillStyle = prim.fill;
        ctx.fillRect(rx, ry, prim.width, prim.height);
        calls += 1;
      }
      if (prim.stroke && prim.stroke !== 'none') {
        ctx.strokeStyle = prim.stroke;
        ctx.lineWidth = prim.strokeWidth ?? 1;
        ctx.strokeRect(rx, ry, prim.width, prim.height);
        calls += 1;
      }
      break;
    }
    case 'text': {
      const [tx, ty] = toViewportPoint(vp, prim.at);
      ctx.fillStyle = prim.fill ?? defaultInk;
      ctx.font = `${prim.fontSize ?? 12}px sans-serif`;
      ctx.textAlign = prim.align ?? 'start';
      ctx.fillText(prim.text, tx + (prim.dx ?? 0), ty + (prim.dy ?? 0));
      calls += 1;
      break;
    }
  }
  return calls;
}

/** Canvas 2D driver accepting either a Canvas element or 2D rendering context. */
export class CanvasDriver {
  readonly #defaults: CanvasRenderOptions;

  constructor(defaultOptions: CanvasRenderOptions = {}) {
    assertRenderOptions(defaultOptions, 'canvas', 'CanvasDriver');
    assertPlainObject(defaultOptions, 'CanvasDriver');
    rejectUnknownKeys(
      defaultOptions,
      ['themeId', 'background', 'scale', 'clear'],
      'CanvasDriver',
    );
    this.#defaults = { ...defaultOptions };
  }

  render(
    scene: SceneIR,
    target: CanvasLike | Canvas2DContextLike,
    options: CanvasRenderOptions = {},
  ): CanvasRenderSummary {
  try {
    assertSceneIR(scene, 'CanvasDriver.render');
    assertRenderOptions(options, 'canvas', 'CanvasDriver.render');
    if (!isCanonicalSceneIR(scene)) {
      throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'CanvasDriver.render', 'Expected a valid fastcalc SceneIR v1 envelope.');
    }
    assertPlainObject(options, 'CanvasDriver.render');
    rejectUnknownKeys(
      options,
      ['themeId', 'background', 'scale', 'clear'],
      'CanvasDriver.render',
    );
    const merged: CanvasRenderOptions = { ...this.#defaults, ...options };
    if ((merged.scale !== undefined && (!Number.isFinite(merged.scale) || merged.scale <= 0)) ||
        (merged.themeId !== undefined && (typeof merged.themeId !== 'string' || merged.themeId.length === 0)) ||
        (merged.background !== undefined && merged.background !== null && typeof merged.background !== 'string') ||
        (merged.clear !== undefined && typeof merged.clear !== 'boolean')) {
      throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_OPTION, 'CanvasDriver.render', 'Invalid Canvas render option value.');
    }
    let ctx: Canvas2DContextLike;
    if (isCanvasElement(target)) {
      target.setAttribute?.('role', 'img');
      if (scene.title) target.setAttribute?.('aria-label', scene.title);
      const acquired = target.getContext('2d');
      if (!acquired) {
        throw new FastGeoError(
          FASTGEO_ERROR_CODES.INVALID_CANVAS_TARGET,
          'CanvasDriver.render',
          'Unable to acquire 2D rendering context.',
          { reason: 'missing-2d-context' },
        );
      }
      ctx = acquired;
    } else if (isContext2D(target)) {
      ctx = target;
    } else {
      throw new FastGeoError(
        FASTGEO_ERROR_CODES.INVALID_CANVAS_TARGET,
        'CanvasDriver.render',
        'Expected a Canvas element or 2D rendering context.',
        { reason: 'invalid-canvas-target' },
      );
    }

    const theme = resolveTheme(merged.themeId ?? scene.themeId);
    const scale = merged.scale ?? 1;
    const includeBg = merged.background !== null;
    const background = merged.background === undefined ? theme.slots.canvas : merged.background;
    const width = scene.width * scale;
    const height = scene.height * scale;
    const viewport = toInternalViewport(scene);
    let drawCalls = 0;
    let layersRendered = 0;

    ctx.save();
    try {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      if (merged.clear ?? true) {
        ctx.clearRect(0, 0, scene.width, scene.height);
      }
      ctx.beginPath();
      ctx.rect(0, 0, scene.width, scene.height);
      ctx.clip();
      if (includeBg && background !== null) {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, scene.width, scene.height);
      }
      for (const layer of scene.layers) {
        if (!layer.visible) continue;
        layersRendered += 1;
        for (const prim of layer.primitives) {
          drawCalls += drawPrimitiveCanvas(ctx, prim, viewport, theme.slots.ink);
        }
      }
    } finally {
      ctx.restore();
    }

    return Object.freeze({ width, height, drawCalls, layersRendered });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'render', 'Rendering failed.', { cause });
  }
}
}

/** Render a SceneIR onto a Canvas element or 2D context. */
export function renderCanvas(
  scene: SceneIR,
  target: CanvasLike | Canvas2DContextLike,
  options: CanvasRenderOptions = {},
): CanvasRenderSummary {
  try {
  assertSceneIR(scene, 'renderCanvas');
  assertRenderOptions(options, 'canvas', 'renderCanvas');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'renderCanvas', 'Expected a valid fastcalc SceneIR v1 envelope.');
  }
  return new CanvasDriver().render(scene, target, options);

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderCanvas', 'Rendering failed.', { cause });
  }
}

