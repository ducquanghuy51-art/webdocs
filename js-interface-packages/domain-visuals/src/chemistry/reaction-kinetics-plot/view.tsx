import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import type { Box } from '../../label-layout.js';
import { SvgFrame, niceTicks, useSvgId } from '../../svg-frame.js';
import { formulaRuns, quantityRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { findFreeSpot } from '../shared/free-spot.js';
import { labelInk } from '../shared/label-ink.js';
import { formatNumber } from '../shared/number.js';
import { PlotAxes, axisFooter, axisGutter } from '../shared/plot-axes.js';
import { spread, toPath, toSegments } from '../shared/smooth-curve.js';
import { reactionKineticsPlotProfile } from './catalog.js';
import { resolveKinetics } from './model.js';
import type { ReactionKineticsPlotData } from './types.js';

/** Nồng độ các chất theo thời gian, kèm bậc phản ứng, hằng số tốc độ và chu kì bán hủy. */
function DrawReactionKineticsPlot({
  series,
  rateConstantLabel,
  order,
  halfLife,
  timeUnit = 's',
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
}: ReactionKineticsPlotData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const size = textSizes.figureLabel;
  const w = width ?? 560 * unit;
  const h = height ?? (title ? 340 : 310) * unit;
  const arrowId = useSvgId('kinetics-arrow', idPrefix);

  const all = series.flatMap(({ points }) => points);
  const maxTime = Math.max(...all.map(({ time }) => time));
  const maxConcentration = Math.max(...all.map(({ concentration }) => concentration)) || 1;
  const yTicks = niceTicks(0, maxConcentration, 5);
  const hasInfo = order !== undefined || rateConstantLabel !== undefined;
  const area = {
    left: axisGutter(theme, yTicks, true) + 2,
    right: w - 30 * unit,
    top: (title ? 34 * unit : 8) + (hasInfo ? size * 1.5 : 0) + 18,
    bottom: h - 6 - axisFooter(theme, true),
  };
  const toX = (time: number) => area.left + (time / maxTime) * (area.right - area.left);
  const toY = (concentration: number) => area.bottom - (concentration / maxConcentration) * (area.bottom - area.top);

  const { reactant, curves, halfPoint } = resolveKinetics({ series, order, halfLife });
  const reached = maxTime * progress;
  const lines = series.map(({ label, points }, index) => {
    const [from, to] = [points[0].time, points[points.length - 1].time];
    const times = [...new Set([...spread(from, to, 120), ...points.map(({ time }) => time)])].sort((a, b) => a - b);
    const at = (time: number) => ({ x: toX(time), y: toY(curves[index](time)) });
    const end = Math.min(to, reached);
    return {
      label: formulaRuns(label),
      points,
      style: seriesLineStyle(theme, index),
      full: times.map(at),
      shown: end > from ? [...times.filter((time) => time < end).map(at), at(end)] : [],
    };
  });

  const mark = halfPoint && halfPoint.time <= maxTime ? { x: toX(halfPoint.time), y: toY(halfPoint.concentration) } : undefined;
  const halfLifeRuns: TextRuns = [
    { text: 't', italic: true },
    { text: '1/2', script: 'sub' },
    { text: ` = ${formatNumber(halfLife ?? 0)} ${timeUnit}` },
  ];
  const obstacles = [
    ...lines.flatMap(({ full }) => toSegments(full)),
    ...(mark ? ([[mark, { x: mark.x, y: area.bottom }], [mark, { x: area.left, y: mark.y }]] as const) : []),
  ];
  const bounds = { x: area.left + 4, y: area.top - 8, width: w - 6 - area.left, height: area.bottom - area.top + 4 };
  const taken: Box[] = [];
  const place = (runs: TextRuns, near: { readonly x: number; readonly y: number }) => {
    const spot = findFreeSpot({
      width: runsWidth(theme, runs, size) * 1.05 + 2,
      height: size * 1.3,
      bounds,
      segments: obstacles,
      boxes: taken,
      enough: 5 * unit,
      near,
    });
    if (spot) taken.push(spot.box);
    return spot;
  };
  const halfLifeSpot = mark && place(halfLifeRuns, mark);
  const labelSpots = lines.map(({ label, full }) => place(label, full[full.length - 1]));

  const infoRuns: TextRuns = [
    ...(order === undefined ? [] : [{ text: `Phản ứng bậc ${order}${rateConstantLabel ? ';  ' : ''}` }]),
    ...(/^k(?=\s*=)/.test(rateConstantLabel ?? '') ? [{ text: 'k', italic: true }, { text: '\u00a0' }] : []),
    ...(rateConstantLabel ? quantityRuns(rateConstantLabel.replace(/^k(?=\s*=)/, '')) : []),
  ];
  const highlightInk = labelInk(theme, colors.highlight);
  const guide = { stroke: colors.highlight, strokeWidth: stroke.grid * 1.4, strokeDasharray: '5 4' };
  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <rect data-part="plot-area" x={area.left} y={area.top} width={area.right - area.left} height={area.bottom - area.top} fill="none" />
      <PlotAxes
        theme={theme}
        area={area}
        arrowId={arrowId}
        xLabel={`Thời gian (${timeUnit})`}
        yLabel="Nồng độ (mol/L)"
        yLabelRotated
        toX={toX}
        toY={toY}
        xTicks={niceTicks(0, maxTime, 6)}
        yTicks={yTicks}
      />
      {hasInfo ? (
        <ChemLabel theme={theme} part="info" x={w - 16} y={area.top - 14 - size * 0.8} runs={infoRuns} textAnchor="end" fill={colors.textPrimary} fontSize={size} />
      ) : null}
      {mark && reached >= halfPoint!.time ? (
        <g>
          <line x1={mark.x} y1={mark.y} x2={mark.x} y2={area.bottom} {...guide} />
          <line x1={area.left} y1={mark.y} x2={mark.x} y2={mark.y} {...guide} />
        </g>
      ) : null}
      {lines.map(({ points, style, shown }, index) => (
        <g key={index}>
          {shown.length > 1 ? (
            <path data-part={index === reactant ? 'series-reactant' : 'series'} d={toPath(shown)} fill="none" strokeLinejoin="round" {...style} />
          ) : null}
          {points.length <= 24
            ? points
                .filter(({ time }) => progress > 0 && time <= reached)
                .map(({ time, concentration }) => (
                  <circle key={time} data-part="data-point" cx={toX(time)} cy={toY(concentration)} r={3.2 * unit} fill={colors.background} stroke={style.stroke} strokeWidth={stroke.axis} />
                ))
            : null}
        </g>
      ))}
      {mark && progress > 0 && reached >= halfPoint!.time ? (
        <circle data-part="half-life" cx={mark.x} cy={mark.y} r={5 * unit} fill={colors.highlight} stroke={colors.background} strokeWidth={1.6 * unit} />
      ) : null}
      {halfLifeSpot && progress > 0 && reached >= halfPoint!.time ? (
        <ChemLabel theme={theme} part="half-life-label" x={halfLifeSpot.x} y={halfLifeSpot.y} runs={halfLifeRuns} fill={highlightInk} fontSize={size} latexMode={latexMode} haloColor={colors.halo} />
      ) : null}
      {lines.map(({ label, style, shown }, index) => {
        const spot = labelSpots[index];
        return spot && shown.length > 1 ? (
          <ChemLabel key={index} theme={theme} part="series-label" x={spot.x} y={spot.y} runs={label} fill={labelInk(theme, style.stroke)} fontSize={size} latexMode={latexMode} haloColor={colors.halo} />
        ) : null;
      })}
    </SvgFrame>
  );
}

export const ReactionKineticsPlotView = defineDomainVisualView(reactionKineticsPlotProfile, DrawReactionKineticsPlot);
