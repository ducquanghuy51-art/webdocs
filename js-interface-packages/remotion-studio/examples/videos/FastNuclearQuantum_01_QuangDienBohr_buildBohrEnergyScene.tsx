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
import {
  METAL_WORK_FUNCTIONS,
  computeBohrState,
  computePhotoelectricEffect,
  computeSpectralTransition,
  createAtomBohr,
  createPhotocell,
  createPhoton,
} from 'fastnuclearquantum';
import {FastSceneView, buildFastNuclearBohrScene} from '../../src/lib/compute';

export const NUCLEAR_BOHR_DURATION_FRAMES = 240;

const NuclearBohrScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const h2 = createAtomBohr('H_n2', {atomicNumberZ: 1, levelN: 2});
    const bohr = computeBohrState(h2);
    const hAlpha = computeSpectralTransition(1, 3, 2);
    const cs = METAL_WORK_FUNCTIONS['Cs'];
    const cell = createPhotocell('cell_Cs', {
      material: cs.name,
      workFunctionEv: cs.workFunctionEv,
      quantumEfficiency: 0.02,
    });
    const uv = createPhoton('uv_300', {wavelengthNm: 300});
    const pe = computePhotoelectricEffect(cell, uv);
    const scene = buildFastNuclearBohrScene({
      atomicNumberZ: 1,
      maxLevelN: 5,
      theme: theme.mode === 'light' ? 'sgk-vietnam' : 'cinema-dark',
    });
    return {bohr, hAlpha, pe, scene};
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
              Mẫu Bohr & Hiệu ứng Quang điện
            </div>
            <Latex
              latex={`E_2 = ${data.bohr.energyEv.toFixed(2)}\\text{ eV},\\quad \\lambda_{H_\\alpha} \\approx ${data.hAlpha.wavelengthNm.toFixed(1)}\\text{ nm}`}
              fontSize={26}
              color={theme.colors.textPrimary}
            />
            <Latex
              latex={`K_{\\max} = ${data.pe.maxKineticEnergyEv.toFixed(3)}\\text{ eV}\\ (\\text{Cs},\\ \\lambda = 300\\text{ nm})`}
              fontSize={26}
              color={theme.colors.accent}
            />
          </div>
        </Fade>
      }
    />
  );
};

export const NuclearBohrQuantum: React.FC = () => {
  return (
    <VideoStageLayout>
      <Sequence from={0} durationInFrames={60}>
        <VideoTitleCard
          title="Mẫu Nguyên tử Bohr & Quang điện"
          subtitle="Tính toán trực tiếp bằng fastnuclearquantum + FastSceneView"
        />
      </Sequence>
      <Sequence from={60} durationInFrames={180}>
        <NuclearBohrScene />
      </Sequence>
    </VideoStageLayout>
  );
};
