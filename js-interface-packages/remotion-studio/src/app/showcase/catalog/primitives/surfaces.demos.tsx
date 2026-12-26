import React from 'react';
import {useVideoTheme} from '@lib/core';
import {
  VideoAuroraMeshBackdrop,
  VideoDotGridBackdrop,
  VideoSurfaceCard,
  Latex,
  VideoShimmerSheen,
  VideoTiltCard3D,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoSurfaceCardDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <VideoAuroraMeshBackdrop intensity={1} periodFrames={180} />
      <VideoDotGridBackdrop variant="pattern" intensity={0.45} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 32,
  width: '100%',
  maxWidth: 1620,
  }}
      >
        <div style={{fontSize: 40,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoSurfaceCard — Liquid Glass Elevations &amp; 45° Rim Bevel
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 28}}>
          {(['sm',
  'md',
  'lg',
  'floating'] as const).map((level,
  idx) => (
            <VideoSurfaceCard
              key={level}
              elevation={level}
              rimLight
              sheen={idx === 2 || idx === 3}
              sheenMode="loop"
              delayFrames={idx * 10}
              radius="lg"
              padding={30}
            >
              <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                <div
                  style={{
                    fontSize: 20,
  fontWeight: 600,
  color: theme.colors.accent,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  }}
                >
                  elevation=&quot;{level}&quot;
                </div>
                <Latex
                  latex={
                    idx === 0
                      ? 'E = mc^2'
                      : idx === 1
                        ? '\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}'
                        : idx === 2
                          ? 'i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H}\\psi'
                          : 'e^{i\\pi} + 1 = 0'
                  }
                  fontSize={28}
                />
                <div style={{fontSize: 19,
  color: theme.colors.textSecondary,
  lineHeight: 1.45}}>
                  Theme-aware elevation shadow + contrast-safe fast fallback.
                </div>
              </div>
            </VideoSurfaceCard>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoShimmerSheenDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop intensity={0.85} periodFrames={180} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 44,
  width: '100%',
  maxWidth: 1500,
  }}
      >
        <VideoShimmerSheen mode="loop" periodSec={2.4} pauseRatio={0.35} radius="lg">
          <VideoSurfaceCard elevation="lg" padding={42} radius="lg">
            <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
              <div style={{fontSize: 24,
  fontWeight: 600,
  color: theme.colors.accent}}>
                mode=&quot;loop&quot; · pauseRatio=0.35
              </div>
              <div style={{fontSize: 34,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                Keynote Specular Pass
              </div>
              <Latex latex="\int_{-\infty}^{\infty} e^{-x^2}\, dx = \sqrt{\pi}" fontSize={36} />
            </div>
          </VideoSurfaceCard>
        </VideoShimmerSheen>

        <VideoShimmerSheen mode="impulse" delayFrames={18} durationFrames={32} radius="lg">
          <VideoSurfaceCard elevation="lg" padding={42} radius="lg">
            <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
              <div style={{fontSize: 24,
  fontWeight: 600,
  color: theme.colors.tones.success.ink}}>
                mode=&quot;impulse&quot; · delayFrames=18
              </div>
              <div style={{fontSize: 34,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                Single Keyframe Glint
              </div>
              <Latex latex="\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ" fontSize={36} />
            </div>
          </VideoSurfaceCard>
        </VideoShimmerSheen>
      </div>
    </VideoStageLayout>
  );
};

export const VideoTiltCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop intensity={0.95} periodFrames={180} />
      <div style={{position: 'relative',
  zIndex: 1,
  display: 'flex',
  gap: 48,
  alignItems: 'center'}}>
        <VideoTiltCard3D
          mode="entrance"
          delayFrames={4}
          padding={40}
          radius="lg"
          elevation="lg"
          rimLight
          shimmer
          shimmerMode="impulse"
        >
          <div style={{width: 440,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 32,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
              Entrance Tilt + Rim Light
            </div>
            <div style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
              Powered by VideoSurfaceCard,
  Fresnel specular tracking,
  and theme elevationShadows.
            </div>
          </div>
        </VideoTiltCard3D>
        <VideoTiltCard3D
          mode="float"
          maxRotateX={7}
          maxRotateY={9}
          periodFrames={110}
          padding={40}
          radius="lg"
          elevation="floating"
          rimLight
        >
          <div style={{width: 440,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 32,
  fontWeight: 600,
  color: theme.colors.accent}}>
              Ambient Float + Fresnel
            </div>
            <Latex latex="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle" fontSize={32} />
          </div>
        </VideoTiltCard3D>
      </div>
    </VideoStageLayout>
  );
};
