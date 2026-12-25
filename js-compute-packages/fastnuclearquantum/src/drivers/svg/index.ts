export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastNuclearQuantumError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
import { toViewportPoint } from '../../ir/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR, toInternalViewport } from '../../internal/scene-ir.js';
import type { SceneIR, ScenePrimitive, SvgRenderOptions, ThemeSpec, Viewport } from '../../types/index.js';

function escapeXml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmt(n: number): string {
  return Number.isFinite(n) ? Number(n.toFixed(2)).toString() : '0';
}

function renderArrowHead(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  size: number,
  color: string,
): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 7;
  const ax = x2 - size * Math.cos(angle - spread);
  const ay = y2 - size * Math.sin(angle - spread);
  const bx = x2 - size * Math.cos(angle + spread);
  const by = y2 - size * Math.sin(angle + spread);
  return `<polygon points="${fmt(x2)},${fmt(y2)} ${fmt(ax)},${fmt(ay)} ${fmt(bx)},${fmt(by)}" fill="${escapeXml(color)}" />`;
}

function renderPrimitive(prim: ScenePrimitive, viewport: Viewport, theme: ThemeSpec): string {
  const stroke = prim.stroke ?? 'none';
  const fill = prim.fill ?? 'none';
  const sw = prim.strokeWidth ?? 1.5;
  const opacityAttr = prim.opacity !== undefined ? ` opacity="${fmt(prim.opacity)}"` : '';
  const dashAttr = prim.dash && prim.dash.length > 0 ? ` stroke-dasharray="${prim.dash.join(' ')}"` : '';
  const idAttr = ` data-id="${escapeXml(prim.id)}"`;

  switch (prim.kind) {
    case 'line': {
      const [x1, y1] = toViewportPoint(prim.from, viewport);
      const [x2, y2] = toViewportPoint(prim.to, viewport);
      return `<line${idAttr} x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}" stroke-linecap="round"${dashAttr}${opacityAttr} />`;
    }
    case 'arrow': {
      const [x1, y1] = toViewportPoint(prim.from, viewport);
      const [x2, y2] = toViewportPoint(prim.to, viewport);
      const head = prim.headSize ?? 7;
      const color = prim.stroke ?? theme.slots.ink;
      const line = `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${escapeXml(color)}" stroke-width="${fmt(sw)}" stroke-linecap="round"${dashAttr} />`;
      const endHead = renderArrowHead(x1, y1, x2, y2, head, color);
      const startHead = prim.bidirectional ? renderArrowHead(x2, y2, x1, y1, head, color) : '';
      return `<g${idAttr}${opacityAttr}>${line}${endHead}${startHead}</g>`;
    }
    case 'polyline': {
      if (prim.points.length === 0) return '';
      const pts = prim.points
        .map((pt) => {
          const [sx, sy] = toViewportPoint(pt, viewport);
          return `${fmt(sx)},${fmt(sy)}`;
        })
        .join(' ');
      const tag = prim.closed ? 'polygon' : 'polyline';
      return `<${tag}${idAttr} points="${pts}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}" stroke-linejoin="round" stroke-linecap="round"${dashAttr}${opacityAttr} />`;
    }
    case 'polygon': {
      if (prim.points.length === 0) return '';
      const pts = prim.points
        .map((pt) => {
          const [sx, sy] = toViewportPoint(pt, viewport);
          return `${fmt(sx)},${fmt(sy)}`;
        })
        .join(' ');
      return `<polygon${idAttr} points="${pts}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}" stroke-linejoin="round"${dashAttr}${opacityAttr} />`;
    }
    case 'circle': {
      const [cx, cy] = toViewportPoint(prim.center, viewport);
      return `<circle${idAttr} cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(prim.radiusPx)}" fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}"${dashAttr}${opacityAttr} />`;
    }
    case 'arc': {
      const [cx, cy] = toViewportPoint(prim.center, viewport);
      const r = prim.radiusPx;
      const x1 = cx + r * Math.cos(prim.startAngleRad);
      const y1 = cy + r * Math.sin(prim.startAngleRad);
      const x2 = cx + r * Math.cos(prim.endAngleRad);
      const y2 = cy + r * Math.sin(prim.endAngleRad);
      const largeArc = Math.abs(prim.endAngleRad - prim.startAngleRad) > Math.PI ? 1 : 0;
      const sweep = prim.endAngleRad >= prim.startAngleRad ? 1 : 0;
      return `<path${idAttr} d="M ${fmt(x1)} ${fmt(y1)} A ${fmt(r)} ${fmt(r)} 0 ${largeArc} ${sweep} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}" stroke-linecap="round"${dashAttr}${opacityAttr} />`;
    }
    case 'rect': {
      const isScreen = prim.coordinateSpace === 'screen';
      const [x, y] = isScreen ? [prim.x, prim.y] : toViewportPoint([prim.x, prim.y], viewport);
      const rxAttr = prim.rx ? ` rx="${fmt(prim.rx)}"` : '';
      return `<rect${idAttr} x="${fmt(x)}" y="${fmt(y)}" width="${fmt(prim.width)}" height="${fmt(prim.height)}"${rxAttr} fill="${escapeXml(fill)}" stroke="${escapeXml(stroke)}" stroke-width="${fmt(sw)}"${dashAttr}${opacityAttr} />`;
    }
    case 'text': {
      const [tx, ty] =
        prim.coordinateSpace === 'screen' ? prim.at : toViewportPoint(prim.at, viewport);
      const anchor = prim.align ?? 'start';
      const size = prim.fontSize ?? 11;
      const weight =
        prim.fontWeight === 'bold'
          ? '700'
          : prim.fontWeight === 'semibold'
            ? '600'
            : prim.fontWeight === 'medium'
              ? '500'
              : '400';
      const color = prim.fill ?? theme.slots.ink;
      return `<text${idAttr} x="${fmt(tx)}" y="${fmt(ty)}" fill="${escapeXml(color)}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${fmt(size)}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="central"${opacityAttr}${prim.rotationDeg ? ` transform="rotate(${fmt(prim.rotationDeg)} ${fmt(tx)} ${fmt(ty)})"` : ''}>${escapeXml(prim.text)}</text>`;
    }
  }
}

export function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) throw new Error('Expected a canonical fastnuclearquantum SceneIR v1 envelope.');
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new Error('scale must be positive and finite.');
  const includeBackground = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const title = options?.title === undefined ? scene.title : options.title;
  const viewport = toInternalViewport(scene);

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(scene.width)} ${fmt(scene.height)}" width="${fmt(scene.width * scale)}" height="${fmt(scene.height * scale)}" role="img" aria-label="${escapeXml(title ?? 'FastNuclearQuantum diagram')}">`,
  );

  if (title) parts.push(`  <title>${escapeXml(title)}</title>`);
  if (options?.description) {
    parts.push(`  <desc>${escapeXml(options.description)}</desc>`);
  }

  if (includeBackground) {
    parts.push(
      `  <rect width="${fmt(scene.width)}" height="${fmt(scene.height)}" fill="${escapeXml(background ?? theme.slots.canvas)}" />`,
    );
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const labelAttr = layer.label ? ` data-label="${escapeXml(layer.label)}"` : '';
    const stepAttr = layer.step !== undefined ? ` data-step="${layer.step}"` : '';
    parts.push(`  <g data-layer="${escapeXml(layer.id)}"${labelAttr}${stepAttr}>`);
    for (const prim of layer.primitives) {
      const rendered = renderPrimitive(prim, viewport, theme);
      if (rendered) {
        parts.push(`    ${rendered}`);
      }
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
  readonly kind = 'svg-driver' as const;
  private readonly defaultOptions: SvgRenderOptions | undefined;

  constructor(options?: SvgRenderOptions) {
    assertRenderOptions(options, 'svg', 'SvgDriver');
    this.defaultOptions = options;
  }

  renderToString(scene: SceneIR, overrides?: SvgRenderOptions): string {
  try {
    assertSceneIR(scene, 'SvgDriver.renderToString');
    assertRenderOptions(overrides, 'svg', 'SvgDriver.renderToString');
    return renderSvg(scene, { ...this.defaultOptions, ...overrides });
  
  } catch (cause) {
    if (cause instanceof RenderError) throw cause;
    throw new RenderError('RENDER_FAILED', 'renderToString', 'Rendering failed.', { cause });
  }
}
}
