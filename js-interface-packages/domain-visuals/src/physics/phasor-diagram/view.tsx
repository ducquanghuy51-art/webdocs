import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { PhasorDiagramViewProps } from './types.js';

/** Giản đồ vector quay Fresnel / RLC biểu diễn biên độ và độ lệch pha giữa điện áp và dòng điện. */
export const PhasorDiagramView: FC<PhasorDiagramViewProps> = ({
  phasors = [],
  referenceLabel = 'I',
  phaseAngleLabel,
  theme,
  edition,
  progress,
  width = 480,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padT = title ? 52 : 24;
  const cx = width * 0.46;
  const cy = padT + (height - padT - 24) * 0.54;
  const maxR = Math.min(width * 0.36, (height - padT - 48) * 0.44);
  const maxMag = Math.max(1, ...phasors.map((v) => Math.abs(v.magnitude)));
  const palette = t.colors.series;

  const refPhasor =
    phasors.find((v) => Math.abs(v.angleDeg) > 1 && Math.abs(v.angleDeg) < 179) ??
    phasors[0];
  const arcDeg = refPhasor ? refPhasor.angleDeg : 0;
  const arcRad = (-arcDeg * Math.PI) / 180;
  const arcR = 34;
  const arcEndX = cx + Math.cos(arcRad) * arcR;
  const arcEndY = cy + Math.sin(arcRad) * arcR;
  const arcSweep = arcDeg >= 0 ? 0 : 1;
  const arcMidRad = arcRad / 2;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Phasor diagram"
      className={className}
    >
      <circle
        cx={cx}
        cy={cy}
        r={maxR}
        fill="none"
        stroke={t.colors.grid}
        strokeDasharray="4 4"
      />
      <line
        x1={cx - maxR - 22}
        y1={cy}
        x2={cx + maxR + 36}
        y2={cy}
        stroke={t.colors.textSecondary}
        strokeWidth={1.4}
      />
      <line
        x1={cx}
        y1={cy + maxR + 20}
        x2={cx}
        y2={cy - maxR - 24}
        stroke={t.colors.grid}
        strokeWidth={1.2}
      />
      <SvgMathLabel
        x={cx + maxR + 46}
        y={cy}
        text={referenceLabel}
        fill={t.colors.textSecondary}
        fontSize={13}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.colors.background}
      />
      {phasors.map((v, i) => {
        const rad = (-v.angleDeg * Math.PI) / 180;
        const len = (v.magnitude / maxMag) * maxR * p;
        const x1 = cx + Math.cos(rad) * len;
        const y1 = cy + Math.sin(rad) * len;
        const color = v.color ?? palette[i % palette.length];
        const ux = Math.cos(rad);
        const uy = Math.sin(rad);
        return (
          <g key={`phasor-${i}`}>
            <line
              x1={cx}
              y1={cy}
              x2={x1}
              y2={y1}
              stroke={color}
              strokeWidth={v.dashed ? 1.8 : 2.8}
              strokeDasharray={v.dashed ? '5 4' : undefined}
              strokeLinecap="round"
            />
            {len > 10 ? (
              <path
                d={`M ${x1 - ux * 9 - uy * 4.5} ${y1 - uy * 9 + ux * 4.5} L ${x1} ${y1} L ${x1 - ux * 9 + uy * 4.5} ${y1 - uy * 9 - ux * 4.5}`}
                fill="none"
                stroke={color}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ) : null}
            <SvgMathLabel
              x={cx + Math.cos(rad) * (len + 18)}
              y={cy + Math.sin(rad) * (len + 18)}
              text={v.label}
              fill={color}
              fontSize={12.5}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.colors.background}
            />
          </g>
        );
      })}
      {phaseAngleLabel && Math.abs(arcDeg) > 1 ? (
        <g opacity={p > 0.5 ? 1 : 0}>
          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 ${arcSweep} ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
            fill="none"
            stroke={t.colors.highlight}
            strokeWidth={1.8}
          />
          <SvgMathLabel
            x={cx + Math.cos(arcMidRad) * (arcR + 18)}
            y={cy + Math.sin(arcMidRad) * (arcR + 18)}
            text={phaseAngleLabel}
            fill={t.colors.highlight}
            fontSize={12}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};
