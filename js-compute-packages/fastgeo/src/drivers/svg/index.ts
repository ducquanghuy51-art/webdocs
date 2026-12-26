export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastGeoError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-viewport.js';
import { circleRadiusPx } from '../../internal/scene-viewport.js';
import { toViewportPoint } from '../../ir/index.js';
import { toInternalViewport } from '../../internal/scene-viewport.js';
import { resolveTheme } from '../../themes/index.js';
import { FastGeoError, FASTGEO_ERROR_CODES } from '../../errors/index.js';
import type { SceneIR, ScenePrimitive, SvgRenderOptions, Viewport } from '../../types/index.js';
import { assertPlainObject, rejectUnknownKeys } from '../../internal/validation/index.js';
import { isCanonicalSceneIR } from '../../internal/scene-viewport.js';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPrimitiveSvg(prim: ScenePrimitive, vp: Viewport, defaultInk: string): string {
  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(vp, prim.from);
      const [x2, y2] = toViewportPoint(vp, prim.to);
      const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
      const op = prim.opacity !== undefined ? ` stroke-opacity="${prim.opacity}"` : '';
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${escapeXml(prim.stroke ?? defaultInk)}" stroke-width="${prim.width ?? 1.5}"${dash}${op}/>`;
    }
    case 'polyline': {
      const pts = prim.points.map((p) => toViewportPoint(vp, p).join(',')).join(' ');
      const tag = prim.closed ? 'polygon' : 'polyline';
      const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
      const fillOpacity = prim.opacity !== undefined && prim.fill !== undefined && prim.fill !== 'none' ? ` fill-opacity="${prim.opacity}"` : '';
      return `<${tag} points="${pts}" fill="${escapeXml(prim.fill ?? 'none')}"${fillOpacity} stroke="${escapeXml(prim.stroke ?? defaultInk)}" stroke-width="${prim.width ?? 1.8}"${dash}/>`;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(vp, prim.center);
      return `<circle cx="${cx}" cy="${cy}" r="${circleRadiusPx(vp, prim)}" fill="${escapeXml(prim.fill ?? 'none')}" stroke="${escapeXml(prim.stroke ?? defaultInk)}" stroke-width="${prim.width ?? 1.5}"/>`;
    }
    case 'rect': {
      const rx = prim.isPixelSpace ? prim.x : toViewportPoint(vp, [prim.x, prim.y])[0];
      const ry = prim.isPixelSpace ? prim.y : toViewportPoint(vp, [prim.x, prim.y])[1];
      return `<rect x="${rx}" y="${ry}" width="${prim.width}" height="${prim.height}" fill="${escapeXml(prim.fill ?? 'none')}" stroke="${escapeXml(prim.stroke ?? 'none')}" stroke-width="${prim.strokeWidth ?? 1}"/>`;
    }
    case 'text': {
      const [tx, ty] = toViewportPoint(vp, prim.at);
      const x = tx + (prim.dx ?? 0);
      const y = ty + (prim.dy ?? 0);
      return `<text x="${x}" y="${y}" fill="${escapeXml(prim.fill ?? defaultInk)}" font-size="${prim.fontSize ?? 12}" font-family="sans-serif" text-anchor="${prim.align ?? 'start'}">${escapeXml(prim.text)}</text>`;
    }
  }
}

/** SSR-safe SVG string driver for fastcalc. */
export class SvgDriver {
  readonly #defaults: SvgRenderOptions;

  constructor(defaultOptions: SvgRenderOptions = {}) {
    assertRenderOptions(defaultOptions, 'svg', 'SvgDriver');
    assertPlainObject(defaultOptions, 'SvgDriver');
    rejectUnknownKeys(
      defaultOptions,
      ['themeId', 'background', 'scale', 'title', 'description'],
      'SvgDriver',
    );
    this.#defaults = { ...defaultOptions };
  }

  renderToString(scene: SceneIR, options: SvgRenderOptions = {}): string {
  try {
    assertSceneIR(scene, 'SvgDriver.renderToString');
    assertRenderOptions(options, 'svg', 'SvgDriver.renderToString');
    if (!isCanonicalSceneIR(scene)) {
      throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'SvgDriver.renderToString', 'Expected a valid fastcalc SceneIR v1 envelope.');
    }
    assertPlainObject(options, 'SvgDriver.renderToString');
    rejectUnknownKeys(
      options,
      ['themeId', 'background', 'scale', 'title', 'description'],
      'SvgDriver.renderToString',
    );
    const merged: SvgRenderOptions = { ...this.#defaults, ...options };
    if ((merged.scale !== undefined && (!Number.isFinite(merged.scale) || merged.scale <= 0)) ||
        (merged.themeId !== undefined && (typeof merged.themeId !== 'string' || merged.themeId.length === 0)) ||
        (merged.background !== undefined && merged.background !== null && typeof merged.background !== 'string') ||
        (merged.title !== undefined && merged.title !== null && typeof merged.title !== 'string') ||
        (merged.description !== undefined && merged.description !== null && typeof merged.description !== 'string')) {
      throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_OPTION, 'SvgDriver.renderToString', 'Invalid SVG render option value.');
    }
    const theme = resolveTheme(merged.themeId ?? scene.themeId);
    const includeBg = merged.background !== null;
    const scale = merged.scale ?? 1;
    const width = scene.width * scale;
    const height = scene.height * scale;
    const title = merged.title === null ? null : (merged.title ?? scene.title);
    const description = merged.description;
    const viewport = toInternalViewport(scene);

    const parts: string[] = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" width="${width}" height="${height}">`];
    if (title) parts.push(`<title>${escapeXml(title)}</title>`);
    if (description) parts.push(`<desc>${escapeXml(description)}</desc>`);
    const background = merged.background === undefined ? theme.slots.canvas : merged.background;
    if (includeBg && background !== null) parts.push(`<rect width="${scene.width}" height="${scene.height}" fill="${escapeXml(background)}"/>`);
    for (const layer of scene.layers) {
      if (!layer.visible) continue;
      const body = layer.primitives.map((p) => renderPrimitiveSvg(p, viewport, theme.slots.ink)).join('');
      parts.push(`<g data-layer="${escapeXml(layer.id)}">${body}</g>`);
    }
    parts.push('</svg>');
    return parts.join('');
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderToString', 'Rendering failed.', { cause });
  }
}
}

/** Render a validated SceneIR to an SSR-safe SVG string. */
export function renderSvg(scene: SceneIR, options: SvgRenderOptions = {}): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastGeoError(FASTGEO_ERROR_CODES.INVALID_INPUT, 'renderSvg', 'Expected a valid fastcalc SceneIR v1 envelope.');
  }
  return new SvgDriver().renderToString(scene, options);

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderSvg', 'Rendering failed.', { cause });
  }
}

