import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoProcessFrameworkSceneProps extends VideoSceneTemplateBaseProps {
  stages?: ReadonlyArray<string>;
}

export const VideoProcessFrameworkScene: React.FC<VideoProcessFrameworkSceneProps> = ({
  stages = ['Phát biểu Giả thuyết', 'Mô hình Toán học', 'Thực nghiệm Đối chứng', 'Kiểm định Sai số'],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { isPortrait } = useStageContext();
  const visibleStages = maxItems !== undefined ? stages.slice(0, Math.max(1, maxItems)) : stages;
  const overflowCount = Math.max(0, stages.length - visibleStages.length);
  return (
    <VideoSceneScaffold
      purpose="process-framework"
      groupTag="ANALYSIS · 06"
      defaultEyebrow="Khung Phương pháp"
      defaultTitle="Chu trình Khảo sát Khoa học 4 Giai đoạn"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="timeline-rail"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isPortrait
            ? '1fr'
            : `repeat(${Math.min(4, Math.max(2, visibleStages.length))}, minmax(0, 1fr))`,
          gap: 14,
        }}
      >
        {visibleStages.map((stage, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                padding: '16px 18px',
                borderRadius: theme.layout.radiusMd,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <span style={{ fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums', fontSize: theme.typography.captionSize, fontWeight: 800, color: theme.colors.accent }}>
                Giai đoạn {idx + 1}
              </span>
              <span style={{ fontSize: theme.typography.bodySize, fontWeight: 700, color: theme.colors.textPrimary }}>
                {stage}
              </span>
            </div>
          );
        })}
      </div>
      {overflowCount > 0 ? (
        <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
          +{overflowCount} giai đoạn khác
        </div>
      ) : null}
      {children}
    </VideoSceneScaffold>
  );
};
