import React from 'react';
import {
  useVideoTheme,
  useSafeVideoConfig,
  StaticFrameProvider,
} from '@lib/core';
import {
  VideoAuroraMeshBackdrop,
  VideoCallout,
  VideoDotGridBackdrop,
  Latex,
  VideoTitleCard,
} from '@lib/primitives';
import {
  useStageContext,
  VideoStageLayout,
  VideoSafeAreaBox,
  VideoStepBadge,
  VideoLowerThird,
  VideoYoutubeStage,
  VideoVerticalShortStage,
  VideoSocialFeedStage,
} from '@lib/video';
import {SplitFrame} from '@lib/general';

const StageInfoBadge: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  return (
    <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16,
  paddingTop: 52,
  paddingLeft: 12}}>
      <div style={{fontSize: 48,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
        VideoStageLayout &amp; Safe-Area Context
      </div>
      <div style={{fontSize: 28,
  color: theme.colors.textSecondary}}>
        orientation: {stage.orientation} · aspect: {stage.aspectRatio.toFixed(2)} · safeArea:{' '}
        {stage.safeArea} ({stage.safeInsets.left}px H / {stage.safeInsets.top}px V)
      </div>
    </div>
  );
};

export const StageLayoutDemo: React.FC = () => {
  const {width,
  height} = useSafeVideoConfig();
  const preset = height > width ? 'social-vertical' : 'broadcast-title';
  return (
    <VideoStageLayout safeArea={preset} applySafeInsets showSafeGuides align="start">
      <StageInfoBadge />
    </VideoStageLayout>
  );
};

export const SafeAreaBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  const landscapeScale = 0.56;
  const portraitScale = 0.45;
  return (
    <VideoStageLayout padding={48}>
      <div
        style={{
          display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 48,
  width: '100%',
  height: '100%',
  }}
      >
        <div
          style={{
            position: 'relative',
  width: Math.round(1920 * landscapeScale),
  height: Math.round(1080 * landscapeScale),
  borderRadius: theme.radius.lg,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  flexShrink: 0,
  }}
        >
          <div
            style={{
              width: 1920,
  height: 1080,
  transform: `scale(${landscapeScale})`,
  transformOrigin: 'top left',
  }}
          >
            <StaticFrameProvider frame={120} width={1920} height={1080} fps={30}>
              <VideoStageLayout safeArea="broadcast-title" showSafeGuides>
                <VideoAuroraMeshBackdrop intensity={0.7} />
                <VideoSafeAreaBox>
                  <VideoCallout title="16:9 Broadcast Title Safe">
                    Full-bleed backdrop stays edge-to-edge while VideoSafeAreaBox pads foreground copy cleanly inside TV/Player safe margins.
                  </VideoCallout>
                </VideoSafeAreaBox>
              </VideoStageLayout>
            </StaticFrameProvider>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
  width: Math.round(1080 * portraitScale),
  height: Math.round(1920 * portraitScale),
  borderRadius: theme.radius.lg + 4,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  flexShrink: 0,
  }}
        >
          <div
            style={{
              width: 1080,
  height: 1920,
  transform: `scale(${portraitScale})`,
  transformOrigin: 'top left',
  }}
          >
            <StaticFrameProvider frame={120} width={1080} height={1920} fps={30}>
              <VideoStageLayout safeArea="social-vertical" showSafeGuides>
                <VideoDotGridBackdrop variant="pattern" />
                <VideoSafeAreaBox justify="center">
                  <SplitFrame
                    padding={24}
                    gap={24}
                    primary={
                      <VideoStepBadge
                        step="9:16"
                        label="Auto Portrait Stack"
                        description="Avoids Shorts/Reels HUD"
                      />
                    }
                    secondary={
                      <VideoCallout title="Vertical Safe">
                        <Latex latex="\int_a^b f(x)\,
  dx = F(b) - F(a)" fontSize={36} />
                      </VideoCallout>
                    }
                  />
                </VideoSafeAreaBox>
              </VideoStageLayout>
            </StaticFrameProvider>
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const LowerThirdDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-title'} showSafeGuides={isPortrait}>
      <div style={{fontSize: 42,
  fontWeight: 600,
  color: theme.colors.textSecondary}}>
        Main Video Canvas
      </div>
      <VideoLowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem of Calculus"
        position="bottom-left"
        delayFrames={8}
        outFrames={12}
        totalFrames={90}
      />
    </VideoStageLayout>
  );
};

export const StepBadgeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout align="start" padding={160}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 40}}>
        <VideoStepBadge
          step={1}
          label="Define the interval"
          description="Set integration bounds from x = 0 to x = 2."
          delayFrames={4}
        />
        <VideoStepBadge
          step={2}
          label="Compute the antiderivative"
          description="Apply the power rule to find F(x) = x³/3."
          delayFrames={24}
          accentColor={theme.colors.tones.warning.ink}
        />
        <VideoStepBadge
          step={3}
          label="Evaluate the bounds"
          description="Subtract F(0) from F(2) to obtain 8/3."
          delayFrames={44}
          accentColor={theme.colors.tones.success.ink}
        />
      </div>
    </VideoStageLayout>
  );
};

export const VideoYoutubeStageDemo: React.FC = () => (
      <VideoYoutubeStage>
        <VideoTitleCard title="YouTube 16:9" subtitle="broadcast-action safe area (1920×1080)" />
      </VideoYoutubeStage>
    );

export const VideoVerticalShortStageDemo: React.FC = () => (
      <VideoVerticalShortStage hookBanner="Hook 3 giây đầu">
        <VideoTitleCard title="Shorts 9:16" subtitle="Tự né HUD TikTok / Reels / Shorts" />
      </VideoVerticalShortStage>
    );

export const VideoSocialFeedStageDemo: React.FC = () => (
      <VideoSocialFeedStage>
        <VideoTitleCard title="Feed 4:5" subtitle="Tối ưu cho Facebook / Instagram Feed" />
      </VideoSocialFeedStage>
    );
