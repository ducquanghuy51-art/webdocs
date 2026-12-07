var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  Latex,
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface StatSummaryMetricItem {
  label: string;
  symbolLatex?: string;
  value: string | number;
  note?: string;
  tone?: 'default' | 'accent' | 'warning' | 'success';
}

export interface StatSummaryPanelProps extends MotionTimingProps {
  title?: string;
  subtitle?: string;
  metrics: StatSummaryMetricItem[];
  columns?: 2 | 3 | 4;
  staggerFrames?: number;
  style?: React.CSSProperties;
}

export const StatSummaryPanel: React.FC<StatSummaryPanelProps> = ({
  title = 'Tóm tắt Thống kê Mô tả',
  subtitle,
  metrics,
  columns = 3,
  staggerFrames = 6,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 22,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: \`1.5px solid \${toRgba(theme.colors.border, 0.85)}\`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        ...style,
      }}
    >
      <div>
        <div style={{fontSize: 22, fontWeight: 700}}>{title}</div>
        {subtitle && (
          <div
            style={{
              fontSize: 15,
              color: theme.colors.textSecondary,
              marginTop: 4,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: \`repeat(\${columns}, minmax(0, 1fr))\`,
          gap: 12,
        }}
      >
        {metrics.map((m, idx) => {
          const local = frame - (delayFrames + idx * staggerFrames);
          const p =
            durationFrames > 0
              ? interpolate(local, [0, durationFrames], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : local >= 0
                ? 1
                : 0;

          const toneColor =
            m.tone === 'warning'
              ? theme.colors.warning
              : m.tone === 'success'
                ? theme.colors.success
                : m.tone === 'accent'
                  ? theme.colors.accent
                  : theme.colors.textSecondary;

          return (
            <div
              key={\`\${m.label}-\${idx}\`}
              style={{
                padding: '12px 14px',
                borderRadius: theme.layout.radiusMd,
                backgroundColor: toRgba(theme.colors.surface, 0.8),
                border: \`1px solid \${toRgba(toneColor, 0.35)}\`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                opacity: p,
                transform: \`translateY(\${((1 - p) * 10).toFixed(2)}px)\`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: theme.colors.textSecondary,
                  }}
                >
                  {m.label}
                </span>
                {m.symbolLatex && (
                  <Latex
                    latex={m.symbolLatex}
                    fontSize={16}
                    color={toneColor}
                  />
                )}
              </div>

              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  fontFamily: theme.typography.monoFamily,
                  color:
                    m.tone && m.tone !== 'default'
                      ? toneColor
                      : theme.colors.textPrimary,
                }}
              >
                {m.value}
              </div>

              {m.note && (
                <div style={{fontSize: 12, color: theme.colors.textMuted}}>
                  {m.note}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
`;export{e as default};