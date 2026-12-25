import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';

export interface EnergyLevelItem {
  n: number;
  label?: string;
  energyEv: number;
}

export interface EnergyTransitionItem {
  id?: string;
  fromN: number;
  toN: number;
  label?: string;
  color?: string;
  showPhoton?: boolean;
  delayFrames?: number;
}

export interface QuantumEnergyLevelDiagramProps {
  levels?: EnergyLevelItem[];
  transitions?: EnergyTransitionItem[];
  /** Non-linear visual spacing so high shells (M, N, O, P) stay legible */
  useVisualSpacing?: boolean;
  halo?: boolean;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const DEFAULT_HYDROGEN_LEVELS: EnergyLevelItem[] = [
  {n: 1, label: 'K', energyEv: -13.6},
  {n: 2, label: 'L', energyEv: -3.4},
  {n: 3, label: 'M', energyEv: -1.51},
  {n: 4, label: 'N', energyEv: -0.85},
  {n: 5, label: 'O', energyEv: -0.54},
  {n: 6, label: 'P', energyEv: -0.38},
];

const DEFAULT_TRANSITIONS: EnergyTransitionItem[] = [
  {id: 'lyman-alpha', fromN: 2, toN: 1, label: 'L_\\alpha', showPhoton: true},
  {id: 'balmer-alpha', fromN: 3, toN: 2, label: 'H_\\alpha', color: '#ef4444', showPhoton: true},
  {id: 'balmer-beta', fromN: 4, toN: 2, label: 'H_\\beta', color: '#06b6d4', showPhoton: true},
  {id: 'paschen-alpha', fromN: 4, toN: 3, label: 'P_\\alpha', color: '#f59e0b', showPhoton: true},
];

const defaultTransitionColor = (
  fromN: number,
  toN: number,
  accent: string,
  warning: string
): string => {
  if (toN > fromN) return accent; // Absorption
  if (toN === 1) return '#a78bfa'; // Lyman (UV)
  if (toN === 2) {
    if (fromN === 3) return '#ef4444'; // H-alpha red
    if (fromN === 4) return '#06b6d4'; // H-beta cyan
    return '#8b5cf6'; // H-gamma/delta violet
  }
  if (toN === 3) return warning; // Paschen (IR)
  return accent;
};

export const QuantumEnergyLevelDiagram: React.FC<QuantumEnergyLevelDiagramProps> = ({
  levels = DEFAULT_HYDROGEN_LEVELS,
  transitions = DEFAULT_TRANSITIONS,
  useVisualSpacing = true,
  halo = true,
  width = 920,
  height = 640,
  ariaLabel = 'Bohr atomic energy levels and photon transition diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const sortedLevels = [...levels].sort((a, b) => a.n - b.n);
  const minEnergy = Math.min(...sortedLevels.map((l) => l.energyEv), -13.6);
  const topY = 92;
  const bottomY = height - 68;
  const spanY = bottomY - topY;
  const maxN = Math.max(...sortedLevels.map((l) => l.n), 2);

  const lineLeft = 175;
  const lineRight = width - 210;
  const lineW = lineRight - lineLeft;

  const getY = (level: EnergyLevelItem): number => {
    if (useVisualSpacing) {
      const norm = Math.max(0, Math.min(1, (level.n - 1) / Math.max(1, maxN - 1)));
      const visualNorm = Math.pow(norm, 0.72);
      return bottomY - visualNorm * (spanY - 38);
    }
    const eNorm = (level.energyEv - minEnergy) / Math.max(0.1, 0 - minEnergy);
    return bottomY - eNorm * spanY;
  };

  const levelMap = new Map<number, {y: number; item: EnergyLevelItem}>();
  sortedLevels.forEach((lvl) => {
    levelMap.set(lvl.n, {y: getY(lvl), item: lvl});
  });

  const ionizationY = topY - 34;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Ionization continuum line E_inf = 0 */}
      <line
        x1={lineLeft}
        y1={ionizationY}
        x2={lineRight}
        y2={ionizationY}
        stroke={theme.colors.textSecondary}
        strokeWidth={1.8}
        strokeDasharray="7 6"
      />
      <SvgLatex
        latex="n = \infty"
        x={lineLeft - 68}
        y={ionizationY}
        fontSize={18}
        color={theme.colors.textSecondary}
        halo={halo}
      />
      <SvgLatex
        latex="0\;\text{eV}"
        x={lineRight + 82}
        y={ionizationY}
        fontSize={18}
        color={theme.colors.textSecondary}
        halo={halo}
      />

      {/* Energy level bars */}
      {sortedLevels.map((lvl) => {
        const yPos = getY(lvl);
        const shell = lvl.label ? `${lvl.label}\\,(n=${lvl.n})` : `n=${lvl.n}`;
        return (
          <g key={`lvl-${lvl.n}`}>
            <line
              x1={lineLeft}
              y1={yPos}
              x2={lineRight}
              y2={yPos}
              stroke={lvl.n === 1 ? theme.colors.textPrimary : theme.colors.textSecondary}
              strokeWidth={lvl.n === 1 ? 3.2 : 2.2}
            />
            <SvgLatex
              latex={shell}
              x={lineLeft - 78}
              y={yPos}
              fontSize={19}
              color={theme.colors.textPrimary}
              halo={halo}
            />
            <SvgLatex
              latex={`${lvl.energyEv.toFixed(2)}\\;\\text{eV}`}
              x={lineRight + 86}
              y={yPos}
              fontSize={19}
              color={theme.colors.textSecondary}
              halo={halo}
            />
          </g>
        );
      })}

      {/* Animated quantum transitions + sinusoidal emitted/absorbed photon wave */}
      {transitions.map((tr, idx) => {
        const fromEntry = levelMap.get(tr.fromN);
        const toEntry = levelMap.get(tr.toN);
        if (!fromEntry || !toEntry) return null;

        const y1 = fromEntry.y;
        const y2 = toEntry.y;
        const tDelay = tr.delayFrames ?? idx * 12;
        const localT = Math.max(0, frame - tDelay) / fps;
        const progress = Math.max(0.08, Math.min(1, localT / 0.65));

        const xPos =
          lineLeft + ((idx + 1) / (transitions.length + 1)) * (lineW - 90) + 25;
        const curY2 = y1 + (y2 - y1) * progress;
        const color =
          tr.color ?? defaultTransitionColor(tr.fromN, tr.toN, theme.colors.accent, theme.colors.tones.warning.ink);
        const isEmission = tr.toN < tr.fromN;
        const arrowDir = curY2 >= y1 ? 1 : -1;
        const head = 10;

        // Outgoing photon wave emitted near transition midpoint
        const midY = (y1 + y2) / 2;
        const photonProg = Math.max(0, Math.min(1, (localT - 0.3) / 0.7));
        const waveLen = 78 * photonProg;
        const waveAmp = 7.5;
        const wavePoints: string[] = [];
        if (tr.showPhoton !== false && waveLen > 8) {
          const steps = 28;
          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const wx = xPos + 8 + u * waveLen;
            const wy = midY + Math.sin(u * Math.PI * 5 - localT * 12) * waveAmp;
            wavePoints.push(`${wx.toFixed(1)},${wy.toFixed(1)}`);
          }
        }
        const waveEndX = xPos + 8 + waveLen;

        return (
          <g key={tr.id ?? `tr-${idx}`}>
            <line
              x1={xPos}
              y1={y1}
              x2={xPos}
              y2={curY2}
              stroke={color}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            <polygon
              points={`${xPos},${curY2} ${xPos - 6.5},${curY2 - arrowDir * head} ${xPos + 6.5},${curY2 - arrowDir * head}`}
              fill={color}
            />

            {tr.label && (
              <SvgLatex
                latex={tr.label}
                x={xPos}
                y={isEmission ? y1 - 20 : y1 + 22}
                fontSize={19}
                color={color}
                halo={halo}
              />
            )}

            {tr.showPhoton !== false && wavePoints.length > 2 && (
              <g>
                <polyline
                  points={wavePoints.join(' ')}
                  fill="none"
                  stroke={color}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polygon
                  points={`${waveEndX + 8},${midY} ${waveEndX - 2},${midY - 5.5} ${waveEndX - 2},${midY + 5.5}`}
                  fill={color}
                />
                {photonProg > 0.55 && (
                  <SvgLatex
                    latex="\varepsilon=hf"
                    x={waveEndX + 38}
                    y={midY - 2}
                    fontSize={16}
                    color={color}
                    halo={halo}
                  />
                )}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
