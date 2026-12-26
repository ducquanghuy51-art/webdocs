/**
 * Đo tương phản chữ trên HTML do React xuất: trộn đúng độ trong suốt, `opacity` và nền đang nằm dưới chữ.
 * Chữ trong SVG (kể cả HTML trong `foreignObject`) được so với hình (rect, circle, ellipse, polygon, path khép kín) vẽ trước và chứa điểm đặt chữ.
 */
import { parseFragment } from 'parse5';
import { contrastRatio } from 'fastcalc/themes';

type Rgba = readonly [number, number, number, number];
type Node = {
  nodeName: string;
  value?: string;
  attrs?: { name: string; value: string }[];
  childNodes?: Node[];
};

export interface TextContrast {
  readonly text: string;
  readonly ink: string;
  readonly back: string;
  readonly ratio: number;
  readonly isMath: boolean;
}

interface Shape {
  readonly contains: (x: number, y: number) => boolean;
  readonly fill: Rgba;
}

interface Context {
  readonly vars: Readonly<Record<string, string>>;
  readonly ink: Rgba;
  readonly fill: string | null;
  /** Các nền có thể nằm dưới chữ; dải màu chuyển cho nhiều hơn một nền. */
  readonly backs: readonly Rgba[];
  /** Nhóm có `opacity`: nền phía sau nhóm và độ đục của nhóm. */
  readonly groups: readonly { readonly behind: Rgba; readonly opacity: number }[];
  readonly shapes: Shape[] | null;
  readonly dx: number;
  readonly dy: number;
  readonly isMath: boolean;
}

const COLOR_PATTERN = /#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\([^)]*\)|\btransparent\b/gi;

function parseColor(raw: string): Rgba | null {
  const value = raw.trim();
  if (value === 'transparent') return [0, 0, 0, 0];
  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return [...[1, 2, 3].map((i) => parseInt(value[i] + value[i], 16)), 1] as unknown as Rgba;
  }
  if (/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
    const channels = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
    return [...channels, value.length === 9 ? parseInt(value.slice(7), 16) / 255 : 1] as unknown as Rgba;
  }
  const match = /^rgba?\(([^)]*)\)$/i.exec(value);
  if (!match) return null;
  const parts = match[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

const over = (top: Rgba, under: Rgba): Rgba => {
  const mix = (i: number) => top[i] * top[3] + under[i] * (1 - top[3]);
  return [mix(0), mix(1), mix(2), 1];
};

const toHex = (color: Rgba) =>
  `#${color.slice(0, 3).map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;

function parseStyle(source: string): Record<string, string> {
  const style: Record<string, string> = {};
  for (const part of source.split(/;(?![^(]*\))/)) {
    const at = part.indexOf(':');
    if (at > 0) style[part.slice(0, at).trim()] = part.slice(at + 1).trim();
  }
  return style;
}

const resolveVars = (value: string, vars: Readonly<Record<string, string>>): string =>
  value.replace(/var\((--[\w-]+)(?:,\s*([^()]*|[^()]*\([^()]*\)[^()]*))?\)/g, (_, name, fallback) => vars[name] ?? fallback ?? '');

/** Màu đặt bằng lớp Tailwind, ví dụ `text-white`, `bg-[#161922]`. */
function classColor(className: string, prefix: 'text' | 'bg'): Rgba | null {
  const match = new RegExp(`(?:^|\\s)${prefix}-(white|black|\\[(#[0-9a-fA-F]{6})\\])(?:/(\\d+))?(?=\\s|$)`).exec(className);
  if (!match) return null;
  const base = parseColor(match[2] ?? (match[1] === 'white' ? '#ffffff' : '#000000'))!;
  return [base[0], base[1], base[2], match[3] ? Number(match[3]) / 100 : 1];
}

function polygonContains(points: readonly (readonly [number, number])[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Lấy các điểm neo của path khép kín; đủ cho mũi tên và khối nhiều cạnh. */
function pathPoints(d: string): [number, number][] {
  const numbers = (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const points: [number, number][] = [];
  for (let i = 0; i + 1 < numbers.length; i += 2) points.push([numbers[i], numbers[i + 1]]);
  return points;
}

function readShape(name: string, attr: (key: string) => string, fill: Rgba, dx: number, dy: number): Shape | null {
  const n = (key: string) => Number(attr(key) || 0);
  if (name === 'rect') {
    return { fill, contains: (x, y) => x >= n('x') + dx && x <= n('x') + dx + n('width') && y >= n('y') + dy && y <= n('y') + dy + n('height') };
  }
  if (name === 'circle' || name === 'ellipse') {
    const rx = name === 'circle' ? n('r') : n('rx');
    const ry = name === 'circle' ? n('r') : n('ry');
    if (!rx || !ry) return null;
    return { fill, contains: (x, y) => ((x - dx - n('cx')) / rx) ** 2 + ((y - dy - n('cy')) / ry) ** 2 <= 1 };
  }
  const points = name === 'polygon' ? pathPoints(attr('points')) : name === 'path' && /z\s*$/i.test(attr('d')) && !/[aAhHvV]/.test(attr('d')) ? pathPoints(attr('d')) : [];
  return points.length > 2 ? { fill, contains: (x, y) => polygonContains(points, x - dx, y - dy) } : null;
}

export function measureTextContrast(html: string, background: string, ink: string): TextContrast[] {
  const found: TextContrast[] = [];

  const record = (text: string, color: Rgba, ctx: Context, backs: readonly Rgba[]) => {
    let worst: TextContrast | null = null;
    for (const back of backs) {
      let front = over(color, back);
      let under = back;
      for (const group of [...ctx.groups].reverse()) {
        front = over([front[0], front[1], front[2], group.opacity], group.behind);
        under = over([under[0], under[1], under[2], group.opacity], group.behind);
      }
      const ratio = contrastRatio(toHex(front), toHex(under));
      if (!worst || ratio < worst.ratio) worst = { text, ink: toHex(front), back: toHex(under), ratio, isMath: ctx.isMath };
    }
    if (worst) found.push(worst);
  };

  const visit = (node: Node, ctx: Context): void => {
    if (node.nodeName === '#text') {
      const text = (node.value ?? '').replace(/[\u200b\s]+/g, ' ').trim();
      if (text) record(text, ctx.ink, ctx, ctx.backs);
      return;
    }
    const attr = (key: string) => node.attrs?.find((a) => a.name === key)?.value ?? '';
    const className = attr('class');
    if (attr('aria-hidden') === 'true' && !/katex-html/.test(className)) return;
    if (/katex-mathml/.test(className) || ['style', 'defs', 'title', 'desc', 'clippath', 'clipPath', 'mask'].includes(node.nodeName)) return;

    const style = parseStyle(attr('style'));
    const vars = { ...ctx.vars };
    for (const [key, value] of Object.entries(style)) if (key.startsWith('--')) vars[key] = resolveVars(value, vars);
    const css = (key: string) => resolveVars(style[key] ?? '', vars);

    // `opacity: 0` là trạng thái đầu của hiệu ứng xuất hiện; chữ được đo khi đã hiện.
    const opacityClass = /(?:^|\s)opacity-(\d+)/.exec(className);
    const opacity = Number(css('opacity') || attr('opacity') || (opacityClass ? Number(opacityClass[1]) / 100 : 1));
    const groups = opacity > 0.01 && opacity < 1 ? [...ctx.groups, { behind: ctx.backs[0], opacity }] : ctx.groups;

    const ownInk = parseColor(css('color')) ?? classColor(className, 'text');
    const layers = [css('background-color'), css('background'), css('background-image')].flatMap((value) => value.match(COLOR_PATTERN) ?? []);
    const ownBacks = (layers.length > 0 ? layers.map(parseColor) : [classColor(className, 'bg')]).filter((c): c is Rgba => c !== null);
    const backs = ownBacks.length > 0 ? ctx.backs.flatMap((under) => ownBacks.map((c) => over(c, under))) : ctx.backs;

    const shift = /translate\(\s*(-?[\d.]+)(?:px)?[\s,]+(-?[\d.]+)/.exec(attr('transform'));
    const next: Context = {
      vars,
      ink: ownInk ?? ctx.ink,
      fill: resolveVars(style.fill ?? attr('fill'), vars) || ctx.fill,
      backs,
      groups,
      shapes: node.nodeName === 'svg' ? [] : ctx.shapes,
      dx: ctx.dx + (shift ? Number(shift[1]) : 0),
      dy: ctx.dy + (shift ? Number(shift[2]) : 0),
      isMath: ctx.isMath || /(?:^|\s)katex(?:\s|$)/.test(className),
    };

    const paint = (value: string | null): Rgba | null =>
      !value ? [0, 0, 0, 1] : value === 'currentColor' ? next.ink : value === 'none' || value.startsWith('url(') ? null : parseColor(value);

    if (next.shapes && node.nodeName === 'text') {
      const text = collectText(node);
      const color = paint(next.fill);
      const x = Number(attr('x') || 0) + next.dx;
      const y = Number(attr('y') || 0) + next.dy - 3;
      if (text && color) {
        const under = next.shapes.filter((shape) => shape.contains(x, y));
        record(text, color, next, next.backs.map((base) => under.reduce((back, shape) => over(shape.fill, back), base)));
      }
      return;
    }
    // Nhãn HTML trong `foreignObject` nằm trên các hình đã vẽ chứa tâm hộp nhãn.
    if (next.shapes && node.nodeName === 'foreignObject') {
      const x = Number(attr('x') || 0) + Number(attr('width') || 0) / 2 + next.dx;
      const y = Number(attr('y') || 0) + Number(attr('height') || 0) / 2 + next.dy;
      const under = next.shapes.filter((shape) => shape.contains(x, y));
      const onShapes = next.backs.map((base) => under.reduce((back, shape) => over(shape.fill, back), base));
      for (const child of node.childNodes ?? []) visit(child, { ...next, backs: onShapes, shapes: null });
      return;
    }
    if (next.shapes) {
      const color = paint(next.fill);
      const alpha = Number(attr('fill-opacity') || 1) * (opacity > 0.01 ? opacity : 1);
      const shape = color && readShape(node.nodeName, attr, [color[0], color[1], color[2], color[3] * alpha], next.dx, next.dy);
      if (shape) next.shapes.push(shape);
    }
    for (const child of node.childNodes ?? []) visit(child, next);
  };

  const collectText = (node: Node): string =>
    node.nodeName === '#text' ? (node.value ?? '') : (node.childNodes ?? []).map(collectText).join('').trim();

  const base = parseColor(background)!;
  visit(parseFragment(html) as unknown as Node, {
    vars: {},
    ink: parseColor(ink)!,
    fill: null,
    backs: [base],
    groups: [],
    shapes: null,
    dx: 0,
    dy: 0,
    isMath: false,
  });
  return found;
}
