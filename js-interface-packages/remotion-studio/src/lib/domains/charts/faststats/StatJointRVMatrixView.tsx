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

export interface StatJointRVMatrixViewProps extends MotionTimingProps {
  /** Tiêu đề bảng phân phối đồng thời. */
  title?: string;
  /** Nhãn các giá trị của biến ngẫu nhiên X (theo hàng). */
  xLabels: readonly string[];
  /** Nhãn các giá trị của biến ngẫu nhiên Y (theo cột). */
  yLabels: readonly string[];
  /** Ma trận xác suất đồng thời P(X = x_i, Y = y_j). */
  jointMatrix: readonly (readonly number[])[];
  /** Phân phối biên P(X = x_i). */
  marginalX: readonly number[];
  /** Phân phối biên P(Y = y_j). */
  marginalY: readonly number[];
  /** Kỳ vọng E[X]. */
  meanX: number;
  /** Kỳ vọng E[Y]. */
  meanY: number;
  /** Hiệp phương sai Cov(X, Y). */
  covariance: number;
  /** Hệ số tương quan rho(X, Y). */
  correlation: number;
  /** Tùy chỉnh style container gốc. */
  style?: React.CSSProperties;
}

/**
 * Bảng phân phối xác suất đồng thời 2 chiều `(X, Y)` kèm tổng biên, `Cov(X, Y)` và `rho` (`statJointRV` của `faststats`).
 */
export const StatJointRVMatrixView: React.FC<StatJointRVMatrixViewProps> = ({
  title = 'Phân phối Xác suất Đồng thời (X, Y)',
  xLabels,
  yLabels,
  jointMatrix,
  marginalX,
  marginalY,
  meanX,
  meanY,
  covariance,
  correlation,
  delayFrames = 0,
  durationFrames = 24,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const safeDur = Math.max(1, durationFrames);

  const reveal = interpolate(frame, [delayFrames, delayFrames + safeDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isIndependent = Math.abs(covariance) < 1e-6;

  return (
    <div
      style={{
        opacity: reveal,
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 18,
        padding: '22px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        fontFamily: theme.fonts.body,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <span style={{fontFamily: theme.fonts.display, fontSize: 18, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary}}>
          {title}
        </span>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            padding: '4px 10px',
            borderRadius: 999,
            background: toRgba(
              isIndependent ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink,
              0.16,
            ),
            color: isIndependent ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink,
          }}
        >
          {isIndependent ? 'Không tương quan (Cov ≈ 0)' : 'Có tương quan'}
        </span>
      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: 14,
          fontFamily: theme.fonts.mono,
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                padding: '8px 10px',
                borderBottom: `1px solid ${theme.colors.border}`,
                textAlign: 'left',
                color: theme.colors.textSecondary,
              }}
            >
              X \ Y
            </th>
            {yLabels.map((yl) => (
              <th
                key={yl}
                style={{
                  padding: '8px 10px',
                  borderBottom: `1px solid ${theme.colors.border}`,
                  textAlign: 'right',
                  color: theme.colors.textPrimary,
                }}
              >
                {yl}
              </th>
            ))}
            <th
              style={{
                padding: '8px 10px',
                borderBottom: `1px solid ${theme.colors.border}`,
                textAlign: 'right',
                color: theme.colors.accent,
              }}
            >
              P(X)
            </th>
          </tr>
        </thead>
        <tbody>
          {xLabels.map((xl, i) => (
            <tr key={xl}>
              <td
                style={{
                  padding: '8px 10px',
                  borderBottom: `1px solid ${toRgba(theme.colors.border, 0.5)}`,
                  fontWeight: 600,
                  color: theme.colors.textPrimary,
                }}
              >
                {xl}
              </td>
              {yLabels.map((yl, j) => {
                const val = jointMatrix[i]?.[j] ?? 0;
                return (
                  <td
                    key={`${xl}-${yl}`}
                    style={{
                      padding: '8px 10px',
                      borderBottom: `1px solid ${toRgba(theme.colors.border, 0.5)}`,
                      textAlign: 'right',
                      color: theme.colors.textPrimary,
                      background: toRgba(theme.colors.accent, Math.min(0.28, val * 0.9)),
                    }}
                  >
                    {val.toFixed(3)}
                  </td>
                );
              })}
              <td
                style={{
                  padding: '8px 10px',
                  borderBottom: `1px solid ${toRgba(theme.colors.border, 0.5)}`,
                  textAlign: 'right',
                  fontWeight: 600,
                  color: theme.colors.accent,
                }}
              >
                {(marginalX[i] ?? 0).toFixed(3)}
              </td>
            </tr>
          ))}
          <tr>
            <td
              style={{
                padding: '8px 10px',
                fontWeight: 600,
                color: theme.colors.accent,
              }}
            >
              P(Y)
            </td>
            {yLabels.map((yl, j) => (
              <td
                key={`my-${yl}`}
                style={{
                  padding: '8px 10px',
                  textAlign: 'right',
                  fontWeight: 600,
                  color: theme.colors.accent,
                }}
              >
                {(marginalY[j] ?? 0).toFixed(3)}
              </td>
            ))}
            <td
              style={{
                padding: '8px 10px',
                textAlign: 'right',
                fontWeight: 600,
                color: theme.colors.tones.success.ink,
              }}
            >
              1.000
            </td>
          </tr>
        </tbody>
      </table>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 10,
        }}
      >
        {[
          {latex: 'E[X]', val: meanX.toFixed(3)},
          {latex: 'E[Y]', val: meanY.toFixed(3)},
          {latex: '\\text{Cov}(X,Y)', val: covariance.toFixed(3)},
          {latex: '\\rho_{XY}', val: correlation.toFixed(3)},
        ].map((item) => (
          <div
            key={item.latex}
            style={{
              padding: '8px 12px',
              borderRadius: 10,
              background: toRgba(theme.colors.textPrimary, 0.04),
              border: `1px solid ${toRgba(theme.colors.border, 0.6)}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <Latex latex={item.latex} fontSize={14} color={theme.colors.textSecondary} />
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                fontFamily: theme.fonts.mono,
                color: theme.colors.textPrimary,
              }}
            >
              {item.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
