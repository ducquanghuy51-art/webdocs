/** Đọc số đo từ SVG dựng ở máy chủ; bề rộng chữ thường là ước lượng, phép đo thật làm bằng trình duyệt. */
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import {
  REVEAL_MILESTONES,
  checkDomainVisualData,
  checkDrawnFigure,
  validateDomainVisualProfile,
  type DomainVisualProfile,
  type DrawnBox,
  type DrawnFigure,
  type DrawnSegment,
} from '../../src/contracts/index.js';
import { estimateTextWidth } from '../../src/label-layout.js';

type AnyView = React.ComponentType<never>;

export const THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'] as const;
export const MEDIA = [
  { medium: 'slide', edition: 'screen' },
  { medium: 'book', edition: 'paper' },
  { medium: 'book', edition: 'screen' },
  { medium: 'video', edition: 'screen' },
] as const;

export const markup = (View: AnyView, props: object) =>
  renderToStaticMarkup(React.createElement(View as React.ComponentType<object>, props));

const attributesOf = (tag: string): Record<string, string> =>
  Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), ([, name, value]) => [name, value]));

const textOf = (html: string) =>
  html
    .replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<');

export function readFigure(svg: string): DrawnFigure {
  const size = /<svg viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(size, `Không vẽ ra SVG: ${textOf(svg).slice(0, 300)}`);
  const drawn = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '');
  const math = Array.from(
    drawn.matchAll(/<g data-part="([\w-]+)"[^>]*>(<foreignObject[^>]*>)([\s\S]*?)<\/foreignObject>/g),
    ([, part, tag, html]): DrawnBox => {
      const box = attributesOf(tag);
      return { part, text: textOf(html), x: +box.x, y: +box.y, width: +box.width, height: +box.height };
    },
  );
  const plain = Array.from(drawn.matchAll(/(<text [^>]*>)([\s\S]*?)<\/text>/g), ([, tag, html]): DrawnBox => {
    const { x, y, 'font-size': fontSize, 'text-anchor': anchor, 'data-part': part = '' } = attributesOf(tag);
    const width = estimateTextWidth(textOf(html), +fontSize);
    return {
      part,
      text: textOf(html),
      x: +x - width * ({ middle: 0.5, end: 1 }[anchor] ?? 0),
      y: +y - +fontSize * 0.8,
      width,
      height: +fontSize,
    };
  });
  const lines = Array.from(drawn.matchAll(/<line [^>]*data-part="[^>]*>/g), ([tag]): DrawnSegment => {
    const line = attributesOf(tag);
    return { part: line['data-part'], x1: +line.x1, y1: +line.y1, x2: +line.x2, y2: +line.y2 };
  });
  const curves = Array.from(drawn.matchAll(/<polyline [^>]*data-part="[^>]*>/g), ([tag]) => {
    const { points, 'data-part': part } = attributesOf(tag);
    const list = points.trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
    return list.slice(1).map(([x2, y2], i): DrawnSegment => ({ part, x1: list[i][0], y1: list[i][1], x2, y2 }));
  }).flat();
  return { width: +size[1], height: +size[2], svg, boxes: [...math, ...plain], segments: [...lines, ...curves] };
}

export const visibleParts = (svg: string) => new Set(Array.from(svg.matchAll(/data-part="([\w-]+)"/g), ([, part]) => part));

/** Đường dẫn các trường bị báo sai; rỗng nghĩa là dữ liệu được nhận. */
export function rejectedPaths<T extends object>(profile: DomainVisualProfile<T>, input: unknown): readonly string[] {
  const result = checkDomainVisualData(profile, input);
  return result.ok ? [] : result.issues.map(({ path }) => path);
}

/** Chữ không dưới cỡ nhỏ nhất, không đè nhau, nằm trọn trong khung và hình đúng mọi quy tắc khoa học. */
export function assertCleanFigure<T extends object>(View: AnyView, profile: DomainVisualProfile<T>, data: T, extra: object = {}): void {
  for (const theme of THEMES) {
    for (const frame of MEDIA) {
      const where = `${theme}/${frame.medium}/${frame.edition}`;
      const drawing = readFigure(markup(View, { latexMode: 'svg-foreign-object', ...data, ...frame, theme, ...extra }));
      assert.doesNotMatch(drawing.svg, /NaN|Infinity|undefined/, where);
      assert.deepEqual(checkDrawnFigure(profile, data, drawing), [], where);
      const floor = MEDIUM_TUNING_LIMITS[frame.medium].minTextPx.figureLabel;
      for (const [, px] of drawing.svg.matchAll(/font-size[:=]"?([\d.]+)(?:px|")/g)) {
        assert.ok(+px >= floor, `${where}: chữ ${px}px, thấp nhất là ${floor}px`);
      }
      drawing.boxes.forEach((a, i) => {
        for (const b of drawing.boxes.slice(i + 1)) {
          const x = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
          const y = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
          assert.ok(x <= 1 || y <= 1, `${where}: "${a.text}" đè "${b.text}"`);
        }
      });
    }
  }
}

/** Hồ sơ hợp lệ, dữ liệu sai hiện thông báo thay cho hình, và các mốc tiến trình có đủ phần đã khai. */
export function assertProfileHolds<T extends object>(View: AnyView, profile: DomainVisualProfile<T>): void {
  assert.deepEqual(validateDomainVisualProfile(profile), []);
  const notice = markup(View, profile.samples.invalid.input as object);
  assert.doesNotMatch(notice, /<svg/, 'Dữ liệu sai không được vẽ thành hình');
  for (const path of profile.samples.invalid.expectedPaths) assert.ok(notice.includes(path), `Thông báo thiếu "${path}"`);
  const everything = new Set(REVEAL_MILESTONES.flatMap((milestone) => profile.reveal[milestone]));
  for (const milestone of REVEAL_MILESTONES) {
    const parts = visibleParts(markup(View, { ...profile.samples.typical, progress: milestone / 100 }));
    const expected = new Set(profile.reveal[milestone]);
    for (const part of everything) {
      assert.equal(parts.has(part), expected.has(part), `Mốc ${milestone}%: "${part}" ${expected.has(part) ? 'phải hiện' : 'chưa được hiện'}`);
    }
  }
}
