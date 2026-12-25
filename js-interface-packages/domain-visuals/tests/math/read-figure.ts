/** Đọc số đo từ SVG đã vẽ (KaTeX), để kiểm hình bằng số mà không cần trình duyệt. */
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
