import {describe, expect, it} from 'vitest';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  VideoThemeProvider,
  StaticFrameProvider,
} from '../../../src/lib/core/index';
import {
  CalloutBox,
  SectionHeader,
  FloatingNotice,
  SpeechBubble,
  TopicPillBar,
} from '../../../src/lib/primitives/index';

const wrap = (node: React.ReactNode, frame = 24) =>
  renderToStaticMarkup(
    <VideoThemeProvider>
      <StaticFrameProvider frame={frame} fps={30} width={1920} height={1080}>
        {node}
      </StaticFrameProvider>
    </VideoThemeProvider>
  );

describe('primitives/overlays atomic primitives', () => {
  it('renders all upgraded and atomic overlay primitives without throwing', () => {
    const html = wrap(
      <div>
        <CalloutBox tone="tip" variant="subtle">
          Mẹo giải nhanh
        </CalloutBox>
        <SectionHeader stepBadge="01" kicker="Kicker" title="Tiêu đề mục" />
        <FloatingNotice message="Thông báo nổi" delayFrames={0} holdFrames={60} />
        <SpeechBubble speaker="GV" tail="bottom">
          Ghi chú nhanh
        </SpeechBubble>
        <TopicPillBar items={[{label: 'Toán 12', highlighted: true}]} />
      </div>
    );
    expect(html).toContain('Mẹo giải nhanh');
    expect(html).toContain('Tiêu đề mục');
    expect(html).toContain('Thông báo nổi');
    expect(html).toContain('Toán 12');
  });

  it('auto-dismisses FloatingNotice outside its active frame window', () => {
    const before = wrap(<FloatingNotice message="Hidden" delayFrames={20} holdFrames={30} />, 5);
    const during = wrap(<FloatingNotice message="Visible" delayFrames={20} holdFrames={30} />, 35);
    const after = wrap(<FloatingNotice message="Gone" delayFrames={20} holdFrames={30} />, 90);
    expect(before).not.toContain('Hidden');
    expect(during).toContain('Visible');
    expect(after).not.toContain('Gone');
  });
});
