import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
  VideoTitleCard,
} from '@lib/primitives';
import {
  VideoVerticalShortStage,
} from '@lib/video';
import {
  GeoAngle,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createPoint, createTriangle} from 'fastgeo';

export const VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES = 180;

const VerticalPythagoreScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 0, 3);
    const C = createPoint('C', 4, 0);
    const triangle = createTriangle('ABC', A, B, C);
    const c = computeDistance(A, B).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const a = computeDistance(B, C).value ?? 0;
    const bounds: GeoBoundableInput[] = [triangle];
    return {A, B, C, triangle, bounds, a, b, c};
  }, []);

  const formulas = [
    {latex: 'BC^2 = AB^2 + AC^2', note: `Hai cạnh góc vuông: AB = ${model.c}, AC = ${model.b}`, delayFrames: 8},
    {latex: 'BC = \\sqrt{3^2 + 4^2} = 5', note: 'Cạnh huyền dài 5', delayFrames: 50},
  ];

  return (
    <div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40, padding: '0 40px', boxSizing: 'border-box'}}>
      <Fade inFrames={10}>
        {/* Khung vẽ gốc nhỏ rồi phóng lên để nhãn đỉnh đọc được trên điện thoại. */}
        <GeometryCanvas
          entities={model.bounds}
          width={520}
          height={430}
          style={{width: '100%'}}
          ariaLabel="Minh họa Pythagore định dạng dọc 9:16 cho TikTok, Reels và Shorts"
        >
          <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={3} delayFrames={4} durationFrames={22} />
          <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[1]} isRightAngle delayFrames={16} />
          <GeoPoint at={model.A} label="A" labelAngleDeg={225} color={palette[1]} radius={6} delayFrames={8} />
          <GeoPoint at={model.B} label="B" labelAngleDeg={120} color={theme.colors.textPrimary} radius={6} delayFrames={10} />
          <GeoPoint at={model.C} label="C" labelAngleDeg={45} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
        </GeometryCanvas>
      </Fade>
      {formulas.map((item) => (
        <Fade key={item.latex} delayFrames={item.delayFrames} inFrames={14}>
          <div style={{textAlign: 'center', padding: '28px 16px', borderRadius: 24, border: `3px solid ${theme.colors.accent}`, backgroundColor: theme.colors.surface}}>
            <Latex latex={item.latex} fontSize={64} color={theme.colors.textPrimary} />
            <div style={{marginTop: 12, fontSize: 40, fontFamily: theme.fonts.body, color: theme.colors.textSecondary}}>{item.note}</div>
          </div>
        </Fade>
      ))}
    </div>
  );
};

export const VerticalPythagoreShorts: React.FC = () => (
  <VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Định lý Pythagore trong 6 giây">
    <Sequence from={0} durationInFrames={40}>
      <VideoTitleCard
        title="Pythagore 3–4–5"
        subtitle="Định dạng dọc 9:16 (TikTok · Shorts · Reels)"
        fadeInFrames={12}
        outFrames={8}
        totalFrames={40}
      />
    </Sequence>
    <Sequence from={40} durationInFrames={VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES - 40}>
      <VerticalPythagoreScene />
    </Sequence>
  </VideoVerticalShortStage>
);
