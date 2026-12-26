import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
  VideoSectionHeader,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {CalcVariationTable} from '@lib/math';
import {buildVariationModel, createFunction} from 'fastcalc';
import {fromFastCalcVariation} from '../../src/lib/compute';

export const VARIATION_RATIONAL_DURATION_FRAMES = 240;

const VariationRationalScene: React.FC = () => {
  const theme = useVideoTheme();
  const rat21 = useMemo(() => {
    const f = createFunction('(x^2 + 1) / (x - 1)', {id: 'vt-rat-21'});
    return fromFastCalcVariation(buildVariationModel(f, [-3, 5]));
  }, []);

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng biến thiên Hàm Phân thức" subtitle="Tiệm cận đứng (||), giới hạn trái/phải và nhiều khoảng biến thiên" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={12}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex="y = \frac{2x + 1}{x - 1} \quad (\text{TCĐ } x = 1,\; \text{TCN } y = 2)" mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <CalcVariationTable
              width={1120}
              nodes={[
                {x: '-\\infty', derivativeMark: 'none', yValue: '2', yPosition: 'top'},
                {
                  x: '1',
                  derivativeMark: 'double-bar',
                  yDoubleBar: true,
                  yLeft: '-\\infty',
                  yLeftPosition: 'bottom',
                  yRight: '+\\infty',
                  yRightPosition: 'top',
                },
                {x: '+\\infty', derivativeMark: 'none', yValue: '2', yPosition: 'bottom'},
              ]}
              intervals={[
                {sign: '-', trend: 'down'},
                {sign: '-', trend: 'down'},
              ]}
              revealMode="sequential"
              delayFrames={6}
              stepFrames={10}
            />
          </div>
        </Fade>
        <Fade inFrames={14} delayFrames={45}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex="y = \frac{x}{x^2 - 1} \quad (\text{2 TCĐ } x = \pm 1)" mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <CalcVariationTable
              width={1120}
              nodes={[
                {x: '-\\infty', derivativeMark: 'none', yValue: '0', yPosition: 'top'},
                {
                  x: '-1',
                  derivativeMark: 'double-bar',
                  yDoubleBar: true,
                  yLeft: '-\\infty',
                  yLeftPosition: 'bottom',
                  yRight: '+\\infty',
                  yRightPosition: 'top',
                },
                {
                  x: '1',
                  derivativeMark: 'double-bar',
                  yDoubleBar: true,
                  yLeft: '-\\infty',
                  yLeftPosition: 'bottom',
                  yRight: '+\\infty',
                  yRightPosition: 'top',
                },
                {x: '+\\infty', derivativeMark: 'none', yValue: '0', yPosition: 'bottom'},
              ]}
              intervals={[
                {sign: '-', trend: 'down'},
                {sign: '-', trend: 'down'},
                {sign: '-', trend: 'down'},
              ]}
              revealMode="sequential"
              delayFrames={48}
              stepFrames={10}
            />
          </div>
        </Fade>
        <div style={{color: theme.colors.textSecondary, fontSize: 18}}>
          <Latex latex={`\\text{Số cột từ buildVariationModel((x^2+1)/(x-1)): } ${rat21.nodes.length}`} fontSize={20} color={theme.colors.accent} />
        </div>
      </div>
    </VideoFrame>
  );
};

export const VariationTableRationalFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="CalcVariationTable · Hàm Phân thức"
        subtitle="Xử lý vạch đôi tiệm cận đứng và giới hạn trái/phải"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={VARIATION_RATIONAL_DURATION_FRAMES - 50}>
      <VariationRationalScene />
    </Sequence>
  </VideoStageLayout>
);
