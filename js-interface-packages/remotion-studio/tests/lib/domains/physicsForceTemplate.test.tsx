import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StaticFrameProvider } from '../../../src/lib/core';
import { VideoPhysicsForceDiagramScene } from '../../../src/lib/video';

const textOf = (element: React.ReactElement) =>
  renderToStaticMarkup(<StaticFrameProvider frame={120} fps={30}>{element}</StaticFrameProvider>)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
const htmlOf = (element: React.ReactElement) =>
  renderToStaticMarkup(<StaticFrameProvider frame={120} fps={30}>{element}</StaticFrameProvider>);

describe('K2-03: sơ đồ lực của cảnh video khớp tiêu đề và danh sách', () => {
  it('vẽ mặt nghiêng 30° với đúng bộ số đang liệt kê', () => {
    const html = htmlOf(<VideoPhysicsForceDiagramScene />);
    expect(html).toContain('data-part="incline"');
    expect(html).not.toContain('data-part="resultant"');
    expect(textOf(<VideoPhysicsForceDiagramScene />)).toContain('Phản lực N = 42,4 N');
  });

  it('đổi góc nghiêng thì hình và danh sách tính lại cùng nhau', () => {
    const text = textOf(<VideoPhysicsForceDiagramScene inclineDeg={45} />);
    expect(text).toContain('α = 45°');
    expect(text).toContain('Phản lực N = 34,6 N');
    expect(text).toContain('Gia tốc a = 5,5 m/s²');
    expect(text).not.toContain('42,4');
  });
});
