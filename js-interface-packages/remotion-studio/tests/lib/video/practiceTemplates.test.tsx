import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {validateTemplateProfile, MIN_HOLD_FRAMES} from '@webdocs/domain-visuals/contracts';
import {RenderCapabilitiesProvider, StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import * as practice from '../../../src/lib/video/templates/practice';
import {TEMPLATES_PRACTICE_ITEMS} from '../../../src/app/showcase/catalog/templates/practice.data';

const CASES = [
  [practice.stepDerivationProfile, practice.VideoStepDerivationScene],
  [practice.codeWalkthroughProfile, practice.VideoCodeWalkthroughScene],
  [practice.workedExampleProfile, practice.VideoWorkedExampleScene],
  [practice.summaryChecklistProfile, practice.VideoSummaryChecklistScene],
  [practice.closingQaProfile, practice.VideoClosingQaScene],
  [practice.systemArchitectureProfile, practice.VideoSystemArchitectureScene],
] as const;

const render = (
  Component: React.FC<never>,
  props: object,
  {frame = 419, duration = 420, reducedMotion = false} = {},
) => {
  const Scene = Component as React.FC<object>;
  return renderToStaticMarkup(
    <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
      <StaticFrameProvider frame={frame} fps={30} durationInFrames={duration}>
        <VideoThemeProvider theme="editorial">
          <Scene {...props} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    </RenderCapabilitiesProvider>,
  ).replace(/<div data-video-scene-progress[^>]*><\/div>/, '');
};

describe.each(CASES)('template luyện tập %#', (profile, Component) => {
  const C = Component as React.FC<never>;
  const {typical, shortest, longest} = profile.samples;

  it('hồ sơ đủ và ba mẫu không báo lỗi', () => {
    expect(validateTemplateProfile(profile as Parameters<typeof validateTemplateProfile>[0])).toEqual([]);
    for (const sample of [typical, shortest, longest]) {
      expect(render(C, sample)).not.toContain('role="alert"');
    }
  });

  it('trang demo chép đúng ví dụ, mô tả và thời lượng của hồ sơ', () => {
    const item = TEMPLATES_PRACTICE_ITEMS.find((entry) => entry.id.endsWith(profile.id))!;
    expect(item.usageCode).toBe(profile.docs.jsx);
    expect(item.summary).toBe(profile.purposeVi);
    expect(item.durationInFrames).toBe(profile.rules.enterFrames + profile.rules.holdFrames);
    const described = Object.fromEntries(item.props.map((prop) => [prop.name, prop.description]));
    expect(described).toMatchObject(profile.fields);
  });

  it('thiếu dữ liệu thì báo lỗi, không tự lấp mẫu', () => {
    expect(render(C, {title: 'Thiếu'})).toContain('data-template-error');
  });

  it('dựng xong đúng khung đã khai, giữ yên khung cuối', () => {
    const last = render(C, typical);
    expect(render(C, typical, {frame: profile.rules.enterFrames})).toBe(last);
    for (const duration of [420, 150, 90]) {
      const end = render(C, typical, {frame: duration - 1, duration});
      expect(render(C, typical, {frame: Math.max(0, duration - MIN_HOLD_FRAMES), duration})).toBe(end);
      expect(end).not.toMatch(/opacity:0(?![.\d])/);
    }
    expect(render(C, typical, {frame: 0, reducedMotion: true})).toBe(last);
  });
});
