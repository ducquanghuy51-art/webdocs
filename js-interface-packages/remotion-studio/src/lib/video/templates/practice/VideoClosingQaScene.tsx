import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoClosingQaSceneProps extends VideoSceneTemplateBaseProps {
  promptText?: string;
  speaker?: string;
  questions?: ReadonlyArray<string>;
}

export const VideoClosingQaScene: React.FC<VideoClosingQaSceneProps> = ({
  promptText = 'Một mô hình toán học tốt giúp ta nhìn xuyên qua chi tiết để thấy đại lượng bất biến.',
  speaker = 'PGS.TS. Trần Hoàng Minh · Khoa Toán – Tin học',
  questions = [
    'Điều kiện lồi có thể nới lỏng sang hàm bán-lồi (quasiconvex) hay không?',
    'Ngưỡng dừng ε trong thực nghiệm nên chọn theo sai số phần cứng hay FP64?',
    'Bài toán nào trong lĩnh vực của bạn có thể chuẩn hóa về tối ưu lồi?',
  ],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const typeScale = resolveTemplateTypeScale(theme, stage);
  const visibleQuestions = maxItems !== undefined ? questions.slice(0, Math.max(1, maxItems)) : questions;
  const overflowCount = Math.max(0, questions.length - visibleQuestions.length);
  return (
    <VideoSceneScaffold
      purpose="closing-qa"
      groupTag="PRACTICE · 05"
      defaultEyebrow="Tổng kết & Thảo luận"
      defaultTitle="Hỏi đáp & Gợi mở Nghiên cứu"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="editorial-hero"
      chromeVariant="minimal"
      density="spacious"
      opticalCenterLift
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1fr 1.2fr', gap: 20, alignItems: 'center' }}>
        <div
          style={{
            padding: 18,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.accentSoft,
            borderLeft: `4px solid ${theme.colors.accent}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ fontSize: typeScale.cardHeading, fontWeight: 700, color: theme.colors.textPrimary, lineHeight: 1.35 }}>
            “{promptText}”
          </div>
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary, fontWeight: 700 }}>
            {speaker}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleQuestions.map((q, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  fontSize: theme.typography.captionSize,
                  color: theme.colors.textPrimary,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <span style={{ fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums', fontWeight: 800, color: theme.colors.accent }}>
                  {idx + 1}.
                </span>
                <span>{q}</span>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} câu hỏi khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
