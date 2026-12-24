export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastElectromagneticsError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
import { FastElectromagneticsError } from '../../errors/index.js';
import { toViewportPoint } from '../../ir/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import { resolveTheme } from '../../themes/index.js';
import type {
  SvgRenderOptions,
  SceneIR,
  ScenePrimitive,
  SymbolPrimitive,
  ThemeSpec,
  Vector2D,
} from '../../types/index.js';

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmt(n: number, dp: number): string {
  if (!Number.isFinite(n)) return '0';
  return Number(n.toFixed(dp)).toString();
}

function resolveColor(prim: ScenePrimitive, theme: ThemeSpec, fallback: string): string {
  if (prim.stroke) return prim.stroke;
  if (prim.role) return theme.slots[prim.role];
  return fallback;
}

function resolveScreen(pt: Vector2D, space: 'world' | 'screen' | undefined, scene: SceneIR): Vector2D {
  return space === 'screen' ? pt : toViewportPoint(pt, toInternalViewport(scene));
}

function renderSymbolSvg(prim: SymbolPrimitive, scene: SceneIR, theme: ThemeSpec, dp: number): string {
  const [x, y] = resolveScreen(prim.at, prim.coordinateSpace, scene);
  const s = prim.size;
  const stroke = prim.stroke ?? theme.slots.ink;
  const fill = prim.fill ?? theme.slots.canvas;
  const sw = prim.width ?? 1.8;
  const op = prim.opacity !== undefined ? ` opacity="${fmt(prim.opacity, 2)}"` : '';
  const deg = prim.angleRad !== undefined ? (prim.angleRad * 180) / Math.PI : 0;
  const transform = deg !== 0 ? ` transform="rotate(${fmt(deg, 2)} ${fmt(x, dp)} ${fmt(y, dp)})"` : '';

  const parts: string[] = [`<g data-symbol="${prim.symbol}"${op}${transform}>`];

  switch (prim.symbol) {
    case 'b-into': {
      const d = s * 0.62;
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(s, dp)}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x - d, dp)}" y1="${fmt(y - d, dp)}" x2="${fmt(x + d, dp)}" y2="${fmt(y + d, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x + d, dp)}" y1="${fmt(y - d, dp)}" x2="${fmt(x - d, dp)}" y2="${fmt(y + d, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      break;
    }
    case 'b-out': {
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(s, dp)}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(Math.max(2, s * 0.28), dp)}" fill="${stroke}" />`);
      break;
    }
    case 'charge-plus': {
      const arm = s * 0.48;
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(s, dp)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x - arm, dp)}" y1="${fmt(y, dp)}" x2="${fmt(x + arm, dp)}" y2="${fmt(y, dp)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />`);
      parts.push(`<line x1="${fmt(x, dp)}" y1="${fmt(y - arm, dp)}" x2="${fmt(x, dp)}" y2="${fmt(y + arm, dp)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />`);
      break;
    }
    case 'charge-minus': {
      const arm = s * 0.48;
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(s, dp)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x - arm, dp)}" y1="${fmt(y, dp)}" x2="${fmt(x + arm, dp)}" y2="${fmt(y, dp)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" />`);
      break;
    }
    case 'resistor': {
      const w = s * 1.9;
      const h = s * 0.72;
      parts.push(`<rect x="${fmt(x - w / 2, dp)}" y="${fmt(y - h / 2, dp)}" width="${fmt(w, dp)}" height="${fmt(h, dp)}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`);
      break;
    }
    case 'capacitor': {
      const gap = s * 0.24;
      const h = s * 0.9;
      parts.push(`<rect x="${fmt(x - gap, dp)}" y="${fmt(y - h, dp)}" width="${fmt(gap * 2, dp)}" height="${fmt(h * 2, dp)}" fill="${theme.slots.canvas}" />`);
      parts.push(`<line x1="${fmt(x - gap, dp)}" y1="${fmt(y - h, dp)}" x2="${fmt(x - gap, dp)}" y2="${fmt(y + h, dp)}" stroke="${stroke}" stroke-width="${sw * 1.25}" />`);
      parts.push(`<line x1="${fmt(x + gap, dp)}" y1="${fmt(y - h, dp)}" x2="${fmt(x + gap, dp)}" y2="${fmt(y + h, dp)}" stroke="${stroke}" stroke-width="${sw * 1.25}" />`);
      break;
    }
    case 'inductor': {
      const coils = 4;
      const span = s * 2.1;
      const r = span / (coils * 2);
      const startX = x - span / 2;
      parts.push(`<rect x="${fmt(startX, dp)}" y="${fmt(y - r - 2, dp)}" width="${fmt(span, dp)}" height="${fmt(r * 2 + 4, dp)}" fill="${theme.slots.canvas}" />`);
      let d = `M ${fmt(startX, dp)} ${fmt(y, dp)}`;
      for (let i = 0; i < coils; i += 1) {
        const nx = startX + (i + 1) * 2 * r;
        d += ` A ${fmt(r, dp)} ${fmt(r, dp)} 0 0 1 ${fmt(nx, dp)} ${fmt(y, dp)}`;
      }
      parts.push(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`);
      break;
    }
    case 'dc-source': {
      const gap = s * 0.28;
      parts.push(`<rect x="${fmt(x - gap - 2, dp)}" y="${fmt(y - s, dp)}" width="${fmt(gap * 2 + 4, dp)}" height="${fmt(s * 2, dp)}" fill="${theme.slots.canvas}" />`);
      parts.push(`<line x1="${fmt(x - gap, dp)}" y1="${fmt(y - s * 0.9, dp)}" x2="${fmt(x - gap, dp)}" y2="${fmt(y + s * 0.9, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x + gap, dp)}" y1="${fmt(y - s * 0.45, dp)}" x2="${fmt(x + gap, dp)}" y2="${fmt(y + s * 0.45, dp)}" stroke="${stroke}" stroke-width="${sw * 1.6}" />`);
      break;
    }
    case 'ac-source': {
      parts.push(`<circle cx="${fmt(x, dp)}" cy="${fmt(y, dp)}" r="${fmt(s, dp)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`);
      const w = s * 0.52;
      const h = s * 0.42;
      const d = `M ${fmt(x - w, dp)} ${fmt(y, dp)} Q ${fmt(x - w / 2, dp)} ${fmt(y - h, dp)} ${fmt(x, dp)} ${fmt(y, dp)} T ${fmt(x + w, dp)} ${fmt(y, dp)}`;
      parts.push(`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`);
      break;
    }
    case 'ground': {
      parts.push(`<line x1="${fmt(x - s * 0.7, dp)}" y1="${fmt(y, dp)}" x2="${fmt(x + s * 0.7, dp)}" y2="${fmt(y, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x - s * 0.45, dp)}" y1="${fmt(y + 5, dp)}" x2="${fmt(x + s * 0.45, dp)}" y2="${fmt(y + 5, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      parts.push(`<line x1="${fmt(x - s * 0.2, dp)}" y1="${fmt(y + 10, dp)}" x2="${fmt(x + s * 0.2, dp)}" y2="${fmt(y + 10, dp)}" stroke="${stroke}" stroke-width="${sw}" />`);
      break;
    }
  }

  parts.push('</g>');
  return parts.join('');
}

function renderPrimitiveSvg(prim: ScenePrimitive, scene: SceneIR, theme: ThemeSpec, dp: number, fontFamily: string): string {
  const op = prim.opacity !== undefined ? ` opacity="${fmt(prim.opacity, 2)}"` : '';
  const dash = prim.dash && prim.dash.length > 0 ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';

  switch (prim.kind) {
    case 'line': {
      const a = resolveScreen(prim.from, prim.coordinateSpace, scene);
      const b = resolveScreen(prim.to, prim.coordinateSpace, scene);
      const stroke = resolveColor(prim, theme, theme.slots.ink);
      return `<line id="${escapeXml(prim.id)}" x1="${fmt(a[0], dp)}" y1="${fmt(a[1], dp)}" x2="${fmt(b[0], dp)}" y2="${fmt(b[1], dp)}" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 1.5, dp)}"${dash}${op} stroke-linecap="round" />`;
    }
    case 'arrow': {
      const a = resolveScreen(prim.from, prim.coordinateSpace, scene);
      const b = resolveScreen(prim.to, prim.coordinateSpace, scene);
      const stroke = resolveColor(prim, theme, theme.slots.primary);
      const head = prim.headSize ?? 7;
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const h1x = b[0] - head * Math.cos(angle - Math.PI / 6);
      const h1y = b[1] - head * Math.sin(angle - Math.PI / 6);
      const h2x = b[0] - head * Math.cos(angle + Math.PI / 6);
      const h2y = b[1] - head * Math.sin(angle + Math.PI / 6);
      const shaftEndX = b[0] - head * 0.65 * Math.cos(angle);
      const shaftEndY = b[1] - head * 0.65 * Math.sin(angle);
      return `<g id="${escapeXml(prim.id)}"${op}><line x1="${fmt(a[0], dp)}" y1="${fmt(a[1], dp)}" x2="${fmt(shaftEndX, dp)}" y2="${fmt(shaftEndY, dp)}" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 1.8, dp)}"${dash} stroke-linecap="round" /><polygon points="${fmt(b[0], dp)},${fmt(b[1], dp)} ${fmt(h1x, dp)},${fmt(h1y, dp)} ${fmt(h2x, dp)},${fmt(h2y, dp)}" fill="${stroke}" /></g>`;
    }
    case 'polyline': {
      const pts = prim.points.map((pt) => {
        const s = resolveScreen(pt, prim.coordinateSpace, scene);
        return `${fmt(s[0], dp)},${fmt(s[1], dp)}`;
      });
      const stroke = resolveColor(prim, theme, theme.slots.primary);
      const tag = prim.closed ? 'polygon' : 'polyline';
      return `<${tag} id="${escapeXml(prim.id)}" points="${pts.join(' ')}" fill="${prim.fill ?? 'none'}" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 2, dp)}"${dash}${op} stroke-linejoin="round" stroke-linecap="round" />`;
    }
    case 'polygon': {
      const pts = prim.points.map((pt) => {
        const s = resolveScreen(pt, prim.coordinateSpace, scene);
        return `${fmt(s[0], dp)},${fmt(s[1], dp)}`;
      });
      const stroke = resolveColor(prim, theme, theme.slots.primary);
      return `<polygon id="${escapeXml(prim.id)}" points="${pts.join(' ')}" fill="${prim.fill ?? 'none'}" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 1.5, dp)}"${dash}${op} />`;
    }
    case 'circle': {
      const c = resolveScreen(prim.center, prim.coordinateSpace, scene);
      const rPx = prim.radiusSpace === 'screen'
        ? prim.radius
        : Math.abs(toViewportPoint([prim.center[0] + prim.radius, prim.center[1]], toInternalViewport(scene))[0] - c[0]);
      const stroke = prim.stroke ?? 'none';
      const fill = prim.fill ?? 'none';
      return `<circle id="${escapeXml(prim.id)}" cx="${fmt(c[0], dp)}" cy="${fmt(c[1], dp)}" r="${fmt(rPx, dp)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 1.5, dp)}"${dash}${op} />`;
    }
    case 'arc': {
      const c = resolveScreen(prim.center, prim.coordinateSpace, scene);
      const rPx = prim.radiusSpace === 'screen'
        ? prim.radius
        : Math.abs(toViewportPoint([prim.center[0] + prim.radius, prim.center[1]], toInternalViewport(scene))[0] - c[0]);
      // Convert standard math angles (CCW from +x) to SVG screen coordinates (y flipped)
      const x1 = c[0] + rPx * Math.cos(prim.startAngle);
      const y1 = c[1] - rPx * Math.sin(prim.startAngle);
      const x2 = c[0] + rPx * Math.cos(prim.endAngle);
      const y2 = c[1] - rPx * Math.sin(prim.endAngle);
      const delta = prim.endAngle - prim.startAngle;
      const largeArc = Math.abs(delta) > Math.PI ? 1 : 0;
      const sweep = delta >= 0 ? 0 : 1;
      const stroke = resolveColor(prim, theme, theme.slots.secondary);
      return `<path id="${escapeXml(prim.id)}" d="M ${fmt(x1, dp)} ${fmt(y1, dp)} A ${fmt(rPx, dp)} ${fmt(rPx, dp)} 0 ${largeArc} ${sweep} ${fmt(x2, dp)} ${fmt(y2, dp)}" fill="none" stroke="${stroke}" stroke-width="${fmt(prim.width ?? 1.8, dp)}"${dash}${op} />`;
    }
    case 'rect': {
      const p = resolveScreen(prim.at, prim.coordinateSpace, scene);
      const rxAttr = prim.rx !== undefined ? ` rx="${fmt(prim.rx, dp)}"` : '';
      return `<rect id="${escapeXml(prim.id)}" x="${fmt(p[0], dp)}" y="${fmt(p[1], dp)}" width="${fmt(prim.rectWidth, dp)}" height="${fmt(prim.rectHeight, dp)}"${rxAttr} fill="${prim.fill ?? 'none'}" stroke="${prim.stroke ?? 'none'}" stroke-width="${fmt(prim.width ?? 1, dp)}"${dash}${op} />`;
    }
    case 'text': {
      const p = resolveScreen(prim.at, prim.coordinateSpace, scene);
      const fill = prim.fill ?? theme.slots.ink;
      const anchor = prim.align ?? 'start';
      const weight = prim.fontWeight === 'bold' ? '700' : prim.fontWeight === 'semibold' ? '600' : prim.fontWeight === 'medium' ? '500' : '400';
      const latexAttr = prim.latex ? ` data-latex="${escapeXml(prim.latex)}"` : '';
      return `<text id="${escapeXml(prim.id)}" x="${fmt(p[0], dp)}" y="${fmt(p[1], dp)}" fill="${fill}" font-family="${escapeXml(fontFamily)}" font-size="${fmt(prim.fontSize ?? 11.5, dp)}" font-weight="${weight}" text-anchor="${anchor}"${latexAttr}${op}>${escapeXml(prim.text)}</text>`;
    }
    case 'symbol': {
      return renderSymbolSvg(prim, scene, theme, dp);
    }
  }
}

export function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastElectromagneticsError('INVALID_INPUT', 'renderSvg', 'Expected a valid fastelectromagnetics SceneIR v1 envelope.');
  }
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const dp = 2;
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastElectromagneticsError('INVALID_OPTION', 'renderSvg', 'Scale must be finite and greater than zero.');
  const includeBg = options?.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const fontFamily = "'Plus Jakarta Sans', 'IBM Plex Mono', sans-serif";
  const viewport = toInternalViewport(scene);
  const width = scene.width * scale;
  const height = scene.height * scale;

  const chunks: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(scene.width, dp)} ${fmt(scene.height, dp)}" width="${fmt(width, dp)}" height="${fmt(height, dp)}" data-theme="${theme.id}" data-package="fastelectromagnetics">`,
  ];

  const title = options?.title === null ? null : (options?.title ?? scene.title);
  if (title) chunks.push(`<title>${escapeXml(title)}</title>`);
  if (options?.description) {
    chunks.push(`<desc>${escapeXml(options.description)}</desc>`);
  }
  if (includeBg) {
    if (background !== null) chunks.push(`<rect x="0" y="0" width="${fmt(scene.width, dp)}" height="${fmt(scene.height, dp)}" fill="${background}" />`);
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const labelAttr = layer.label ? ` data-label="${escapeXml(layer.label)}"` : '';
    chunks.push(`<g data-layer="${escapeXml(layer.id)}"${labelAttr}>`);
    for (const prim of layer.primitives) {
      chunks.push(renderPrimitiveSvg(prim, scene, theme, dp, fontFamily));
    }
    chunks.push('</g>');
  }

  chunks.push('</svg>');
  return chunks.join('\n');

  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderSvg', 'Rendering failed.', { cause });
  }
}

export class SvgDriver {
  public readonly name = 'svg' as const;
  private readonly defaultOptions: SvgRenderOptions | undefined;

  public constructor(options?: SvgRenderOptions) {
    assertRenderOptions(options, 'svg', 'SvgDriver');
    this.defaultOptions = options;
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
