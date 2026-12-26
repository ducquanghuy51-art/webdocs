import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {MIN_HOLD_FRAMES, validateTemplateProfile} from '@webdocs/domain-visuals/contracts';
import {
  RenderCapabilitiesProvider,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import * as analysis from '../../../src/lib/video/templates/analysis';

const CASES = [
  [analysis.splitComparisonProfile, analysis.VideoSplitComparisonScene],
  [analysis.pillarGridProfile, analysis.VideoPillarGridScene],
  [analysis.visualSpotlightProfile, analysis.VideoVisualSpotlightScene],
  [analysis.timelineEvolutionProfile, analysis.VideoTimelineEvolutionScene],
  [analysis.dataStoryChartProfile, analysis.VideoDataStoryChartScene],
  [analysis.processFrameworkProfile, analysis.VideoProcessFrameworkScene],
] as const;

const render = (Scene: React.FC<any>, props: object, frame = 449, reducedMotion = false) =>
  renderToStaticMarkup(
    <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
      <StaticFrameProvider frame={frame} fps={30} durationInFrames={450}>
        <VideoThemeProvider theme="editorial">
          <Scene {...props} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    </RenderCapabilitiesProvider>,
  ).replace(/<div data-video-scene-progress[^>]*><\/div>/, '');

describe.each(CASES.map(([profile, Scene]) => [profile.id, profile, Scene] as const))('%s', (_id, profile, Scene) => {
  const Component = Scene as React.FC<any>;

  it('hồ sơ đủ, ba mẫu không báo lỗi', () => {
    expect(validateTemplateProfile(profile as any)).toEqual([]);
    for (const sample of Object.values(profile.samples)) {
      expect(render(Component, sample)).not.toContain('role="alert"');
    }
  });

  it('giữ yên khung cuối; giảm chuyển động cho ra khung cuối', () => {
    const last = render(Component, profile.samples.typical);
    expect(render(Component, profile.samples.typical, 450 - MIN_HOLD_FRAMES)).toBe(last);
    expect(render(Component, profile.samples.typical, profile.rules.enterFrames)).toBe(last);
    expect(render(Component, profile.samples.typical, 0, true)).toBe(last);
  });

  it('thiếu dữ liệu thì báo lỗi ngay trong cảnh', () => {
    expect(render(Component, {title: 'Thiếu dữ liệu'})).toContain('role="alert"');
  });
});
