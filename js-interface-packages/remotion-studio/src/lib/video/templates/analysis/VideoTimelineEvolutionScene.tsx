import React from 'react';
import { useMotionProgress, useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoTimelineEvolutionSceneProps extends VideoSceneTemplateBaseProps {
  milestones?: ReadonlyArray<{ label: string; detail: string }>;
}

export const VideoTimelineEvolutionScene: React.FC<VideoTimelineEvolutionSceneProps> = ({
  milestones = [
    { label: '1936 · Turing', detail: 'Hình thức hóa thuật toán & Bài toán Dừng' },
    { label: '1948 · Shannon', detail: 'Lý thuyết thông tin & Entropy' },
    { label: '1971 · Cook–Levin', detail: 'Nền móng độ phức tạp P vs NP' },
    { label: '1994 · Shor', detail: 'Thuật toán lượng tử thời gian đa thức' },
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
  const { progress } = useMotionProgress({ delayFrames, easing: 'easeOutCubic', durationFrames: 20 });
  const lineWidthPct = Math.round(progress * 100);
  const visibleMilestones = maxItems !== undefined ? milestones.slice(0, Math.max(1, maxItems)) : milestones;
  const overflowCount = Math.max(0, milestones.length - visibleMilestones.length);
  return (
    <VideoSceneScaffold
      purpose="timeline-evolution"
      groupTag="ANALYSIS · 04"
      defaultEyebrow="Tiến trình Lịch sử"
      defaultTitle="Các Cột mốc Định hình Khoa học Tính toán"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="timeline-rail"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div style={{ position: 'relative', paddingTop: 18 }}>
        {!isPortrait ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 26, height: 2, backgroundColor: theme.colors.border }}>
            <div style={{ width: `${lineWidthPct}%`, height: '100%', backgroundColor: theme.colors.accent }} />
          </div>
        ) : null}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isPortrait
              ? '1fr'
              : `repeat(${Math.min(4, Math.max(2, visibleMilestones.length))}, minmax(0, 1fr))`,
            gap: 14,
            position: 'relative',
          }}
        >
          {visibleMilestones.map((m, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: theme.colors.surface,
                    border: `3px solid ${theme.colors.accent}`,
                  }}
                />
                <div
                  style={{
                    padding: 14,
                    borderRadius: theme.layout.radiusMd,
                    backgroundColor: theme.colors.surfaceElevated,
                    border: `1px solid ${theme.colors.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <strong style={{ fontFamily: 'monospace', color: theme.colors.accent, fontSize: theme.typography.bodySize }}>
                    {m.label}
                  </strong>
                  <span style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary, lineHeight: 1.45 }}>
                    {m.detail}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {overflowCount > 0 ? (
        <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
          +{overflowCount} cột mốc khác
        </div>
      ) : null}
      {children}
    </VideoSceneScaffold>
  );
};
