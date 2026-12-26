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
import {analyzeEmWave, createEmWave} from 'fastelectromagnetics';
import {FastSceneView, buildFastEmWaveScene} from '../../src/lib/compute';

export const EM_WAVE_DURATION_FRAMES = 240;

const EmWaveScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const wave = createEmWave('em_demo', {
      frequency: 1e8,
      electricAmplitude: 60,
    });
    const analysis = analyzeEmWave(wave);
    const scene = buildFastEmWaveScene({
      frequencyHz: 1e8,
      electricAmplitude: 60,
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {analysis, scene};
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
              Sóng Điện từ Lan truyền
            </div>
            <Latex
              latex={`f = 100\\text{ MHz},\\quad E_0 = 60\\text{ V/m}`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`\\lambda = ${data.analysis.wavelength.toFixed(2)}\\text{ m}`}
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const ElectromagneticsWave: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Sóng Điện từ (E ⊥ B)"
        subtitle="Tính toán trực tiếp bằng fastelectromagnetics + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <EmWaveScene />
    </Sequence>
  </VideoStageLayout>
);
