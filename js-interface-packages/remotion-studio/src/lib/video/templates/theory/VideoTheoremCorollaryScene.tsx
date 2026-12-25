import React from 'react';
import {toRgba, useSafeFrame, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export interface VideoTheoremCorollarySceneProps extends VideoSceneTemplateBaseProps {
  theoremStatement?: string;
  conditions?: ReadonlyArray<string>;
  corollaries?: ReadonlyArray<{title: string; statement: string}>;
  counterexample?: string;
  visual?: React.ReactNode;
}

export const VideoTheoremCorollaryScene: React.FC<VideoTheoremCorollarySceneProps> = ({
  theoremStatement = 'Định lý Rolle: Nếu $f$ liên tục trên $[a,b]$, khả vi trên $(a,b)$ và $f(a) = f(b)$, khi đó tồn tại $c \\in (a,b)$ sao cho $f\'(c) = 0$.',
  conditions = [
    '$f$ liên tục trên đoạn đóng $[a, b]$',
    '$f$ khả vi trên khoảng mở $(a, b)$',
    'Giá trị biên bằng nhau: $f(a) = f(b)$',
  ],
  corollaries = [
    {
      title: 'Hệ quả 1 (Nghiệm của đạo hàm)',
      statement: 'Giữa hai nghiệm phân biệt của $f(x) = 0$ luôn có ít nhất một nghiệm của $f\'(x) = 0$.',
    },
    {
      title: 'Hệ quả 2 (Mở rộng Lagrange)',
      statement: 'Khi $f(a) \\neq f(b)$, tiếp tuyến tại $c$ song song cát tuyến $AB$: $f\'(c) = \\frac{f(b)-f(a)}{b-a}$.',
    },
  ],
  counterexample = 'Với $f(x) = |x|$ trên $[-1, 1]$: $f(-1) = f(1) = 1$ nhưng **không khả vi tại $x = 0$**, nên không tồn tại $c$ mà $f\'(c) = 0$.',
  visual,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {isPortrait} = useStageContext();

  const body = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 12, flex: 1, minWidth: 0}}>
      <div
        style={{
          padding: '14px 18px',
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.accentSoft,
          borderLeft: `4px solid ${theme.colors.accent}`,
          fontWeight: 600,
        }}
      >
        <TheoryRichText content={theoremStatement} fontSize={theme.textSizes.body} />
      </div>

      {conditions.length > 0 ? (
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {conditions.map((cond, idx) => (
            <span
              key={idx}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <TheoryRichText content={cond} fontSize={theme.textSizes.caption} color={theme.colors.textSecondary} />
            </span>
          ))}
        </div>
      ) : null}

      <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : `repeat(${Math.min(3, Math.max(1, corollaries.length))}, minmax(0, 1fr))`, gap: 12}}>
        {corollaries.map((item, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 5);
          return (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: theme.radius.sm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${toRgba(theme.colors.tones.success.ink, 0.35)}`,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <div style={{fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, color: theme.colors.tones.success.ink, fontSize: theme.textSizes.caption, marginBottom: 4}}>
                {item.title}
              </div>
              <TheoryRichText content={item.statement} fontSize={theme.textSizes.caption} color={theme.colors.textSecondary} />
            </div>
          );
        })}
      </div>

      {counterexample ? (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: theme.radius.sm,
            backgroundColor: toRgba(theme.colors.tones.warning.ink, 0.1),
            border: `1px solid ${toRgba(theme.colors.tones.warning.ink, 0.4)}`,
          }}
        >
          <div style={{fontWeight: 600, color: theme.colors.tones.warning.ink, fontSize: theme.textSizes.caption, marginBottom: 2}}>
            Phản ví dụ khi vi phạm giả thiết
          </div>
          <TheoryRichText content={counterexample} fontSize={theme.textSizes.caption} />
        </div>
      ) : null}
    </div>
  );

  return (
    <VideoSceneScaffold
      purpose="theorem-corollary-edge"
      groupTag="THEORY · 05"
      defaultEyebrow="Hệ quả & Điều kiện Biên"
      defaultTitle="Hệ quả Trực tiếp & Ngoại lệ Quan trọng"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="stage-caption-strip"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      {visual ? (
        <div style={{display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.15fr 0.85fr', gap: 20, alignItems: 'center'}}>
          {body}
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{visual}</div>
        </div>
      ) : (
        body
      )}
      {children}
    </VideoSceneScaffold>
  );
};
