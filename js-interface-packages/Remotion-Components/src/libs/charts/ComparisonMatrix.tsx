import React from 'react';
import {Fade, SpringSlide, useVideoTheme} from '@lib/core';

export interface ComparisonItem {
  feature: string;
  values: Array<boolean | string>;
}

export interface ComparisonMatrixProps {
  headers: string[];
  items: ComparisonItem[];
  highlightColumn?: number;
  /** Stagger interval between rows in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  rowStaggerFrames?: number;
  delayFrames?: number;
  width?: number | string;
  style?: React.CSSProperties;
}

const TickIcon: React.FC<{color: string; bgColor: string}> = ({color, bgColor}) => (
  <svg
    width={28}
    height={28}
    viewBox="0 0 28 28"
    aria-hidden="true"
    style={{display: 'block', maxWidth: '100%', height: 'auto'}}
  >
    <circle cx={14} cy={14} r={12} fill={bgColor} />
    <path
      d="M 8.5 14.5 L 12.2 18.2 L 19.5 10.2"
      fill="none"
      stroke={color}
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CrossIcon: React.FC<{color: string; bgColor: string}> = ({color, bgColor}) => (
  <svg
    width={28}
    height={28}
    viewBox="0 0 28 28"
    aria-hidden="true"
    style={{display: 'block', maxWidth: '100%', height: 'auto'}}
  >
    <circle cx={14} cy={14} r={12} fill={bgColor} />
    <path
      d="M 10 10 L 18 18 M 18 10 L 10 18"
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      strokeLinecap="round"
    />
  </svg>
);

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({
  headers,
  items,
  highlightColumn,
  staggerFrames,
  rowStaggerFrames = 5,
  delayFrames = 0,
  width = 1120,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;

  const wrapperStyle: React.CSSProperties = {
    width,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 12,
    overflow: 'hidden',
    fontFamily: theme.typography.fontFamily,
    ...style,
  };

  const baseCellSize = Math.round(theme.typography.bodySize * 0.857);
  const valueCellSize = Math.round(theme.typography.bodySize * 0.786);

  return (
    <div style={wrapperStyle}>
      <Fade delayFrames={delayFrames} inFrames={12}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            backgroundColor: theme.colors.surfaceElevated,
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <div
            style={{
              flex: 1.6,
              padding: '20px 26px',
              fontSize: baseCellSize,
              fontWeight: 700,
              color: theme.colors.textMuted,
            }}
          >
            Capability
          </div>
          {headers.map((header, idx) => (
            <div
              key={`cm-h-${idx}`}
              style={{
                flex: 1,
                padding: '20px 22px',
                fontSize: baseCellSize,
                fontWeight: 700,
                textAlign: 'center',
                color:
                  highlightColumn === idx
                    ? theme.colors.accent
                    : theme.colors.textPrimary,
              }}
            >
              {header}
            </div>
          ))}
        </div>
      </Fade>

      {items.map((item, rowIdx) => {
        const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;
        return (
          <Fade key={`cm-r-${rowIdx}`} delayFrames={rowDelay} inFrames={12}>
            <SpringSlide delayFrames={rowDelay} fromY={12} damping={20} stiffness={130}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderBottom:
                    rowIdx < items.length - 1
                      ? `1px solid ${theme.colors.borderSubtle}`
                      : 'none',
                }}
              >
                <div
                  style={{
                    flex: 1.6,
                    padding: '18px 26px',
                    fontSize: baseCellSize,
                    fontWeight: 500,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {item.feature}
                </div>
                {item.values.map((val, cIdx) => (
                  <div
                    key={`cm-c-${rowIdx}-${cIdx}`}
                    style={{
                      flex: 1,
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor:
                        highlightColumn === cIdx
                          ? theme.colors.accentSoft
                          : 'transparent',
                      fontSize: valueCellSize,
                      fontWeight: 600,
                      color: theme.colors.textSecondary,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {typeof val === 'boolean' ? (
                      val ? (
                        <TickIcon
                          color={theme.colors.success}
                          bgColor={theme.colors.borderSubtle}
                        />
                      ) : (
                        <CrossIcon
                          color={theme.colors.textMuted}
                          bgColor={theme.colors.borderSubtle}
                        />
                      )
                    ) : (
                      val
                    )}
                  </div>
                ))}
              </div>
            </SpringSlide>
          </Fade>
        );
      })}
    </div>
  );
};
