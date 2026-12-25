import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { CollisionTrackViewProps } from './types.js';

/** Va chạm một chiều: trước/sau va chạm với vận tốc, động lượng tổng và động năng. */
export const CollisionTrackView: FC<CollisionTrackViewProps> = ({
  bodies,
  elastic,
  showMomentumBar = false,
  theme,
  edition,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padT = title ? 50 : 26;
  const phaseH = (height - padT - 74) / 2;
  const palette = t.colors.series;
  const pBefore = bodies.reduce((s, b) => s + b.mass * b.velocityBefore, 0);
  const pAfter = bodies.reduce((s, b) => s + b.mass * b.velocityAfter, 0);
  const kBefore = bodies.reduce((s, b) => s + 0.5 * b.mass * b.velocityBefore ** 2, 0);
  const kAfter = bodies.reduce((s, b) => s + 0.5 * b.mass * b.velocityAfter ** 2, 0);
  const maxV = Math.max(1, ...bodies.flatMap((b) => [Math.abs(b.velocityBefore), Math.abs(b.velocityAfter)]));
  const maxM = Math.max(1, ...bodies.map((b) => b.mass));

  const renderPhase = (phase: 'before' | 'after', row: number) => {
    const cy = padT + phaseH * (row + 0.5);
    const op = phase === 'before' ? Math.min(1, p * 2) : Math.max(0, p * 2 - 1);
    return (
      <g key={phase} opacity={op}>
        <text x={20} y={cy - phaseH / 2 + 14} fill={t.colors.textSecondary} fontSize={12} fontWeight={700}>
          {phase === 'before' ? 'Trước va chạm' : 'Sau va chạm'}
        </text>
        <line x1={20} y1={cy + 28} x2={width - 20} y2={cy + 28} stroke={t.colors.grid} strokeWidth={2} />
        {bodies.map((b, i) => {
          const v = phase === 'before' ? b.velocityBefore : b.velocityAfter;
          const size = 28 + (b.mass / maxM) * 20;
          const cx = width * (i === 0 ? 0.34 : 0.66);
          const len = Math.max(18, (Math.abs(v) / maxV) * 58);
          const dir = Math.sign(v);
          const vStart = cx + dir * (size / 2 + 4);
          const vEnd = vStart + dir * len;
          const vy = cy + 28 - size / 2;
          return (
            <g key={`${phase}-${i}`}>
              <rect x={cx - size / 2} y={cy + 28 - size} width={size} height={size} rx={6} fill={palette[i]} fillOpacity={0.92} />
              <SvgMathLabel x={cx} y={vy} text={b.label} fill={t.colors.textOnAccent} fontSize={13} fontWeight={800} dominantBaseline="middle" latexMode={latexMode} />
              {dir !== 0 ? (
                <g stroke={palette[i]} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <line x1={vStart} y1={vy} x2={vEnd} y2={vy} />
                  <path d={`M ${vEnd - dir * 7} ${vy - 5} L ${vEnd} ${vy} L ${vEnd - dir * 7} ${vy + 5}`} />
                </g>
              ) : null}
              <text x={cx} y={cy + 46} textAnchor="middle" fill={t.colors.textPrimary} fontSize={11} fontFamily={t.fonts.mono}>
                {formatScientificText(`m=${fmtNum(b.mass)} · v=${fmtNum(v)}`)}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Collision track" className={className}>
      {renderPhase('before', 0)}
      {renderPhase('after', 1)}
      {showMomentumBar ? (() => {
        const maxMom = Math.max(1, Math.abs(pBefore), Math.abs(pAfter));
        const barMaxW = Math.max(80, (width - 140) * 0.45);
        const w1 = (Math.abs(pBefore) / maxMom) * barMaxW * p;
        const w2 = (Math.abs(pAfter) / maxMom) * barMaxW * p;
        return (
          <g data-testid="collision-momentum-bar" opacity={p > 0.4 ? 1 : 0}>
            <rect x={20} y={height - 38} width={w1} height={6} rx={3} fill={t.colors.accent} />
            <rect x={20} y={height - 29} width={w2} height={6} rx={3} fill={t.colors.highlight} />
          </g>
        );
      })() : null}
      <g opacity={p > 0.8 ? 1 : 0}>
        <SvgMathLabel
          x={20}
          y={height - 14}
          text={`\\Sigma p: ${fmtNum(pBefore)} \\to ${fmtNum(pAfter)},\\; \\Sigma K: ${fmtNum(kBefore)} \\to ${fmtNum(kAfter)}`}
          textAnchor="start"
          dominantBaseline="middle"
          fill={t.colors.textPrimary}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
        />
        {elastic !== undefined ? (
          <text x={width - 20} y={height - 10} textAnchor="end" fill={t.colors.textSecondary} fontSize={11}>
            {elastic ? '(đàn hồi)' : '(không đàn hồi)'}
          </text>
        ) : null}
      </g>
    </SvgFrame>
  );
};
