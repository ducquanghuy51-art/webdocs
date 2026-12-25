import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { checkDrawnFigure, validateDomainVisualProfile, REVEAL_MILESTONES, type DomainVisualProfile } from '../../src/contracts/domain-visual.js';
import type { DrawnBox, DrawnFigure } from '../../src/contracts/science.js';
import { estimateTextWidth } from '../../src/label-layout.js';

type AnyView = React.ComponentType<never>;

export function markupOf(View: AnyView, props: object): string {
  return renderToStaticMarkup(React.createElement(View as React.ComponentType<object>, props));
}

/** Đọc số đo từ SVG dựng ở máy chủ; bề rộng chữ là ước lượng, phép đo thật làm bằng trình duyệt ở cổng kiểm chung. */
export function drawFigure(View: AnyView, props: object): DrawnFigure {
  const svg = markupOf(View, props);
  const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(viewBox, `Không vẽ ra SVG: ${svg.replace(/<[^>]+>/g, ' ').slice(0, 300)}`);
  const shapes = [...svg.matchAll(/<(rect|circle|line|text)\b([^>]*?)(\/>|>(?:(.*?)<\/\1>)?)/g)].map(([, tag, attributes, , inner = '']) => {
    const text = (name: string) => attributes.match(new RegExp(`(?:^| )${name}="([^"]*)"`))?.[1];
    return { tag, part: text('data-part') ?? '', number: (name: string) => Number(text(name) ?? 0), text, inner: inner.replace(/<[^>]+>/g, '') };
  });
  const boxes = shapes.flatMap(({ tag, part, number, text, inner }): DrawnBox[] => {
    if (tag === 'rect') return [{ part, x: number('x'), y: number('y'), width: number('width'), height: number('height') }];
    if (tag === 'circle') return [{ part, x: number('cx') - number('r'), y: number('cy') - number('r'), width: number('r') * 2, height: number('r') * 2 }];
    if (tag !== 'text') return [];
    const size = number('font-size');
    const width = estimateTextWidth(inner, size);
    const anchor = { middle: 0.5, end: 1 }[text('text-anchor') ?? ''] ?? 0;
    return [{ part, text: inner, x: number('x') - width * anchor, y: number('y') - size * (text('dominant-baseline') ? 0.5 : 0.8), width, height: size }];
  });
  const segments = shapes.filter(({ tag }) => tag === 'line').map(({ part, number }) => ({ part, x1: number('x1'), y1: number('y1'), x2: number('x2'), y2: number('y2') }));
  return { width: Number(viewBox[1]), height: Number(viewBox[2]), svg, boxes, segments };
}

const partsIn = (svg: string) => new Set([...svg.matchAll(/data-part="([^"]+)"/g)].map(([, part]) => part));

/** Các điều mọi hình đều phải đạt: hồ sơ hợp lệ, dữ liệu sai hiện thông báo, cỡ chữ, khung và các mốc tiến trình. */
export function assertProfileHolds<T extends object>(View: AnyView, profile: DomainVisualProfile<T>): void {
  assert.deepEqual(validateDomainVisualProfile(profile), []);

  const notice = markupOf(View, profile.samples.invalid.input as object);
  assert.doesNotMatch(notice, /<svg/, 'Dữ liệu sai không được vẽ thành hình');
  for (const path of profile.samples.invalid.expectedPaths) assert.ok(notice.includes(path), `Thông báo thiếu "${path}"`);

  for (const name of ['typical', 'edge'] as const) {
    const data = profile.samples[name];
    for (const medium of ['video', 'slide', 'book'] as const) {
      const drawing = drawFigure(View, { ...data, medium, progress: 1, title: 'Tiêu đề' });
      assert.deepEqual(checkDrawnFigure(profile, data, drawing), [], `${name}/${medium}`);
      const sizes = [...drawing.svg.matchAll(/<text[^>]* font-size="([\d.]+)"/g)].map(([, size]) => Number(size));
      assert.ok(Math.min(...sizes) >= MEDIUM_TUNING_LIMITS[medium].minTextPx.figureLabel, `${name}/${medium}: chữ nhỏ nhất ${Math.min(...sizes)}px`);
      assert.doesNotMatch(drawing.svg, /NaN|Infinity|undefined/);
    }
    for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
      const light = markupOf(View, { ...data, theme, edition: 'paper', medium: 'book' });
      const screen = markupOf(View, { ...data, theme, edition: 'screen', medium: 'slide' });
      assert.ok(light.includes('<svg') && screen.includes('<svg'));
    }
  }
  for (const milestone of REVEAL_MILESTONES) {
    const parts = partsIn(markupOf(View, { ...profile.samples.typical, progress: milestone / 100 }));
    assert.deepEqual(profile.reveal[milestone].filter((part) => !parts.has(part)), [], `Mốc ${milestone}% thiếu phần đã khai`);
  }
}

/** Đường dẫn các trường bị báo sai; rỗng nghĩa là hình được vẽ. */
export function rejectedPaths<T extends object>(profile: DomainVisualProfile<T>, input: unknown): readonly string[] {
  const structural = profile.validate(input);
  const issues = structural.length > 0 ? structural : profile.rules.flatMap((rule) => rule.check?.(input as T) ?? []);
  return [...new Set(issues.map(({ path }) => path))];
}
