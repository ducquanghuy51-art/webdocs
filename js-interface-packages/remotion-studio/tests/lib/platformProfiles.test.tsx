import React from 'react';
import {
  describe,
  expect,
  it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {
  getPlatformProfile,
} from '@lib/video';
import {
  PLATFORM_PROFILES,
  resolvePlatformSafeArea,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoSocialFeedStage,
  VideoVerticalShortStage,
  VideoYoutubeStage,
} from '@lib/video';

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

  it('renders VideoYoutubeStage, VideoVerticalShortStage (with hookBanner), and VideoSocialFeedStage cleanly', () => {
    const htmlVertical = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1080} height={1920}>
          <VideoVerticalShortStage hookBanner="Hook 3 giây đầu">
            <SplitFrame primary={<div>Visual</div>} secondary={<div>Steps</div>} />
          </VideoVerticalShortStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlVertical).toContain('data-vertical-hook-banner="true"');
    expect(htmlVertical).toContain('Hook 3 giây đầu');
    expect(htmlVertical).toContain('flex-direction:column');

    const htmlLandscape = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1920} height={1080}>
          <VideoYoutubeStage>
            <SplitFrame primary={<div>Left</div>} secondary={<div>Right</div>} />
          </VideoYoutubeStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlLandscape).toContain('flex-direction:row');

    const htmlFeed = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={30} durationInFrames={180} fps={30} width={1080} height={1350}>
          <VideoSocialFeedStage>
            <div>Feed Card</div>
          </VideoSocialFeedStage>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(htmlFeed).toContain('Feed Card');
  });
});
