import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { forceVectorProfile } from './catalog.js';
import { RESULTANT_LABEL, layoutForceVector } from './layout.js';
import { isForce } from './model.js';
import type { ForceVectorData } from './types.js';

/** Sơ đồ lực: vật tự do hoặc vật trên mặt phẳng nghiêng, mọi lực đặt tại trọng tâm. */
function ForceVectorDrawing({
  theme,
  progress: p,
  width = 460,
  height = 320,
  title,
  className,
  idPrefix = 'fv',
  latexMode,
  description,
  ...data
}: ForceVectorData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke } = theme;
  const layout = layoutForceVector(data, theme, width, height, Boolean(title));
  const { origin, block, wedge, head } = layout;
  const weight = Math.max(2.4, Math.min(stroke.primary, 3.6));
  const grow = (from: { x: number; y: number }, to: { x: number; y: number }) => ({
    x: from.x + (to.x - from.x) * p,
    y: from.y + (to.y - from.y) * p,
  });
  const label = { theme, latexMode };
  /** Màu chuỗi đủ tương phản cho chữ thì dùng luôn, không thì dùng màu chữ chính. */
  const seriesInk = (index: number) =>
    inkFromColor(theme, colors.series[index]) === colors.series[index] ? colors.series[index] : colors.textPrimary;
  /** Viền chữ trùng màu nền phía sau nhãn. */
  const haloAt = ({ x, y }: { x: number; y: number }) => {
    if (!wedge || x < wedge.foot.x || x > wedge.corner.x || y > wedge.corner.y) return colors.background;
    const surfaceY = wedge.foot.y - (x - wedge.foot.x) * Math.tan((block.turnDeg * Math.PI) / 180);
    return y > surfaceY ? colors.surface : colors.background;
  };

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / weight} />
      </defs>

      {wedge ? (
        <g>
          <path
            d={`M ${wedge.foot.x} ${wedge.foot.y} L ${wedge.top.x} ${wedge.top.y} L ${wedge.corner.x} ${wedge.corner.y} Z`}
            fill={colors.surface}
          />
          <path
            d={`M ${wedge.foot.x} ${wedge.foot.y} L ${wedge.corner.x} ${wedge.corner.y} L ${wedge.top.x} ${wedge.top.y}`}
            fill="none"
            stroke={colors.axis}
            strokeWidth={stroke.grid}
          />
          <line
            data-part="incline"
            x1={wedge.foot.x}
            y1={wedge.foot.y}
            x2={wedge.top.x}
            y2={wedge.top.y}
            stroke={colors.axis}
            strokeWidth={stroke.axis + 0.6}
            strokeLinecap="round"
          />
          <path
            d={`M ${wedge.foot.x + wedge.arcRadius} ${wedge.foot.y} A ${wedge.arcRadius} ${wedge.arcRadius} 0 0 0 ${
              wedge.foot.x + wedge.arcRadius * Math.cos((block.turnDeg * Math.PI) / 180)
            } ${wedge.foot.y - wedge.arcRadius * Math.sin((block.turnDeg * Math.PI) / 180)}`}
            fill="none"
            stroke={colors.textSecondary}
            strokeWidth={stroke.axis}
          />
          <QuantityLabel
            {...label}
            {...wedge.angleLabel}
            text={wedge.angleText}
            fill={colors.textPrimary}
            part="incline-angle"
            haloColor={haloAt(wedge.angleLabel)}
          />
        </g>
      ) : (
        <g stroke={colors.grid} strokeDasharray="4 4" strokeWidth={stroke.grid}>
          {layout.axes.map(([from, to], index) => (
            <line key={index} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
          ))}
        </g>
      )}

      <g data-part="body" transform={`rotate(${-block.turnDeg} ${origin.x} ${origin.y})`}>
        <rect
          x={origin.x - block.halfWidth}
          y={origin.y - block.halfHeight}
          width={block.halfWidth * 2}
          height={block.halfHeight * 2}
          rx={Math.min(4, theme.radius.sm)}
          fill={wedge ? colors.background : colors.surface}
          stroke={colors.axis}
          strokeWidth={stroke.axis}
        />
      </g>

      {p > 0.25 && layout.guides.length > 0 ? (
        <g stroke={colors.textSecondary} strokeWidth={stroke.axis} strokeDasharray="4 4" opacity={p}>
          {layout.guides.map(([from, to], index) => {
            const start = grow(origin, from);
            const end = grow(origin, to);
            return <line key={index} data-part="guide" x1={start.x} y1={start.y} x2={end.x} y2={end.y} />;
          })}
        </g>
      ) : null}

      {layout.arrows.map(({ from, to, vector, index }) => (
        <Arrow
          key={index}
          part={isForce(vector) ? 'force' : 'motion'}
          from={from}
          to={grow(from, to)}
          stroke={vector.tone ? colors.tones[vector.tone].ink : colors.series[index]}
          strokeWidth={weight}
          markerId={arrowId}
          head={head}
          // Gia tốc, vận tốc vẽ nét gạch để không lẫn với lực khi in đen trắng.
          dash={isForce(vector) ? undefined : '9 5'}
        />
      ))}
      {layout.resultant && p > 0.25 ? (
        <Arrow
          part="resultant"
          from={layout.resultant.from}
          to={grow(layout.resultant.from, layout.resultant.to)}
          stroke={colors.tones.danger.ink}
          strokeWidth={weight}
          markerId={arrowId}
          head={head}
          dash="6 4"
        />
      ) : null}
      <circle data-part="mass-center" cx={origin.x} cy={origin.y} r={weight * 1.1} fill={colors.textPrimary} />

      <QuantityLabel
        {...label}
        x={layout.bodyLabel.x}
        y={layout.bodyLabel.y}
        text={data.bodyLabel ?? 'm'}
        fill={colors.textPrimary}
        part="body-label"
        haloColor={wedge ? haloAt(layout.bodyLabel) : colors.background}
      />
      {p > 0.15
        ? layout.arrows.map(({ to, vector, index, text, label: spot }) => (
            <QuantityLabel
              key={index}
              {...label}
              // Nhãn đi theo ngọn mũi tên khi mũi tên đang dài ra.
              x={spot.x + (grow(layout.arrows[index].from, to).x - to.x)}
              y={spot.y + (grow(layout.arrows[index].from, to).y - to.y)}
              text={text}
              fill={vector.tone ? colors.tones[vector.tone].ink : seriesInk(index)}
              part={isForce(vector) ? 'force-label' : 'motion-label'}
              haloColor={haloAt(spot)}
            />
          ))
        : null}
      {layout.resultant && p > 0.25 ? (
        <QuantityLabel
          {...label}
          x={layout.resultant.label.x + (layout.resultant.to.x - origin.x) * (p - 1)}
          y={layout.resultant.label.y + (layout.resultant.to.y - origin.y) * (p - 1)}
          text={RESULTANT_LABEL}
          fill={colors.tones.danger.ink}
          part="resultant-label"
        />
      ) : null}
    </SvgFrame>
  );
}

export const ForceVectorView = defineDomainVisualView(forceVectorProfile, ForceVectorDrawing);
