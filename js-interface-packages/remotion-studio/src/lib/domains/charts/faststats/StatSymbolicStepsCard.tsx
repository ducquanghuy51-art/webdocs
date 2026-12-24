'use client';

import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {Latex} from '@lib/primitives';

export interface StatSymbolicStepsCardProps extends MotionTimingProps {
  /** Tên phép toán hoặc đại lượng thống kê (ví dụ: "Phương sai mẫu s^2"). */
  operation: string;
  /** Danh sách các bước biến đổi dạng văn bản hoặc chuỗi LaTeX. */
  steps: readonly string[];
  /** Kết quả cuối cùng. */
  result: string | number;
  /** Có render các bước dưới dạng công thức LaTeX hay không. */
  renderLatex?: boolean;
  /** Số frame trễ giữa các bước. */
  staggerFrames?: number;
  /** Tùy chỉnh style container gốc. */
  style?: React.CSSProperties;
}

/**
 * Thẻ trình diễn từng bước công thức tính toán thống kê (`formatSymbolicSteps` của `faststats`).
 */
export const StatSymbolicStepsCard: React.FC<StatSymbolicStepsCardProps> = ({
  operation,
  steps,
  result,
  renderLatex = false,
  delayFrames = 0,
  durationFrames = 20,
  staggerFrames = 3,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const safeDur = Math.max(1, durationFrames);

  const headerOpacity = interpolate(frame, [delayFrames, delayFrames + safeDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const resultStart = delayFrames + steps.length * staggerFrames;
  const resultProgress = interpolate(
    frame,
    [resultStart, resultStart + safeDur],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <div
      style={{
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 18,
        padding: '22px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <div
        style={{
          opacity: headerOpacity,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          borderBottom: `1px solid ${theme.colors.border}`,
          paddingBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: theme.colors.textPrimary,
          }}
        >
          {operation}
        </span>
        <span
          style={{
            fontSize: 14,
            fontFamily: theme.typography.monoFamily,
            color: theme.colors.accent,
            background: toRgba(theme.colors.accent, 0.14),
            padding: '4px 10px',
            borderRadius: 999,
            fontWeight: 600,
          }}
        >
          {steps.length} bước
        </span>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        {steps.map((step, idx) => {
          const stepStart = delayFrames + idx * staggerFrames;
          const p = interpolate(frame, [stepStart, stepStart + safeDur], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={`${idx}-${step}`}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 10}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 12,
                background: toRgba(theme.colors.textPrimary, 0.04),
                border: `1px solid ${toRgba(theme.colors.border, 0.6)}`,
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: toRgba(theme.colors.accent, 0.18),
                  color: theme.colors.accent,
                  fontSize: 14,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {idx + 1}
              </span>
              {renderLatex ? (
                <Latex latex={step} fontSize={18} color={theme.colors.textPrimary} />
              ) : (
                <span
                  style={{
                    fontSize: 15,
                    fontFamily: theme.typography.monoFamily,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {step}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          opacity: resultProgress,
          transform: `scale(${0.96 + 0.04 * resultProgress})`,
          marginTop: 4,
          padding: '12px 16px',
          borderRadius: 12,
          background: toRgba(theme.colors.success, 0.14),
          border: `1px solid ${toRgba(theme.colors.success, 0.45)}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: theme.colors.textMuted,
          }}
        >
          Kết quả
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 800,
            fontFamily: theme.typography.monoFamily,
            color: theme.colors.success,
          }}
        >
          {String(result)}
        </span>
      </div>
    </div>
  );
};
