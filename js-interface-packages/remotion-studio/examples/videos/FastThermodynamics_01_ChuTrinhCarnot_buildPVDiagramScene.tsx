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
import {createCarnotCycle} from 'fastthermodynamics';
import {FastSceneView, buildFastThermoCarnotScene} from '../../src/lib/compute';

export const THERMO_CARNOT_DURATION_FRAMES = 240;

const ThermoCarnotScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const cycle = createCarnotCycle('carnot_demo', {Th: 600, Tc: 300, V1: 0.005, V2: 0.01});
    const scene = buildFastThermoCarnotScene({
      thK: 600,
      tcK: 300,
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {cycle, scene};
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
              Chu trình Carnot (p–V)
            </div>
            <Latex
              latex={`T_H = 600\\text{ K},\\quad T_C = 300\\text{ K}`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`\\eta = 1 - \\frac{T_C}{T_H} = ${((1 - 300 / 600) * 100).toFixed(1)}\\%`}
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const ThermoCarnotCycle: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Chu trình Carnot"
        subtitle="Tính toán trực tiếp bằng fastthermodynamics + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <ThermoCarnotScene />
    </Sequence>
  </VideoStageLayout>
);
