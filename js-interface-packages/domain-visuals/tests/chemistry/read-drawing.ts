import { estimateTextWidth } from '../../src/label-layout.js';
import type { DrawnBox, DrawnFigure, DrawnSegment } from '../../src/contracts/science.js';

const attributes = (tag: string): Record<string, string> =>
  Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));

/** Các đỉnh của `path` viết bằng lệnh M, L, Q, Z tọa độ tuyệt đối; cung Q được chia thành 24 đoạn. */
function pathPoints(d: string): [number, number][] {
  const points: [number, number][] = [];
  for (const [, command, body] of d.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const n = (body.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === 'Q') {
      const [x0, y0] = points[points.length - 1];
      for (let i = 1; i <= 24; i += 1) {
        const s = i / 24;
        const mix = (a: number, b: number, c: number) => (1 - s) ** 2 * a + 2 * s * (1 - s) * b + s * s * c;
        points.push([mix(x0, n[0], n[2]), mix(y0, n[1], n[3])]);
      }
    } else {
      for (let i = 0; i + 1 < n.length; i += 2) points.push([n[i], n[i + 1]]);
    }
  }
  return points;
}

/** Đọc số đo của các phần có `data-part` ngay từ mã SVG, không cần trình duyệt. Chữ canh giữa được ước lượng bề rộng. */
export function readDrawing(svg: string): DrawnFigure {
  const [, width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!;
  const boxes: DrawnBox[] = [];
  const segments: DrawnSegment[] = [];
  for (const [tag, name] of svg.matchAll(/<(line|circle|rect|path)\b[^>]*>/g)) {
    const a = attributes(tag);
    const part = a['data-part'];
    if (!part) continue;
    const at = (key: string) => Number(a[key]);
    if (name === 'circle') boxes.push({ part, x: at('cx') - at('r'), y: at('cy') - at('r'), width: at('r') * 2, height: at('r') * 2 });
    else if (name === 'rect') boxes.push({ part, x: at('x'), y: at('y'), width: at('width'), height: at('height') });
    else {
      const points = name === 'line' ? [[at('x1'), at('y1')], [at('x2'), at('y2')]] : pathPoints(a.d);
      const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
      boxes.push({ part, x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) });
      points.slice(1).forEach(([x2, y2], i) => segments.push({ part, x1: points[i][0], y1: points[i][1], x2, y2 }));
    }
  }
  for (const [, open, body] of svg.matchAll(/(<text\b[^>]*>)([\s\S]*?)<\/text>/g)) {
    const a = attributes(open);
    if (!a['data-part'] || a['text-anchor'] !== 'middle') continue;
    const size = Number(a['font-size']);
    const spans = [...body.matchAll(/(<tspan\b[^>]*>)([^<]*)/g)].map(([, tag, text]) => ({ ...attributes(tag), text }) as Record<string, string>);
    const lines = spans.some(({ x }) => x) ? spans : [{ x: a.x, y: a.y, text: body.replace(/<[^>]+>/g, '') }];
    const [x, baselines] = [Number(lines[0].x), lines.map(({ y }) => Number(y))];
    const lineWidth = Math.max(...lines.map(({ text }) => estimateTextWidth(text, size)));
    const top = Math.min(...baselines) - size * 0.84;
    boxes.push({ part: a['data-part'], text: lines.map(({ text }) => text).join(' '), x: x - lineWidth / 2, y: top, width: lineWidth, height: Math.max(...baselines) + size * 0.16 - top });
  }
  return { width: Number(width), height: Number(height), svg, boxes, segments };
}

export const partCenter = ({ boxes }: DrawnFigure, part: string) => {
  const box = boxes.find((item) => item.part === part);
  if (!box) throw new Error(`Hình không có phần "${part}".`);
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};

export const partsOf = (svg: string): ReadonlySet<string> => new Set([...svg.matchAll(/data-part="([^"]+)"/g)].map(([, part]) => part));

/** Chữ người học nhìn thấy, bỏ chú thích MathML của KaTeX. */
export const visibleText = (html: string): string =>
  html
    .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ');
