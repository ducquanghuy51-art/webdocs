import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {solveProjectileMotion} from 'fastmechanicdynamics';
import {FastSceneView, buildFastMechanicsProjectileScene} from '../../src/lib/compute';

export const MECHANICS_PROJECTILE_DURATION_FRAMES = 240;

const MechanicsProjectileScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const motion = solveProjectileMotion({v0: 20, angleDeg: 45, gravity: 9.81});
    const scene = buildFastMechanicsProjectileScene({
      v0: 20,
      angleDeg: 45,
      gravity: 9.81,
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {motion, scene};
  }, [theme.mode]);

  return (
    <SplitFrame
      ratio={[1.35, 1]}
      primary={
        <Fade inFrames={12} style={{width: '100%'}}>
          <FastSceneView
            scene={data.scene}
            delayFrames={12}
            durationFrames={90}
            style={{width: '100%', height: '100%'}}
          />
        </Fade>
      }
      secondary={
        <Fade inFrames={24}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 20, padding: 24}}>
            <div style={{fontSize: 28, fontWeight: 600, color: theme.colors.textPrimary}}>
              Chuyển động Ném xiên
            </div>
            <Latex
              latex={`v_0 = 20\\text{ m/s},\\quad \\alpha = 45^\\circ,\\quad g = 9.81\\text{ m/s}^2`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`R \\approx ${data.motion.range.toFixed(2)}\\text{ m},\\quad H_{\\max} \\approx ${data.motion.maxHeight.toFixed(2)}\\text{ m}`}
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const MechanicsProjectileMotion: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Chuyển động Ném xiên"
        subtitle="Tính toán trực tiếp bằng fastmechanicdynamics + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <MechanicsProjectileScene />
    </Sequence>
  </VideoStageLayout>
);
