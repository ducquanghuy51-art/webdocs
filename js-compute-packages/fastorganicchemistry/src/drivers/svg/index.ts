export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastOrganicChemistryError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
import { FastOrganicChemistryError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type { InternalViewport, SceneIR, ScenePrimitive, SvgRenderOptions } from '../../types/index.js';

function escapeXml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmt(n: number, decimals: number): string {
  return Number(n.toFixed(decimals)).toString();
}

function renderPrimitiveSvg(
  prim: ScenePrimitive,
  viewport: InternalViewport,
  decimals: number,
  fallbackInk: string,
): string {
  const vp = viewport;
  switch (prim.type) {
    case 'line': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
      const op = prim.opacity !== undefined ? ` opacity="${prim.opacity}"` : '';
      return `<line data-id="${escapeXml(prim.id)}" x1="${fmt(x1, decimals)}" y1="${fmt(y1, decimals)}" x2="${fmt(x2, decimals)}" y2="${fmt(y2, decimals)}" stroke="${escapeXml(prim.stroke ?? fallbackInk)}" stroke-width="${prim.width ?? 1.8}" stroke-linecap="round"${dash}${op} />`;
    }
    case 'polyline': {
      const pts = prim.points
        .map((p) => {
          const [px, py] = toViewportPoint(p, vp);
          return `${fmt(px, decimals)},${fmt(py, decimals)}`;
        })
        .join(' ');
      const tag = prim.closed ? 'polygon' : 'polyline';
      const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
      const op = prim.opacity !== undefined ? ` opacity="${prim.opacity}"` : '';
      return `<${tag} data-id="${escapeXml(prim.id)}" points="${pts}" fill="${escapeXml(prim.fill ?? 'none')}" stroke="${escapeXml(prim.stroke ?? fallbackInk)}" stroke-width="${prim.width ?? 2}" stroke-linejoin="round" stroke-linecap="round"${dash}${op} />`;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(prim.center, vp);
      const dash = prim.dash ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
      const op = prim.opacity !== undefined ? ` opacity="${prim.opacity}"` : '';
      return `<circle data-id="${escapeXml(prim.id)}" cx="${fmt(cx, decimals)}" cy="${fmt(cy, decimals)}" r="${fmt(prim.radius, decimals)}" fill="${escapeXml(prim.fill ?? 'none')}" stroke="${escapeXml(prim.stroke ?? fallbackInk)}" stroke-width="${prim.width ?? 1.5}"${dash}${op} />`;
    }
    case 'rect': {
      const [x1, y1] = toViewportPoint([prim.at[0], prim.at[1] + prim.height], vp);
      const [x2, y2] = toViewportPoint([prim.at[0] + prim.width, prim.at[1]], vp);
      const rx = prim.rx ?? 0;
      const op = prim.opacity !== undefined ? ` opacity="${prim.opacity}"` : '';
      return `<rect data-id="${escapeXml(prim.id)}" x="${fmt(Math.min(x1, x2), decimals)}" y="${fmt(Math.min(y1, y2), decimals)}" width="${fmt(Math.abs(x2 - x1), decimals)}" height="${fmt(Math.abs(y2 - y1), decimals)}" rx="${rx}" fill="${escapeXml(prim.fill ?? 'none')}" stroke="${escapeXml(prim.stroke ?? fallbackInk)}" stroke-width="${prim.strokeWidth ?? 1.5}"${op} />`;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(prim.from, vp);
      const [x2, y2] = toViewportPoint(prim.to, vp);
      const stroke = prim.stroke ?? fallbackInk;
      const w = prim.width ?? 2;
      const head = prim.headSize ?? 7;
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const ax1 = x2 - head * Math.cos(angle - Math.PI / 6);
      const ay1 = y2 - head * Math.sin(angle - Math.PI / 6);
      const ax2 = x2 - head * Math.cos(angle + Math.PI / 6);
      const ay2 = y2 - head * Math.sin(angle + Math.PI / 6);

      const shaft = prim.curved
        ? `<path d="M ${fmt(x1, decimals)} ${fmt(y1, decimals)} Q ${fmt((x1 + x2) / 2, decimals)} ${fmt((y1 + y2) / 2 - (prim.curveOffset ?? 22), decimals)} ${fmt(x2, decimals)} ${fmt(y2, decimals)}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${w}" stroke-linecap="round" />`
        : `<line x1="${fmt(x1, decimals)}" y1="${fmt(y1, decimals)}" x2="${fmt(x2, decimals)}" y2="${fmt(y2, decimals)}" stroke="${escapeXml(stroke)}" stroke-width="${w}" stroke-linecap="round" />`;
      const headPoly = `<polygon points="${fmt(x2, decimals)},${fmt(y2, decimals)} ${fmt(ax1, decimals)},${fmt(ay1, decimals)} ${fmt(ax2, decimals)},${fmt(ay2, decimals)}" fill="${escapeXml(stroke)}" />`;
      return `<g data-id="${escapeXml(prim.id)}">${shaft}${headPoly}</g>`;
    }
    case 'text': {
      const [tx, ty] = toViewportPoint(prim.at, vp);
      const anchor = prim.align ?? 'start';
      const baseline =
        prim.baseline === 'middle'
          ? 'central'
          : prim.baseline === 'hanging'
            ? 'hanging'
            : 'alphabetic';
      const weight =
        prim.fontWeight === 'bold' ? '700' : prim.fontWeight === 'medium' ? '600' : '400';
      return `<text data-id="${escapeXml(prim.id)}" x="${fmt(tx, decimals)}" y="${fmt(ty, decimals)}" fill="${escapeXml(prim.fill ?? fallbackInk)}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="${prim.fontSize ?? 12}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="${baseline}">${escapeXml(prim.text)}</text>`;
    }
  }
}

export function renderSvg(scene: SceneIR, options: SvgRenderOptions = {}): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastOrganicChemistryError(
      'WRONG_KIND',
      'renderSvg',
      'Expected a valid SceneIR object.',
    );
  }
  const theme = resolveTheme(options.themeId ?? scene.themeId);
  const scale = options.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastOrganicChemistryError('INVALID_OPTION', 'renderSvg', 'scale must be positive and finite.');
  const decimals = 2;
  const includeBg = options.background === undefined ? theme.showBackground : options.background !== null;
  const background = options.background === undefined ? theme.slots.canvas : options.background;
  const titleText = options.title === undefined ? scene.title : options.title;
  const viewport = toInternalViewport(scene);

  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" width="${scene.width * scale}" height="${scene.height * scale}" role="img" aria-label="${escapeXml(titleText ?? 'Organic Chemistry Diagram')}">`,
  ];
  if (titleText) {
    parts.push(`<title>${escapeXml(titleText)}</title>`);
  }
  if (options.description) parts.push(`<desc>${escapeXml(options.description)}</desc>`);
  if (includeBg) {
    parts.push(
      `<rect width="${scene.width}" height="${scene.height}" fill="${escapeXml(background ?? theme.slots.canvas)}" />`,
    );
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const stepAttr = layer.step !== undefined ? ` data-step="${layer.step}"` : '';
    const inner = layer.primitives
      .map((p) => renderPrimitiveSvg(p, viewport, decimals, theme.slots.ink))
      .join('');
    parts.push(`<g data-layer="${escapeXml(layer.id)}"${stepAttr}>${inner}</g>`);
  }

  parts.push('</svg>');
  return parts.join('');

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderSvg', 'Rendering failed.', { cause });
  }
}

export class SvgDriver {
  private readonly defaults: SvgRenderOptions | undefined;
  public constructor(defaultOptions?: SvgRenderOptions) {
    assertRenderOptions(defaultOptions, 'svg', 'SvgDriver'); this.defaults = defaultOptions; }
  public renderToString(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
    assertSceneIR(scene, 'SvgDriver.renderToString');
    assertRenderOptions(options, 'svg', 'SvgDriver.renderToString'); return renderSvg(scene, { ...this.defaults, ...options }); 
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderToString', 'Rendering failed.', { cause });
  }
}
}
