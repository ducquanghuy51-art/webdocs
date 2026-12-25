import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {StaticFrameProvider, VIDEO_THEMES, VideoThemeProvider} from '@lib/core';
import {
  BentoGridFrame,
  ComparisonFrame,
  FocusInsetFrame,
  SplitFrame,
  VideoFrame,
  computeStageType,
} from '@lib/general';
import {VideoStageLayout} from '@lib/video';

const render = (node: React.ReactNode, width = 1920, height = 1080): string =>
  renderToStaticMarkup(
    <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
      <StaticFrameProvider frame={90} fps={30} width={width} height={height}>
        <VideoStageLayout safeArea="broadcast-action">{node}</VideoStageLayout>
      </StaticFrameProvider>
    </VideoThemeProvider>,
  );

const inOrder = (html: string, words: string[]) => {
  const places = words.map((word) => html.indexOf(word));
  expect(places.every((place) => place >= 0)).toBe(true);
  expect(places).toEqual([...places].sort((a, b) => a - b));
};

describe('Năm nhóm layout theo hợp đồng', () => {
  it('đặt các vùng đúng thứ tự đọc', () => {
    inOrder(render(<VideoFrame header="V1" footer="V3">V2</VideoFrame>), ['V1', 'V2', 'V3']);
    inOrder(render(<SplitFrame header="V1" primary="V2" secondary="V3" footer="V4" />), ['V1', 'V2', 'V3', 'V4']);
    inOrder(
      render(
        <ComparisonFrame
          left={{content: 'V1'}}
          right={{content: 'V2'}}
          others={[{content: 'V3'}]}
          verdict="V4"
        />,
      ),
      ['V1', 'V2', 'V3', 'V4'],
    );
    inOrder(render(<FocusInsetFrame focus="V1" aside="V2" />), ['V1', 'V2']);
    inOrder(render(<FocusInsetFrame focus="V2" aside="V1" side="left" />), ['V1', 'V2']);
    inOrder(render(<BentoGridFrame items={[{id: 'a', title: 'V1', content: 'V2'}]} />), ['V1', 'V2']);
  });

  it('bỏ hẳn phần bên khi không có nội dung', () => {
    const html = render(<FocusInsetFrame focus="Tâm điểm" />);
    expect(html).not.toContain('data-focus-marginalia');
    expect(html).not.toContain('data-focus-rule');
  });

  it('chừa vùng an toàn đúng một lần khi layout nằm trong VideoFrame', () => {
    const grid = <BentoGridFrame items={[{id: 'a', content: 'Ô'}]} />;
    const paddingOf = (html: string) =>
      Number(html.match(/data-bento-grid-frame.*?padding-top:(\d+)(?:px)?[;"]/)?.[1]);
    expect(paddingOf(render(<VideoFrame>{grid}</VideoFrame>))).toBe(0);
    expect(paddingOf(render(grid))).toBeGreaterThan(Math.round(1080 * 0.035));
  });

  it('lấy khoảng cách từ thang của theme', () => {
    const {spacing} = VIDEO_THEMES.editorial;
    const html = render(<SplitFrame gap={24} primary="A" secondary="B" />);
    expect(html).toContain(`gap:${spacing[24]}px`);
  });

  it('chữ lớn dần theo khổ dọc và không dưới cỡ của theme ở cạnh ngắn 1080', () => {
    const sizes = VIDEO_THEMES.modern.textSizes;
    const at = (width: number, height: number) => computeStageType(width, height, sizes).body;
    expect(at(1920, 1080)).toBe(sizes.body);
    expect([at(1920, 1080), at(1080, 1080), at(1080, 1350), at(1080, 1920)]).toEqual(
      [1, 1.1, 1.1 + 0.15 * (0.25 / (16 / 9 - 1)), 1.25].map((k) => Math.round(sizes.body * k)),
    );
  });
});
