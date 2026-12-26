import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {MIN_HOLD_FRAMES, validateTemplateProfile} from '@webdocs/domain-visuals/contracts';
import {RenderCapabilitiesProvider, StaticFrameProvider} from '@lib/core';
import * as stem from '../../../src/lib/video/templates/stem';

const cases = [
  [stem.VideoFunctionAnalysisScene, stem.functionAnalysisProfile],
  [stem.VideoPhysicsForceDiagramScene, stem.physicsForceDiagramProfile],
  [stem.VideoPhysicsExperimentLabScene, stem.physicsExperimentLabProfile],
  [stem.VideoChemistryReactionScene, stem.chemistryReactionProfile],
  [stem.VideoChemistryMolecularScene, stem.chemistryMolecularProfile],
  [stem.VideoAlgorithmTraceScene, stem.algorithmTraceProfile],
] as const;

describe.each(cases.map(([C, profile]) => [profile.id, C, profile] as const))('%s', (_id, C, profile) => {
  const Component = C as unknown as React.FC<Record<string, unknown>>;
  const render = (props: object, frame = 299, reducedMotion = false) =>
    renderToStaticMarkup(
      <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
        <StaticFrameProvider frame={frame} fps={30} durationInFrames={300}>
          <Component {...(props as Record<string, unknown>)} />
        </StaticFrameProvider>
      </RenderCapabilitiesProvider>,
    ).replace(/<div data-video-scene-progress[^>]*><\/div>/, '');

  it('hồ sơ đủ và ba mẫu không báo lỗi', () => {
    expect(validateTemplateProfile(profile as never)).toEqual([]);
    for (const sample of Object.values(profile.samples)) {
      expect(render(sample)).not.toContain('role="alert"');
    }
  });

  it('giữ yên khung cuối, giảm chuyển động cho ra khung cuối', () => {
    const {typical} = profile.samples;
    const last = render(typical);
    expect(render(typical, 300 - MIN_HOLD_FRAMES)).toBe(last);
    expect(render(typical, profile.rules.enterFrames)).toBe(last);
    expect(render(typical, 0, true)).toBe(last);
  });

  it('thiếu tiêu đề thì báo lỗi ngay trong cảnh', () => {
    expect(render({})).toContain('role="alert"');
  });
});
