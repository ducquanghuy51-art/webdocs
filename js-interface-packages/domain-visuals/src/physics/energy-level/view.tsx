import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { energyLevelProfile } from './catalog.js';
import { layoutEnergyLevel } from './layout.js';
import { SCALE_NOTE, energyText, isEmission } from './model.js';
import type { EnergyLevelData } from './types.js';

/** Giản đồ mức năng lượng: vạch theo thang eV, mũi tên cho chuyển dời phát xạ và hấp thụ. */
function EnergyLevelDrawing({
  levels,
  transitions = [],
  theme,
  progress: p,
  width = 480,
  height = 320,
  title,
  className,
  idPrefix = 'el',
  latexMode,
  description,
}: EnergyLevelData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke } = theme;
  const layout = layoutEnergyLevel({ levels, transitions }, theme, width, height, Boolean(title));
  const { left, right } = layout;
  const line = Math.min(stroke.primary, 3.2);
  const head = theme.textSizes.figureLabel * 0.8;
  const label = { theme, latexMode };

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / line} />
      </defs>

      {levels.map((level, index) => {
        const { y, labelY } = layout.levels[index];
        return (
          <g key={index}>
            <line data-part="level" x1={left} y1={y} x2={right} y2={y} stroke={colors.accent} strokeWidth={line} strokeLinecap="round" />
            {Math.abs(labelY - y) > 1.5 ? (
              // Nhãn phải dời khỏi vạch thì có đoạn gióng chỉ về đúng vạch.
              <g stroke={colors.textSecondary} strokeWidth={stroke.grid} fill="none">
                <path d={`M ${left - 4} ${y} L ${left - 16} ${labelY}`} />
                <path d={`M ${right + 4} ${y} L ${right + 16} ${labelY}`} />
              </g>
            ) : null}
            <QuantityLabel {...label} x={left - 20} y={labelY} text={level.label} textAnchor="end" fill={colors.textPrimary} part="level-label" />
            <QuantityLabel {...label} x={right + 20} y={labelY} text={energyText(level.energyEv)} textAnchor="start" fill={colors.textSecondary} part="level-energy" />
          </g>
        );
      })}

      {transitions.map((transition, index) => {
        const { x, text, labelY } = layout.arrows[index];
        const emission = isEmission({ levels }, transition);
        const color = emission ? colors.highlight : colors.secondary;
        const from = layout.levels[transition.fromIndex].y;
        const to = layout.levels[transition.toIndex].y + (emission ? -1 : 1) * (line / 2);
        return (
          <g key={index}>
            <Arrow
              part={emission ? 'emission' : 'absorption'}
              from={{ x, y: from }}
              to={{ x, y: from + (to - from) * p }}
              stroke={color}
              strokeWidth={line}
              markerId={arrowId}
              head={head}
              // Hấp thụ vẽ nét gạch, để phân biệt cả khi in đen trắng.
              dash={emission ? undefined : '7 4'}
            />
            <circle cx={x} cy={from} r={line * 1.15} fill={color} />
            {text && p > 0.3 ? (
              <QuantityLabel {...label} x={x + 8 + line / 2} y={labelY} text={text} textAnchor="start" fill={color} part="transition-label" />
            ) : null}
          </g>
        );
      })}

      {p > 0.3
        ? layout.legend.map(({ x, y, text }, index) => (
            <QuantityLabel key={index} {...label} x={x} y={y} text={text} textAnchor="start" fill={colors.textPrimary} part="transition-key" />
          ))
        : null}
      {layout.noteY === undefined ? null : (
        <QuantityLabel {...label} x={width / 2} y={layout.noteY} text={SCALE_NOTE} fontWeight={400} fill={colors.textSecondary} part="scale-note" />
      )}
    </SvgFrame>
  );
}

export const EnergyLevelView = defineDomainVisualView(energyLevelProfile, EnergyLevelDrawing);
