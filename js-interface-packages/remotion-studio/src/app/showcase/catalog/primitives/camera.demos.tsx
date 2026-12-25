import React from 'react';
import {
  useVideoTheme,
  useSafeFrame,
} from '@lib/core';
import {
  VideoDepthParallaxStack,
  ParallaxLayer,
  VideoAuroraMeshBackdrop,
  VideoDotGridBackdrop,
  VideoSurfaceCard,
  Latex,
  VideoCameraRig,
  VideoAtmosphericVignette,
  VideoMotionBlurTrail,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoDepthParallaxStackDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={0}>
      <VideoDepthParallaxStack
        perspectivePx={1200}
        driftPx={{x: 56,
  y: 28}}
        driftPeriodSec={4}
        focusZ={0}
        dofBlurMaxPx={3}
        quality="high"
      >
        <ParallaxLayer z={-420} atmosphericFade={0.28}>
          <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
            <VideoAuroraMeshBackdrop intensity={0.9} periodFrames={180} />
            <VideoDotGridBackdrop variant="pattern" spacing={48} intensity={0.7} />
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={0}>
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            <VideoSurfaceCard elevation="lg" padding={48} radius="lg" sheen sheenMode="loop">
              <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16,
  width: 760}}>
                <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.accent}}>
                  Focal Plane · z = 0px
                </div>
                <div style={{fontSize: 42,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                  VideoDepthParallaxStack &amp; ParallaxLayer
                </div>
                <Latex
                  latex="\Delta x(z) = \Delta x_{\text{cam}} \cdot \frac{f}{f - z}"
                  fontSize={36}
                />
              </div>
            </VideoSurfaceCard>
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={190}>
          <div
            style={{
              width: '100%',
  height: '100%',
  position: 'relative',
  pointerEvents: 'none',
  }}
          >
            <div style={{position: 'absolute',
  top: 148,
  right: 165}}>
              <VideoSurfaceCard
                elevation="floating"
                padding={20}
                radius="md"
              >
                <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                  Foreground Layer · z = +190px
                </div>
              </VideoSurfaceCard>
            </div>
            <div style={{position: 'absolute',
  bottom: 156,
  left: 160}}>
              <VideoSurfaceCard elevation="md" padding={18} radius="md">
                <div style={{fontSize: 20,
  fontWeight: 600,
  color: theme.colors.tones.success.ink}}>
                  preserveSize=true · 0px static distortion
                </div>
              </VideoSurfaceCard>
            </div>
          </div>
        </ParallaxLayer>
      </VideoDepthParallaxStack>
    </VideoStageLayout>
  );
};

export const VideoCameraRigDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={0}>
      <VideoCameraRig
        unit="percent"
        keyframes={[
          {atSec: 0,
  x: 50,
  y: 50,
  zoom: 1},
  {atSec: 1.5,
  x: 70,
  y: 36,
  zoom: 1.75},
  {atSec: 3.5,
  x: 30,
  y: 66,
  zoom: 1.55},
  {atSec: 5.0,
  x: 50,
  y: 50,
  zoom: 1},
  ]}
        shakes={[
          {atSec: 1.5,
  durationSec: 0.35,
  amplitudePx: 9,
  direction: [1,
  0]},
  ]}
      >
        <VideoDepthParallaxStack linkCamera perspectivePx={1200}>
          <ParallaxLayer z={-380} atmosphericFade={0.22}>
            <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
              <VideoAuroraMeshBackdrop intensity={0.95} periodFrames={240} />
              <VideoDotGridBackdrop variant="pattern" spacing={48} intensity={0.6} />
            </div>
          </ParallaxLayer>
          <ParallaxLayer z={0}>
            <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
              <div style={{position: 'absolute',
  left: 160,
  top: 140}}>
                <VideoSurfaceCard elevation="md" padding={28} radius="lg">
                  <div style={{fontSize: 30,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                    VideoCameraRig · Pan,
  Zoom &amp; Impact Shake
                  </div>
                </VideoSurfaceCard>
              </div>
              <div style={{position: 'absolute',
  left: 1120,
  top: 240}}>
                <VideoSurfaceCard
                  elevation="lg"
                  padding={32}
                  radius="lg"
                >
                  <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 10}}>
                    <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.accent}}>
                      Focus Target A · t = 1.5s (1.75×)
                    </div>
                    <Latex latex="F = m\frac{dv}{dt}" fontSize={38} />
                  </div>
                </VideoSurfaceCard>
              </div>
              <div style={{position: 'absolute',
  left: 320,
  top: 610}}>
                <VideoSurfaceCard
                  elevation="lg"
                  padding={32}
                  radius="lg"
                >
                  <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 10}}>
                    <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.tones.success.ink}}>
                      Focus Target B · t = 3.5s (1.55×)
                    </div>
                    <Latex latex="\Delta p = \int_{t_1}^{t_2} F(t)\, dt" fontSize={36} />
                  </div>
                </VideoSurfaceCard>
              </div>
            </div>
          </ParallaxLayer>
        </VideoDepthParallaxStack>
      </VideoCameraRig>
      <VideoAtmosphericVignette focusCenter={[50,
  50]} innerRadiusPct={48} outerRadiusPct={98} />
    </VideoStageLayout>
  );
};

const OrbitingOrb: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const angle = (frame / 75) * Math.PI * 2;
  const x = Math.cos(angle) * 290;
  const y = Math.sin(angle * 2) * 120;

  return (
    <div
      style={{
        width: 1920,
  height: 1080,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
    >
      <div
        style={{
          width: 72,
  height: 72,
  borderRadius: 999,
  backgroundColor: theme.colors.accent,
  border: `3px solid ${theme.colors.textPrimary}`,
  transform: `translate3d(${x.toFixed(2)}px,
  ${y.toFixed(2)}px,
  0)`,
  }}
      />
    </div>
  );
};

export const VideoMotionBlurTrailDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout>
      <div
        style={{
          position: 'absolute',
  top: 72,
  fontSize: 34,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  zIndex: 5,
  }}
      >
        VideoMotionBlurTrail v2 (chromatic tintMode · activeStart/End gating)
      </div>
      <VideoMotionBlurTrail
        ghostCount={4}
        stepFrames={2}
        maxOpacity={0.44}
        tintMode="chromatic"
        activeStartFrame={0}
        activeEndFrame={110}
        style={{position: 'absolute',
  inset: 0}}
      >
        <OrbitingOrb />
      </VideoMotionBlurTrail>
    </VideoStageLayout>
  );
};
