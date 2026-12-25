import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { CircuitElement, ElectricCircuitViewProps } from './types.js';

/**
 * Pure SVG rectangular series loop circuit diagram.
 */
export const ElectricCircuitView: FC<ElectricCircuitViewProps> = ({
  elements,
  currentLabel = 'I',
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
  const arrowId = `${idPrefix ?? 'ec'}-arrow-${reactId}`;

  const left = 64;
  const right = width - 64;
  const top = title ? 82 : 64;
  const bottom = height - 62;

  const topElements = elements.slice(0, Math.max(1, Math.ceil(elements.length / 2)));
  const bottomElements = elements.slice(topElements.length);

  const renderIecSymbol = (el: CircuitElement, cx: number, cy: number, color: string) => {
    switch (el.kind) {
      case 'source':
        return (
          <g>
            {/* Long thin positive plate */}
            <line x1={cx - 6} y1={cy - 18} x2={cx - 6} y2={cy + 18} stroke={color} strokeWidth={2.2} />
            {/* Short thick negative plate */}
            <line x1={cx + 6} y1={cy - 10} x2={cx + 6} y2={cy + 10} stroke={color} strokeWidth={4.2} />
            {/* Wire stubs into plates */}
            <line x1={cx - 28} y1={cy} x2={cx - 6} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <line x1={cx + 6} y1={cy} x2={cx + 28} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <text x={cx - 14} y={cy - 10} textAnchor="middle" fill={color} fontSize={11} fontWeight={800}>+</text>
            <text x={cx + 15} y={cy - 10} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11} fontWeight={800}>−</text>
          </g>
        );
      case 'capacitor':
        return (
          <g>
            <line x1={cx - 5} y1={cy - 16} x2={cx - 5} y2={cy + 16} stroke={color} strokeWidth={2.8} />
            <line x1={cx + 5} y1={cy - 16} x2={cx + 5} y2={cy + 16} stroke={color} strokeWidth={2.8} />
            <line x1={cx - 28} y1={cy} x2={cx - 5} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <line x1={cx + 5} y1={cy} x2={cx + 28} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
          </g>
        );
      case 'inductor':
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 24} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <path
              d={`M ${cx - 24} ${cy} A 6 7 0 0 1 ${cx - 12} ${cy} A 6 7 0 0 1 ${cx} ${cy} A 6 7 0 0 1 ${cx + 12} ${cy} A 6 7 0 0 1 ${cx + 24} ${cy}`}
              fill="none"
              stroke={color}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <line x1={cx + 24} y1={cy} x2={cx + 28} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
          </g>
        );
      case 'switch':
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 14} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <line x1={cx + 14} y1={cy} x2={cx + 28} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <line x1={cx - 12} y1={cy} x2={cx + 11} y2={cy - 13} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={cx - 14} cy={cy} r={3.5} fill={t.colors.background} stroke={color} strokeWidth={2} />
            <circle cx={cx + 14} cy={cy} r={3.5} fill={t.colors.background} stroke={color} strokeWidth={2} />
          </g>
        );
      case 'resistor':
      default:
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 20} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
            <rect x={cx - 20} y={cy - 8} width={40} height={16} rx={2} fill={t.colors.surface} stroke={color} strokeWidth={2.2} />
            <line x1={cx + 20} y1={cy} x2={cx + 28} y2={cy} stroke={t.colors.axis} strokeWidth={2.2} />
          </g>
        );
    }
  };

  const renderElement = (el: CircuitElement, cx: number, cy: number, isTop: boolean, color: string) => {
    const labelY = isTop ? cy - 28 : cy + 28;
    const valueY = isTop ? cy + 28 : cy - 28;
    return (
      <g key={el.id} opacity={0.3 + 0.7 * p}>
        {/* Wire knockout mask so loop wire never slices through symbols */}
        <rect x={cx - 28} y={cy - 20} width={56} height={40} fill={t.colors.background} stroke="none" />
        {renderIecSymbol(el, cx, cy, color)}
        <SvgMathLabel
          x={cx}
          y={labelY}
          text={el.label}
          fill={t.colors.textPrimary}
          fontSize={13}
          fontWeight={700}
          dominantBaseline="middle"
          latexMode={latexMode}
          haloColor={t.colors.background}
        />
        {el.value ? (
          <SvgMathLabel
            x={cx}
            y={valueY}
            text={el.value}
            fill={t.colors.textSecondary}
            fontSize={11.5}
            fontWeight={600}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        ) : null}
      </g>
    );
  };

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Electric circuit"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.accent} />
        </marker>
      </defs>

      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        fill="none"
        stroke={t.colors.axis}
        strokeWidth={2.2}
        rx={8}
      />

      {/* Current direction arrow on top-left wire */}
      <line
        x1={left + 20}
        y1={top}
        x2={left + 58}
        y2={top}
        stroke={t.colors.accent}
        strokeWidth={2.6}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel
        x={left + 38}
        y={top - 18}
        text={currentLabel}
        fill={t.colors.accent}
        fontSize={13}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.colors.background}
      />

      {topElements.map((el, i) => {
        const segW = (right - left) / (topElements.length + 1);
        const cx = left + segW * (i + 1);
        return renderElement(el, cx, top, true, t.colors.accent);
      })}

      {bottomElements.map((el, i) => {
        const segW = (right - left) / (bottomElements.length + 1);
        const cx = left + segW * (i + 1);
        return renderElement(el, cx, bottom, false, t.colors.secondary);
      })}
    </SvgFrame>
  );
};
