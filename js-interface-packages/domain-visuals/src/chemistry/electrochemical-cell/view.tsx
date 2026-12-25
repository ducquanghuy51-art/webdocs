import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { formatScientificText } from '../../geometry-utils.js';
import type { ElectrochemicalCellViewProps } from './types.js';

/**
 * Pure SVG galvanic electrochemical cell schematic with salt bridge and voltmeter.
 */
export const ElectrochemicalCellView: FC<ElectrochemicalCellViewProps> = ({
  anodeLabel,
  cathodeLabel,
  electrolyteLeft = 'Anode',
  electrolyteRight = 'Cathode',
  cellPotentialV,
  saltBridgeLabel = 'Salt Bridge',
  theme,
  edition,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ecell'}-arrow-${reactId}`;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Electrochemical cell"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.highlight} />
        </marker>
      </defs>
      {/* Left & Right beakers with translucent electrolyte solution */}
      <rect x={64} y={142} width={140} height={96} rx={6} fill={t.colors.secondary} fillOpacity={0.14} stroke="none" />
      <rect x={356} y={142} width={140} height={96} rx={6} fill={t.colors.accent} fillOpacity={0.14} stroke="none" />
      <path d="M 64 118 L 64 234 Q 64 240 70 240 L 198 240 Q 204 240 204 234 L 204 118" fill="none" stroke={t.colors.axis} strokeWidth={2} />
      <path d="M 356 118 L 356 234 Q 356 240 362 240 L 490 240 Q 496 240 496 234 L 496 118" fill="none" stroke={t.colors.axis} strokeWidth={2} />
      {/* Electrodes */}
      <rect x={112} y={92} width={22} height={116} rx={3} fill={t.colors.secondary} opacity={0.92} />
      <rect x={426} y={92} width={22} height={116} rx={3} fill={t.colors.accent} opacity={0.92} />
      {/* Hollow U-shaped salt bridge */}
      <path d="M 184 156 L 184 96 L 376 96 L 376 156" fill="none" stroke={t.colors.axis} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
      <path d="M 184 156 L 184 96 L 376 96 L 376 156" fill="none" stroke={t.colors.background} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      {/* External wire + electron flow arrows + voltmeter */}
      <polyline points="123,92 123,54 437,54 437,92" fill="none" stroke={t.colors.highlight} strokeWidth={2.4} opacity={p} />
      <line x1={170} y1={54} x2={212} y2={54} stroke={t.colors.highlight} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} opacity={p} />
      <line x1={348} y1={54} x2={390} y2={54} stroke={t.colors.highlight} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} opacity={p} />
      <SvgMathLabel x={190} y={36} text={'e^-'} fill={t.colors.highlight} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <circle cx={280} cy={54} r={22} fill={t.colors.background} stroke={t.colors.highlight} strokeWidth={2} />
      <text x={280} y={58} textAnchor="middle" fill={t.colors.textPrimary} fontSize={11.5} fontWeight={700} fontFamily={t.fonts.mono}>
        {cellPotentialV !== undefined ? formatScientificText(`${cellPotentialV}V`) : 'V'}
      </text>
      <SvgMathLabel
        x={134}
        y={260}
        text={`${anodeLabel}\\;(${electrolyteLeft})`}
        fill={t.colors.textPrimary}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(anodeLabel) ? latexMode : 'none'}
      />
      <SvgMathLabel
        x={426}
        y={260}
        text={`${cathodeLabel}\\;(${electrolyteRight})`}
        fill={t.colors.textPrimary}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(cathodeLabel) ? latexMode : 'none'}
      />
      <text x={280} y={118} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11} fontWeight={600}>
        {saltBridgeLabel}
      </text>
    </SvgFrame>
  );
};
