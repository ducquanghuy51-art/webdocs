import React from 'react';
import { useMotionProgress, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoSectionDividerSceneProps extends VideoSceneTemplateBaseProps {
  sectionNumber?: string;
  lead?: string;
}

export const VideoSectionDividerScene: React.FC<VideoSectionDividerSceneProps> = ({
  sectionNumber = '02',
  lead = 'Chuyển từ quan sát trực giác sang mô hình toán học chặt chẽ để chứng minh tính đúng đắn cho mọi đầu vào.',
  delayFrames = 0,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const typeScale = resolveTemplateTypeScale(theme, stage);
  const { progress } = useMotionProgress({ delayFrames, easing: 'spring', damping: 18, stiffness: 130 });
  const ruleWidthPct = Math.round(progress * 100);
  return (
    <VideoSceneScaffold
      purpose="section-divider"
      groupTag="OPENING · 03"
      defaultEyebrow={`Phần ${sectionNumber}`}
      defaultTitle="Bất biến Vòng lặp & Bảo toàn Trạng thái"
      delayFrames={delayFrames}
      archetype="editorial-hero"
      chromeVariant="minimal"
      density="spacious"
      opticalCenterLift
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '220px 1fr', gap: 28, alignItems: 'center' }}>
        <div
          style={{
            fontSize: typeScale.sectionDisplay,
            fontWeight: 900,
            fontFamily: theme.typography.monoFamily,
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 0.9,
            color: theme.colors.accent,
            borderRight: isPortrait ? 'none' : `2px solid ${theme.colors.border}`,
            paddingRight: isPortrait ? 0 : 24,
          }}
        >
          {sectionNumber}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ width: '160px', height: 4, backgroundColor: theme.colors.border, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${ruleWidthPct}%`, height: '100%', backgroundColor: theme.colors.accent }} />
          </div>
          <div style={{ fontSize: typeScale.cardHeading, color: theme.colors.textSecondary, lineHeight: 1.45 }}>
            {lead}
          </div>
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
