var e=`import React, {useMemo} from 'react';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface MarkovChainViewProps extends MotionTimingProps {
  title?: string;
  states: string[];
  /** Row-stochastic transition matrix $P[i][j]$. */
  matrix: number[][];
  /** Initial state distribution $\\pi^{(0)}$ (defaults to \`[1, 0, ...]\`). */
  initialDistribution?: number[];
  /** Total Markov steps to simulate (default \`8\`). */
  maxSteps?: number;
  stepFrames?: number;
  style?: React.CSSProperties;
}

export const MarkovChainView: React.FC<MarkovChainViewProps> = ({
  title = 'Xích Markov & Phân phối Dừng',
  states,
  matrix,
  initialDistribution,
  maxSteps = 8,
  stepFrames = 12,
  delayFrames = 0,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const history = useMemo(() => {
    const n = states.length;
    if (n === 0) return [] as number[][];
    let cur =
      initialDistribution && initialDistribution.length === n
        ? [...initialDistribution]
        : states.map((_, idx) => (idx === 0 ? 1 : 0));
    const out: number[][] = [cur];
    for (let s = 0; s < maxSteps; s++) {
      const next = new Array<number>(n).fill(0);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          next[j] += cur[i] * (matrix[i]?.[j] ?? 0);
        }
      }
      cur = next;
      out.push(cur);
    }
    return out;
  }, [states, matrix, initialDistribution, maxSteps]);

  const localFrame = Math.max(0, frame - delayFrames);
  const stepIdx =
    history.length > 0
      ? Math.min(history.length - 1, Math.floor(localFrame / Math.max(1, stepFrames)))
      : 0;
  const dist = history[stepIdx] ?? [];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        padding: 22,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: \`1.5px solid \${toRgba(theme.colors.border, 0.85)}\`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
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
        <span style={{fontSize: 20, fontWeight: 700}}>{title}</span>
        <span
          style={{
            padding: '4px 12px',
            borderRadius: 999,
            backgroundColor: toRgba(theme.colors.accent, 0.16),
            border: \`1px solid \${toRgba(theme.colors.accent, 0.45)}\`,
            fontFamily: theme.typography.monoFamily,
            fontSize: 14,
            fontWeight: 700,
            color: theme.colors.accent,
          }}
        >
          Bước n = {stepIdx}
        </span>
      </div>

      {/* State distribution bars */}
      <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        {states.map((st, idx) => {
          const prob = dist[idx] ?? 0;
          const tone =
            theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length];
          return (
            <div
              key={st}
              style={{
                display: 'grid',
                gridTemplateColumns: '110px 1fr 72px',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                {st}
              </span>
              <div
                style={{
                  height: 22,
                  borderRadius: 6,
                  backgroundColor: toRgba(theme.colors.surface, 0.85),
                  border: \`1px solid \${toRgba(theme.colors.border, 0.6)}\`,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: \`\${Math.max(0, Math.min(100, prob * 100)).toFixed(1)}%\`,
                    height: '100%',
                    backgroundColor: tone,
                  }}
                />
              </div>
              <span
                style={{
                  textAlign: 'right',
                  fontFamily: theme.typography.monoFamily,
                  fontSize: 15,
                  fontWeight: 700,
                  color: tone,
                }}
              >
                {(prob * 100).toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
`;export{e as default};