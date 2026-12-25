import React from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';

export interface DerivationStep {
  id: string;
  left?: string;
  relation?: string;
  right: string;
  note?: string;
  noteMath?: string;
  accent?: 'default' | 'highlight' | 'result';
  delayFrames?: number;
}

export interface AlgStepDerivationProps {
  steps: DerivationStep[];
  alignRelations?: boolean;
  focusMode?: 'all' | 'active-bright';
  inactiveOpacity?: number;
  fontSize?: number;
  /** Stagger interval between derivation steps in frames. */
  staggerFrames?: number;
  width?: number | string;
  style?: React.CSSProperties;
}

export const AlgStepDerivation: React.FC<AlgStepDerivationProps> = ({
  steps,
  alignRelations = true,
  focusMode = 'active-bright',
  inactiveOpacity = 0.45,
  fontSize = 32,
  staggerFrames,
  width = '100%',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const resolvedStagger = staggerFrames ?? 24;

  const resolvedDelays = steps.map((step, idx) => step.delayFrames ?? idx * resolvedStagger);

  let activeIdx = -1;
  for (let i = 0; i < resolvedDelays.length; i++) {
    if (frame >= resolvedDelays[i]) {
      activeIdx = i;
    }
  }

  const containerStyle: React.CSSProperties = {
    width,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    fontFamily: theme.fonts.body,
    ...style,
  };

  return (
    <div style={containerStyle}>
      <div
        style={{
          display: alignRelations ? 'grid' : 'flex',
          flexDirection: alignRelations ? undefined : 'column',
          gridTemplateColumns: alignRelations ? 'auto auto minmax(0, auto) minmax(0, 1fr)' : undefined,
          rowGap: 16,
          columnGap: 14,
          alignItems: 'center',
        }}
      >
        {steps.map((step, idx) => {
          const stepDelay = resolvedDelays[idx];
          const localFrame = frame - stepDelay;
          const enterOpacity = interpolate(localFrame, [0, 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const slideProgress = (reducedMotion ? 1 : spring({
            frame: Math.max(0, localFrame),
            fps,
            config: {damping: 20, stiffness: 130},
          }));
          const translateY = (1 - slideProgress) * 14;

          const isActiveOrResult =
            focusMode === 'all' || idx === activeIdx || step.accent === 'result';
          const focusMultiplier = localFrame < 0 ? 0 : isActiveOrResult ? 1 : inactiveOpacity;
          const finalOpacity = enterOpacity * focusMultiplier;

          const isHighlight = step.accent === 'highlight';
          const isResult = step.accent === 'result';
          const mathColor = isResult
            ? theme.colors.accent
            : isHighlight
              ? theme.colors.tones.warning.ink
              : theme.colors.textPrimary;

          const resultPillStyle: React.CSSProperties = isResult
            ? {
                padding: '8px 16px',
                borderRadius: 10,
                border: `2px solid ${theme.colors.accent}`,
                backgroundColor: theme.colors.surface,
              }
            : isHighlight
              ? {
                  padding: '6px 12px',
                  borderRadius: 8,
                  backgroundColor: theme.colors.accentSoft,
                }
              : {};

          const rowTransform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;

          const noteElement = (step.note || step.noteMath) && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                paddingLeft: 14,
                borderLeft: `2px solid ${
                  isActiveOrResult ? theme.colors.accent : theme.colors.border
                }`,
                fontSize: Math.max(18, Math.round(fontSize * 0.62)),
                fontWeight: 400,
                color: isActiveOrResult ? theme.colors.textSecondary : theme.colors.textSecondary,
                lineHeight: 1.35,
                opacity: finalOpacity,
                transform: rowTransform,
              }}
            >
              {step.note && <span>{step.note}</span>}
              {step.noteMath && (
                <Latex
                  latex={step.noteMath}
                  fontSize={Math.max(18, Math.round(fontSize * 0.62))}
                  color={theme.colors.accent}
                />
              )}
            </div>
          );

          if (!alignRelations) {
            const combinedLatex = [step.left, step.relation, step.right].filter(Boolean).join(' ');
            return (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                  opacity: finalOpacity,
                  transform: rowTransform,
                }}
              >
                <div style={resultPillStyle}>
                  <Latex latex={combinedLatex} fontSize={fontSize} color={mathColor} />
                </div>
                {noteElement}
              </div>
            );
          }

          return (
            <React.Fragment key={step.id}>
              {/* Column 1: Left expression */}
              <div
                style={{
                  justifySelf: 'end',
                  opacity: finalOpacity,
                  transform: rowTransform,
                }}
              >
                {step.left ? (
                  <Latex latex={step.left} fontSize={fontSize} color={mathColor} />
                ) : null}
              </div>

              {/* Column 2: Relation (=, <=>, =>) */}
              <div
                style={{
                  justifySelf: 'center',
                  opacity: finalOpacity,
                  transform: rowTransform,
                }}
              >
                {step.relation ? (
                  <Latex latex={step.relation} fontSize={fontSize} color={mathColor} />
                ) : null}
              </div>

              {/* Column 3: Right expression */}
              <div
                style={{
                  justifySelf: 'start',
                  opacity: finalOpacity,
                  transform: rowTransform,
                  ...resultPillStyle,
                }}
              >
                <Latex latex={step.right} fontSize={fontSize} color={mathColor} />
              </div>

              {/* Column 4: Vietnamese explanatory note */}
              {noteElement ?? <div />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
