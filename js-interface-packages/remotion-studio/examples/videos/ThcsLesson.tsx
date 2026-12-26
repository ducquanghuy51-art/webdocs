import React from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {Latex} from '@lib/primitives';
import type {DerivationStep} from '@lib/math';

/** Khung vẽ gốc nhỏ rồi phóng lên bằng viewBox để nhãn điểm và nét đủ lớn khi xem trên điện thoại. */
const CANVAS = {width: 640, height: 570};

const fadeIn = (frame: number, delay: number) =>
  interpolate(frame - delay, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export interface ThcsLessonSceneProps {
  title: string;
  /** Phần tử GeometryCanvas; kích thước do bố cục đặt. */
  figure: React.ReactElement<{width?: number; height?: number; style?: React.CSSProperties}>;
  steps: DerivationStep[];
  summary: React.ReactNode;
}

/** Bố cục bài giảng 16:9: tiêu đề, hình lớn bên trái, các bước lập luận bên phải. */
export const ThcsLessonScene: React.FC<ThcsLessonSceneProps> = ({title, figure, steps, summary}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const activeId = steps.filter((step) => frame >= (step.delayFrames ?? 0)).pop()?.id;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: '36px 56px',
        display: 'grid',
        gridTemplateColumns: '1010px minmax(0, 1fr)',
        gridTemplateRows: 'auto minmax(0, 1fr)',
        columnGap: 40,
        rowGap: 20,
        fontFamily: theme.fonts.body,
        color: theme.colors.textPrimary,
      }}
    >
      <div style={{gridColumn: '1 / -1', fontFamily: theme.fonts.display, fontSize: 54, fontWeight: theme.fonts.displayWeight}}>
        {title}
      </div>
      <div style={{minHeight: 0, opacity: fadeIn(frame, 0)}}>
        {React.cloneElement(figure, {...CANVAS, style: {width: '100%', height: '100%'}})}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18, minHeight: 0}}>
        {steps.map((step) => {
          const active = step.id === activeId;
          return (
            <div
              key={step.id}
              style={{
                opacity: fadeIn(frame, step.delayFrames ?? 0),
                padding: '16px 24px',
                borderRadius: 16,
                border: `3px solid ${active ? theme.colors.accent : theme.colors.border}`,
                backgroundColor: theme.colors.surface,
              }}
            >
              <Latex
                latex={`\\displaystyle ${[step.left, step.relation, step.right].filter(Boolean).join(' ')}`}
                fontSize={40}
                color={step.accent === 'result' ? theme.colors.accent : theme.colors.textPrimary}
              />
              {step.note && (
                <div style={{marginTop: 8, fontSize: 32, lineHeight: 1.35, color: theme.colors.textSecondary}}>
                  {step.note}
                </div>
              )}
            </div>
          );
        })}
        <div
          style={{
            opacity: fadeIn(frame, 90),
            fontSize: 32,
            lineHeight: 1.45,
            fontWeight: theme.fonts.displayWeight,
            color: theme.colors.tones.success.ink,
          }}
        >
          {summary}
        </div>
      </div>
    </div>
  );
};
