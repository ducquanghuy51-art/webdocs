import { defineDomainVisualView } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  CategoryAxis,
  FRAME_PADDING,
  HorizontalTitle,
  LINE_HEIGHT,
  Legend,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  YAxis,
  frameHeight,
  horizontalTitleSpace,
  layoutCategories,
  layoutLegend,
  niceAxis,
  overhang,
  scaleY,
  textWidth,
  verticalTitleFit,
  yAxisSpace,
  type LegendItem,
  type NumberAxis,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { histogramProfile } from './catalog.js';
import { countName, readHistogram, widthOf } from './model.js';
import type { HistogramData } from './types.js';

const PERCENT_AXIS: NumberAxis = { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], digits: 0 };
const OGIVE_DASH = '6 4';

const toPath = (points: readonly (readonly [number, number])[]) =>
  points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');

/** Biểu đồ tần số ghép nhóm: cột liền nhau, diện tích tỉ lệ với tần số. */
export const HistogramView = defineDomainVisualView<HistogramData>(histogramProfile, (props) => {
  const { bins, xLabel, yLabel, showPolygon, showOgive, highlightBins = [], theme, progress, width = 560, height = 280, title, className, description } = props;
  const { colors, stroke, fonts, textSizes } = theme;
  const size = textSizes.figureLabel;
  const { equalWidths, heights, cumulative } = readHistogram(props);
  const highest = Math.max(...heights);
  const axis = niceAxis(0, highest, 4);
  const counted = yLabel ?? countName(bins);
  const axisTitle = equalWidths ? counted : `${counted} / độ rộng lớp`;
  const titleFit = verticalTitleFit(theme, axisTitle, height);
  const percentTitle = 'Tần suất tích lũy';
  const titleSpan = Math.max(titleFit.span, showOgive ? verticalTitleFit(theme, percentTitle, height).span : 0);

  const left = FRAME_PADDING + yAxisSpace(theme, axis, axisTitle, '', titleFit.length);
  const start = bins[0].from;
  const end = bins[bins.length - 1].to;
  const edges = [start, ...bins.map((bin) => bin.to)].map((value) => formatVi(value));
  const edgeRoom = textWidth(theme, edges[edges.length - 1], size, 'mono') / 2;
  const right = width - FRAME_PADDING - (showOgive ? yAxisSpace(theme, PERCENT_AXIS, percentTitle, '%', titleFit.length) : Math.max(0, edgeRoom - 8));
  const toX = (value: number) => left + ((value - start) / (end - start)) * (right - left);

  const paint = { fill: 'none', strokeLinejoin: 'round' as const, strokeLinecap: stroke.cap };
  const polygonLine = { ...paint, stroke: colors.textPrimary, strokeWidth: stroke.primary };
  const ogiveLine = { ...paint, stroke: colors.tones.danger.ink, strokeWidth: stroke.primary, strokeDasharray: OGIVE_DASH };
  const items: LegendItem[] = [
    ...(showPolygon ? [{ label: 'Đường gấp khúc tần số', line: polygonLine }] : []),
    ...(showOgive ? [{ label: 'Tần suất tích lũy', line: ogiveLine }] : []),
  ].map(({ label, line }) => ({ label, sample: (x, y) => <line x1={x} y1={y} x2={x + SAMPLE_WIDTH} y2={y} {...line} /> }));
  const legend = layoutLegend(theme, items.map((item) => item.label), right - left);

  // Lớp rộng khác nhau thì trục đứng không còn là tần số, nên phải ghi tần số lên từng cột.
  const countSpace = equalWidths ? 0 : size * LINE_HEIGHT + 4;
  const legendTop = title ? TITLE_SPACE : FRAME_PADDING;
  const top = legendTop + (items.length > 0 ? legend.height + 8 : 0) + Math.max(6, overhang(axis, highest, countSpace));

  const named = bins.every((bin) => bin.label !== undefined);
  const names = named ? layoutCategories(theme, bins.map((bin) => bin.label!), Math.min(...bins.map((bin) => toX(bin.to) - toX(bin.from)))) : undefined;
  const labelSpace = names ? names.space + 6 : size * 1.4 + 14;
  const below = labelSpace + horizontalTitleSpace(theme, xLabel, right - left);
  const svgHeight = frameHeight(height, top, below, Math.max(120, titleSpan));
  const rect = { left, right, top, bottom: svgHeight - below };
  const toY = scaleY(axis, rect);
  const toPercent = scaleY(PERCENT_AXIS, rect);
  const rise = (y: number) => rect.bottom + (y - rect.bottom) * progress;
  const middle = (index: number) => toX((bins[index].from + bins[index].to) / 2);

  const casing = { stroke: colors.background, strokeWidth: stroke.primary * 2.2, strokeDasharray: undefined };
  const polygonPath = toPath(bins.map((_, index) => [middle(index), rise(toY(heights[index]))]));
  const ogivePath = toPath([
    [left, rect.bottom],
    ...bins.map((bin, index) => [toX(bin.to), rise(toPercent(cumulative[index] * 100))] as const),
  ]);

  // Đầu mút nào chạm số bên trái đã ghi thì chỉ còn vạch.
  let filled = -Infinity;
  const shownEdges = edges.map((text, index) => {
    const x = toX(index === 0 ? start : bins[index - 1].to);
    const half = textWidth(theme, text, size, 'mono') / 2;
    const shown = x - half > filled + size * 0.8;
    if (shown) filled = x + half;
    return { x, text, shown };
  });

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      <YAxis theme={theme} axis={axis} rect={rect} title={axisTitle} titleLength={titleFit.length} />
      {xLabel ? <HorizontalTitle theme={theme} title={xLabel} left={left} right={right} top={rect.bottom + labelSpace - 4} /> : null}
      <Legend theme={theme} items={items} layout={legend} x={left} y={legendTop} />
      {progress > 0
        ? bins.map((bin, index) => {
            const highlighted = highlightBins.includes(index);
            const y = rise(toY(heights[index]));
            return (
              <rect
                key={index}
                data-part="bin"
                x={toX(bin.from)}
                y={y}
                width={toX(bin.to) - toX(bin.from)}
                height={rect.bottom - y}
                fill={highlighted ? colors.highlight : colors.accent}
                fillOpacity={highlighted ? 0.92 : 0.82}
                stroke={colors.background}
                strokeWidth={1}
              />
            );
          })
        : null}
      {/* Viền đậm giữ được phần nhấn khi in thang xám; vẽ sau để cột bên cạnh không che. */}
      {progress > 0
        ? bins.map((bin, index) => {
            const y = rise(toY(heights[index]));
            return highlightBins.includes(index) && rect.bottom - y > 0 ? (
              <rect
                key={index}
                x={toX(bin.from)}
                y={y}
                width={widthOf(bin) * ((right - left) / (end - start))}
                height={rect.bottom - y}
                fill="none"
                stroke={colors.textPrimary}
                strokeWidth={stroke.primary}
              />
            ) : null;
          })
        : null}
      <line data-part="axis" x1={left} y1={rect.bottom} x2={right} y2={rect.bottom} stroke={colors.axis} strokeWidth={stroke.axis} />
      {shownEdges.map(({ x, text, shown }, index) => (
        <g key={index}>
          <line x1={x} y1={rect.bottom} x2={x} y2={rect.bottom + 5} stroke={colors.axis} strokeWidth={stroke.axis} />
          {names || !shown ? null : (
            <TextLines part="bin-label" lines={[text]} x={x} y={rect.bottom + 8 + size * 0.7} size={size} fill={colors.textSecondary} font={fonts.mono} />
          )}
        </g>
      ))}
      {names ? (
        <CategoryAxis theme={theme} labels={names} centers={bins.map((_, index) => middle(index))} top={rect.bottom} fill={colors.textSecondary} part="bin-label" />
      ) : null}
      {/* Viền nền dưới mỗi đường, để đường còn rõ khi đi qua cột và khi in thang xám. */}
      {showPolygon ? (
        <>
          <path d={polygonPath} {...polygonLine} {...casing} />
          <path data-part="polygon" d={polygonPath} {...polygonLine} />
        </>
      ) : null}
      {showOgive ? (
        <>
          <YAxis theme={theme} axis={PERCENT_AXIS} rect={rect} side="right" suffix="%" title={percentTitle} titleLength={titleFit.length} />
          <path d={ogivePath} {...ogiveLine} {...casing} />
          <path data-part="ogive" d={ogivePath} {...ogiveLine} />
        </>
      ) : null}
      {equalWidths
        ? null
        : bins.map((bin, index) => (
            <TextLines
              key={index}
              part="count"
              lines={[formatVi(bin.count)]}
              x={middle(index)}
              y={rise(toY(heights[index])) - countSpace / 2 - 2}
              size={size}
              fill={colors.textPrimary}
              weight={600}
              halo={colors.background}
            />
          ))}
    </SvgFrame>
  );
});
