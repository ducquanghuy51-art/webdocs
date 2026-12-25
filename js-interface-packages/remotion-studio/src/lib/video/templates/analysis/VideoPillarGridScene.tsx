import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoPillarGridSceneProps extends VideoSceneTemplateBaseProps {
  pillars?: ReadonlyArray<{ title: string; summary: string; metric?: string }>;
}

export const VideoPillarGridScene: React.FC<VideoPillarGridSceneProps> = ({
  pillars = [
    { title: 'Khởi tạo (Initialization)', summary: 'Bất biến P(s₀) đúng ngay trước vòng lặp đầu tiên.', metric: 'k = 0' },
    { title: 'Bảo toàn (Maintenance)', summary: 'P(k) ∧ B(k) suy ra P(k + 1) sau mỗi vòng lặp.', metric: 'P(k) ⇒ P(k+1)' },
    { title: 'Kết thúc (Termination)', summary: 'Kết hợp P và ¬B để suy ra đúng kết quả bài toán.', metric: 'P ∧ ¬B ⇒ Đích' },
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
  const visiblePillars = maxItems !== undefined ? pillars.slice(0, Math.max(1, maxItems)) : pillars;
  const overflowCount = Math.max(0, pillars.length - visiblePillars.length);
  return (
    <VideoSceneScaffold
      purpose="pillar-grid"
      groupTag="ANALYSIS · 02"
      defaultEyebrow="Hệ thống Trụ cột"
      defaultTitle="Ba Điều kiện Chứng minh Bất biến Vòng lặp"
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
          gridTemplateColumns: isPortrait
            ? '1fr'
            : `repeat(${Math.min(4, Math.max(2, visiblePillars.length))}, minmax(0, 1fr))`,
          gap: 16,
        }}
      >
        {visiblePillars.map((p, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                padding: 18,
                borderRadius: theme.radius.md,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <div>
                <div style={{ fontFamily: theme.fonts.mono, fontVariantNumeric: 'tabular-nums', fontSize: typeScale.cardHeading, fontWeight: 600, color: theme.colors.accent }}>
                  {idx + 1}.
                </div>
                <div style={{ fontFamily: theme.fonts.display, marginTop: 8, fontSize: theme.textSizes.body, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary }}>
                  {p.title}
                </div>
                <div style={{ marginTop: 6, fontSize: theme.textSizes.caption, color: theme.colors.textSecondary, lineHeight: 1.45 }}>
                  {p.summary}
                </div>
              </div>
              {p.metric ? (
                <div style={{ paddingTop: 10, borderTop: `1px solid ${theme.colors.border}`, fontFamily: 'monospace', fontSize: theme.textSizes.caption, color: theme.colors.accent }}>
                  {p.metric}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      {overflowCount > 0 ? (
        <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>
          +{overflowCount} trụ cột khác
        </div>
      ) : null}
      {children}
    </VideoSceneScaffold>
  );
};
