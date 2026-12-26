import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StaticFrameProvider } from '../../../src/lib/core';
import { physicsForceDiagramProfile, VideoPhysicsForceDiagramScene } from '../../../src/lib/video/templates/stem';

const htmlOf = (element: React.ReactElement) =>
  renderToStaticMarkup(<StaticFrameProvider frame={299} fps={30} durationInFrames={300}>{element}</StaticFrameProvider>);
const { typical } = physicsForceDiagramProfile.samples;

describe('K2-03: sơ đồ lực của cảnh video vẽ theo dữ liệu truyền vào', () => {
  it('vẽ mặt nghiêng 30° với đúng bộ số đang liệt kê', () => {
    const html = htmlOf(<VideoPhysicsForceDiagramScene {...typical} />);
    expect(html).toContain('data-part="incline"');
    expect(html).not.toContain('data-part="resultant"');
    expect(html).toContain('42,4');
  });

  it('đổi góc nghiêng thì hình và danh sách tính lại cùng nhau', () => {
    const element = <VideoPhysicsForceDiagramScene title="Mặt nghiêng" forceDiagram={{ inclineAngleDeg: 45 }} />;
    const html = htmlOf(element);
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    expect(html).toContain('data-part="incline"');
    expect(text).toContain('α = 45°');
    expect(text).toContain('Phản lực N = 34,6 N');
    expect(text).toContain('Gia tốc a = 5,5 m/s²');
    expect(text).not.toContain('42,4');
  });
});
