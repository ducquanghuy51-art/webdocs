import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkOnFill } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel, measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { collisionTrackProfile } from './catalog.js';
import { kindText, totalsOf, unitsOf } from './model.js';
import type { CollisionTrackData } from './types.js';

/** Va chạm một chiều: hai hàng trước và sau, mũi tên vận tốc cùng một tỉ lệ, tổng động lượng và động năng. */
function CollisionTrackDrawing({
  theme,
  progress: p,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix = 'ct',
  latexMode,
  description,
  ...data
}: CollisionTrackData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { bodies, showMomentumBar, massUnit, velocityUnit } = data;
  const unit = (name?: string) => (name ? ` ${name}` : '');
  const { colors, stroke, textSizes } = theme;
  const fontSize = textSizes.figureLabel;
  const row = fontSize * 1.45;
  const widthOf = (text: string) => measureLabel(theme, text).width;
  const label = { theme, latexMode };
  const fills = [colors.series[0], colors.series[1]];

  const trackLeft = 16 + Math.max(widthOf('Trước'), widthOf('Sau')) + 14;
  const trackRight = width - 16;
  const track = trackRight - trackLeft;
  const top = title ? 40 : 4;
  const kind = kindText(data);
  // Khi có hai thanh động lượng, loại va chạm xuống dòng riêng để không đè thanh "sau".
  const summaryRows = showMomentumBar && kind ? 3 : 2;
  const summaryTop = height - summaryRows * row - 4;
  const phaseHeight = (summaryTop - top) / 2;
  const massText = (mass: number) => `m = ${formatNumberVi(mass)}${unit(massUnit)}`;
  const speedText = (mark: string, v: number) => `${mark} = ${formatNumberVi(v, 2)}${unit(velocityUnit)}`;
  // Số kèm đơn vị dài quá nửa đường ray thì khối lượng và vận tốc xếp thành hai dòng.
  const stacked = bodies.some((b) =>
    [b.velocityBefore, b.velocityAfter].some((v) => widthOf(`${massText(b.mass)} · ${speedText('v′', v)}`) > track * 0.5 - 8),
  );
  const valueRows = stacked ? 2 : 1;
  const base = Math.max(30, Math.min(phaseHeight - valueRows * row - 8, Math.max(46, track * 0.085), 72));
  const maxMass = Math.max(...bodies.map((b) => b.mass));
  const sizes = bodies.map((b) => Math.max(base * (0.7 + 0.3 * Math.sqrt(b.mass / maxMass)), widthOf(b.label) + 10));
  const centers = [trackLeft + track * 0.25, trackLeft + track * 0.75];
  // Tên dài làm khối rộng ra chứ không cao thêm, để hai hàng còn chỗ cho số.
  const heights = sizes.map((size) => Math.min(size, Math.max(base, fontSize * 1.4)));
  const valueStep = fontSize * 1.2;
  // Một tỉ lệ cho mọi mũi tên, không mũi tên nào chạm vật kia hay ra ngoài khung.
  const longest = Math.max(
    8,
    Math.min(150, (track * 0.5 - (sizes[0] + sizes[1]) / 2) / 2 - 6, track * 0.25 - Math.max(...sizes) / 2 - 4),
  );
  const maxSpeed = Math.max(...bodies.flatMap((b) => [Math.abs(b.velocityBefore), Math.abs(b.velocityAfter)]));
  const head = fontSize * 0.8;
  const arrowWidth = Math.max(2.4, Math.min(stroke.primary, 3.4));

  const phases = [
    { id: 'before', title: 'Trước', mark: 'v', speed: (i: number) => bodies[i].velocityBefore, shown: Math.min(1, p * 2) },
    { id: 'after', title: 'Sau', mark: 'v′', speed: (i: number) => bodies[i].velocityAfter, shown: Math.max(0, p * 2 - 1) },
  ];

  const { pBefore, pAfter, kBefore, kAfter } = totalsOf(data);
  const units = unitsOf(data);
  const momentum = `Σp: ${formatNumberVi(pBefore, 2)} → ${formatNumberVi(pAfter, 2)}${unit(units.momentum)}`;
  const energy = `ΣK: ${formatNumberVi(kBefore, 2)} → ${formatNumberVi(kAfter, 2)}${unit(units.energy)}`;
  // Thanh động lượng có dấu: từ vạch 0, sang phải là dương. Thanh "trước" và "sau" mỗi thanh một dòng, có chú giải.
  const legendLeft = 16 + Math.max(widthOf(momentum), widthOf(energy)) + 20;
  const barLeft = legendLeft + Math.max(widthOf('trước'), widthOf('sau')) + 10;
  const barRoom = Math.max(0, width - 16 - barLeft);
  const span = Math.max(0, pBefore, pAfter) - Math.min(0, pBefore, pAfter) || 1;
  const zero = barLeft - (Math.min(0, pBefore, pAfter) / span) * barRoom;

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / arrowWidth} />
      </defs>

      {phases.map(({ id, title: name, mark, speed, shown }, index) => {
        if (shown <= 0) return null;
        const tallest = Math.max(...heights);
        const values = row + (valueRows - 1) * valueStep;
        const floor = top + phaseHeight * index + tallest + 4 + Math.max(0, (phaseHeight - values - 6 - tallest) / 2);
        return (
          <g key={id} opacity={shown}>
            <QuantityLabel {...label} x={16} y={floor - base / 2} text={name} textAnchor="start" fill={colors.textPrimary} part={`${id}-title`} />
            <line data-part={`${id}-track`} x1={trackLeft} y1={floor} x2={trackRight} y2={floor} stroke={colors.axis} strokeWidth={stroke.axis} />
            {bodies.map((body, i) => {
              const size = sizes[i];
              const x = centers[i];
              const high = heights[i];
              const y = floor - high / 2;
              const v = speed(i);
              const reach = (Math.abs(v) / maxSpeed) * longest;
              // Vectơ ngắn hơn đầu mũi tên thì lùi ra xa vật để đầu mũi tên không lẫn vào khối.
              const from = x + Math.sign(v) * (size / 2 + Math.max(0, head - reach + 2));
              return (
                <g key={body.label + i}>
                  <rect data-part={`${id}-body`} x={x - size / 2} y={floor - high} width={size} height={high} rx={theme.radius.sm} fill={fills[i]} />
                  <QuantityLabel {...label} x={x} y={y} text={body.label} fill={inkOnFill(theme, fills[i])} haloColor={fills[i]} part={`${id}-name`} />
                  {v !== 0 ? (
                    <Arrow
                      part="velocity"
                      from={{ x: from, y }}
                      to={{ x: from + Math.sign(v) * reach, y }}
                      stroke={colors.textPrimary}
                      strokeWidth={arrowWidth}
                      markerId={arrowId}
                      head={head}
                    />
                  ) : null}
                  {(stacked ? [massText(body.mass), speedText(mark, v)] : [`${massText(body.mass)} · ${speedText(mark, v)}`]).map(
                    (text, line) => (
                      <QuantityLabel
                        key={line}
                        {...label}
                        x={x}
                        y={floor + row / 2 + 2 + line * valueStep}
                        text={text}
                        fontWeight={400}
                        fill={colors.textPrimary}
                        part={`${id}-value`}
                      />
                    ),
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {showMomentumBar && p > 0.4 && barRoom > 24 ? (
        <g data-testid="collision-momentum-bar">
          {[pBefore, pAfter].map((value, i) => {
            const y = summaryTop + row * (i + 0.5);
            return (
              <g key={i}>
                <QuantityLabel
                  {...label}
                  x={legendLeft}
                  y={y}
                  text={i === 0 ? 'trước' : 'sau'}
                  textAnchor="start"
                  fontWeight={400}
                  fill={colors.textSecondary}
                  part="momentum-legend"
                />
                <line
                  data-part="momentum"
                  x1={zero}
                  y1={y}
                  x2={zero + (value / span) * barRoom * p}
                  y2={y}
                  stroke={i === 0 ? colors.textSecondary : colors.accent}
                  strokeWidth={6}
                  strokeDasharray={i === 0 ? undefined : '7 3'}
                />
              </g>
            );
          })}
          <line x1={zero} y1={summaryTop + 4} x2={zero} y2={summaryTop + 2 * row - 4} stroke={colors.axis} strokeWidth={stroke.axis} />
        </g>
      ) : null}

      {p > 0.8 ? (
        <g>
          <QuantityLabel {...label} x={16} y={summaryTop + row / 2} text={momentum} textAnchor="start" fill={colors.textPrimary} part="summary" />
          <QuantityLabel {...label} x={16} y={summaryTop + row * 1.5} text={energy} textAnchor="start" fill={colors.textPrimary} part="summary" />
          {kind ? (
            <QuantityLabel
              {...label}
              x={showMomentumBar ? 16 : width - 16}
              y={summaryTop + row * (summaryRows - 0.5)}
              text={`Va chạm ${kind}`}
              textAnchor={showMomentumBar ? 'start' : 'end'}
              fontWeight={400}
              fill={colors.textSecondary}
              part="collision-kind"
            />
          ) : null}
        </g>
      ) : null}
    </SvgFrame>
  );
}

export const CollisionTrackView = defineDomainVisualView(collisionTrackProfile, CollisionTrackDrawing);
