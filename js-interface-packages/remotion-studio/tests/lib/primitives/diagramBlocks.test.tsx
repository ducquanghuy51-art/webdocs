import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import * as primitives from '../../../src/lib/primitives';
import {StaticFrameProvider, VIDEO_THEMES, VideoThemeProvider} from '../../../src/lib/core';
import {CORE_PRIMITIVES} from '@webdocs/domain-visuals/contracts';
import {SLOT_ITEMS} from '../../../src/app/studio/slots';

const SRC = path.resolve(__dirname, '../../../src/lib/primitives');
const P = primitives as unknown as Record<string, React.FC<any>>;

const frame = (node: React.ReactNode, theme: keyof typeof VIDEO_THEMES = 'editorial', at = 300) =>
  renderToStaticMarkup(
    <StaticFrameProvider frame={at} width={1920} height={1080}>
      <VideoThemeProvider theme={theme}>{node}</VideoThemeProvider>
    </StaticFrameProvider>,
  );

const item = (title: string, extra: object = {}) => ({title, ...extra});

const SAMPLES: Record<string, object> = {
  VideoTimelineRail: {items: [item('Mốc một', {time: '1687', badge: 'B1', detail: 'Với $F=ma$'}), item('Mốc hai', {time: '1905', emphasis: true})]},
  VideoProcessChevronFlow: {steps: [item('Đặt ẩn', {badge: 'A', detail: 'Gọi $x$'}), item('Giải', {emphasis: true})]},
  VideoCycleRadialDiagram: {nodes: [item('Bay hơi', {detail: 'Nước lên'}), item('Ngưng tụ', {badge: 'N2', emphasis: true}), item('Mưa')], centerLabel: 'Vòng nước'},
  VideoHierarchyTreeGraph: {root: {id: 'a', title: 'Gốc', children: [{id: 'b', title: 'Nhánh', children: [{id: 'c', title: 'Lá', children: [{id: 'd', title: 'Mầm sâu', badge: 'M', detail: 'tầng bốn', emphasis: true}]}]}]}},
  VideoMatrixQuadrant2x2: {quadrants: [item('Ô một', {badge: 'I'}), item('Ô hai', {emphasis: true}), item('Ô ba'), item('Ô bốn', {detail: 'chi tiết bốn'})], xAxisLabel: 'Khẩn cấp', yAxisLabel: 'Quan trọng'},
  VideoVennOverlapDiagram: {sets: [item('Tập A', {items: ['số chẵn'], badge: 'P'}), item('Tập B', {detail: 'bội của ba'})], intersectionLabel: '$A \\cap B$'},
};

const TEXTS: Record<string, readonly string[]> = {
  VideoTimelineRail: ['1687', 'B1', 'Mốc một', 'Mốc hai'],
  VideoProcessChevronFlow: ['Đặt ẩn', 'Giải', 'Gọi'],
  VideoCycleRadialDiagram: ['Bay hơi', 'Nước lên', 'N2', 'Mưa', 'Vòng nước'],
  VideoHierarchyTreeGraph: ['Gốc', 'Nhánh', 'Lá', 'Mầm sâu', 'M', 'tầng bốn'],
  VideoMatrixQuadrant2x2: ['Ô một', 'I', 'Ô bốn', 'chi tiết bốn', 'Khẩn cấp', 'Quan trọng'],
  VideoVennOverlapDiagram: ['Tập A', 'Tập B', 'số chẵn', 'P', 'bội của ba'],
};

describe('bảy sơ đồ lõi', () => {
  it.each(Object.keys(SAMPLES))('%s: đúng thuộc tính hợp đồng ở bốn theme, đủ chữ, công thức được dựng', (name) => {
    const Component = P[name];
    expect(Component, name).toBeTypeOf('function');
    for (const theme of Object.keys(VIDEO_THEMES) as (keyof typeof VIDEO_THEMES)[]) {
      const html = frame(<Component {...SAMPLES[name]} title="Đầu đề" caption="Lời chú" className="khoi" />, theme);
      for (const text of ['khoi', 'Đầu đề', 'Lời chú', ...TEXTS[name]!]) expect(html, text).toContain(text);
      const visible = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
      expect(visible).not.toContain('$');
      expect(html).not.toContain('katex-error');
    }
  });

  it.each(Object.keys(SAMPLES))('%s: đánh dấu mục nhấn mạnh', (name) => {
    const Component = P[name] ?? 'div';
    if (name === 'VideoVennOverlapDiagram') return;
    expect(frame(<Component {...SAMPLES[name]} />)).toContain('data-emphasis="true"');
  });

  it.each(Object.keys(SAMPLES))('%s: chờ delayFrames, animate={false} hiện ngay', (name) => {
    const Component = P[name] ?? 'div';
    expect(frame(<Component {...SAMPLES[name]} delayFrames={60} />, 'editorial', 0)).toMatch(/opacity:0[;"]/);
    expect(frame(<Component {...SAMPLES[name]} delayFrames={60} animate={false} />, 'editorial', 0)).not.toMatch(/opacity:0[;"]/);
  });

  it('các mục vào lệch nhau theo staggerFrames', () => {
    const Rail = P.VideoProcessChevronFlow ?? 'div';
    const html = frame(<Rail {...SAMPLES.VideoProcessChevronFlow} staggerFrames={100} />, 'editorial', 60);
    expect(html).toMatch(/opacity:0[;"]/);
    expect(html).toMatch(/opacity:1[;"]/);
  });

  it('khung dọc tự xếp dòng thời gian và quy trình theo chiều dọc', () => {
    for (const name of ['VideoTimelineRail', 'VideoProcessChevronFlow']) {
      const Component = P[name] ?? 'div';
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={300} width={1080} height={1920}>
          <Component {...SAMPLES[name]} />
        </StaticFrameProvider>,
      );
      expect(html).toContain('data-orientation="vertical"');
      expect(frame(<Component {...SAMPLES[name]} />)).toContain('data-orientation="horizontal"');
    }
  });

  it('nút của chu trình không đè nhau từ 2 đến 8 nút', () => {
    const Cycle = P.VideoCycleRadialDiagram ?? 'div';
    for (let n = 2; n <= 8; n += 1) {
      const html = frame(<Cycle nodes={Array.from({length: n}, (_, i) => item(`N${i}`))} />);
      const boxes = [...html.matchAll(/<foreignObject data-node="true" x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(
        (m) => m.slice(1).map(Number) as [number, number, number, number],
      );
      expect(boxes, `${n} nút`).toHaveLength(n);
      boxes.forEach(([x, y, w, h], i) =>
        boxes.slice(i + 1).forEach(([x2, y2, w2, h2]) => {
          expect(x < x2 + w2 && x2 < x + w && y < y2 + h2 && y2 < y + h, `${n} nút đè nhau`).toBe(false);
        }),
      );
    }
  });

  it('ConnectorAnnotation nhận title và tone', () => {
    const Connector = P.VideoConnectorAnnotation ?? 'div';
    const html = frame(<Connector from={{x: 40, y: 40}} to={{x: 200, y: 120}} title="Cực trị $x_0$" tone="danger" className="noi" />);
    expect(html).toContain('noi');
    expect(html).toContain('Cực trị');
    expect(html).toContain('katex');
    expect(html.toLowerCase()).toContain(VIDEO_THEMES.editorial.colors.tones.danger.ink.toLowerCase());
  });
});

describe('VideoSectionHeader', () => {
  it('nhận eyebrow, title, subtitle, badge, align', () => {
    const Header = P.VideoSectionHeader;
    expect(Header).toBeTypeOf('function');
    const html = frame(<Header eyebrow="Chương 1" title="Đạo hàm $f'$" subtitle="Ý nghĩa" badge="01" align="center" className="dau" />);
    for (const text of ['Chương 1', 'Đạo hàm', 'Ý nghĩa', '01', 'dau', 'text-align:center', 'katex']) expect(html).toContain(text);
  });
});

describe('đường cũ và màu viết cứng', () => {
  it('không còn tên cũ', () => {
    const old = ['TimelineRail', 'ProcessChevronFlow', 'CycleRadialDiagram', 'HierarchyTreeGraph', 'MatrixQuadrant2x2', 'VennOverlapDiagram', 'ConnectorAnnotation', 'SectionHeader'];
    expect(old.filter((name) => name in P)).toEqual([]);
  });

  it('sơ đồ không viết mã màu, cỡ chữ hay phông tay', () => {
    const bad: string[] = [];
    for (const name of readdirSync(path.join(SRC, 'diagrams'))) {
      readFileSync(path.join(SRC, 'diagrams', name), 'utf8').split('\n').forEach((line, index) => {
        if (/#[0-9a-fA-F]{6}\b|['"`]rgba?\(\d|monospace|accentColor|fontSize[:=] ?\{?\d/.test(line)) bad.push(`${name}:${index + 1}`);
      });
    }
    expect(bad).toEqual([]);
  });
});

describe('khối đặc thù overlays', () => {
  it.each([
    ['VideoSpeechBubble', {speaker: 'GV', children: 'Hệ số $a > 0$'}],
    ['VideoFloatingNotice', {title: 'Mẹo $x$', message: 'Đạo hàm $f\'$', delayFrames: 0, holdFrames: 400}],
    ['VideoTopicPillBar', {items: [{label: 'Hàm $y$'}]}],
    ['VideoCallout', {title: 'Khi $x>0$', children: 'thì'}],
  ])('%s dựng công thức, không hiện $ thô', (name, props) => {
    const Component = P[name]!;
    const html = frame(<Component {...props} />);
    expect(html).toContain('katex');
    expect(html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '')).not.toContain('$');
  });

  it('không nhận mã màu qua thuộc tính', () => {
    for (const name of readdirSync(path.join(SRC, 'overlays'))) {
      expect(readFileSync(path.join(SRC, 'overlays', name), 'utf8'), name).not.toMatch(/accentColor\?|backgroundColor\?/);
    }
  });
});

describe('danh mục khối trong app', () => {
  it('khối lõi đứng trước, đúng thứ tự của hợp đồng', () => {
    const core = SLOT_ITEMS.primitives.map((entry) => entry.name.replace(/^Video/, '')).filter((name) => name in CORE_PRIMITIVES);
    expect(core).toEqual(Object.keys(CORE_PRIMITIVES));
  });
});
