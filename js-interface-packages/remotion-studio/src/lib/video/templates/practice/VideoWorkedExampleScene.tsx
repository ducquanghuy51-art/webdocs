import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import { TheoryRichText } from '../theory/TheoryRichText';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoWorkedExampleSceneProps extends VideoSceneTemplateBaseProps {
  problem?: string;
  solution?: string;
  steps?: ReadonlyArray<{ title: string; expr: string }>;
}

export const VideoWorkedExampleScene: React.FC<VideoWorkedExampleSceneProps> = ({
  problem = 'Tỷ lệ mắc bệnh P(D) = 0.01, độ nhạy 99%, dương tính giả 2%. Tính P(D | +).',
  solution = 'Áp dụng công thức xác suất toàn phần để tìm P(+) trước khi dùng định lý Bayes.',
  steps = [
    { title: 'Xác suất toàn phần', expr: 'P(+) = 0.01(0.99) + 0.99(0.02) = 0.0297' },
    { title: 'Áp dụng định lý Bayes', expr: 'P(D | +) = 0.0099 / 0.0297' },
    { title: 'Đáp số cuối cùng', expr: 'P(D | +) = 1/3 ≈ 33.3%' },
  ],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { isPortrait } = useStageContext();
  const visibleSteps = maxItems !== undefined ? steps.slice(0, Math.max(1, maxItems)) : steps;
  const overflowCount = Math.max(0, steps.length - visibleSteps.length);
  return (
    <VideoSceneScaffold
      purpose="worked-example"
      groupTag="PRACTICE · 03"
      defaultEyebrow="Ví dụ Minh họa"
      defaultTitle="Đánh giá Độ tin cậy Xét nghiệm bằng Định lý Bayes"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div
        style={{
          padding: '12px 16px',
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.accentSoft,
          border: `1px solid ${theme.colors.border}`,
          fontSize: theme.textSizes.body,
          fontWeight: 600,
          color: theme.colors.textPrimary,
        }}
      >
        <TheoryRichText content={problem} fontSize={theme.textSizes.body} color={theme.colors.textPrimary} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1fr 1.4fr', gap: 16, alignItems: 'start' }}>
        <div
          style={{
            padding: 14,
            borderRadius: theme.radius.sm,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            fontSize: theme.textSizes.caption,
            color: theme.colors.textSecondary,
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontFamily: 'monospace', fontWeight: 600, color: theme.colors.accent, marginBottom: 6 }}>
            CHIẾN LƯỢC GIẢI
          </div>
          <TheoryRichText content={solution} fontSize={theme.textSizes.caption} color={theme.colors.textSecondary} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {visibleSteps.map((st, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: theme.radius.sm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <span style={{ fontFamily: theme.fonts.display, fontSize: theme.textSizes.caption, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary, fontVariantNumeric: 'tabular-nums' }}>
                  {idx + 1}. {st.title}
                </span>
                <span style={{ fontWeight: 600 }}>
                  <TheoryRichText content={st.expr} fontSize={theme.textSizes.caption} color={theme.colors.accent} />
                </span>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>
              +{overflowCount} bước khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
