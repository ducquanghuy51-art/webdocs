import React from 'react';
import {Fade, useVideoTheme} from '@lib/core';
import {Latex} from '@lib/primitives';

/** Khung hình vẽ: viewBox nhỏ rồi phóng to để nhãn và nét đọc được trên điện thoại. */
export const THPT_FIGURE = {
  width: 640,
  height: 540,
  paddingRatio: 0.1,
  style: {width: 1040, maxWidth: 'none', height: 'auto'},
};

type Point2D = {x: number; y: number};

/** Chỗ đặt tên cạnh: giữa cạnh, lệch ra phía ngoài tam giác. */
export const sideLabelPosition = (from: Point2D, to: Point2D, vertices: Point2D[]): [number, number] => {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = mx - vertices.reduce((sum, p) => sum + p.x, 0) / vertices.length;
  const dy = my - vertices.reduce((sum, p) => sum + p.y, 0) / vertices.length;
  const k = 0.28 / Math.hypot(dx, dy);
  return [mx + dx * k, my + dy * k];
};

export interface ThptStep {
  latex: string;
  note: string;
  delayFrames: number;
}

export interface ThptLessonFrameProps {
  category: string;
  title: string;
  figure: React.ReactNode;
  /** Bước cuối là kết luận, được viền nổi bật. */
  steps: ThptStep[];
}

export const ThptLessonFrame: React.FC<ThptLessonFrameProps> = ({category, title, figure, steps}) => {
  const theme = useVideoTheme();

  return (
    <div
      data-thpt-lesson
      style={{width: '100%', height: '100%', boxSizing: 'border-box', padding: '36px 56px', display: 'flex', flexDirection: 'column', gap: 12}}
    >
      <header style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 32}}>
        <h1 style={{margin: 0, fontFamily: theme.fonts.display, fontSize: 56, lineHeight: 1.2}}>{title}</h1>
        <span style={{fontSize: 30, color: theme.colors.textSecondary}}>{category}</span>
      </header>
      <div style={{flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', gap: 40}}>
        <Fade inFrames={12}>{figure}</Fade>
        <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24}}>
          {steps.map((step, index) => (
            <Fade key={index} delayFrames={step.delayFrames} inFrames={14}>
              <div
                style={{
                  padding: '20px 24px',
                  borderRadius: 16,
                  backgroundColor: theme.colors.surface,
                  border: index === steps.length - 1 ? `3px solid ${theme.colors.accent}` : `1px solid ${theme.colors.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <Latex latex={step.latex} fontSize={42} mathStyle="display" />
                <div style={{fontSize: 32, lineHeight: 1.4, color: theme.colors.textSecondary}}>{step.note}</div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </div>
  );
};
