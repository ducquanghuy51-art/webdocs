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
import {PhoneStage} from '../shared/PhoneStage';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcShadedArea,
  CalcTangentLine,
} from '@lib/math';
import {
  computeAntiderivative,
  computeDerivative,
  computeIntegral,
  createFunction,
} from 'fastcalc';

export const CALCULUS_FASTCALC_DURATION_FRAMES = 300;

const CalculusFastCalcScene: React.FC = () => {
  const theme = useVideoTheme();
  const result = useMemo(() => {
    const f = createFunction('x^2', {id: 'calculus-x-squared'});
    const derivative = computeDerivative(f, {at: 1});
    const antiderivative = computeAntiderivative(f);
    const definiteIntegral = computeIntegral(f, {range: [0, 2], steps: 400});
    return {f, derivative, antiderivative, definiteIntegral};
  }, []);

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={12}>
          <CalcCoordinatePlane
            targets={[{fn: result.f, fromX: -0.35, toX: 2.45}]}
            domainOptions={{xDomain: [-0.35, 2.45], paddingRatio: 0.1, includeOrigin: true}}
            width={700}
            height={560}
            ariaLabel="Đồ thị y bằng x bình phương, tiếp tuyến tại x bằng 1 và diện tích tích phân từ 0 đến 2"
          >
            <CalcShadedArea fn={result.f} fromX={0} toX={2} delayFrames={30} durationFrames={48} />
            <CalcAnimatedCurve
              fn={result.f}
              fromX={-0.15}
              toX={2.2}
              delayFrames={8}
              durationFrames={36}
            />
            <CalcTangentLine
              fn={result.f}
              derivativeFn={result.derivative}
              x0={1}
              span={1.7}
              showSlopeTriangle
              slopeTriangleDx={0.55}
              label="f'(1)=2"
              delayFrames={52}
              durationFrames={35}
            />
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, paddingRight: 24}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 21}}>Hàm số</div>
            <Latex latex="f(x)=x^2" fontSize={42} color={theme.colors.textPrimary} />
          </div>
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 19, marginBottom: 8}}>Đạo hàm tại x = 1 · fastcalc</div>
            <Latex latex={`f'(x)=${(result.derivative.expr ?? '2x').replace(/\s*\*\s*/g, '')}`} fontSize={34} color={theme.colors.tones.warning.ink} />
            <div style={{color: theme.colors.textPrimary, fontSize: 22, marginTop: 8}}>
              <Latex latex={`f'(1) = ${result.derivative.value?.toFixed(2) ?? '2.00'}`} fontSize={24} color={theme.colors.textPrimary} />
            </div>
          </div>
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 19, marginBottom: 8}}>Nguyên hàm và diện tích · fastcalc</div>
            <Latex latex={`F(x)=${result.antiderivative.latex ?? '\\frac{x^3}{3}'}`} fontSize={32} color={theme.colors.tones.success.ink} />
            <div style={{marginTop: 8}}>
              <Latex latex="\int_0^2 x^2 \, dx = F(2) - F(0) = \frac{8}{3}" fontSize={26} color={theme.colors.textPrimary} />
            </div>
            <div style={{color: theme.colors.textSecondary, fontSize: 20, marginTop: 8}}>
              Simpson: {result.definiteIntegral.value.toFixed(6)}
            </div>
          </div>
        </div>
      }
    />
  );
};

export const CalculusFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard title="Đạo hàm & Tích phân" subtitle="Tiếp tuyến tại x = 1 và diện tích từ 0 đến 2" fadeInFrames={16} outFrames={10} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={CALCULUS_FASTCALC_DURATION_FRAMES - 60}>
      <CalculusFastCalcScene />
    </Sequence>
  </PhoneStage>
);
