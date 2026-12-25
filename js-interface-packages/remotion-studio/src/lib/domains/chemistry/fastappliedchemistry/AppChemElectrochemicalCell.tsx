import React, {useMemo} from 'react';
import {
  interpolate,
  random} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface GalvanicElectrodeConfig {
  metal: string;
  ion: string;
  standardPotential: number;
  color?: string;
}

export interface AppChemElectrochemicalCellProps {
  cellType?: 'galvanic' | 'electrolysis';
  anode?: GalvanicElectrodeConfig;
  cathode?: GalvanicElectrodeConfig;
  saltBridge?: string;
  showElectronFlow?: boolean;
  showVoltmeter?: boolean;
  /** Electrolysis mode props */
  electrolyteFormula?: string;
  currentAmps?: number;
  molarMassA?: number;
  valenceN?: number;
  anodeReaction?: string;
  cathodeReaction?: string;
  anodeGas?: boolean;
  cathodeGas?: boolean;
  seed?: string;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const AppChemElectrochemicalCell: React.FC<AppChemElectrochemicalCellProps> = ({
  cellType = 'galvanic',
  anode = {metal: 'Zn', ion: 'Zn^{2+}', standardPotential: -0.76},
  cathode = {metal: 'Cu', ion: 'Cu^{2+}', standardPotential: 0.34},
  saltBridge = 'KCl',
  showElectronFlow = true,
  showVoltmeter = true,
  electrolyteFormula = '\\text{CuSO}_4\\text{ (dd)}',
  currentAmps = 5.0,
  molarMassA = 64,
  valenceN = 2,
  anodeReaction = '2\\text{H}_2\\text{O} \\to \\text{O}_2\\uparrow + 4\\text{H}^+ + 4e',
  cathodeReaction = '\\text{Cu}^{2+} + 2e \\to \\text{Cu}',
  anodeGas = true,
  cathodeGas = false,
  seed = 'electrochem',
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = 'Electrochemical galvanic or Faraday electrolysis cell',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const tankClipId = useSvgId('echem-clip');

  const t = Math.max(0, frame - delayFrames) / fps;
  const reactionProg = interpolate(frame - delayFrames, [10, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bubbles = useMemo(() => {
    const out: Array<{xOff: number; phase: number; speed: number; r: number}> = [];
    for (let i = 0; i < 12; i++) {
      out.push({
        xOff: (random(`${seed}-gx-${i}`) - 0.5) * 32,
        phase: random(`${seed}-gp-${i}`),
        speed: 0.4 + 0.4 * random(`${seed}-gs-${i}`),
        r: 3 + 3.5 * random(`${seed}-gr-${i}`),
      });
    }
    return out;
  }, [seed]);

  if (cellType === 'galvanic') {
    const eCell = cathode.standardPotential - anode.standardPotential;
    const leftBeakerX = 115;
    const rightBeakerX = 635;
    const beakerW = 290;
    const beakerTop = 275;
    const beakerBottom = 520;
    const liqTop = 328;

    const anodeCenterX = leftBeakerX + 100;
    const cathodeCenterX = rightBeakerX + 190;
    const wireY = 122;

    // Anode corrodes (thins), cathode accumulates metal plating
    const anodeW = 32 - 8 * reactionProg;
    const cathodeW = 32 + 10 * reactionProg;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-label={ariaLabel}
        style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
      >
        {/* Top external circuit wire & voltmeter */}
        <polyline
          points={`${anodeCenterX},230 ${anodeCenterX},${wireY} ${cathodeCenterX},${wireY} ${cathodeCenterX},230`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {/* Animated electron stream from Anode (-) to Cathode (+) */}
        {showElectronFlow &&
          Array.from({length: 6}, (_, idx) => {
            const u = ((idx / 6) + t * 0.28) % 1;
            const ex = anodeCenterX + u * (cathodeCenterX - anodeCenterX);
            return (
              <g key={`el-${idx}`}>
                <circle cx={ex} cy={wireY} r={6.5} fill={theme.colors.tones.warning.ink} />
                <text
                  x={ex}
                  y={wireY - 14}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={600}
                  fill={theme.colors.tones.warning.ink}
                  fontFamily={theme.fonts.body}
                >
                  e⁻
                </text>
              </g>
            );
          })}

        {showVoltmeter && (
          <g transform={`translate(${width / 2}, ${wireY})`}>
            <circle cx={0} cy={0} r={46} fill={theme.colors.surfaceOverlay} stroke={theme.colors.accent} strokeWidth={3.2} />
            <SvgLatex
              latex={`${eCell.toFixed(2)}\\,\\text{V}`}
              x={0}
              y={-6}
              fontSize={19}
              color={theme.colors.accent}
            />
            <text
              x={0}
              y={22}
              textAnchor="middle"
              fontSize={14}
              fontWeight={600}
              fill={theme.colors.textSecondary}
              fontFamily={theme.fonts.body}
            >
              VOLTMETER
            </text>
          </g>
        )}

        {/* Salt bridge U-tube between beakers */}
        <path
          d={`M ${leftBeakerX + beakerW - 64} 382 L ${leftBeakerX + beakerW - 64} 232 Q ${leftBeakerX + beakerW - 64} 198 ${leftBeakerX + beakerW - 30} 198 L ${rightBeakerX + 30} 198 Q ${rightBeakerX + 64} 198 ${rightBeakerX + 64} 232 L ${rightBeakerX + 64} 382`}
          fill="none"
          stroke={theme.colors.surfaceElevated}
          strokeWidth={26}
          strokeLinecap="round"
        />
        <path
          d={`M ${leftBeakerX + beakerW - 64} 382 L ${leftBeakerX + beakerW - 64} 232 Q ${leftBeakerX + beakerW - 64} 198 ${leftBeakerX + beakerW - 30} 198 L ${rightBeakerX + 30} 198 Q ${rightBeakerX + 64} 198 ${rightBeakerX + 64} 232 L ${rightBeakerX + 64} 382`}
          fill="none"
          stroke={theme.colors.border}
          strokeWidth={28}
          strokeOpacity={0.35}
          strokeLinecap="round"
        />
        <SvgLatex
          latex={`\\text{Cầu muối } ${saltBridge}`}
          x={width / 2}
          y={198}
          fontSize={18}
          color={theme.colors.textPrimary}
          halo
        />

        {/* Left Anode Half-Cell */}
        <rect x={leftBeakerX} y={liqTop} width={beakerW} height={beakerBottom - liqTop} fill={theme.colors.accent} fillOpacity={0.18} />
        <polyline
          points={`${leftBeakerX},${beakerTop} ${leftBeakerX},${beakerBottom} ${leftBeakerX + beakerW},${beakerBottom} ${leftBeakerX + beakerW},${beakerTop}`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={3.5}
        />
        <rect
          x={anodeCenterX - anodeW / 2}
          y={228}
          width={anodeW}
          height={240}
          rx={4}
          fill={anode.color ?? theme.colors.textSecondary}
        />
        <SvgLatex latex={`(-) ${anode.metal}`} x={anodeCenterX - 38} y={248} fontSize={20} color={theme.colors.tones.danger.ink} halo />
        <SvgLatex latex={anode.ion} x={leftBeakerX + 185} y={428} fontSize={22} color={theme.colors.accent} />

        {/* Right Cathode Half-Cell */}
        <rect x={rightBeakerX} y={liqTop} width={beakerW} height={beakerBottom - liqTop} fill={theme.colors.accent} fillOpacity={0.22} />
        <polyline
          points={`${rightBeakerX},${beakerTop} ${rightBeakerX},${beakerBottom} ${rightBeakerX + beakerW},${beakerBottom} ${rightBeakerX + beakerW},${beakerTop}`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={3.5}
        />
        <rect
          x={cathodeCenterX - cathodeW / 2}
          y={228}
          width={cathodeW}
          height={240}
          rx={4}
          fill={cathode.color ?? theme.colors.tones.warning.ink}
        />
        <SvgLatex latex={`(+) ${cathode.metal}`} x={cathodeCenterX + 42} y={248} fontSize={20} color={theme.colors.tones.success.ink} halo />
        <SvgLatex latex={cathode.ion} x={rightBeakerX + 105} y={428} fontSize={22} color={theme.colors.tones.warning.ink} />

        {/* Half-reactions footer */}
        <SvgLatex
          latex={`\\text{Anode } (-):\\; ${anode.metal} \\to ${anode.ion} + ne`}
          x={leftBeakerX + beakerW / 2}
          y={568}
          fontSize={21}
          color={theme.colors.tones.danger.ink}
        />
        <SvgLatex
          latex={`\\text{Cathode } (+):\\; ${cathode.ion} + me \\to ${cathode.metal}`}
          x={rightBeakerX + beakerW / 2}
          y={568}
          fontSize={21}
          color={theme.colors.tones.success.ink}
        />
      </svg>
    );
  }

  // 'electrolysis': Single-tank electrolysis cell illustrating Faraday's Law
  const tankLeft = 220;
  const tankRight = width - 220;
  const tankW = tankRight - tankLeft;
  const tankTop = 215;
  const tankBottom = 485;
  const liqTop = 270;
  const anodeX = tankLeft + 150;
  const cathodeX = tankRight - 150;
  const faradayMass = (molarMassA * currentAmps * t) / (valenceN * 96500);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{display: 'block', maxWidth: '100%', height: 'auto', fontFamily: theme.fonts.body, ...style}}
    >
      <defs>
        <clipPath id={tankClipId}>
          <rect x={tankLeft} y={liqTop} width={tankW} height={tankBottom - liqTop} />
        </clipPath>
      </defs>

      {/* DC Power Source & Wires */}
      <polyline
        points={`${anodeX},215 ${anodeX},96 ${width / 2 - 22},96`}
        fill="none"
        stroke={theme.colors.tones.danger.ink}
        strokeWidth={3.5}
      />
      <polyline
        points={`${cathodeX},215 ${cathodeX},96 ${width / 2 + 22},96`}
        fill="none"
        stroke={theme.colors.accent}
        strokeWidth={3.5}
      />
      <line x1={width / 2 - 18} y1={72} x2={width / 2 - 18} y2={120} stroke={theme.colors.tones.danger.ink} strokeWidth={4.5} />
      <line x1={width / 2 + 18} y1={82} x2={width / 2 + 18} y2={110} stroke={theme.colors.accent} strokeWidth={7} />
      <SvgLatex latex="+" x={width / 2 - 36} y={72} fontSize={22} color={theme.colors.tones.danger.ink} />
      <SvgLatex latex="-" x={width / 2 + 36} y={72} fontSize={22} color={theme.colors.accent} />

      {/* Tank solution */}
      <g clipPath={`url(#${tankClipId})`}>
        <rect x={tankLeft} y={liqTop} width={tankW} height={tankBottom - liqTop} fill={theme.colors.accent} fillOpacity={0.22} />

        {/* Anode & Cathode bars inside solution */}
        <rect x={anodeX - 14} y={205} width={28} height={220} rx={4} fill={theme.colors.textSecondary} />
        <rect
          x={cathodeX - 14 - 4 * reactionProg}
          y={205}
          width={28 + 8 * reactionProg}
          height={220}
          rx={4}
          fill={cathode.color ?? theme.colors.tones.warning.ink}
        />

        {anodeGas &&
          bubbles.map((b, idx) => {
            const prog = (b.phase + t * b.speed) % 1;
            const by = 415 - prog * (415 - liqTop - 6);
            return (
              <circle
                key={`ag-${idx}`}
                cx={anodeX + b.xOff}
                cy={by}
                r={b.r}
                fill={theme.colors.textPrimary}
                fillOpacity={0.45}
              />
            );
          })}

        {cathodeGas &&
          bubbles.map((b, idx) => {
            const prog = (b.phase + t * b.speed) % 1;
            const by = 415 - prog * (415 - liqTop - 6);
            return (
              <circle
                key={`cg-${idx}`}
                cx={cathodeX + b.xOff}
                cy={by}
                r={b.r}
                fill={theme.colors.textPrimary}
                fillOpacity={0.45}
              />
            );
          })}
      </g>

      <polyline
        points={`${tankLeft},${tankTop} ${tankLeft},${tankBottom} ${tankRight},${tankBottom} ${tankRight},${tankTop}`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={4}
      />

      <SvgLatex latex={electrolyteFormula} x={width / 2} y={448} fontSize={22} color={theme.colors.accent} halo />
      <SvgLatex latex={`\\text{Anode } (+):\\; ${anodeReaction}`} x={anodeX - 30} y={530} fontSize={18} color={theme.colors.tones.danger.ink} />
      <SvgLatex latex={`\\text{Cathode } (-):\\; ${cathodeReaction}`} x={cathodeX + 30} y={530} fontSize={18} color={theme.colors.tones.success.ink} />

      {/* Faraday quantitative law HUD */}
      <g transform={`translate(${width / 2 - 310}, 562)`}>
        <rect x={0} y={0} width={620} height={54} rx={10} fill={theme.colors.surfaceOverlay} stroke={theme.colors.border} strokeWidth={1.8} />
        <SvgLatex
          latex={`m = \\frac{A I t}{n F} = \\frac{${molarMassA} \\cdot ${currentAmps.toFixed(1)} \\cdot ${t.toFixed(1)}}{${valenceN} \\cdot 96500} = ${(faradayMass * 1000).toFixed(2)}\\,\\text{mg}`}
          x={310}
          y={27}
          fontSize={20}
          color={theme.colors.textPrimary}
        />
      </g>
    </svg>
  );
};
