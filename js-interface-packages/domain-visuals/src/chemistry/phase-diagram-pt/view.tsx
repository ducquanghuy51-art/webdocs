import type { Point2D } from '../../geometry-utils.js';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { estimateTextWidth, type Box } from '../../label-layout.js';
import { SvgFrame, useSvgId } from '../../svg-frame.js';
import { formulaRuns, quantityRuns } from '../shared/chem-notation.js';
import { ChemLabel } from '../shared/chem-text.js';
import { findFreeSpot } from '../shared/free-spot.js';
import { labelInk } from '../shared/label-ink.js';
import { PlotAxes, axisFooter, axisGutter } from '../shared/plot-axes.js';
import { spread, toSegments } from '../shared/smooth-curve.js';
import { wrapText } from '../shared/text-lines.js';
import { phaseDiagramPTProfile } from './catalog.js';
import { PHASE_NAMES, arcPoint, phaseAt, phaseBoundaries, phaseNamed, type Arc, type Phase } from './model.js';
import type { PhaseDiagramPTData } from './types.js';

/** Khoảng hở (px ở cỡ slide) đủ để nhãn không dính vào nét bên cạnh. */
const ROOMY = 2.5;

/** Giản đồ pha P–T: vùng rắn, lỏng, khí, điểm ba, điểm tới hạn và một điểm trạng thái. */
function DrawPhaseDiagramPT({
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
  ...data
}: PhaseDiagramPTData & DomainVisualDrawProps) {
  const { triplePoint, criticalPoint, substance, state } = data;
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const { figureLabel: small, label: large } = textSizes;
  const w = width ?? 520 * unit;
  const h = height ?? (title ? 388 : 360) * unit;
  const arrowId = useSvgId('phase-arrow', idPrefix);
  const area = {
    left: axisGutter(theme, [], true) + 6,
    right: w - 26 * unit,
    top: (title ? 34 * unit : 10) + (substance ? large * 1.5 : 14),
    bottom: h - 6 - axisFooter(theme, false),
  };
  const px = ({ x, y }: Point2D): Point2D => ({
    x: area.left + x * (area.right - area.left),
    y: area.bottom - y * (area.bottom - area.top),
  });
  const to = (point: Point2D) => {
    const { x, y } = px(point);
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  };
  const arcTo = ([, control, end]: Arc) => `Q ${to(control)} ${to(end)}`;

  const boundaries = phaseBoundaries(data);
  const { sublimation, vaporization, meltingTop } = boundaries;
  const triple = { x: triplePoint.t, y: triplePoint.p };
  const critical = { x: criticalPoint.t, y: criticalPoint.p };
  const vaporBack = `Q ${to(vaporization[1])} ${to(triple)}`;
  const regions: Readonly<Record<'solid' | 'liquid' | 'gas', string>> = {
    solid: `M ${to({ x: 0, y: 0 })} ${arcTo(sublimation)} L ${to(meltingTop)} L ${to({ x: 0, y: 1 })} Z`,
    liquid: `M ${to(meltingTop)} L ${to(triple)} ${arcTo(vaporization)} L ${to({ x: critical.x, y: 1 })} Z`,
    gas: `M ${to({ x: 0, y: 0 })} ${arcTo(sublimation)} ${arcTo(vaporization)} L ${to({ x: 1, y: critical.y })} L ${to({ x: 1, y: 0 })} Z`,
  };
  const inks: Readonly<Record<Phase, string>> = {
    solid: colors.accent,
    liquid: labelInk(theme, colors.highlight),
    gas: colors.secondary,
    supercritical: colors.textSecondary,
  };

  const points = { triple: px(triple), critical: px(critical), state: state && px({ x: state.t, y: state.p }) };
  const guides = [
    [points.triple, { x: points.triple.x, y: area.bottom }],
    [points.triple, { x: area.left, y: points.triple.y }],
    [points.critical, { x: points.critical.x, y: area.bottom }],
    [points.critical, { x: area.left, y: points.critical.y }],
  ] as const;
  // Ranh giới của vùng siêu tới hạn không phải đường chuyển pha nên chỉ gióng mờ.
  const supercriticalEdges = [
    [points.critical, { x: points.critical.x, y: area.top }],
    [points.critical, { x: area.right, y: points.critical.y }],
  ] as const;
  const curveSegments = [sublimation, vaporization].flatMap((arc) => toSegments(spread(0, 1, 40).map((s) => px(arcPoint(arc, s)))));
  const segments = [...curveSegments, [points.triple, px(meltingTop)] as const, ...guides, ...supercriticalEdges];
  const dot = 5.5 * unit;
  const taken: Box[] = [points.triple, points.critical, ...(points.state ? [points.state] : [])].map(({ x, y }) => ({
    x: x - dot - 2,
    y: y - dot - 2,
    width: dot * 2 + 4,
    height: dot * 2 + 4,
  }));
  const bounds = { x: area.left, y: area.top, width: area.right - area.left, height: area.bottom - area.top };
  const { x: left, y: top, width: spanX, height: spanY } = bounds;
  const corners = [{ x: left, y: top }, { x: left + spanX, y: top }, { x: left + spanX, y: top + spanY }, { x: left, y: top + spanY }];
  const edges = corners.map((corner, i) => [corner, corners[(i + 1) % 4]] as const);
  const find = (lines: readonly string[], size: number, options: { readonly near?: Point2D; readonly phase?: Phase }) => {
    const spot = findFreeSpot({
      width: Math.max(...lines.map((line) => estimateTextWidth(line, size))) * 1.05 + 4,
      height: size * (lines.length * 1.25 + 0.05),
      bounds,
      segments: options.phase ? [...segments, ...edges] : [...segments, edges[1]],
      boxes: taken,
      near: options.near,
      enough: options.near ? ROOMY * unit : undefined,
      accepts: options.phase
        ? ({ x, y }) =>
            phaseAt(boundaries, { x: (x - area.left) / bounds.width, y: (area.bottom - y) / bounds.height }) === options.phase
        : undefined,
    });
    return spot && { ...spot, lines };
  };
  type Placed = ReturnType<typeof find>;
  const keep = (spot: Placed): Placed => {
    if (spot) taken.push(spot.box);
    return spot;
  };
  // Chạm nét là hỏng; đã đủ hở thì chỉ còn tính gần hay xa, ngắt dòng ít được ưu tiên.
  const cost = (spot: NonNullable<Placed>) => Math.max(0, ROOMY * unit - spot.clearance) * 1000 + spot.distance + spot.lines.length * small * 0.5;
  /** Thử ngắt dòng ngắn dần rồi lấy cách đặt được nhãn sát điểm nhất. */
  const beside = (label: string, near: Point2D): Placed =>
    keep(
      [0.34, 0.26, 0.18]
        .map((share) => find(wrapText(label, small, bounds.width * share), small, { near }))
        .reduce((best, spot) => (spot && (!best || cost(spot) < cost(best)) ? spot : best)),
    );
  // Tên điểm có ít chỗ hơn tên vùng nên đặt trước.
  const tripleLabel = beside(triplePoint.label ?? 'Điểm ba', points.triple);
  const criticalLabel = beside(criticalPoint.label ?? 'Điểm tới hạn', points.critical);
  // Tên vùng đã ghi sẵn trên hình; điểm trùng tên vùng thì không ghi lại lần nữa.
  const stateLabel = points.state && state?.label && !phaseNamed(state.label) ? beside(state.label, points.state) : undefined;
  const regionLabels = (['solid', 'liquid', 'gas', 'supercritical'] as const).map((phase) => ({
    phase,
    spot:
      keep(find([PHASE_NAMES[phase]], phase === 'supercritical' ? small : large, { phase })) ??
      (phase === 'supercritical' ? keep(find(['Siêu', 'tới hạn'], small, { phase })) : undefined),
  }));

  const reveal = (delay: number) => Math.max(0, Math.min(1, progress * 3 - delay));
  const guide = { strokeWidth: stroke.grid * 1.3, strokeDasharray: '4 4' };
  const curve = { fill: 'none', strokeWidth: stroke.primary, strokeLinecap: stroke.cap } as const;
  const text = (part: string, spot: Placed, size: number, ink: string, delay: number, weight = 600) =>
    spot && reveal(delay) > 0 ? (
      <text data-part={part} textAnchor="middle" fill={ink} fontSize={size} fontWeight={weight} opacity={reveal(delay)} paintOrder="stroke fill" stroke={colors.halo} strokeWidth={3} strokeLinejoin="round">
        {spot.lines.map((line, i) => (
          <tspan key={i} x={spot.x} y={spot.y + size * ((i - (spot.lines.length - 1) / 2) * 1.25 + 0.34)}>
            {line}
          </tspan>
        ))}
      </text>
    ) : null;

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <rect data-part="plot-area" {...bounds} fill="none" />
      {(['solid', 'liquid', 'gas'] as const).map((phase, i) =>
        reveal(i === 0 ? 0.5 : 0.8) > 0 ? (
          <path key={phase} data-part={i === 0 ? 'region-solid' : 'region'} d={regions[phase]} fill={{ solid: colors.accent, liquid: colors.highlight, gas: colors.secondary }[phase]} fillOpacity="0.05" opacity={reveal(i === 0 ? 0.5 : 0.8)} />
        ) : null,
      )}
      {reveal(1.5) > 0 ? (
        <g opacity={reveal(1.5)}>
          {guides.map(([from, end], i) => (
            <line key={i} x1={from.x} y1={from.y} x2={end.x} y2={end.y} stroke={colors.axis} strokeOpacity={0.7} {...guide} />
          ))}
          {supercriticalEdges.map(([from, end], i) => (
            <line key={i} x1={from.x} y1={from.y} x2={end.x} y2={end.y} stroke={colors.borderStrong} strokeOpacity={0.7} strokeWidth={stroke.grid} strokeDasharray="1 5" strokeLinecap="round" />
          ))}
        </g>
      ) : null}
      <PlotAxes theme={theme} area={area} arrowId={arrowId} xLabel="Nhiệt độ T" yLabel="Áp suất P" yLabelRotated />
      {reveal(0) > 0 ? <path data-part="sublimation" d={`M ${to({ x: 0, y: 0 })} ${arcTo(sublimation)}`} stroke={colors.secondary} opacity={reveal(0)} {...curve} /> : null}
      {reveal(0.5) > 0 ? (
        <line data-part="melting" x1={points.triple.x} y1={points.triple.y} x2={px(meltingTop).x} y2={px(meltingTop).y} stroke={colors.accent} opacity={reveal(0.5)} {...curve} />
      ) : null}
      {reveal(1) > 0 ? <path data-part="vaporization" d={`M ${to(critical)} ${vaporBack}`} stroke={colors.highlight} opacity={reveal(1)} {...curve} /> : null}
      {regionLabels.map(({ phase, spot }) => (
        <g key={phase}>{text('region-label', spot, phase === 'supercritical' ? small : large, inks[phase], 2)}</g>
      ))}
      {reveal(1.5) > 0 ? (
        <g opacity={reveal(1.5)}>
          <circle data-part="triple-point" cx={points.triple.x} cy={points.triple.y} r={dot} fill={colors.textPrimary} stroke={colors.background} strokeWidth={1.5 * unit} />
          <circle data-part="critical-point" cx={points.critical.x} cy={points.critical.y} r={dot} fill={colors.tones.danger.ink} stroke={colors.background} strokeWidth={1.5 * unit} />
        </g>
      ) : null}
      {text('triple-label', tripleLabel, small, colors.textPrimary, 1.5)}
      {text('critical-label', criticalLabel, small, colors.tones.danger.ink, 1.5)}
      {points.state && reveal(2) > 0 ? (
        <g data-part="state" opacity={reveal(2)}>
          <circle cx={points.state.x} cy={points.state.y} r={7 * unit} fill={colors.background} stroke={colors.textPrimary} strokeWidth={stroke.axis} />
          <circle cx={points.state.x} cy={points.state.y} r={2.8 * unit} fill={colors.textPrimary} />
          {text('state-label', stateLabel, small, colors.textPrimary, 2)}
        </g>
      ) : null}
      {substance ? (
        <ChemLabel
          theme={theme}
          part="substance"
          x={area.right}
          y={area.top - large * 0.85}
          runs={substance.includes('\\') ? quantityRuns(substance) : formulaRuns(substance)}
          textAnchor="end"
          fill={colors.textSecondary}
          fontSize={large}
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
}

export const PhaseDiagramPTView = defineDomainVisualView(phaseDiagramPTProfile, DrawPhaseDiagramPT);
