export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastInorganicChemistryError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
import { FastInorganicChemistryError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type { SvgRenderOptions, SceneIR, ScenePrimitive, ThemeSpec, Viewport } from '../../types/index.js';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function fmt(n: number): string {
  return Number.isFinite(n) ? String(Math.round(n * 100) / 100) : '0';
}

function renderPrimitive(p: ScenePrimitive, vp: Viewport, theme: ThemeSpec): string {
  const stroke = p.stroke ?? theme.slots.ink;
  const strokeWidth = p.strokeWidth ?? 1.5;
  const opacityAttr = p.opacity !== undefined ? ` opacity="${fmt(p.opacity)}"` : '';
  const dashAttr = p.dash && p.dash.length > 0 ? ` stroke-dasharray="${p.dash.join(' ')}"` : '';

  switch (p.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      return `<line data-id="${escapeXml(p.id)}" x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}" stroke-linecap="round"${dashAttr}${opacityAttr} />`;
    }
    case 'polyline': {
      const pts = p.points
        .map((pt) => {
          const [x, y] = toViewportPoint(pt, vp);
          return `${fmt(x)},${fmt(y)}`;
        })
        .join(' ');
      const fill = p.fill ?? 'none';
      const tag = p.closed ? 'polygon' : 'polyline';
      return `<${tag} data-id="${escapeXml(p.id)}" points="${pts}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}" stroke-linejoin="round" stroke-linecap="round"${dashAttr}${opacityAttr} />`;
    }
    case 'polygon': {
      const pts = p.points
        .map((pt) => {
          const [x, y] = toViewportPoint(pt, vp);
          return `${fmt(x)},${fmt(y)}`;
        })
        .join(' ');
      const fill = p.fill ?? theme.slots.primary;
      return `<polygon data-id="${escapeXml(p.id)}" points="${pts}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}" stroke-linejoin="round"${dashAttr}${opacityAttr} />`;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      const fill = p.fill ?? theme.slots.primary;
      return `<circle data-id="${escapeXml(p.id)}" cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(p.radiusPx)}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}"${dashAttr}${opacityAttr} />`;
    }
    case 'ellipse': {
      const [cx, cy] = toViewportPoint(p.center, vp);
      const fill = p.fill ?? 'none';
      return `<ellipse data-id="${escapeXml(p.id)}" cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(p.rxPx)}" ry="${fmt(p.ryPx)}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}"${dashAttr}${opacityAttr} />`;
    }
    case 'rect': {
      const [x, y] = toViewportPoint(p.at, vp);
      const fill = p.fill ?? 'none';
      const rxAttr = p.rx !== undefined ? ` rx="${fmt(p.rx)}"` : '';
      return `<rect data-id="${escapeXml(p.id)}" x="${fmt(x)}" y="${fmt(y)}" width="${fmt(p.widthPx)}" height="${fmt(p.heightPx)}"${rxAttr} fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}"${dashAttr}${opacityAttr} />`;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(p.from, vp);
      const [x2, y2] = toViewportPoint(p.to, vp);
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const head = p.headSizePx ?? 8;
      const a1 = angle - Math.PI / 6;
      const a2 = angle + Math.PI / 6;
      const hx1 = x2 - head * Math.cos(a1);
      const hy1 = y2 - head * Math.sin(a1);
      const hx2 = x2 - head * Math.cos(a2);
      const hy2 = y2 - head * Math.sin(a2);
      return `<g data-id="${escapeXml(p.id)}"${opacityAttr}><line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}" stroke-linecap="round"${dashAttr} /><polygon points="${fmt(x2)},${fmt(y2)} ${fmt(hx1)},${fmt(hy1)} ${fmt(hx2)},${fmt(hy2)}" fill="${escapeXml(stroke)}" /></g>`;
    }
    case 'text': {
      const [x0, y0] = toViewportPoint(p.at, vp);
      const x = x0 + (p.dxPx ?? 0);
      const y = y0 + (p.dyPx ?? 0);
      const fill = p.fill ?? theme.slots.ink;
      const fontSize = p.fontSize ?? 12;
      const weight = p.fontWeight ?? 'normal';
      const anchor = p.align ?? 'start';
      const baseline = p.baseline ?? 'middle';
      const latexAttr = p.latex ? ` data-latex="${escapeXml(p.latex)}"` : '';
      return `<text data-id="${escapeXml(p.id)}"${latexAttr} x="${fmt(x)}" y="${fmt(y)}" fill="${escapeXml(fill)}" font-size="${fmt(fontSize)}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="Plus Jakarta Sans, system-ui, sans-serif"${opacityAttr}>${escapeXml(p.text)}</text>`;
    }
    case 'path': {
      const fill = p.fill ?? 'none';
      return `<path data-id="${escapeXml(p.id)}" d="${escapeXml(p.d)}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(strokeWidth)}"${dashAttr}${opacityAttr} />`;
    }
  }
}

export function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  const op = 'renderSvg';
  if (!isCanonicalSceneIR(scene)) {
    throw new FastInorganicChemistryError('INVALID_INPUT', op, 'Expected a canonical fastinorganicchemistry SceneIR v1 envelope.');
  }

  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastInorganicChemistryError('INVALID_OPTION', op, 'scale must be positive and finite.');
  const includeBg = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const viewport = toInternalViewport(scene);
  const title = options?.title === undefined ? scene.title : options.title;

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(scene.width)} ${fmt(scene.height)}" width="${fmt(scene.width * scale)}" height="${fmt(scene.height * scale)}" role="img" aria-label="${escapeXml(title ?? 'Inorganic Chemistry Diagram')}">`,
  );

  if (title) {
    parts.push(`  <title>${escapeXml(title)}</title>`);
  }
  if (options?.description) parts.push(`  <desc>${escapeXml(options.description)}</desc>`);

  if (includeBg) {
    parts.push(
      `  <rect x="0" y="0" width="${fmt(scene.width)}" height="${fmt(scene.height)}" fill="${escapeXml(background ?? theme.slots.canvas)}" />`,
    );
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const labelAttr = layer.label ? ` data-label="${escapeXml(layer.label)}"` : '';
    parts.push(`  <g data-layer="${escapeXml(layer.id)}"${labelAttr}>`);
    for (const prim of layer.primitives) {
      parts.push(`    ${renderPrimitive(prim, viewport, theme)}`);
    }
    parts.push('  </g>');
  }

  parts.push('</svg>');
  return parts.join('\n');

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
