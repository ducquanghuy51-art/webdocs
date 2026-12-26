import React from 'react';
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
import {PhoneStage} from '../shared/PhoneStage';
import {VideoFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {CalcVariationTable} from '@lib/math';

export const VARIATION_RATIONAL_DURATION_FRAMES = 240;

const VariationRationalScene: React.FC = () => {
  const theme = useVideoTheme();

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng biến thiên Hàm Phân thức" subtitle="Tiệm cận đứng ghi vạch đôi, kèm giới hạn hai bên" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', width: '100%'}}>
        <Sequence durationInFrames={95} layout="none">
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
        </Sequence>
        <Sequence from={95} layout="none">
        <Fade inFrames={14}>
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
              delayFrames={7}
              stepFrames={10}
            />
          </div>
        </Fade>
        </Sequence>
      </div>
    </VideoFrame>
  );
};

export const VariationTableRationalFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Bảng biến thiên hàm phân thức"
        subtitle="Một và hai tiệm cận đứng"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={VARIATION_RATIONAL_DURATION_FRAMES - 50}>
      <VariationRationalScene />
    </Sequence>
  </PhoneStage>
);
