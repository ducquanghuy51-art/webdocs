var e=`import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  getPlatformProfile,
  PLATFORM_PROFILES,
  resolvePlatformSafeArea,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {
  SocialFeedStage,
  SplitFrame,
  VerticalShortStage,
  YoutubeLandscapeStage,
} from '@lib/general';

describe('Platform Profiles & Stage Wrappers', () => {
  it('defines accurate dimensions and safeInsets for landscape, vertical 9:16, 4:5, and 1:1', () => {
    const yt = getPlatformProfile('youtube-16x9');
    expect(yt.width).toBe(1920);
    expect(yt.height).toBe(1080);
    expect(yt.orientation).toBe('landscape');
    expect(yt.safeArea).toBe('broadcast-action');

    const tiktok = getPlatformProfile('tiktok-9x16');
    expect(tiktok.width).toBe(1080);
    expect(tiktok.height).toBe(1920);
    expect(tiktok.orientation).toBe('portrait');
    expect(tiktok.safeArea).toBe('social-vertical');
    expect(tiktok.safeInsets.bottom).toBeGreaterThanOrEqual(Math.round(1920 * 0.25));
    expect(tiktok.safeInsets.right).toBeGreaterThanOrEqual(Math.round(1080 * 0.12));

    const feed = getPlatformProfile('facebook-feed-4x5');
    expect(feed.width).toBe(1080);
    expect(feed.height).toBe(1350);
    expect(feed.orientation).toBe('portrait');

    const sq = getPlatformProfile('square-1x1');
    expect(sq.width).toBe(1080);
    expect(sq.height).toBe(1080);
    expect(sq.orientation).toBe('square');

    expect(Object.keys(PLATFORM_PROFILES).length).toBe(7);
    expect(resolvePlatformSafeArea('tiktok-9x16')).toBe('social-vertical');
    expect(resolvePlatformSafeArea('tiktok-9x16', 'none')).toBe('none');
  });

  it('renders YoutubeLandscapeStage, VerticalShortStage (with hookBanner), and SocialFeedStage cleanly', () => {
    const htmlVertical = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1080} height={1920}>
          <VerticalShortStage hookBanner="Hook 3 giây đầu">
            <SplitFrame left={<div>Visual</div>} right={<div>Steps</div>} />
          </VerticalShortStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlVertical).toContain('data-vertical-hook-banner="true"');
    expect(htmlVertical).toContain('Hook 3 giây đầu');
    expect(htmlVertical).toContain('flex-direction:column');

    const htmlLandscape = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1920} height={1080}>
          <YoutubeLandscapeStage>
            <SplitFrame left={<div>Left</div>} right={<div>Right</div>} />
          </YoutubeLandscapeStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlLandscape).toContain('flex-direction:row');

    const htmlFeed = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1080} height={1350}>
          <SocialFeedStage>
            <div>Feed Card</div>
          </SocialFeedStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlFeed).toContain('Feed Card');
  });
});
`;export{e as default};