import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import * as video from '@lib/video';

const {VIDEO_TEMPLATE_REGISTRY, getVideoTemplateByPurpose} = video;

const render = (Component: React.FC<any>, props: object) =>
  renderToStaticMarkup(
    <StaticFrameProvider frame={60} fps={30} durationInFrames={120}>
      <VideoThemeProvider theme="modern">
        <Component {...props} />
      </VideoThemeProvider>
    </StaticFrameProvider>,
  );

describe('registry video không tự lấp dữ liệu mẫu', () => {
  it('component trong registry chính là export Video*Scene', () => {
    for (const entry of VIDEO_TEMPLATE_REGISTRY) {
      expect(entry.component, entry.purpose).toBe((video as Record<string, unknown>)[entry.componentName]);
    }
  });

  it('thiếu trường bắt buộc thì báo lỗi', () => {
    for (const entry of VIDEO_TEMPLATE_REGISTRY) {
      expect(render(entry.component, {}), entry.purpose).toContain(`data-template-error="${entry.componentName}"`);
    }
  });

  it('trường tùy chọn bỏ trống thì để trống', () => {
    const entry = getVideoTemplateByPurpose('chemistry-molecular')!;
    const html = render(entry.component, entry.profile.samples.shortest);
    expect(html).not.toContain('data-template-error');
    expect(html).not.toContain('O–C–O');
    expect(html).not.toContain('44,01');
  });
});
