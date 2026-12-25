import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { EnergyProfileViewProps } from './types.js';

/**
 * Pure SVG reaction coordinate energy profile (activation energy & delta H).
 */
export const EnergyProfileView: FC<EnergyProfileViewProps> = ({
  reactantsEnergy,
  activationEnergy,
  productsEnergy,
  reactantsLabel = 'Chất đầu',
  productsLabel = 'Sản phẩm',
  deltaHLabel,
  theme,
  edition,
  progress,
  width = 520,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ep'}-arrow-${reactId}`;

  const padL = 56;
  const padR = 32;
  const padT = title ? 52 : 34;
  const padB = 48;
  const peakEnergy = Math.max(reactantsEnergy, productsEnergy) + Math.max(1, activationEnergy);
  const minE = Math.min(reactantsEnergy, productsEnergy) - 18;
  const maxE = peakEnergy + 14;
  const span = maxE - minE || 1;
  const toY = (e: number) => padT + ((maxE - e) / span) * (height - padT - padB);

  const plotW = width - padL - padR;
  const x0 = padL;
  const x1 = padL + plotW * 0.24;
  const xPeak = padL + plotW * 0.48;
  const x2 = padL + plotW * 0.70;
  const x3 = width - padR;

  const yR = toY(reactantsEnergy);
  const yPeak = toY(peakEnergy);
  const yP = toY(productsEnergy);
  const deltaH = productsEnergy - reactantsEnergy;
  const resolvedDeltaH = deltaHLabel ?? `\\Delta H = ${deltaH >= 0 ? '+' : ''}${deltaH}`;

  const pathD = `M ${x0} ${yR} L ${x1} ${yR} C ${x1 + 38} ${yR}, ${xPeak - 44} ${yPeak}, ${xPeak} ${yPeak} C ${xPeak + 44} ${yPeak}, ${x2 - 38} ${yP}, ${x2} ${yP} L ${x3} ${yP}`;
  const dhArrowX = x2 + (x3 - x2) * 0.36;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Reaction energy profile"
      className={className}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {/* Axes with arrowheads */}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.colors.axis} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 8} y2={height - padB} stroke={t.colors.axis} strokeWidth={2} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={padL - 22} y={padT + 2} text="E" fill={t.colors.textSecondary} fontSize={13} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />

      {/* Horizontal dashed reference guides */}
      <line x1={x1} y1={yR} x2={x3} y2={yR} stroke={t.colors.textSecondary} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.7} />
      <line x1={xPeak - 36} y1={yPeak} x2={xPeak + 36} y2={yPeak} stroke={t.colors.highlight} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.75 * p} />

      {/* Reaction coordinate curve */}
      <path
        d={pathD}
        fill="none"
        stroke={t.colors.accent}
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 * (1 - p)}
      />

      {/* Transition state apex dot */}
      {p > 0.45 ? (
        <g>
          <circle cx={xPeak} cy={yPeak} r={4} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.5} />
          <SvgMathLabel x={xPeak} y={yPeak - 16} text={'\\ddagger'} fill={t.colors.highlight} fontSize={14} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
        </g>
      ) : null}

      {/* Ea double-headed measurement arrow */}
      {p > 0.4 ? (
        <g opacity={p}>
          <line
            x1={xPeak}
            y1={yR - 3}
            x2={xPeak}
            y2={yPeak + 5}
            stroke={t.colors.highlight}
            strokeWidth={1.8}
            markerStart={`url(#${arrowId})`}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel
            x={xPeak + 10}
            y={(yR + yPeak) / 2 + 12}
            text={`E_a = ${activationEnergy}`}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.colors.highlight}
            fontSize={12.5}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}

      {/* ΔH measurement arrow */}
      {Math.abs(yP - yR) > 10 && p > 0.6 ? (
        <g opacity={p}>
          <line
            x1={dhArrowX}
            y1={yR + (yP > yR ? 3 : -3)}
            x2={dhArrowX}
            y2={yP + (yP > yR ? -3 : 3)}
            stroke={t.colors.secondary}
            strokeWidth={2}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel
            x={dhArrowX + 8}
            y={(yR + yP) / 2}
            text={resolvedDeltaH}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.colors.secondary}
            fontSize={12}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}

      {/* Reactants & Products labels */}
      <SvgMathLabel x={(x0 + x1) / 2} y={yR - 14} text={reactantsLabel} fill={t.colors.textPrimary} fontSize={12} fontWeight={600} dominantBaseline="middle" latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(reactantsLabel) ? latexMode : 'none'} haloColor={t.colors.background} />
      <SvgMathLabel x={(x2 + x3) / 2} y={yP + 16} text={productsLabel} fill={t.colors.textPrimary} fontSize={12} fontWeight={600} dominantBaseline="middle" latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(productsLabel) ? latexMode : 'none'} haloColor={t.colors.background} />

      <text x={(padL + width - padR) / 2} y={height - 14} textAnchor="middle" fill={t.colors.textSecondary} fontSize={12}>
        Tiến trình phản ứng
      </text>
    </SvgFrame>
  );
};
