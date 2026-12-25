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
  CalcAnimatedCurve,
  CalcAsymptoteLine,
  CalcCoordinatePlane,
  CalcVariationTable,
} from '@lib/math';
import {
  buildVariationModel,
  computeAsymptotes,
  createFunction,
} from 'fastcalc';
import {fromFastCalcAsymptoteLines, fromFastCalcVariation} from '../../src/lib/compute';

export const RATIONAL_SURVEY_DURATION_FRAMES = 300;

const RationalSurveyScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const f = createFunction('(x^2 + 1) / (x - 1)', {id: 'rational-survey'});
    const asym = computeAsymptotes(f, {range: [-3, 5]});
    const asymLines = fromFastCalcAsymptoteLines(asym);
    const model = buildVariationModel(f, [-3, 5]);
    const variation = fromFastCalcVariation(model);
    return {f, asym, asymLines, variation};
  }, []);

  return (
    <SplitFrame
      ratio={[1.1, 1.1]}
      primary={
        <Fade inFrames={12}>
          <CalcCoordinatePlane
            targets={[{fn: data.f, fromX: -3, toX: 5, asymptotes: data.asym}]}
            domainOptions={{xDomain: [-3, 5], asymptotes: data.asym, maxAbsY: 16, paddingRatio: 0.12}}
            width={880}
            height={700}
            ariaLabel="Đồ thị hàm phân thức (x^2+1)/(x-1) cùng tiệm cận đứng và tiệm cận xiên"
          >
            {data.asymLines.map((line, idx) => (
              <CalcAsymptoteLine key={idx} {...line} delayFrames={14 + idx * 8} />
            ))}
            <CalcAnimatedCurve
              fn={data.f}
              fromX={-3}
              toX={5}
              asymptotes={data.asym}
              discontinuityThreshold={14}
              delayFrames={10}
              durationFrames={44}
            />
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, paddingRight: 20}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 20}}>Hàm phân thức hữu tỉ · fastcalc</div>
            <Latex latex="y = \frac{x^2 + 1}{x - 1}" mathStyle="display" fontSize={36} color={theme.colors.textPrimary} />
          </div>
          <CalcVariationTable
            nodes={data.variation.nodes}
            intervals={data.variation.intervals}
            width={760}
            revealMode="sequential"
            delayFrames={12}
            stepFrames={8}
          />
          <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <Latex
              latex={`\\text{TCĐ: } x = 1 \\quad | \\quad \\text{Tiệm cận phát hiện: } ${data.asymLines.length}`}
              fontSize={22}
              color={theme.colors.accent}
            />
          </div>
        </div>
      }
    />
  );
};

export const RationalSurveyFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Khảo sát Hàm phân thức"
        subtitle="buildVariationModel + computeAsymptotes + Auto Bounding Box"
        fadeInFrames={16}
        outFrames={10}
        totalFrames={60}
      />
    </Sequence>
    <Sequence from={60} durationInFrames={RATIONAL_SURVEY_DURATION_FRAMES - 60}>
      <RationalSurveyScene />
    </Sequence>
  </VideoStageLayout>
);
