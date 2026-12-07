import React from 'react';
import {Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';

export interface WatchVariable {
  name: string;
  latexName?: string;
  value: string | number | boolean | null;
  type?: string;
  changed?: boolean;
}

export interface ArrayPointer {
  name: string;
  index: number;
  color?: string;
}

export interface ArrayWatchState {
  name?: string;
  values: Array<string | number>;
  pointers?: ArrayPointer[];
  highlightedIndices?: number[];
  sortedIndices?: number[];
}

export interface CallStackFrame {
  id?: string;
  fn: string;
  args?: string;
  state?: 'active' | 'waiting' | 'returning';
  returnValue?: string | number;
}

export interface ExecutionSnapshot {
  startFrame: number;
  label?: string;
  line?: number;
  variables?: WatchVariable[];
  arrayState?: ArrayWatchState;
  callStack?: CallStackFrame[];
}

export interface ExecutionWatchPanelProps {
  title?: string;
  snapshots?: ExecutionSnapshot[];
  variables?: WatchVariable[];
  arrayState?: ArrayWatchState;
  callStack?: CallStackFrame[];
  width?: number | string;
  accentColor?: string;
  style?: React.CSSProperties;
}

const colorWithAlpha = (hexOrCss: string, alpha: number, fallback: string): string => {
  const hex = hexOrCss.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};

const formatValue = (val: string | number | boolean | null): string => {
  if (val === null) return 'None';
  if (typeof val === 'string') return val;
  return String(val);
};

export const ExecutionWatchPanel: React.FC<ExecutionWatchPanelProps> = ({
  title = 'Execution State',
  snapshots,
  variables,
  arrayState,
  callStack,
  width = 580,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  let activeSnapshot: ExecutionSnapshot | undefined;
  let prevSnapshot: ExecutionSnapshot | undefined;
  let stepProgress = 1;

  if (snapshots && snapshots.length > 0) {
    const sorted = [...snapshots].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    activeSnapshot = sorted[activeIdx];
    prevSnapshot = activeIdx > 0 ? sorted[activeIdx - 1] : undefined;
    if (activeIdx > 0) {
      stepProgress = spring({
        frame: Math.max(0, frame - activeSnapshot.startFrame),
        fps,
        config: {damping: 20, stiffness: 150},
      });
    }
  }

  const resolvedVars = activeSnapshot?.variables ?? variables;
  const resolvedArray = activeSnapshot?.arrayState ?? arrayState;
  const resolvedStack = activeSnapshot?.callStack ?? callStack;

  const prevVarsMap = new Map<string, WatchVariable>(
    (prevSnapshot?.variables ?? []).map((v) => [v.name, v])
  );
  const prevPointersMap = new Map<string, number>(
    (prevSnapshot?.arrayState?.pointers ?? []).map((p) => [p.name, p.index])
  );

  const cellWidth = 56;
  const cellGap = 8;

  const accentGlowBg = colorWithAlpha(
    resolvedAccent,
    theme.mode === 'light' ? 0.14 : 0.2,
    theme.colors.accentSoft
  );
  const successGlowBg = colorWithAlpha(
    theme.colors.success,
    theme.mode === 'light' ? 0.14 : 0.18,
    'rgba(52, 211, 153, 0.18)'
  );
  const warningGlowBg = colorWithAlpha(
    theme.colors.warning,
    theme.mode === 'light' ? 0.16 : 0.2,
    'rgba(251, 191, 36, 0.2)'
  );

  return (
    <div
      role="region"
      aria-label="Execution memory and call stack watch panel"
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          backgroundColor: theme.colors.surfaceCodeHeader,
          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
        }}
      >
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: resolvedAccent,
            }}
          />
          <span style={{fontSize: 17, fontWeight: 700, color: theme.colors.textPrimary}}>
            {title}
          </span>
        </div>

        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8}}>
          {activeSnapshot?.line !== undefined && (
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                fontFamily: theme.typography.monoFamily,
                padding: '2px 8px',
                borderRadius: 6,
                backgroundColor: accentGlowBg,
                color: resolvedAccent,
              }}
            >
              Line {activeSnapshot.line}
            </span>
          )}
          {activeSnapshot?.label && (
            <span style={{fontSize: 14, color: theme.colors.textSecondary, fontWeight: 500}}>
              {activeSnapshot.label}
            </span>
          )}
        </div>
      </div>

      <div style={{padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 18}}>
        {/* 1. Variables Watch */}
        {resolvedVars && resolvedVars.length > 0 && (
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: theme.colors.textMuted,
              }}
            >
              Variables
            </span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: 10,
              }}
            >
              {resolvedVars.map((v) => {
                const prevVar = prevVarsMap.get(v.name);
                const isChanged =
                  v.changed ??
                  (prevVar !== undefined && formatValue(prevVar.value) !== formatValue(v.value));
                const pulseOpacity = isChanged
                  ? interpolate(stepProgress, [0, 0.4, 1], [0.55, 1, 0.9])
                  : 1;

                return (
                  <div
                    key={v.name}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      backgroundColor: isChanged ? warningGlowBg : theme.colors.surface,
                      border: `1.5px solid ${
                        isChanged ? theme.colors.warning : theme.colors.borderSubtle
                      }`,
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      opacity: pulseOpacity,
                    }}
                  >
                    <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                      {v.latexName ? (
                        <Latex
                          latex={v.latexName}
                          fontSize={17}
                          color={theme.colors.textSecondary}
                        />
                      ) : (
                        <span
                          style={{
                            fontFamily: theme.typography.monoFamily,
                            fontSize: 16,
                            fontWeight: 600,
                            color: theme.colors.textSecondary,
                          }}
                        >
                          {v.name}
                        </span>
                      )}
                      {v.type && (
                        <span
                          style={{
                            fontSize: 12,
                            fontFamily: theme.typography.monoFamily,
                            color: theme.colors.textMuted,
                          }}
                        >
                          {v.type}
                        </span>
                      )}
                    </div>
                    <span
                      style={{
                        fontFamily: theme.typography.monoFamily,
                        fontSize: 19,
                        fontWeight: 700,
                        color: isChanged ? theme.colors.warning : theme.colors.textPrimary,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formatValue(v.value)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Array Pointer Strip */}
        {resolvedArray && resolvedArray.values.length > 0 && (
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: theme.colors.textMuted,
              }}
            >
              {resolvedArray.name ? `Array: ${resolvedArray.name}` : 'Array'}
            </span>

            <div
              style={{
                position: 'relative',
                paddingTop: resolvedArray.pointers && resolvedArray.pointers.length > 0 ? 34 : 4,
                paddingBottom: 24,
              }}
            >
              {/* Animated sliding pointers */}
              {resolvedArray.pointers &&
                resolvedArray.pointers.map((ptr, pIdx) => {
                  const prevIdx = prevPointersMap.get(ptr.name) ?? ptr.index;
                  const interpIdx = interpolate(stepProgress, [0, 1], [prevIdx, ptr.index]);
                  const ptrColor = ptr.color ?? resolvedAccent;
                  const centerX = interpIdx * (cellWidth + cellGap) + cellWidth / 2;

                  // Slight vertical stagger if two pointers share the same cell
                  const overlappingBefore = (resolvedArray.pointers ?? [])
                    .slice(0, pIdx)
                    .filter((other) => other.index === ptr.index).length;
                  const topY = Math.max(0, 4 - overlappingBefore * 16);

                  return (
                    <div
                      key={`ptr-${ptr.name}`}
                      style={{
                        position: 'absolute',
                        left: centerX,
                        top: topY,
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        pointerEvents: 'none',
                        zIndex: 2 + pIdx,
                      }}
                    >
                      <span
                        style={{
                          padding: '1px 7px',
                          borderRadius: 5,
                          backgroundColor: ptrColor,
                          color: theme.colors.textOnAccent,
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 13,
                          fontWeight: 700,
                          lineHeight: '18px',
                        }}
                      >
                        {ptr.name}
                      </span>
                      <svg width={10} height={8} viewBox="0 0 10 8" aria-hidden="true">
                        <polygon points="5,8 0,0 10,0" fill={ptrColor} />
                      </svg>
                    </div>
                  );
                })}

              {/* Array cells */}
              <div style={{display: 'flex', flexDirection: 'row', gap: cellGap}}>
                {resolvedArray.values.map((val, idx) => {
                  const isHighlighted = (resolvedArray.highlightedIndices ?? []).includes(idx);
                  const isSorted = (resolvedArray.sortedIndices ?? []).includes(idx);
                  const bg = isSorted
                    ? successGlowBg
                    : isHighlighted
                      ? accentGlowBg
                      : theme.colors.surface;
                  const borderColor = isSorted
                    ? theme.colors.success
                    : isHighlighted
                      ? resolvedAccent
                      : theme.colors.border;

                  return (
                    <div
                      key={`cell-${idx}`}
                      style={{
                        position: 'relative',
                        width: cellWidth,
                        height: 48,
                        borderRadius: 8,
                        backgroundColor: bg,
                        border: `1.5px solid ${borderColor}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: theme.typography.monoFamily,
                        fontSize: 19,
                        fontWeight: 700,
                        color: theme.colors.textPrimary,
                        fontVariantNumeric: 'tabular-nums',
                        boxSizing: 'border-box',
                        flexShrink: 0,
                      }}
                    >
                      <span>{String(val)}</span>
                      <span
                        style={{
                          position: 'absolute',
                          bottom: -21,
                          fontSize: 12,
                          fontWeight: 500,
                          color: theme.colors.textMuted,
                        }}
                      >
                        [{idx}]
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 3. Call Stack */}
        {resolvedStack && resolvedStack.length > 0 && (
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: theme.colors.textMuted,
              }}
            >
              Call Stack
            </span>
            <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 7}}>
              {resolvedStack.map((sf, sIdx) => {
                const isTop = sIdx === resolvedStack.length - 1;
                const frameState = sf.state ?? (isTop ? 'active' : 'waiting');
                const isReturning = frameState === 'returning';
                const frameBorder = isReturning
                  ? theme.colors.success
                  : frameState === 'active'
                    ? resolvedAccent
                    : theme.colors.borderSubtle;
                const frameBg = isReturning
                  ? successGlowBg
                  : frameState === 'active'
                    ? accentGlowBg
                    : theme.colors.surface;

                const slideY =
                  isTop && prevSnapshot
                    ? interpolate(stepProgress, [0, 1], [8, 0])
                    : 0;

                return (
                  <div
                    key={sf.id ?? `${sf.fn}-${sf.args ?? ''}-${sIdx}`}
                    style={{
                      padding: '9px 14px',
                      borderRadius: 8,
                      backgroundColor: frameBg,
                      border: `1.5px solid ${frameBorder}`,
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: theme.typography.monoFamily,
                      fontSize: 16,
                      transform: `translateY(${slideY}px)`,
                      opacity: frameState === 'waiting' ? 0.72 : 1,
                    }}
                  >
                    <span
                      style={{
                        color: theme.colors.textPrimary,
                        fontWeight: frameState === 'waiting' ? 500 : 700,
                      }}
                    >
                      {sf.fn}({sf.args ?? ''})
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: isReturning
                          ? theme.colors.success
                          : frameState === 'active'
                            ? resolvedAccent
                            : theme.colors.textMuted,
                      }}
                    >
                      {isReturning && sf.returnValue !== undefined
                        ? `=> ${String(sf.returnValue)}`
                        : frameState}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
