import React from 'react';
import {toRgba, useSafeFrame, useVideoTheme} from '@lib/core';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export interface PropertyAxiomItem {
  name: string;
  formula: string;
  note?: string;
}

export interface VideoPropertyAxiomsSceneProps extends VideoSceneTemplateBaseProps {
  systemName?: string;
  items?: ReadonlyArray<PropertyAxiomItem>;
  activeIndex?: number;
}

export const VideoPropertyAxiomsScene: React.FC<VideoPropertyAxiomsSceneProps> = ({
  systemName = 'Tiên đề Xác suất Kolmogorov',
  items = [
    {
      name: 'Tính không âm',
      formula: '$P(A) \\ge 0$ với mọi biến cố $A \\in \\mathcal{F}$',
      note: 'Xác suất không bao giờ nhận giá trị âm.',
    },
    {
      name: 'Chuẩn hóa không gian mẫu',
      formula: '$P(\\Omega) = 1$',
      note: 'Biến cố chắc chắn luôn có xác suất bằng $1$.',
    },
    {
      name: 'Cộng tính đếm được',
      formula: '$P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i)$',
      note: 'Áp dụng khi các biến cố $A_i$ đôi một xung khắc.',
    },
  ],
  activeIndex,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hasFocus = activeIndex !== undefined && activeIndex >= 0 && activeIndex < items.length;

  return (
    <VideoSceneScaffold
      purpose="property-axioms"
      groupTag="THEORY · 06"
      defaultEyebrow="Hệ Tiên đề & Tính chất"
      defaultTitle={systemName}
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="bento-grid"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: items.length <= 2 ? '1fr' : 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: 14,
        }}
      >
        {items.map((item, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          const isActive = hasFocus && activeIndex === idx;
          const isDimmed = hasFocus && activeIndex !== idx;
          return (
            <div
              key={idx}
              style={{
                padding: '14px 18px',
                borderRadius: theme.layout.radiusMd,
                backgroundColor: isActive ? toRgba(theme.colors.accent, 0.12) : theme.colors.surfaceElevated,
                border: `1.5px solid ${isActive ? theme.colors.accent : theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                opacity: reveal.opacity * (isDimmed ? 0.45 : 1),
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <span
                  style={{
                    minWidth: 26,
                    height: 26,
                    borderRadius: 999,
                    backgroundColor: toRgba(theme.colors.accent, 0.16),
                    color: theme.colors.accent,
                    fontFamily: theme.typography.monoFamily,
                    fontSize: 13,
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{fontWeight: 700, fontSize: theme.typography.bodySize, color: theme.colors.textPrimary}}>
                  {item.name}
                </span>
              </div>
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.accentSoft,
                  fontWeight: 700,
                }}
              >
                <TheoryRichText content={item.formula} color={theme.colors.textPrimary} fontSize={theme.typography.bodySize} />
              </div>
              {item.note ? (
                <TheoryRichText content={item.note} color={theme.colors.textSecondary} fontSize={theme.typography.captionSize} />
              ) : null}
            </div>
          );
        })}
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
