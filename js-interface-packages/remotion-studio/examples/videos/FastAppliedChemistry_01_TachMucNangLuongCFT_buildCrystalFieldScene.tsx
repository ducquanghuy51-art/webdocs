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
import {analyzeComplexCFT, createCoordinationComplex as createAppliedComplex} from 'fastappliedchemistry';
import {FastSceneView, buildFastAppliedCftScene} from '../../src/lib/compute';

export const APPLIED_CFT_DURATION_FRAMES = 240;

const AppliedCftScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const complex = createAppliedComplex('fe_cn6_demo', {
      formula: '[Fe(CN)6]4-',
      centralMetal: 'Fe',
      oxidationState: 2,
      dElectrons: 6,
      ligand: 'CN-',
      ligandFieldStrength: 'strong',
      coordinationNumber: 6,
      deltaSplittingCm1: 33000,
      pairingEnergyCm1: 17600,
    });
    const cft = analyzeComplexCFT(complex);
    const scene = buildFastAppliedCftScene({
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {cft, scene};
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
              Tách mức Năng lượng Trường tinh thể
            </div>
            <Latex
              latex={`[\\text{Fe}(\\text{CN})_6]^{4-}:\\quad t_{2g}^6\\,e_g^0\\ (\\text{low-spin})`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`\\Delta_o = 33000\\text{ cm}^{-1},\\quad \\text{CFSE} = ${Number(data.cft.cfseInDelta.value).toFixed(1)}\\Delta_o`}
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const AppliedChemistryCft: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Thuyết Trường tinh thể (CFT)"
        subtitle="Tính toán trực tiếp bằng fastappliedchemistry + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <AppliedCftScene />
    </Sequence>
  </VideoStageLayout>
);
