import {describe, expect, it} from 'vitest';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  DEFAULT_THEME,
  VideoThemeProvider,
  StaticFrameProvider,
} from '../../../src/lib/core/index';
import {
  CALLOUT_TONE_LABELS,
  VideoCallout,
  VideoSectionHeader,
  VideoFloatingNotice,
  VideoSpeechBubble,
  VideoTopicPillBar,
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
        <VideoCallout tone="success" variant="subtle">
          Mẹo giải nhanh
        </VideoCallout>
        <VideoSectionHeader badge="01" eyebrow="Kicker" title="Tiêu đề mục" />
        <VideoFloatingNotice message="Thông báo nổi" delayFrames={0} holdFrames={60} />
        <VideoSpeechBubble speaker="GV" tail="bottom">
          Ghi chú nhanh
        </VideoSpeechBubble>
        <VideoTopicPillBar items={[{label: 'Toán 12', highlighted: true}]} />
      </div>
    );
    expect(html).toContain('Mẹo giải nhanh');
    expect(html).toContain('Tiêu đề mục');
    expect(html).toContain('Thông báo nổi');
    expect(html).toContain('Toán 12');
  });

  it('auto-dismisses VideoFloatingNotice outside its active frame window', () => {
    const before = wrap(<VideoFloatingNotice message="Hidden" delayFrames={20} holdFrames={30} />, 5);
    const during = wrap(<VideoFloatingNotice message="Visible" delayFrames={20} holdFrames={30} />, 35);
    const after = wrap(<VideoFloatingNotice message="Gone" delayFrames={20} holdFrames={30} />, 90);
    expect(before).not.toContain('Hidden');
    expect(during).toContain('Visible');
    expect(after).not.toContain('Gone');
  });

  it('VideoCallout: mỗi sắc thái một biểu tượng, một tên và màu riêng của theme', () => {
    const tones = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
    const icons = tones.map((tone) => {
      const html = wrap(<VideoCallout tone={tone}>Nội dung</VideoCallout>);
      expect(html).toContain(`aria-label="${CALLOUT_TONE_LABELS[tone]}"`);
      expect(html).toContain(DEFAULT_THEME.colors.tones[tone].ink);
      return /<svg.*?>(.*?)<\/svg>/s.exec(html)![1];
    });
    expect(new Set(icons).size).toBe(tones.length);
    expect(new Set(tones.map((tone) => CALLOUT_TONE_LABELS[tone])).size).toBe(tones.length);
  });

  it('VideoCallout: không có biểu tượng thì viết tên sắc thái, có tiêu đề thì dùng tiêu đề', () => {
    expect(wrap(<VideoCallout tone="danger" showIcon={false}>Nội dung</VideoCallout>)).toContain('Cảnh báo');
    const titled = wrap(<VideoCallout tone="danger" showIcon={false} title="Sai ở đâu">Nội dung</VideoCallout>);
    expect(titled).toContain('Sai ở đâu');
    expect(titled).not.toContain('Cảnh báo');
  });

  it('VideoCallout: chữ có công thức được dựng, và hộp đứng yên sau khi vào cảnh', () => {
    const at = (frame: number) => wrap(<VideoCallout delayFrames={10}>{'Có $x^2$'}</VideoCallout>, frame);
    expect(at(60)).toContain('class="katex"');
    expect(at(0)).toContain('opacity:0');
    expect(at(28)).toBe(at(60));
  });
});
