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
  CalcCoordinatePlane,
  CalcPointMarker,
  CalcTangentLine,
} from '@lib/math';
import {computeDerivative, createFunction, solveTangentLines} from 'fastcalc';

export const TANGENT_AT_POINT_DURATION_FRAMES = 220;

const TangentAtPointScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const f = createFunction('x^3 - 3*x + 1', {id: 'tan-cubic'});
    const deriv = computeDerivative(f, {at: 1});
    const res = solveTangentLines(f, {at: 2});
    const line = res.tangents[0];
    return {f, deriv, line};
  }, []);

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={10}>
          <CalcCoordinatePlane
            targets={[{fn: data.f, fromX: -2.3, toX: 2.6}]}
            domainOptions={{xDomain: [-2.3, 2.6], paddingRatio: 0.12}}
            width={920}
            height={700}
            ariaLabel="Đồ thị hàm bậc ba và tiếp tuyến tại điểm x = 2"
          >
            <CalcAnimatedCurve fn={data.f} fromX={-2.3} toX={2.6} delayFrames={6} durationFrames={32} />
            <CalcTangentLine
              fn={data.f}
              derivativeFn={data.deriv}
              x0={2}
              span={2.4}
              showSlopeTriangle
              slopeTriangleDx={0.45}
              label="y = 9x - 15"
              delayFrames={34}
              durationFrames={34}
            />
            {data.line && (
              <CalcPointMarker
                at={data.line.contactPoint}
                label="M(2, 3)"
                projectToAxes
                delayFrames={30}
              />
            )}
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <Latex latex="y = x^3 - 3x + 1" mathStyle="display" fontSize={36} color={theme.colors.textPrimary} />
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 19, marginBottom: 8}}>Tiếp điểm & Hệ số góc · fastcalc</div>
            <Latex
              latex={`M(2, 3), \\quad y'(2) = ${data.line?.slope ?? 9}`}
              mathStyle="display"
              fontSize={26}
              color={theme.colors.tones.warning.ink}
            />
          </div>
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 19, marginBottom: 8}}>Phương trình tiếp tuyến</div>
            <Latex
              latex={data.line?.latex ?? 'y = 9x - 15'}
              mathStyle="display"
              fontSize={30}
              color={theme.colors.tones.success.ink}
            />
          </div>
        </div>
      }
    />
  );
};

export const TangentAtPointFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tiếp tuyến tại Một điểm"
        subtitle="solveTangentLines(f, {at: 2}) + Tam giác hệ số góc"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={TANGENT_AT_POINT_DURATION_FRAMES - 50}>
      <TangentAtPointScene />
    </Sequence>
  </VideoStageLayout>
);
