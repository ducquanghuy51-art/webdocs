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

  it('bỏ vectors thì hình tự dựng bộ lực theo góc nghiêng', () => {
    const html = htmlOf(
      <VideoPhysicsForceDiagramScene title="Mặt nghiêng" quantities={['$\\alpha = 45°$']} forceDiagram={{ inclineAngleDeg: 45 }} />,
    );
    expect(html).toContain('data-part="incline"');
    expect(html).not.toContain('42,4');
  });
});
