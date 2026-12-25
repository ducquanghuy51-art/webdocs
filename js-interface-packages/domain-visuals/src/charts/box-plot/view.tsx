import { defineDomainVisualView } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  CategoryAxis,
  FRAME_PADDING,
  HorizontalTitle,
  LINE_HEIGHT,
  Legend,
  Marker,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  VerticalTitle,
  XAxis,
  YAxis,
  categoryColor,
  fixedAxis,
  frameHeight,
  horizontalTitleSpace,
  layoutCategories,
  layoutLegend,
  layoutRowLabels,
  niceAxis,
  scaleX,
  scaleY,
  textWidth,
  verticalTitleFit,
  verticalTitleSpace,
  wrapText,
  xAxisSpace,
  xTickTarget,
  yAxisSpace,
  type LegendItem,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { boxPlotProfile } from './catalog.js';
import { boxPlotNote } from './describe.js';
import { isHighlighted, plottedValues } from './model.js';
import type { BoxPlotData } from './types.js';

const REFERENCE_DASH = '6 4';
/** Ký hiệu hình thoi của số trung bình, khác hẳn vòng tròn rỗng của điểm ngoại lai. */
const MEAN_MARKER = 3;

/** Biểu đồ hộp và râu, đứng hoặc ngang. */
export const BoxPlotView = defineDomainVisualView<BoxPlotData>(boxPlotProfile, (props) => {
  const { groups, xLabel, yLabel, orientation = 'vertical', domain, showOutliers = true, showMean = false, referenceLine, highlightGroupId } = props;
  const { theme, progress, width = 560, height = 280, title, className, description } = props;
  const { colors, stroke, textSizes } = theme;
  const size = textSizes.figureLabel;
  const vertical = orientation === 'vertical';
  const values = plottedValues(props);
  const [low, high] = [Math.min(...values), Math.max(...values)];

  const rows = layoutRowLabels(theme, groups.map((group) => group.label), width * 0.26);
  const titleFit = verticalTitleFit(theme, yLabel, height);
  // Nằm ngang: tên trục đứng đứng bên trái tên các hàng.
  const rowTitle = vertical ? 0 : verticalTitleSpace(theme, yLabel, titleFit.length);
  const autoLeft = FRAME_PADDING + (vertical ? 0 : rowTitle + rows.width + 10);
  const tickCount = vertical ? 4 : xTickTarget(theme, [low, high], width - autoLeft - FRAME_PADDING);
  const axis = domain ? fixedAxis(domain, tickCount) : niceAxis(low, high, tickCount);
  const left = vertical ? FRAME_PADDING + yAxisSpace(theme, axis, yLabel, '', titleFit.length) : autoLeft;
  const referenceText = referenceLine === undefined ? '' : formatVi(referenceLine);
  const referenceWidth = textWidth(theme, referenceText, size) * 1.06;
  // Đứng: số của đường tham chiếu nằm bên phải. Ngang: nửa nhãn của vạch cuối nhô ra ngoài.
  const right = width - FRAME_PADDING - (vertical ? (referenceText ? referenceWidth + 4 : 0) : size);

  const hasOutliers = showOutliers && groups.some((group) => (group.outliers?.length ?? 0) > 0);
  const hasMean = showMean && groups.some((group) => group.mean !== undefined);
  const outlierRadius = Math.max(3.5, stroke.primary * 1.3);
  const outlierPaint = { r: outlierRadius, fill: 'none', strokeWidth: stroke.axis * 1.2 };
  const items: LegendItem[] = [
    ...(hasOutliers
      ? [
          {
            label: 'Điểm ngoại lai',
            sample: (x: number, y: number) => <circle cx={x + SAMPLE_WIDTH / 2} cy={y} {...outlierPaint} stroke={colors.textPrimary} />,
          },
        ]
      : []),
    ...(hasMean
      ? [
          {
            label: 'Số trung bình',
            sample: (x: number, y: number) => (
              <Marker index={MEAN_MARKER} x={x + SAMPLE_WIDTH / 2} y={y} radius={outlierRadius} fill={colors.highlight} outline={colors.background} />
            ),
          },
        ]
      : []),
  ];
  const legend = layoutLegend(theme, items.map((item) => item.label), width - FRAME_PADDING * 2);
  const note = wrapText(theme, boxPlotNote(props), width - FRAME_PADDING * 2, size);
  const noteSpace = note.length * size * LINE_HEIGHT;

  const legendTop = title ? TITLE_SPACE : FRAME_PADDING;
  const top = legendTop + (items.length > 0 ? legend.height + 6 : 0) + (!vertical && referenceText ? size * LINE_HEIGHT + 2 : 6);
  const slot = (right - left) / groups.length;
  const categories = layoutCategories(theme, groups.map((group) => group.label), slot);
  const axisSpace = vertical
    ? categories.space + 4 + horizontalTitleSpace(theme, xLabel, right - left)
    : xAxisSpace(theme, xLabel, right - left) + 6;
  const below = axisSpace + noteSpace + 12;
  const svgHeight = frameHeight(height, top, below, Math.max(titleFit.span, vertical ? 130 : Math.max(120, rows.rowHeight * groups.length)));
  const rect = { left, right, top, bottom: svgHeight - below };
  const at = vertical ? scaleY(axis, rect) : scaleX(axis, rect);
  const lane = vertical ? slot : (rect.bottom - rect.top) / groups.length;
  const laneStart = vertical ? left : rect.top;
  const boxSize = vertical ? Math.min(48, lane * 0.48) : Math.min(36, lane * 0.52);

  /** Đoạn thẳng dọc theo trục số, hoặc vuông góc với nó khi hai giá trị bằng nhau. */
  const segment = (value1: number, across1: number, value2: number, across2: number) =>
    vertical
      ? { x1: across1, y1: at(value1), x2: across2, y2: at(value2) }
      : { x1: at(value1), y1: across1, x2: at(value2), y2: across2 };
  const spot = (value: number, across: number) => (vertical ? { x: across, y: at(value) } : { x: at(value), y: across });

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      {vertical ? (
        <YAxis theme={theme} axis={axis} rect={rect} title={yLabel} titleLength={titleFit.length} />
      ) : (
        <XAxis theme={theme} axis={axis} rect={rect} title={xLabel} />
      )}
      {vertical && xLabel ? <HorizontalTitle theme={theme} title={xLabel} left={left} right={right} top={rect.bottom + categories.space + 4} /> : null}
      {!vertical && yLabel ? (
        <VerticalTitle theme={theme} title={yLabel} length={titleFit.length} x={FRAME_PADDING + size * 0.6} y={(rect.top + rect.bottom) / 2} />
      ) : null}
      <line
        data-part="axis"
        x1={left}
        y1={vertical ? rect.bottom : top}
        x2={vertical ? right : left}
        y2={rect.bottom}
        stroke={colors.axis}
        strokeWidth={stroke.axis}
      />
      <Legend theme={theme} items={items} layout={legend} x={FRAME_PADDING} y={legendTop} />
      {referenceLine === undefined ? null : (
        <>
          <line
            data-part="reference"
            {...segment(referenceLine, vertical ? left : top, referenceLine, vertical ? right : rect.bottom)}
            stroke={colors.tones.danger.ink}
            strokeWidth={stroke.axis}
            strokeDasharray={REFERENCE_DASH}
          />
          <TextLines
            part="reference-value"
            lines={[referenceText]}
            {...(vertical ? { x: right + 6, y: at(referenceLine) } : { x: at(referenceLine), y: top - size * 0.75 })}
            size={size}
            anchor={vertical ? 'start' : 'middle'}
            fill={colors.tones.danger.ink}
            weight={600}
          />
        </>
      )}
      {groups.map((group, index) => {
        const highlighted = isHighlighted(group, highlightGroupId);
        const color = categoryColor(theme, index, groups.length);
        const across = laneStart + lane * (index + 0.5);
        const half = boxSize / 2;
        const cap = half * 0.45;
        const [start, end] = [at(group.q1), at(group.q3)];
        const boxStart = Math.min(start, end);
        const boxLength = Math.abs(end - start);
        const whisker = { stroke: colors.axis, strokeWidth: stroke.axis };
        return (
          <g key={index} opacity={0.25 + 0.75 * progress}>
            <line data-part="whisker" {...segment(group.min, across, group.max, across)} {...whisker} />
            <line {...segment(group.min, across - cap, group.min, across + cap)} {...whisker} />
            <line {...segment(group.max, across - cap, group.max, across + cap)} {...whisker} />
            {/* Nền đặc dưới lớp màu nhạt để râu không lộ qua hộp. */}
            {[
              { fill: colors.background },
              {
                'data-part': 'box',
                fill: color,
                fillOpacity: highlighted ? 0.45 : 0.25,
                stroke: color,
                strokeWidth: highlighted ? stroke.emphasis : stroke.primary * 0.8,
              },
            ].map((paint, layer) => (
              <rect
                key={layer}
                x={vertical ? across - half : boxStart}
                y={vertical ? boxStart : across - half}
                width={vertical ? boxSize : boxLength}
                height={vertical ? boxLength : boxSize}
                rx={Math.min(theme.radius.sm, boxLength / 4)}
                {...paint}
              />
            ))}
            <line data-part="median" {...segment(group.median, across - half, group.median, across + half)} stroke={colors.textPrimary} strokeWidth={stroke.primary} />
            {showMean && group.mean !== undefined ? (
              <Marker part="mean" index={MEAN_MARKER} {...spot(group.mean, across)} radius={outlierRadius} fill={colors.highlight} outline={colors.background} />
            ) : null}
            {showOutliers
              ? group.outliers?.map((value, order) => {
                  const { x, y } = spot(value, across);
                  return <circle key={order} data-part="outlier" cx={x} cy={y} {...outlierPaint} stroke={color} />;
                })
              : null}
            {vertical ? null : (
              <TextLines
                part="category"
                lines={rows.lines[index]}
                x={left - 10}
                y={across}
                size={rows.size}
                anchor="end"
                fill={colors.textPrimary}
                weight={highlighted ? 700 : 600}
              />
            )}
          </g>
        );
      })}
      {vertical ? (
        <CategoryAxis
          theme={theme}
          labels={categories}
          centers={groups.map((_, index) => left + slot * (index + 0.5))}
          top={rect.bottom}
          fill={colors.textPrimary}
          weight={600}
        />
      ) : null}
      <TextLines part="note" lines={note} x={FRAME_PADDING} y={svgHeight - 8 - noteSpace / 2} size={size} anchor="start" fill={colors.textSecondary} />
    </SvgFrame>
  );
});
