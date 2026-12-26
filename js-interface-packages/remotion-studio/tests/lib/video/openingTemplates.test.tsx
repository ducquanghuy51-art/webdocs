import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {checkTemplateProps, MIN_HOLD_FRAMES, validateTemplateProfile} from '@webdocs/domain-visuals/contracts';
import {RenderCapabilitiesProvider, StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import * as opening from '../../../src/lib/video/templates/opening';

const CASES = [
  [opening.lessonIntroProfile, opening.VideoLessonIntroScene],
  [opening.agendaRoadmapProfile, opening.VideoAgendaRoadmapScene],
  [opening.sectionDividerProfile, opening.VideoSectionDividerScene],
  [opening.narrativeHookProfile, opening.VideoNarrativeHookScene],
] as const;

describe.each(CASES)('template mở đầu %#', (profile, Scene) => {
  const Component = Scene as React.FC<object>;
  const render = (props: object, frame = 449, reducedMotion = false) =>
    renderToStaticMarkup(
      <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
        <StaticFrameProvider frame={frame} fps={30} durationInFrames={450}>
          <VideoThemeProvider theme="editorial">
            <Component {...props} />
          </VideoThemeProvider>
        </StaticFrameProvider>
      </RenderCapabilitiesProvider>,
    ).replace(/<div data-video-scene-progress[^>]*><\/div>/, '');
  const {typical, shortest, longest} = profile.samples;

  it('hồ sơ đủ, ba mẫu trong sức chứa và không báo lỗi', () => {
    expect(validateTemplateProfile(profile as never)).toEqual([]);
    for (const sample of [typical, shortest, longest]) {
      expect(checkTemplateProps('video', profile.id, {...sample}, profile.capacity)).toEqual([]);
      expect(render(sample)).not.toContain('role="alert"');
    }
  });

  it('thiếu dữ liệu thì báo lỗi, không tự điền', () => {
    expect(render({title: 'Chỉ có tiêu đề'})).toContain('data-template-error');
  });

  it('dựng xong đúng khung đã khai, giữ yên và giảm chuyển động ra khung cuối', () => {
    const last = render(typical);
    expect(render(typical, profile.rules.enterFrames)).toBe(last);
    expect(render(typical, profile.rules.enterFrames - 12)).not.toBe(last);
    expect(render(typical, 450 - MIN_HOLD_FRAMES)).toBe(last);
    expect(render(typical, 0, true)).toBe(last);
    expect(last).not.toMatch(/opacity:0[;"]/);
  });
});
