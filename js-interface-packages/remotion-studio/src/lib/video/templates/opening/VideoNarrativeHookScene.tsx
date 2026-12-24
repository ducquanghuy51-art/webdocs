import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoNarrativeHookSceneProps extends VideoSceneTemplateBaseProps {
  hookQuestion?: string;
  statValue?: string;
  statLabel?: string;
}

export const VideoNarrativeHookScene: React.FC<VideoNarrativeHookSceneProps> = ({
  hookQuestion = 'Vì sao mở thêm một tuyến đường mới lại có thể khiến toàn mạng lưới giao thông tắc nghẽn nặng hơn?',
  statValue = '+33%',
  statLabel = 'Độ trễ cân bằng Nash tăng thêm trong Nghịch lý Braess',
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
  const statReveal = resolveStaggeredReveal(frame, 1, staggerFrames, delayFrames + 6);
  return (
    <VideoSceneScaffold
      purpose="narrative-hook"
      groupTag="OPENING · 04"
      defaultEyebrow="Nghịch lý Mở đầu"
      defaultTitle="Câu hỏi Dẫn dắt Phản trực giác"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="editorial-hero"
      chromeVariant="minimal"
      density="spacious"
      opticalCenterLift
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.5fr 1fr', gap: 24, alignItems: 'center' }}>
        <div
          style={{
            fontSize: typeScale.cardHeading,
            fontWeight: 700,
            color: theme.colors.textPrimary,
            lineHeight: 1.35,
            paddingLeft: 18,
            borderLeft: `4px solid ${theme.colors.accent}`,
          }}
        >
          {hookQuestion}
        </div>
        <div
          style={{
            padding: 22,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            opacity: statReveal.opacity,
            transform: `translateY(${statReveal.translateY}px)`,
          }}
        >
          <span style={{ fontSize: typeScale.heroStat, fontWeight: 900, color: theme.colors.accent, fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums' }}>
            {statValue}
          </span>
          <span style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary, lineHeight: 1.4 }}>
            {statLabel}
          </span>
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
