import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { estimateTextWidth } from '../../label-layout.js';
import { SvgFrame, niceTicks, useSvgId } from '../../svg-frame.js';
import { findFreeSpot } from '../shared/free-spot.js';
import { formatNumber } from '../shared/number.js';
import { PlotAxes, axisFooter, axisGutter } from '../shared/plot-axes.js';
import { toPath, toSegments } from '../shared/smooth-curve.js';
import { wrapText } from '../shared/text-lines.js';
import { titrationBenchProfile } from './catalog.js';
import { resolveTitration } from './model.js';
import type { TitrationBenchData } from './types.js';

const PH_TICKS = [0, 2, 4, 6, 8, 10, 12, 14];

/** Đường chuẩn độ pH theo thể tích dung dịch chuẩn, có điểm tương đương và mức trung tính pH = 7. */
function DrawTitrationBench({
  setup,
  points = [],
  equivalencePoint,
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  description,
}: TitrationBenchData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const size = textSizes.figureLabel;
  const w = width ?? 520 * unit;
  const h = height ?? (title ? 340 : 310) * unit;
  const arrowId = useSvgId('titration-arrow', idPrefix);

  const titration = resolveTitration({ setup, points: setup ? undefined : points, equivalencePoint });
  const { maxVolumeMl, phAt } = titration;
  const area = {
    left: axisGutter(theme, PH_TICKS) + 4,
    right: w - 28 * unit,
    top: (title ? 34 * unit : 8) + size * 1.2 + 18,
    bottom: h - 6 - axisFooter(theme, true),
  };
  const toX = (volume: number) => area.left + (volume / maxVolumeMl) * (area.right - area.left);
  const toY = (ph: number) => area.bottom - (ph / 14) * (area.bottom - area.top);

  const curve = titration.volumes.map((volume) => ({ x: toX(volume), y: toY(phAt(volume)) }));
  const reached = maxVolumeMl * progress;
  const shown = titration.volumes.filter((volume) => volume <= reached);
  const drawn = [...curve.slice(0, shown.length), { x: toX(reached), y: toY(phAt(reached)) }];

  const marked = titration.equivalencePoint;
  const mark = marked && { x: toX(marked.volumeMl), y: toY(marked.ph) };
  const highlightInk = inkFromColor(theme, colors.highlight);
  const lines = marked
    ? [...wrapText(marked.label ?? 'Điểm tương đương', size, (area.right - area.left) * 0.36), `V = ${formatNumber(marked.volumeMl)} mL; pH = ${formatNumber(marked.ph)}`]
    : [];
  const neutral = [{ x: area.left, y: toY(7) }, { x: area.right, y: toY(7) }] as const;
  const label =
    mark &&
    findFreeSpot({
      width: Math.max(...lines.map((line) => estimateTextWidth(line, size))) * 1.04 + 4,
      height: size * (lines.length * 1.25 + 0.1),
      bounds: { x: area.left + 4, y: area.top, width: w - 12 - area.left, height: area.bottom - area.top - 4 },
      segments: [...toSegments(curve), neutral, [mark, { x: mark.x, y: area.bottom }], [mark, { x: area.left, y: mark.y }]],
      enough: 9 * unit,
      near: mark,
    });

  const guide = { stroke: colors.highlight, strokeWidth: stroke.grid * 1.4, strokeDasharray: '5 4' };
  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <PlotAxes
        theme={theme}
        area={area}
        arrowId={arrowId}
        xLabel="Thể tích dung dịch chuẩn V (mL)"
        yLabel="pH"
        toX={toX}
        toY={toY}
        xTicks={niceTicks(0, maxVolumeMl, 6)}
        yTicks={PH_TICKS}
      />
      <line data-part="neutral-line" x1={neutral[0].x} y1={neutral[0].y} x2={neutral[1].x} y2={neutral[1].y} stroke={colors.axis} strokeWidth={stroke.grid} strokeDasharray="2 4" />
      {progress > 0 ? (
        <path data-part="curve" d={toPath(drawn)} fill="none" stroke={colors.accent} strokeWidth={stroke.primary} strokeLinecap={stroke.cap} strokeLinejoin="round" />
      ) : null}
      {setup
        ? null
        : points
            .filter((point) => point.volumeMl <= reached)
            .map((point) => (
              <circle key={point.volumeMl} data-part="data-point" cx={toX(point.volumeMl)} cy={toY(point.ph)} r={3.2 * unit} fill={colors.background} stroke={colors.accent} strokeWidth={stroke.axis} />
            ))}
      {marked && mark && progress > 0 && reached >= marked.volumeMl ? (
        <g>
          <line x1={mark.x} y1={mark.y} x2={mark.x} y2={area.bottom} {...guide} />
          <line x1={area.left} y1={mark.y} x2={mark.x} y2={mark.y} {...guide} />
          <circle data-part="equivalence" cx={mark.x} cy={mark.y} r={5.5 * unit} fill={colors.highlight} stroke={colors.background} strokeWidth={1.6 * unit} />
          {label ? (
            <g data-part="equivalence-label" fill={highlightInk} fontSize={size} textAnchor="middle" paintOrder="stroke fill" stroke={colors.halo} strokeWidth={3.5} strokeLinejoin="round">
              {lines.map((line, i) => (
                <text key={i} x={label.x} y={label.y + size * ((i - (lines.length - 1) / 2) * 1.25 + 0.34)} fontWeight={i < lines.length - 1 ? 600 : undefined}>
                  {line}
                </text>
              ))}
            </g>
          ) : null}
        </g>
      ) : null}
    </SvgFrame>
  );
}

export const TitrationBenchView = defineDomainVisualView(titrationBenchProfile, DrawTitrationBench);
