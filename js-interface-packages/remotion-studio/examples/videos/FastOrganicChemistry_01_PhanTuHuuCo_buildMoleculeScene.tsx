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
import {createPresetMolecule} from 'fastorganicchemistry';
import {FastSceneView, buildFastOrganicMoleculeScene} from '../../src/lib/compute';

export const ORGANIC_MOLECULE_DURATION_FRAMES = 240;

const OrganicMoleculeScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const mol = createPresetMolecule('org_demo', 'ethyl-acetate');
    const scene = buildFastOrganicMoleculeScene({
      preset: 'ethyl-acetate',
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {mol, scene};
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
              Cấu trúc Phân tử Hữu cơ
            </div>
            <Latex
              latex={`\\text{CH}_3\\text{COOC}_2\\text{H}_5\\ (\\text{Ethyl Acetate})`}
              fontSize={24}
              color={theme.colors.textPrimary}
            />
            <div style={{fontSize: 20, color: theme.colors.accent}}>
              Số nguyên tử: {data.mol.atoms.length} · Liên kết: {data.mol.bonds.length}
            </div>
          </div>
        </Fade>
      }
    />
  );
};

export const OrganicMoleculeBuilder: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Phân tử Hữu cơ 2D"
        subtitle="Tính toán trực tiếp bằng fastorganicchemistry + FastSceneView"
      />
    </Sequence>
    <Sequence from={60} durationInFrames={180}>
      <OrganicMoleculeScene />
    </Sequence>
  </VideoStageLayout>
);
