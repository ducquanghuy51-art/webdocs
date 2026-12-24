import React from 'react';
import { useMotionProgress, useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoVisualSpotlightSceneProps extends VideoSceneTemplateBaseProps {
  focusLabel?: string;
  annotations?: ReadonlyArray<{ code: string; title: string; detail: string }>;
}

export const VideoVisualSpotlightScene: React.FC<VideoVisualSpotlightSceneProps> = ({
  focusLabel = 'Hình chiếu trực giao proj_v(u) tối thiểu hóa chuẩn Euclid của sai số e = u − proj_v(u).',
  annotations = [
    { code: 'A1', title: 'Thành phần song song', detail: 'Nằm trọn trên đường thẳng sinh bởi vector v.' },
    { code: 'A2', title: 'Phần dư trực giao e', detail: 'Thỏa mãn tích vô hướng e · v = 0.' },
    { code: 'A3', title: 'Ứng dụng Hồi quy', detail: 'Hệ phương trình chuẩn AᵀAx = Aᵀb.' },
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
  const { progress } = useMotionProgress({ delayFrames, easing: 'easeOutCubic', durationFrames: 24 });
  const dashOffset = Math.round((1 - progress) * 260);
  const visibleAnnotations = maxItems !== undefined ? annotations.slice(0, Math.max(1, maxItems)) : annotations;
  const overflowCount = Math.max(0, annotations.length - visibleAnnotations.length);
  return (
    <VideoSceneScaffold
      purpose="visual-spotlight"
      groupTag="ANALYSIS · 03"
      defaultEyebrow="Tiêu điểm Trực quan"
      defaultTitle="Phân rã Trực giao & Sai số Xấp xỉ"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="full-bleed-visual"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.35fr 1fr', gap: 20, alignItems: 'center' }}>
        <div
          style={{
            padding: 16,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.accent}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <svg viewBox="0 0 360 180" style={{ width: '100%', height: 'auto', maxHeight: typeScale.svgMaxH }}>
            <line x1="30" y1="145" x2="330" y2="145" stroke={theme.colors.border} strokeWidth="2" />
            <line
              x1="45"
              y1="145"
              x2="265"
              y2="145"
              stroke={theme.colors.accent}
              strokeWidth="4"
              strokeDasharray="260"
              strokeDashoffset={dashOffset}
            />
            <line
              x1="45"
              y1="145"
              x2="265"
              y2="45"
              stroke={theme.colors.textPrimary}
              strokeWidth="3"
              strokeDasharray="260"
              strokeDashoffset={dashOffset}
            />
            <line x1="265" y1="45" x2="265" y2="145" stroke={theme.colors.textMuted} strokeWidth="2" strokeDasharray="5 4" />
            <text x="155" y="165" fill={theme.colors.accent} fontSize="13" fontFamily="monospace">proj_v(u)</text>
            <text x="140" y="82" fill={theme.colors.textPrimary} fontSize="13" fontFamily="monospace">u</text>
            <text x="275" y="100" fill={theme.colors.textMuted} fontSize="13" fontFamily="monospace">e ⊥ v</text>
          </svg>
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary }}>{focusLabel}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleAnnotations.map((item, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <div style={{ fontFamily: 'monospace', fontWeight: 800, color: theme.colors.accent }}>
                  {item.code} · {item.title}
                </div>
                <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary }}>{item.detail}</div>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} chú thích khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
