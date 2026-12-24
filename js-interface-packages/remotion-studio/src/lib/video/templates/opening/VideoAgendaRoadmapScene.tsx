import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoAgendaRoadmapSceneProps extends VideoSceneTemplateBaseProps {
  steps?: ReadonlyArray<string>;
  durations?: ReadonlyArray<string>;
}

export const VideoAgendaRoadmapScene: React.FC<VideoAgendaRoadmapSceneProps> = ({
  steps = ['Trực giác Bất biến', 'Loop Invariant & Quy nạp', 'Phân tích Binary Search', 'Bài tập & Tổng kết'],
  durations = ['15 phút', '25 phút', '30 phút', '20 phút'],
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
  return (
    <VideoSceneScaffold
      purpose="agenda-roadmap"
      groupTag="OPENING · 02"
      defaultEyebrow="Lộ trình Buổi học"
      defaultTitle="Nội dung Trọng tâm Bài giảng"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="timeline-rail"
      chromeVariant="standard"
      density="spacious"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
        {steps.map((step, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          const dur = durations[idx];
          return (
            <div
              key={idx}
              style={{
                padding: 18,
                borderRadius: theme.layout.radiusMd,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums', fontWeight: 800, fontSize: typeScale.cardHeading, color: theme.colors.accent }}>
                  {idx + 1}.
                </span>
                <span style={{ fontSize: theme.typography.bodySize, fontWeight: 700, color: theme.colors.textPrimary }}>
                  {step}
                </span>
              </div>
              {dur ? (
                <span style={{ fontFamily: 'monospace', fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
                  {dur}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
