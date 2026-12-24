export type { SvgRenderOptions, RenderOptions } from '../../types/index.js';
import { FastAppliedChemistryError as RenderError } from '../../errors/index.js';
import { assertSceneIR, assertRenderOptions } from '../../internal/scene-ir.js';
import { FastAppliedChemistryError } from '../../errors/index.js';
import { resolveTheme } from '../../themes/index.js';
import { isCanonicalSceneIR } from '../../internal/scene-ir.js';
import type { Point2D, SceneIR, ScenePrimitive, SvgRenderOptions } from '../../types/index.js';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function arrowHeadPoints(
  from: Point2D,
  to: Point2D,
  headSize: number,
  doubleBarbed = true
): string {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const spread = Math.PI / 6.5;
  const x1 = to[0] - headSize * Math.cos(angle - spread);
  const y1 = to[1] - headSize * Math.sin(angle - spread);
  const x2 = to[0] - headSize * Math.cos(angle + spread);
  const y2 = to[1] - headSize * Math.sin(angle + spread);
  if (!doubleBarbed) {
    return `${to[0].toFixed(2)},${to[1].toFixed(2)} ${x1.toFixed(2)},${y1.toFixed(2)}`;
  }
  return `${x1.toFixed(2)},${y1.toFixed(2)} ${to[0].toFixed(2)},${to[1].toFixed(2)} ${x2.toFixed(2)},${y2.toFixed(2)}`;
}

function styleAttrs(p: ScenePrimitive, defaultStroke: string, defaultFill: string): string {
  const attrs: string[] = [];
  const stroke = p.stroke ?? defaultStroke;
  const fill = p.fill ?? defaultFill;
  attrs.push(`stroke="${escapeXml(stroke)}"`);
  attrs.push(`fill="${escapeXml(fill)}"`);
  if (p.strokeWidth !== undefined) attrs.push(`stroke-width="${p.strokeWidth}"`);
  if (p.strokeDasharray) attrs.push(`stroke-dasharray="${escapeXml(p.strokeDasharray)}"`);
  if (p.opacity !== undefined) attrs.push(`opacity="${p.opacity}"`);
  return attrs.join(' ');
}

function renderPrimitive(p: ScenePrimitive, defaultInk: string): string {
  const idAttr = `data-id="${escapeXml(p.id)}"`;
  switch (p.kind) {
    case 'line':
      return `<line ${idAttr} x1="${p.from[0]}" y1="${p.from[1]}" x2="${p.to[0]}" y2="${p.to[1]}" stroke-linecap="round" ${styleAttrs(p, defaultInk, 'none')} />`;

    case 'polyline': {
      const pts = p.points.map((pt) => `${pt[0]},${pt[1]}`).join(' ');
      const tag = p.closed ? 'polygon' : 'polyline';
      return `<${tag} ${idAttr} points="${pts}" stroke-linejoin="round" stroke-linecap="round" ${styleAttrs(p, defaultInk, 'none')} />`;
    }

    case 'polygon': {
      const pts = p.points.map((pt) => `${pt[0]},${pt[1]}`).join(' ');
      return `<polygon ${idAttr} points="${pts}" stroke-linejoin="round" ${styleAttrs(p, defaultInk, 'none')} />`;
    }

    case 'rect': {
      const rx = p.cornerRadius ? ` rx="${p.cornerRadius}" ry="${p.cornerRadius}"` : '';
      return `<rect ${idAttr} x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}"${rx} ${styleAttrs(p, 'none', 'none')} />`;
    }

    case 'circle':
      return `<circle ${idAttr} cx="${p.center[0]}" cy="${p.center[1]}" r="${p.radius}" ${styleAttrs(p, defaultInk, 'none')} />`;

    case 'ellipse':
      return `<ellipse ${idAttr} cx="${p.center[0]}" cy="${p.center[1]}" rx="${p.rx}" ry="${p.ry}" ${styleAttrs(p, defaultInk, 'none')} />`;

    case 'arrow': {
      const stroke = p.stroke ?? defaultInk;
      const head = arrowHeadPoints(p.from, p.to, p.headSize ?? 8, true);
      return `<g ${idAttr}><line x1="${p.from[0]}" y1="${p.from[1]}" x2="${p.to[0]}" y2="${p.to[1]}" stroke="${escapeXml(stroke)}" stroke-width="${p.strokeWidth ?? 1.8}" stroke-linecap="round" /><polyline points="${head}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${p.strokeWidth ?? 1.8}" stroke-linecap="round" stroke-linejoin="round" /></g>`;
    }

    case 'curved-arrow': {
      const stroke = p.stroke ?? defaultInk;
      const head = arrowHeadPoints(p.control, p.to, p.headSize ?? 8, p.doubleBarbed ?? true);
      const d = `M ${p.from[0]} ${p.from[1]} Q ${p.control[0]} ${p.control[1]} ${p.to[0]} ${p.to[1]}`;
      return `<g ${idAttr}><path d="${d}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${p.strokeWidth ?? 2}" stroke-linecap="round" /><polyline points="${head}" fill="none" stroke="${escapeXml(stroke)}" stroke-width="${p.strokeWidth ?? 2}" stroke-linecap="round" stroke-linejoin="round" /></g>`;
    }

    case 'text': {
      const fill = p.fill ?? defaultInk;
      const fontSize = p.fontSize ?? 12;
      const fontWeight = p.fontWeight ?? 400;
      const fontFamily = p.fontFamily ?? 'DM Sans, Plus Jakarta Sans, system-ui, sans-serif';
      const anchor = p.textAnchor ?? 'start';
      const latexAttr = p.latex ? ` data-latex="${escapeXml(p.latex)}"` : '';
      const transform =
        p.rotationDeg !== undefined
          ? ` transform="rotate(${p.rotationDeg} ${p.at[0]} ${p.at[1]})"`
          : '';
      return `<text ${idAttr}${latexAttr} x="${p.at[0]}" y="${p.at[1]}" fill="${escapeXml(fill)}" font-size="${fontSize}" font-weight="${fontWeight}" font-family="${escapeXml(fontFamily)}" text-anchor="${anchor}"${transform}>${escapeXml(p.text)}</text>`;
    }
  }
}

/**
 * Pure TypeScript SVG driver that renders any SceneIR into a clean, script-free
 * standalone SVG string with <g data-layer="..."> semantic layers.
 */
export function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string {
  try {
  assertSceneIR(scene, 'renderSvg');
  assertRenderOptions(options, 'svg', 'renderSvg');
  if (!isCanonicalSceneIR(scene)) {
    throw new FastAppliedChemistryError(
      'WRONG_KIND',
      'renderSvg',
      'Đối tượng truyền vào renderSvg phải là SceneIR hợp lệ.'
    );
  }
  const theme = resolveTheme(options?.themeId ?? scene.themeId);
  const scale = options?.scale ?? 1;
  if (!Number.isFinite(scale) || scale <= 0) throw new FastAppliedChemistryError('INVALID_OPTION', 'renderSvg', 'scale must be positive and finite.');
  const includeBg = options?.background === undefined ? theme.showBackground : options.background !== null;
  const background = options?.background === undefined ? theme.slots.canvas : options.background;
  const title = options?.title === undefined ? scene.title : options.title;

  const parts: string[] = [];
  const sizeAttrs = `width="${scene.width * scale}" height="${scene.height * scale}"`;

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" ${sizeAttrs} data-package="fastappliedchemistry" data-theme="${escapeXml(scene.themeId)}">`
  );
  if (title) {
    parts.push(`  <title>${escapeXml(title)}</title>`);
  }
  if (options?.description) parts.push(`  <desc>${escapeXml(options.description)}</desc>`);
  if (includeBg) {
    parts.push(
      `  <rect data-role="background" x="0" y="0" width="${scene.width}" height="${scene.height}" fill="${escapeXml(background ?? theme.slots.canvas)}" />`
    );
  }

  for (const layer of scene.layers) {
    if (layer.visible === false) continue;
    const labelAttr = layer.label ? ` data-label="${escapeXml(layer.label)}"` : '';
    parts.push(`  <g data-layer="${escapeXml(layer.id)}"${labelAttr}>`);
    for (const p of layer.primitives) {
      parts.push(`    ${renderPrimitive(p, theme.slots.ink)}`);
    }
    parts.push(`  </g>`);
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

  renderToString(scene: SceneIR, options?: SvgRenderOptions): string {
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
