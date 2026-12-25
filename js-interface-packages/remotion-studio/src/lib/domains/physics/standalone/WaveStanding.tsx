import React, {useContext, useMemo} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface WaveStandingProps {
  boundary?: 'fixed-fixed' | 'fixed-free';
  /** Number of loops for fixed-fixed (k >= 1), or harmonic order for fixed-free ((2k - 1) * lambda / 4) */
  harmonics?: number;
  amplitude?: number;
  omega?: number;
  length?: number;
  origin?: [number, number];
  showEnvelope?: boolean;
  showNodes?: boolean;
  showWavelengthMarkers?: boolean;
  samples?: number;
  color?: string;
  label?: string;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const WaveStanding: React.FC<WaveStandingProps> = ({
  boundary = 'fixed-fixed',
  harmonics = 3,
  amplitude = 1.2,
  omega = 4.0,
  length = 8.4,
  origin = [0, 0],
  showEnvelope = true,
  showNodes = true,
  showWavelengthMarkers = true,
  samples = 160,
  color,
  label,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 560,
  pixelsPerMeter = 100,
  ariaLabel = 'Standing wave simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedColor = color ?? theme.colors.accent;
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx
    ? stageCtx.toSvgX
    : (mx: number) => (width - length * effectivePpm) / 2 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my: number) => height * 0.5 - my * effectivePpm;

  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;
  const kOrder = Math.max(1, Math.round(harmonics));
  const quarterCount = boundary === 'fixed-fixed' ? kOrder * 2 : kOrder * 2 - 1;
  const kappa = (quarterCount * Math.PI) / (2 * length);
  const cosTime = Math.cos(omega * t);

  const [ox, oy] = origin;

  const {wavePath, envelopeTopPath, envelopeBottomPath, envelopeFillPath} = useMemo(() => {
    const safeSamples = Math.max(24, samples);
    const wavePts: string[] = [];
    const envTopPts: string[] = [];
    const envBotPts: string[] = [];
    const envBotRevPts: string[] = [];

    for (let i = 0; i <= safeSamples; i++) {
      const s = (length * i) / safeSamples;
      const sx = toSvgX(ox + s);
      const spatial = Math.sin(kappa * s);
      const yWave = oy + amplitude * spatial * cosTime;
      const syWave = toSvgY(yWave);
      wavePts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${syWave.toFixed(2)}`);

      const envMag = amplitude * Math.abs(spatial);
      const syTop = toSvgY(oy + envMag);
      const syBot = toSvgY(oy - envMag);
      envTopPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${syTop.toFixed(2)}`);
      envBotPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${syBot.toFixed(2)}`);
      envBotRevPts.unshift(`L ${sx.toFixed(2)} ${syBot.toFixed(2)}`);
    }

    return {
      wavePath: wavePts.join(' '),
      envelopeTopPath: envTopPts.join(' '),
      envelopeBottomPath: envBotPts.join(' '),
      envelopeFillPath: `${envTopPts.join(' ')} ${envBotRevPts.join(' ')} Z`,
    };
  }, [samples, length, kappa, ox, oy, amplitude, cosTime, toSvgX, toSvgY]);

  const nodes = useMemo(() => {
    const out: number[] = [];
    for (let q = 0; q <= quarterCount; q += 2) {
      out.push((q / quarterCount) * length);
    }
    return out;
  }, [quarterCount, length]);

  const antinodes = useMemo(() => {
    const out: number[] = [];
    for (let q = 1; q <= quarterCount; q += 2) {
      out.push((q / quarterCount) * length);
    }
    return out;
  }, [quarterCount, length]);

  const startX = toSvgX(ox);
  const endX = toSvgX(ox + length);
  const baseY = toSvgY(oy);
  const freeEndY = toSvgY(oy + amplitude * Math.sin(kappa * length) * cosTime);
  const markerY = toSvgY(oy - amplitude) + 46;

  // Wavelength markers along bottom
  const firstNodeX = toSvgX(ox + (nodes[0] ?? 0));
  const secondNodeX = nodes.length > 1 ? toSvgX(ox + nodes[1]) : null;
  const firstAntiX = antinodes.length > 0 ? toSvgX(ox + antinodes[0]) : null;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      {/* Equilibrium dashed line */}
      <line
        x1={startX}
        y1={baseY}
        x2={endX}
        y2={baseY}
        stroke={theme.colors.border}
        strokeWidth={2}
        strokeDasharray="6 6"
      />

      {/* Amplitude envelope */}
      {showEnvelope && (
        <g>
          <path d={envelopeFillPath} fill={resolvedColor} fillOpacity={0.08} stroke="none" />
          <path
            d={envelopeTopPath}
            fill="none"
            stroke={resolvedColor}
            strokeOpacity={0.45}
            strokeWidth={2.2}
            strokeDasharray="7 6"
          />
          <path
            d={envelopeBottomPath}
            fill="none"
            stroke={resolvedColor}
            strokeOpacity={0.45}
            strokeWidth={2.2}
            strokeDasharray="7 6"
          />
        </g>
      )}

      {/* Main oscillating standing wave string */}
      <path
        d={wavePath}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={4.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left fixed wall clamp */}
      <line
        x1={startX}
        y1={toSvgY(oy + amplitude) - 22}
        x2={startX}
        y2={toSvgY(oy - amplitude) + 22}
        stroke={theme.colors.textSecondary}
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* Right end: either fixed wall clamp or free ring on vertical rod */}
      {boundary === 'fixed-fixed' ? (
        <line
          x1={endX}
          y1={toSvgY(oy + amplitude) - 22}
          x2={endX}
          y2={toSvgY(oy - amplitude) + 22}
          stroke={theme.colors.textSecondary}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ) : (
        <g>
          <line
            x1={endX}
            y1={toSvgY(oy + amplitude) - 26}
            x2={endX}
            y2={toSvgY(oy - amplitude) + 26}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.5}
          />
          <circle
            cx={endX}
            cy={freeEndY}
            r={8}
            fill={theme.colors.background}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={3.5}
          />
        </g>
      )}

      {/* Antinode markers (Bụng sóng) */}
      {showNodes &&
        antinodes.map((s, idx) => {
          const ax = toSvgX(ox + s);
          const ayTop = toSvgY(oy + amplitude);
          const ayCur = toSvgY(oy + amplitude * Math.sin(kappa * s) * cosTime);
          return (
            <g key={`anti-${idx}`}>
              <line
                x1={ax}
                y1={toSvgY(oy - amplitude)}
                x2={ax}
                y2={ayTop}
                stroke={theme.colors.tones.warning.ink}
                strokeOpacity={0.32}
                strokeWidth={1.6}
                strokeDasharray="4 4"
              />
              <circle cx={ax} cy={ayCur} r={6.5} fill={theme.colors.tones.warning.ink} />
              {idx === 0 && (
                <SvgLatex
                  latex="B"
                  x={ax}
                  y={ayTop - 22}
                  fontSize={20}
                  color={theme.colors.tones.warning.ink}
                  halo={halo}
                />
              )}
            </g>
          );
        })}

      {/* Node markers (Nút sóng) */}
      {showNodes &&
        nodes.map((s, idx) => {
          const nx = toSvgX(ox + s);
          return (
            <g key={`node-${idx}`}>
              <circle
                cx={nx}
                cy={baseY}
                r={6.5}
                fill={theme.colors.background}
                stroke={theme.colors.tones.danger.ink}
                strokeWidth={3}
              />
              {idx > 0 && idx < nodes.length && (
                <SvgLatex
                  latex={`N_${idx}`}
                  x={nx}
                  y={baseY + 24}
                  fontSize={18}
                  color={theme.colors.tones.danger.ink}
                  halo={halo}
                />
              )}
            </g>
          );
        })}

      {/* λ/2 and λ/4 distance brackets */}
      {showWavelengthMarkers && secondNodeX !== null && (
        <g>
          <line
            x1={firstNodeX}
            y1={markerY}
            x2={secondNodeX}
            y2={markerY}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <line
            x1={firstNodeX}
            y1={markerY - 8}
            x2={firstNodeX}
            y2={markerY + 8}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <line
            x1={secondNodeX}
            y1={markerY - 8}
            x2={secondNodeX}
            y2={markerY + 8}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <SvgLatex
            latex="\frac{\lambda}{2}"
            x={(firstNodeX + secondNodeX) / 2}
            y={markerY + 24}
            fontSize={22}
            color={theme.colors.textPrimary}
            halo={halo}
          />
        </g>
      )}

      {showWavelengthMarkers && secondNodeX === null && firstAntiX !== null && (
        <g>
          <line
            x1={firstNodeX}
            y1={markerY}
            x2={firstAntiX}
            y2={markerY}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <line
            x1={firstNodeX}
            y1={markerY - 8}
            x2={firstNodeX}
            y2={markerY + 8}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <line
            x1={firstAntiX}
            y1={markerY - 8}
            x2={firstAntiX}
            y2={markerY + 8}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
          />
          <SvgLatex
            latex="\frac{\lambda}{4}"
            x={(firstNodeX + firstAntiX) / 2}
            y={markerY + 24}
            fontSize={22}
            color={theme.colors.textPrimary}
            halo={halo}
          />
        </g>
      )}

      {label && (
        <SvgLatex
          latex={label}
          x={(startX + endX) / 2}
          y={toSvgY(oy + amplitude) - 48}
          fontSize={25}
          color={resolvedColor}
          halo={halo}
        />
      )}
    </g>
  );

  if (stageCtx) {
    return innerContent;
  }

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
      {innerContent}
    </svg>
  );
};
