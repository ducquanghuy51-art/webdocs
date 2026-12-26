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
import {computeElectronConfiguration, locateInPeriodicTable} from 'fastgeneralchemistry';
import {FastSceneView, buildFastGeneralBohrScene} from '../../src/lib/compute';

export const CHEMISTRY_BOHR_DURATION_FRAMES = 240;

const ChemistryBohrScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const cfg = computeElectronConfiguration(12);
    const periodic = locateInPeriodicTable(12);
    const scene = buildFastGeneralBohrScene({
      atomicNumberZ: 12,
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {cfg, periodic, scene};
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
              Cấu tạo Nguyên tử Mg (Z = 12)
            </div>
            <Latex
              latex={`\\text{Cấu hình: } ${data.cfg.condensedNotation}`}
              fontSize={26}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`\\text{Chu kỳ } ${data.periodic.period},\\ \\text{Nhóm } ${data.periodic.group}`}
              fontSize={26}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const ChemistryBohrAtom: React.FC = () => {
  return (
    <VideoStageLayout>
      <Sequence from={0} durationInFrames={60}>
        <VideoTitleCard
          title="Cấu tạo Nguyên tử Bohr (Mg)"
          subtitle="Tính toán trực tiếp bằng fastgeneralchemistry + FastSceneView"
        />
      </Sequence>
      <Sequence from={60} durationInFrames={180}>
        <ChemistryBohrScene />
      </Sequence>
    </VideoStageLayout>
  );
};
