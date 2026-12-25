/** Đọc số đo từ SVG đã vẽ (KaTeX), để kiểm hình bằng số mà không cần trình duyệt. */
import assert from 'node:assert/strict';
import React, { type FC } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { DrawnFigure } from '../../src/contracts/index.js';

const attributesOf = (tag: string) =>
  Object.fromEntries(Array.from(tag.matchAll(/([\w-]+)="([^"]*)"/g), ([, name, value]) => [name, value]));

const textOf = (html: string) =>
  html
    .replace(/<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x27;/g, "'");

export const markup = <T extends object>(View: FC<T>, props: T) => renderToStaticMarkup(React.createElement(View, props));

export function readFigure(svg: string): DrawnFigure {
  const size = /<svg viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg)!;
  const drawn = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '');
  return {
    width: Number(size[1]),
    height: Number(size[2]),
    svg,
    boxes: Array.from(
      drawn.matchAll(/<g data-part="([\w-]+)"[^>]*>(<foreignObject[^>]*>)([\s\S]*?)<\/foreignObject>/g),
      ([, part, tag, html]) => {
        const box = attributesOf(tag);
        return { part, text: textOf(html), x: +box.x, y: +box.y, width: +box.width, height: +box.height };
      },
    ),
    segments: Array.from(drawn.matchAll(/<line [^>]*data-part="[^>]*>/g), ([tag]) => {
      const line = attributesOf(tag);
      return { part: line['data-part'], x1: +line.x1, y1: +line.y1, x2: +line.x2, y2: +line.y2 };
    }),
  };
}

/** Tên các phần đang nhìn thấy. */
export const visibleParts = (svg: string) => new Set(Array.from(svg.matchAll(/data-part="([\w-]+)"/g), (match) => match[1]));

export const THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'] as const;
export const MEDIA = [
  { medium: 'slide', edition: 'screen' },
  { medium: 'book', edition: 'paper' },
  { medium: 'video', edition: 'screen' },
] as const;

const FLOORS = { slide: 12, book: 11, video: 16 };

/** Chữ không dưới cỡ nhỏ nhất, không đè nhau và nằm trọn trong khung. */
export function assertCleanText(svg: string, medium: keyof typeof FLOORS, where: string): void {
  for (const [, size] of svg.matchAll(/font-size:([\d.]+)px/g)) assert.ok(+size >= FLOORS[medium], `${where}: chữ ${size}px`);
  const { boxes, width, height } = readFigure(svg);
  boxes.forEach((a, i) => {
    assert.ok(a.x >= -0.5 && a.y >= -0.5 && a.x + a.width <= width + 0.5 && a.y + a.height <= height + 0.5, `${where}: "${a.text}" ra ngoài khung`);
    for (const b of boxes.slice(i + 1)) {
      const x = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
      const y = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      assert.ok(x <= 0.5 || y <= 0.5, `${where}: "${a.text}" đè "${b.text}"`);
    }
  });
}
