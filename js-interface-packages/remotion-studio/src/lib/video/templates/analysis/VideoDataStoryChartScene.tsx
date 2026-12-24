import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoDataStoryChartSceneProps extends VideoSceneTemplateBaseProps {
  metricLabel?: string;
  metricValue?: string;
  bars?: ReadonlyArray<{ label: string; value: number }>;
}

export const VideoDataStoryChartScene: React.FC<VideoDataStoryChartSceneProps> = ({
  metricLabel = 'Tốc độ hội tụ Nesterov',
  metricValue = '3.4×',
  bars = [
    { label: 'κ=10', value: 42 },
    { label: 'κ=50', value: 68 },
    { label: 'κ=200', value: 84 },
    { label: 'κ=1000', value: 98 },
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
  const visibleBars = maxItems !== undefined ? bars.slice(0, Math.max(1, maxItems)) : bars;
  const overflowCount = Math.max(0, bars.length - visibleBars.length);
  const maxVal = Math.max(1, ...visibleBars.map((b) => b.value));
  const svgW = Math.max(360, 44 + visibleBars.length * 72 + 20);
  return (
    <VideoSceneScaffold
      purpose="data-story-chart"
      groupTag="ANALYSIS · 05"
      defaultEyebrow="Phân tích Thực nghiệm"
      defaultTitle="Hội tụ Nhanh gấp 3.4× với Momentum Nesterov"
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
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <svg viewBox={`0 0 ${svgW} 175`} style={{ width: '100%', height: 'auto', maxHeight: typeScale.svgMaxH }}>
            <line x1="24" y1="145" x2={svgW - 20} y2="145" stroke={theme.colors.border} strokeWidth="2" />
            {visibleBars.map((b, idx) => {
              const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
              const h = Math.round(((b.value / maxVal) * 110) * reveal.opacity);
              const x = 44 + idx * 72;
              return (
                <g key={idx}>
                  <rect x={x} y={145 - h} width="38" height={h} rx="4" fill={theme.colors.accent} />
                  <text x={x + 19} y={138 - h} textAnchor="middle" fill={theme.colors.textPrimary} fontSize="11" fontFamily={theme.typography.monoFamily} style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {b.value}
                  </text>
                  <text x={x + 19} y="164" textAnchor="middle" fill={theme.colors.textMuted} fontSize="11" fontFamily={theme.typography.monoFamily}>
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted, marginTop: 4 }}>
              +{overflowCount} cột khác
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: 20,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <span style={{ fontSize: typeScale.heroStat, fontWeight: 900, color: theme.colors.accent, fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums' }}>
            {metricValue}
          </span>
          <span style={{ fontSize: theme.typography.bodySize, fontWeight: 700, color: theme.colors.textPrimary }}>
            {metricLabel}
          </span>
          <span style={{ fontSize: theme.typography.captionSize, color: theme.colors.textSecondary }}>
            Đạt ngưỡng sai số ε = 10⁻⁴ với độ phức tạp O(1/k²).
          </span>
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
