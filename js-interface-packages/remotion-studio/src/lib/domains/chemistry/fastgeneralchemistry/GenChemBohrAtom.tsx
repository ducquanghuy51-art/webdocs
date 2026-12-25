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
  SvgLatex,
} from '@lib/primitives';

export interface BohrAtomElectronTransition {
  fromShell: number;
  toShell: number;
  delayFrames?: number;
}

export interface GenChemBohrAtomProps {
  symbol: string;
  protons?: number;
  shells: number[];
  angularSpeed?: number;
  size?: number;
  nucleusColor?: string;
  electronColor?: string;
  delayFrames?: number;
  /** Highlight outermost valence electron shell */
  highlightValenceShell?: boolean;
  /** Ionization state: +1 ejects 1 outer electron; -1 captures 1 incoming electron */
  ionCharge?: number;
  /** Optional quantum jump between shells accompanied by photon emission/absorption */
  electronTransition?: BohrAtomElectronTransition;
  style?: React.CSSProperties;
}

export const GenChemBohrAtom: React.FC<GenChemBohrAtomProps> = ({
  symbol,
  protons,
  shells,
  angularSpeed = 0.85,
  size = 640,
  nucleusColor,
  electronColor,
  delayFrames = 0,
  highlightValenceShell = false,
  ionCharge = 0,
  electronTransition,
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedNucleusColor = nucleusColor ?? theme.colors.accent;
  const resolvedElectronColor = electronColor ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps;
  const cx = size / 2;
  const cy = size / 2;
  const nucleusRadius = Math.max(36, size * 0.085);
  const maxShellRadius = size * 0.43;
  const shellStep =
    shells.length > 0 ? (maxShellRadius - nucleusRadius - 24) / shells.length : 0;

  const enterScale = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 18, stiffness: 120},
  }));

  const getShellRadius = (idxZeroBased: number) =>
    nucleusRadius + 24 + (idxZeroBased + 1) * shellStep;

  const ionProgress =
    ionCharge !== 0
      ? interpolate(localFrame, [15, 50], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Format ion symbol e.g. Na^+, Mg^{2+}, Cl^-
  const chargeAbs = Math.abs(Math.round(ionCharge));
  const chargeSign = ionCharge > 0 ? '+' : '-';
  const showIonBadge = ionCharge !== 0 && ionProgress > 0.45;
  const nucleusSymbolLatex = showIonBadge
    ? `\\text{${symbol}}^{${chargeAbs > 1 ? chargeAbs : ''}${chargeSign}}`
    : `\\text{${symbol}}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label={`Bohr model of ${symbol}`}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <g transform={`translate(${cx}, ${cy}) scale(${enterScale.toFixed(3)})`}>
        {/* Electron shells and orbiting electrons */}
        {shells.map((electronCount, sIdx) => {
          const r = getShellRadius(sIdx);
          const isValence = highlightValenceShell && sIdx === shells.length - 1;
          const speed = angularSpeed / (1 + sIdx * 0.35);
          const direction = sIdx % 2 === 0 ? 1 : -1;

          const electrons: React.ReactNode[] = [];
          for (let eIdx = 0; eIdx < electronCount; eIdx++) {
            const baseAngle = (2 * Math.PI * eIdx) / Math.max(1, electronCount);
            const angle = baseAngle + direction * speed * t;
            const isEjectedOuter =
              ionCharge > 0 &&
              sIdx === shells.length - 1 &&
              eIdx < Math.min(electronCount, Math.round(ionCharge));

            const radialBoost = isEjectedOuter ? ionProgress * (size * 0.16) : 0;
            const eRadius = r + radialBoost;
            const ex = eRadius * Math.cos(angle);
            const ey = eRadius * Math.sin(angle);
            const eOpacity = isEjectedOuter ? Math.max(0.22, 1 - ionProgress * 0.75) : 1;

            electrons.push(
              <g key={`e-${sIdx}-${eIdx}`} opacity={eOpacity}>
                <circle
                  cx={ex}
                  cy={ey}
                  r={isValence ? 10.5 : 9}
                  fill={isValence ? theme.colors.accent : resolvedElectronColor}
                />
                <circle
                  cx={ex}
                  cy={ey}
                  r={isValence ? 16 : 14}
                  fill="none"
                  stroke={isValence ? theme.colors.accent : resolvedElectronColor}
                  opacity={isValence ? 0.55 : 0.35}
                  strokeWidth={2}
                />
              </g>
            );
          }

          return (
            <g key={`shell-${sIdx}`}>
              <circle
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke={isValence ? theme.colors.accent : theme.colors.border}
                strokeWidth={isValence ? 2.8 : 2}
                strokeDasharray={isValence ? undefined : '6 6'}
                strokeOpacity={isValence ? 0.85 : 1}
              />
              {electrons}
            </g>
          );
        })}

        {/* Captured incoming electron for anions (ionCharge < 0) */}
        {ionCharge < 0 &&
          shells.length > 0 &&
          Array.from({length: Math.min(3, Math.abs(Math.round(ionCharge)))}, (_, k) => {
            const targetR = getShellRadius(shells.length - 1);
            const rNow = targetR + (1 - ionProgress) * (size * 0.17);
            const ang = -Math.PI / 4 + k * 0.45 + 0.5 * t;
            return (
              <g key={`cap-${k}`} opacity={0.35 + 0.65 * ionProgress}>
                <circle cx={rNow * Math.cos(ang)} cy={rNow * Math.sin(ang)} r={10} fill={theme.colors.tones.success.ink} />
                <circle
                  cx={rNow * Math.cos(ang)}
                  cy={rNow * Math.sin(ang)}
                  r={15}
                  fill="none"
                  stroke={theme.colors.tones.success.ink}
                  strokeWidth={2}
                />
              </g>
            );
          })}

        {/* Optional quantum jump + emitted/absorbed photon wave */}
        {electronTransition &&
          electronTransition.fromShell >= 1 &&
          electronTransition.toShell >= 1 &&
          electronTransition.fromShell <= shells.length &&
          electronTransition.toShell <= shells.length &&
          (() => {
            const rFrom = getShellRadius(electronTransition.fromShell - 1);
            const rTo = getShellRadius(electronTransition.toShell - 1);
            const tDelay = electronTransition.delayFrames ?? 18;
            const jumpProg = interpolate(localFrame - tDelay, [0, 24], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const jAng = -Math.PI / 6;
            const rCur = rFrom + (rTo - rFrom) * jumpProg;
            const jx = rCur * Math.cos(jAng);
            const jy = rCur * Math.sin(jAng);
            const photonProg = interpolate(localFrame - (tDelay + 14), [0, 28], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const wavePts: string[] = [];
            if (photonProg > 0.05) {
              const steps = 20;
              const startX = rTo * Math.cos(jAng) + 12;
              const startY = rTo * Math.sin(jAng) - 8;
              const len = 72 * photonProg;
              for (let s = 0; s <= steps; s++) {
                const u = s / steps;
                wavePts.push(
                  `${(startX + u * len).toFixed(1)},${(startY + Math.sin(u * Math.PI * 4) * 6).toFixed(1)}`
                );
              }
            }
            return (
              <g>
                <line
                  x1={rFrom * Math.cos(jAng)}
                  y1={rFrom * Math.sin(jAng)}
                  x2={jx}
                  y2={jy}
                  stroke={theme.colors.tones.danger.ink}
                  strokeWidth={2.5}
                  strokeDasharray="4 4"
                />
                <circle cx={jx} cy={jy} r={10} fill={theme.colors.tones.danger.ink} />
                {wavePts.length > 2 && (
                  <g>
                    <polyline
                      points={wavePts.join(' ')}
                      fill="none"
                      stroke={theme.colors.tones.danger.ink}
                      strokeWidth={2.4}
                    />
                    {photonProg > 0.6 && (
                      <SvgLatex
                        latex="hf"
                        x={rTo * Math.cos(jAng) + 104}
                        y={rTo * Math.sin(jAng) - 10}
                        fontSize={18}
                        color={theme.colors.tones.danger.ink}
                        halo
                      />
                    )}
                  </g>
                )}
              </g>
            );
          })()}

        {/* Nucleus */}
        <circle cx={0} cy={0} r={nucleusRadius} fill={resolvedNucleusColor} />
        <SvgLatex
          latex={nucleusSymbolLatex}
          x={0}
          y={protons !== undefined ? -10 : 0}
          fontSize={30}
          color={theme.colors.textOnAccent}
          anchor="center"
          boxWidth={nucleusRadius * 2.2}
          boxHeight={40}
        />
        {protons !== undefined && (
          <SvgLatex
            latex={`${protons}p^+`}
            x={0}
            y={18}
            fontSize={18}
            color={theme.colors.textOnAccent}
            anchor="center"
            boxWidth={nucleusRadius * 2}
            boxHeight={32}
          />
        )}
      </g>
    </svg>
  );
};
