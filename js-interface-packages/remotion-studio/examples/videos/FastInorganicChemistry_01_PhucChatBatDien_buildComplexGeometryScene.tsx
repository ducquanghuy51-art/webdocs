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
import {createCoordinationComplex as createInorganicComplex} from 'fastinorganicchemistry';
import {FastSceneView, buildFastInorganicComplexScene} from '../../src/lib/compute';

export const INORGANIC_COMPLEX_DURATION_FRAMES = 240;

const InorganicComplexScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const complex = createInorganicComplex('cu_demo', {
      formula: '[Cu(NH3)4(H2O)2]2+',
      centralMetal: 'Cu',
      oxidationState: 2,
      ligands: [{formula: 'NH3', count: 4}, {formula: 'H2O', count: 2}],
      geometry: 'octahedral',
      color: 'Xanh thẫm',
    });
    const scene = buildFastInorganicComplexScene({
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {complex, scene};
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
              Phức chất Bát diện
            </div>
            <Latex
              latex={`[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <div style={{fontSize: 20, color: theme.colors.accent}}>
              Hình học: {data.complex.geometry} · Màu: {data.complex.color}
            </div>
          </div>
        </Fade>
      }
    />
  );
};

export const InorganicComplexGeometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Phức chất Bát diện"
        subtitle="Tính toán trực tiếp bằng fastinorganicchemistry + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <InorganicComplexScene />
    </Sequence>
  </VideoStageLayout>
);
