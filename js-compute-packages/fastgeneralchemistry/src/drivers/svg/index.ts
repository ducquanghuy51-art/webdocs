export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastGeneralChemistryError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
// ============================================================================
// fastgeneralchemistry — SVG Rendering Driver (./svg)
// Zero DOM dependencies · Pure string generation · Safe XML escaping
// ============================================================================

import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type { SceneIR, ScenePrimitive, SvgRenderOptions, Viewport } from '../../types/index.js';

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderArrowHead(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  size = 8,
): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 6.5;
  const ax = x2 - size * Math.cos(angle - spread);
  const ay = y2 - size * Math.sin(angle - spread);
  const bx = x2 - size * Math.cos(angle + spread);
  const by = y2 - size * Math.sin(angle + spread);
  return `<polygon points="${x2.toFixed(2)},${y2.toFixed(2)} ${ax.toFixed(2)},${ay.toFixed(2)} ${bx.toFixed(2)},${by.toFixed(2)}" fill="${escapeXml(color)}" />`;
}

function renderPrimitiveSvg(prim: ScenePrimitive, vp: Viewport, defaultInk: string): string {
  const opacityAttr = prim.kind !== 'text' && prim.opacity !== undefined ? ` opacity="${prim.opacity}"` : '';

  if (prim.kind === 'line') {
    const [x1, y1] = toViewportPoint(prim.from, vp);
    const [x2, y2] = toViewportPoint(prim.to, vp);
    const stroke = prim.stroke ?? defaultInk;
    const width = prim.width ?? 1.5;
    const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
    const lineEl = `<line data-id="${escapeXml(prim.id)}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${escapeXml(stroke)}" stroke-width="${width}" stroke-linecap="round"${dash}${opacityAttr} />`;
    const arrows: string[] = [];
    if (prim.arrowEnd) arrows.push(renderArrowHead(x1, y1, x2, y2, stroke));
    if (prim.arrowStart) arrows.push(renderArrowHead(x2, y2, x1, y1, stroke));
    return [lineEl, ...arrows].join('');
  }

  if (prim.kind === 'polyline') {
    if (prim.points.length === 0) return '';
    const pts = prim.points
      .map((pt) => {
        const [x, y] = toViewportPoint(pt, vp);
        return `${x},${y}`;
      })
      .join(' ');
    const stroke = prim.stroke ?? defaultInk;
    const fill = prim.fill ?? 'none';
    const width = prim.width ?? 2;
    const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
    const tag = prim.closed ? 'polygon' : 'polyline';
    return `<${tag} data-id="${escapeXml(prim.id)}" points="${pts}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dash}${opacityAttr} />`;
  }

  if (prim.kind === 'circle') {
    const [cx, cy] = toViewportPoint(prim.center, vp);
    const r = Number((prim.radius * Math.min(vp.scaleX, vp.scaleY)).toFixed(2));
    const fill = prim.fill ?? 'none';
    const stroke = prim.stroke ?? 'none';
    const width = prim.width ?? 1.5;
    const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
    return `<circle data-id="${escapeXml(prim.id)}" cx="${cx}" cy="${cy}" r="${r}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${width}"${dash}${opacityAttr} />`;
  }

  if (prim.kind === 'rect') {
    const [x1, yTop] = toViewportPoint([prim.x, prim.y + prim.height], vp);
    const [x2, yBot] = toViewportPoint([prim.x + prim.width, prim.y], vp);
    const rx = prim.rx ?? 0;
    const w = Math.max(0, Number((x2 - x1).toFixed(2)));
    const h = Math.max(0, Number((yBot - yTop).toFixed(2)));
    const fill = prim.fill ?? 'none';
    const stroke = prim.stroke ?? 'none';
    const sw = prim.strokeWidth ?? 1.5;
    const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
    return `<rect data-id="${escapeXml(prim.id)}" x="${x1}" y="${yTop}" width="${w}" height="${h}" rx="${rx}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${sw}"${dash}${opacityAttr} />`;
  }

  if (prim.kind === 'arc') {
    const [cx, cy] = toViewportPoint(prim.center, vp);
    const r = prim.radius * Math.min(vp.scaleX, vp.scaleY);
    const x1 = cx + r * Math.cos(prim.startAngle);
    const y1 = cy - r * Math.sin(prim.startAngle);
    const x2 = cx + r * Math.cos(prim.endAngle);
    const y2 = cy - r * Math.sin(prim.endAngle);
    const largeArc = Math.abs(prim.endAngle - prim.startAngle) > Math.PI ? 1 : 0;
    const sweep = prim.endAngle >= prim.startAngle ? 0 : 1;
    const stroke = prim.stroke ?? defaultInk;
    const width = prim.width ?? 1.5;
    return `<path data-id="${escapeXml(prim.id)}" d="M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${width}"${opacityAttr} />`;
  }

  // text primitive
  const [tx, ty] = toViewportPoint(prim.at, vp);
  const color = prim.color ?? defaultInk;
  const fontSize = prim.fontSize ?? 12;
  const weight =
    prim.fontWeight === 'bold'
      ? '700'
      : prim.fontWeight === 'semibold'
        ? '600'
        : prim.fontWeight === 'medium'
          ? '500'
          : '400';
  const anchor = prim.anchor ?? 'start';
  const baseline =
    prim.baseline === 'middle' ? 'central' : prim.baseline === 'top' ? 'hanging' : 'alphabetic';
  const fontFamily =
    prim.fontFamily === 'mono'
      ? "'IBM Plex Mono', ui-monospace, monospace"
      : "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";

  return `<text data-id="${escapeXml(prim.id)}" x="${tx}" y="${ty}" fill="${escapeXml(color)}" font-size="${fontSize}" font-weight="${weight}" font-family="${fontFamily}" text-anchor="${anchor}" dominant-baseline="${baseline}">${escapeXml(prim.text)}</text>`;
}

export function renderSvg(scene: SceneIR, options: SvgRenderOptions = {}): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) throw new Error('Expected a canonical fastgeneralchemistry SceneIR v1 envelope.');
  const theme = resolveTheme(options.themeId ?? scene.themeId);
  const scale = options.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new Error('scale must be positive and finite.');
  const includeBg = options.background === undefined ? theme.showBackground : options.background !== null;
  const background = options.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);

  const parts: string[] = [];
  const sizeAttrs = `width="${scene.width * scale}" height="${scene.height * scale}"`;

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" ${sizeAttrs} data-package="fastgeneralchemistry" data-theme="${escapeXml(scene.themeId)}">`,
  );

  const title = options.title === undefined ? scene.title : options.title;
  if (title) parts.push(`<title>${escapeXml(title)}</title>`);
  if (options.description) {
    parts.push(`<desc>${escapeXml(options.description)}</desc>`);
  }

  if (includeBg) {
    parts.push(
      `<rect x="0" y="0" width="${scene.width}" height="${scene.height}" fill="${escapeXml(background ?? theme.slots.canvas)}" />`,
    );
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const inner = layer.primitives
      .map((prim) => renderPrimitiveSvg(prim, viewport, theme.slots.ink))
      .join('');
    parts.push(`<g data-layer="${escapeXml(layer.id)}">${inner}</g>`);
  }

  parts.push('</svg>');
  return parts.join('');

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderSvg', 'Rendering failed.', { cause });
  }
}

export class SvgDriver {
  public readonly kind = 'svg-driver' as const;
  private readonly defaultOptions: SvgRenderOptions;

  constructor(defaultOptions: SvgRenderOptions = {}) {
    assertRenderOptions(defaultOptions, 'svg', 'SvgDriver');
    this.defaultOptions = { ...defaultOptions };
    Object.freeze(this);
  }

  public renderToString(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
    assertSceneIR(scene, 'SvgDriver.renderToString');
    assertRenderOptions(options, 'svg', 'SvgDriver.renderToString');
    return renderSvg(scene, { ...this.defaultOptions, ...options });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderToString', 'Rendering failed.', { cause });
  }
}
}
