/** Đo hình từ mã SVG mà không cần trình duyệt, cùng dạng với số đo của cổng kiểm (`DrawnFigure`). */
import assert from 'node:assert/strict';
import React, { type FC } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CANONICAL_THEME_IDS, resolveTheme } from '@webdocs/scene-renderer/theme';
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
import { estimateTextWidth, inkFromColor, type DomainVisualBaseProps } from '../../src/index.js';

export const MEDIA = [
  { medium: 'slide', edition: 'screen' },
  { medium: 'book', edition: 'paper' },
  { medium: 'book', edition: 'screen' },
  { medium: 'video', edition: 'screen' },
] as const;
const TEXT_FLOOR = { video: 16, slide: 12, book: 11 } as const;

const unescape = (text: string) =>
  text.replace(/<[^>]*>/g, '').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

export function render<T extends object>(View: FC<T & DomainVisualBaseProps>, props: T & DomainVisualBaseProps): string {
  return renderToStaticMarkup(React.createElement(View, props));
}

export function measure(svg: string): DrawnFigure {
  const boxes: DrawnBox[] = [];
  const segments: DrawnSegment[] = [];
  for (const [, tag, rest] of svg.matchAll(/<(rect|circle|line|text|polygon|path)\b([^>]*)>/g)) {
    const attr = (name: string) => rest.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
    const num = (name: string) => Number(attr(name));
    const part = attr('data-part');
    if (!part) continue;
    if (tag === 'rect') boxes.push({ part, x: num('x'), y: num('y'), width: num('width'), height: num('height') });
    if (tag === 'circle') boxes.push({ part, x: num('cx') - num('r'), y: num('cy') - num('r'), width: num('r') * 2, height: num('r') * 2 });
    if (tag === 'line') segments.push({ part, x1: num('x1'), y1: num('y1'), x2: num('x2'), y2: num('y2') });
    if (tag === 'polygon' || tag === 'path') {
      const numbers = (attr('points') ?? attr('d') ?? '').match(/-?\d+(?:\.\d+)?/g)!.map(Number);
      const xs = numbers.filter((_, index) => index % 2 === 0);
      const ys = numbers.filter((_, index) => index % 2 === 1);
      const [x, y] = [Math.min(...xs), Math.min(...ys)];
      boxes.push({ part, x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y });
    }
  }
  for (const [, attrs, inner] of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attr = (name: string) => attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
    const part = attr('data-part');
    if (!part) continue;
    const text = unescape(inner);
    const size = Number(attr('font-size'));
    const length = estimateTextWidth(text, size, /mono/i.test(attr('font-family') ?? ''));
    const anchor = attr('text-anchor') ?? 'start';
    const start = anchor === 'middle' ? -length / 2 : anchor === 'end' ? -length : 0;
    const moved = attr('transform')?.match(/translate\((\S+) (\S+)\)/);
    const x = moved ? Number(moved[1]) : Number(attr('x'));
    const y = moved ? Number(moved[2]) : Number(attr('y'));
    // Chữ viết dọc xoay −90°: hướng chữ đi lên.
    boxes.push(
      attr('transform')?.includes('rotate(-90')
        ? { part, text, x: x - size / 2, y: y - start - length, width: size, height: length }
        : { part, text, x: x + start, y: y - size / 2, width: length, height: size },
    );
  }
  const [, width, height] = svg.match(/viewBox="0 0 (\S+) (\S+)"/)!.map(Number);
  return { width, height, svg, boxes, segments };
}

export const partsIn = (svg: string) => [...new Set([...svg.matchAll(/data-part="([^"]+)"/g)].map((match) => match[1]))].sort();

/** Những điều mọi hình của gói phải đạt: hồ sơ đủ, mẫu vẽ đúng ở mọi theme và phương tiện, dữ liệu sai bị chặn. */
export function assertFigureContract<T extends object>(
  View: FC<T & DomainVisualBaseProps>,
  profile: DomainVisualProfile<T>,
  extraSamples: readonly T[] = [],
): void {
  assert.deepEqual(validateDomainVisualProfile(profile), []);
  const { typical, edge, invalid } = profile.samples;
  for (const data of [typical, edge, ...extraSamples]) {
    const checked = checkDomainVisualData(profile, data);
    assert.ok(checked.ok, JSON.stringify(checked));
    for (const theme of CANONICAL_THEME_IDS) {
      for (const { medium, edition } of MEDIA) {
        const html = render(View, { ...data, theme, medium, edition } as T & DomainVisualBaseProps);
        const where = `${profile.identity.id}/${theme}/${medium}/${edition}`;
        assert.match(html, /^<svg/, `${where}: ${html.slice(0, 300)}`);
        assert.doesNotMatch(html, /NaN|Infinity|undefined/, where);
        assert.deepEqual(checkDrawnFigure(profile, data, measure(html)), [], where);
        for (const [, size] of html.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(size) >= TEXT_FLOOR[medium], `${where}: chữ ${size}px`);
        const resolved = resolveTheme(theme, edition, medium);
        const inks = resolved.colors.series.map((color) => inkFromColor(resolved, color));
        const known = JSON.stringify([resolved.colors, inks]).toLowerCase();
        for (const [color] of html.matchAll(/#[0-9a-f]{6}\b/gi)) assert.ok(known.includes(color.toLowerCase()), `${where}: màu lạ ${color}`);
      }
    }
  }
  for (const milestone of REVEAL_MILESTONES) {
    const html = render(View, { ...typical, progress: milestone / 100 } as T & DomainVisualBaseProps);
    assert.deepEqual(partsIn(html), [...profile.reveal[milestone]].sort(), `mốc ${milestone}`);
  }
  const notice = render(View, invalid.input as T & DomainVisualBaseProps);
  assert.match(notice, /role="alert"/);
  for (const path of invalid.expectedPaths) assert.ok(notice.includes(`>${path}<`), `thông báo thiếu ${path}: ${notice}`);
}

/** Đường dẫn của các trường bị nêu khi dữ liệu sai; cũng khẳng định hình hiện thông báo thay vì vẽ. */
export function rejectedPaths<T extends object>(
  View: FC<T & DomainVisualBaseProps>,
  profile: DomainVisualProfile<T>,
  input: unknown,
): readonly string[] {
  const checked = checkDomainVisualData(profile, input);
  const html = render(View, input as T & DomainVisualBaseProps);
  assert.match(html, checked.ok ? /^<svg/ : /role="alert"/);
  return checked.ok ? [] : checked.issues.map((issue) => issue.path);
}

/**
 * Bốn biểu đồ có hai trục nhận `xLabel`, `yLabel`: tên trục được vẽ, nằm trong khung, không đè chữ khác,
 * có trong mô tả trợ năng; mẫu của hồ sơ luôn ghi đủ.
 */
export function assertAxisNames<T extends { xLabel?: string; yLabel?: string }>(
  View: FC<T & DomainVisualBaseProps>,
  profile: DomainVisualProfile<T>,
): void {
  const { typical, edge } = profile.samples;
  for (const data of [typical, edge]) assert.ok(data.xLabel && data.yLabel, `${profile.identity.id}: mẫu thiếu tên trục`);
  const long = {
    xLabel: 'Thời gian tự học trung bình mỗi ngày của học sinh khối mười hai (phút)',
    yLabel: 'Số học sinh tham gia khảo sát của toàn trường (người)',
  };
  const samples = [typical, edge, { ...typical, ...long }, { ...edge, ...long }, ...('groups' in typical ? [{ ...edge, ...long, orientation: 'horizontal' }] : [])];
  for (const data of samples as T[]) {
    const description = profile.describe(data);
    assert.ok(description.includes(data.xLabel!) && description.includes(data.yLabel!), description);
    for (const { medium, edition } of MEDIA) {
      const { width, height, boxes } = measure(render(View, { ...data, medium, edition } as T & DomainVisualBaseProps));
      const titles = boxes.filter((box) => box.part === 'axis-title');
      const drawn = titles.map((box) => box.text).join(' ');
      for (const name of [data.xLabel!, data.yLabel!]) {
        for (const word of name.split(' ')) assert.ok(drawn.includes(word), `${medium}: thiếu "${word}" trong "${drawn}"`);
      }
      const texts = boxes.filter((box) => box.text !== undefined);
      for (const title of titles) {
        assert.ok(title.x >= -1 && title.y >= -1 && title.x + title.width <= width + 1 && title.y + title.height <= height + 1, `${medium}: "${title.text}" tràn khung`);
        for (const other of texts) {
          if (other === title) continue;
          const apart = other.x >= title.x + title.width - 1 || other.x + other.width <= title.x + 1 || other.y >= title.y + title.height - 1 || other.y + other.height <= title.y + 1;
          assert.ok(apart, `${medium}: "${title.text}" đè "${other.text}"`);
        }
      }
    }
  }
}
