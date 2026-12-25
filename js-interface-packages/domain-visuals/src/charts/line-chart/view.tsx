import { defineDomainVisualView } from '../../domain-visual-view.js';
import { inkFromColor, seriesLineStyle } from '../../figure-colors.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  Legend,
  Marker,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  XAxis,
  YAxis,
  fixedAxis,
  frameHeight,
  layoutLegend,
  niceAxis,
  scaleX,
  scaleY,
  textWidth,
  tickText,
  xAxisSpace,
  xTickTarget,
  yAxisSpace,
} from '../shared/plot.js';
import { lineChartProfile } from './catalog.js';
import { marksEveryPoint } from './limits.js';
import type { LineChartData } from './types.js';

/** Tách các nhãn cuối đường theo chiều dọc để không chồng lên nhau, giữ trong khoảng từ `top` đến `bottom`. */
function spreadLabels(wanted: readonly number[], gap: number, top: number, bottom: number): readonly number[] {
  const order = wanted.map((_, index) => index).sort((a, b) => wanted[a] - wanted[b]);
  const placed = [...wanted];
  order.forEach((index, rank) => {
    placed[index] = Math.max(placed[index], rank === 0 ? top : placed[order[rank - 1]] + gap);
  });
  [...order].reverse().forEach((index, rank, reversed) => {
    placed[index] = Math.min(placed[index], rank === 0 ? bottom : placed[reversed[rank - 1]] - gap);
  });
  return placed;
}

/** Biểu đồ đường nhiều chuỗi; chuỗi phân biệt bằng màu, kiểu nét và ký hiệu điểm. */
export const LineChartView = defineDomainVisualView<LineChartData>(
  lineChartProfile,
  ({ series, xLabel, yLabel, theme, progress, width = 560, height = 280, title, className, description }) => {
    const { colors, stroke, textSizes } = theme;
    const size = textSizes.figureLabel;
    const points = series.flatMap((item) => item.points);
    const ys = points.map((point) => point.y);
    const yAxis = niceAxis(Math.min(...ys), Math.max(...ys), 4);
    const xs = points.map((point) => point.x);
    const [minX, maxX] = [Math.min(...xs), Math.max(...xs)];

    const labelRoom = Math.max(...series.map((item) => textWidth(theme, item.label, size))) * 1.06 + 14;
    // Tên ghi ngay cuối đường dễ đọc hơn chú giải; chỉ dùng khi ít chuỗi và tên đủ ngắn.
    const direct = series.length < 3 && labelRoom <= width * 0.3;
    const left = FRAME_PADDING + yAxisSpace(theme, yAxis, yLabel);
    const tickCount = xTickTarget(theme, [minX, maxX], width - left - (direct ? labelRoom : 0));
    const xAxis = maxX > minX ? fixedAxis([minX, maxX], tickCount) : niceAxis(minX, maxX, tickCount);
    // Nửa nhãn của vạch cuối nhô ra ngoài đầu trục.
    const lastTickRoom = Math.max(0, textWidth(theme, tickText(xAxis, xAxis.ticks[xAxis.ticks.length - 1]), size, 'mono') / 2 - 8);
    const right = width - FRAME_PADDING - (direct ? labelRoom : lastTickRoom);
    const legend = layoutLegend(theme, direct ? [] : series.map((item) => item.label), right - left);
    const legendTop = title ? TITLE_SPACE : FRAME_PADDING;
    const top = legendTop + (direct ? size * 0.5 : legend.height + 8);
    const below = xAxisSpace(theme, xLabel, right - left) + 8;
    const svgHeight = frameHeight(height, top, below, direct ? 120 : 160);
    const rect = { left, right, top, bottom: svgHeight - below };

    const toX = scaleX(xAxis, rect);
    const toY = scaleY(yAxis, rect);
    const visible = series.map((item) => item.points.slice(0, Math.max(1, Math.round(item.points.length * progress))));
    const ends = visible.map((item) => item[item.length - 1]);
    const labelYs = spreadLabels(ends.map((point) => toY(point.y)), size * LINE_HEIGHT, rect.top, rect.bottom);
    const radius = Math.max(3.4, stroke.primary * 1.35);

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        <YAxis theme={theme} axis={yAxis} rect={rect} title={yLabel} />
        <XAxis theme={theme} axis={xAxis} rect={rect} title={xLabel} grid={false} />
        {yAxis.min < 0 && yAxis.max > 0 ? (
          <line x1={left} y1={toY(0)} x2={right} y2={toY(0)} stroke={colors.axis} strokeWidth={stroke.grid} />
        ) : null}
        <Legend
          theme={theme}
          layout={legend}
          x={left}
          y={legendTop}
          items={legend.places.map((_, index) => ({
            label: series[index].label,
            sample: (x, y) => (
              <>
                <line x1={x} y1={y} x2={x + SAMPLE_WIDTH} y2={y} {...seriesLineStyle(theme, index)} />
                <Marker index={index} x={x + SAMPLE_WIDTH / 2} y={y} radius={radius} fill={colors.series[index]} outline={colors.background} />
              </>
            ),
          }))}
        />
        {visible.map((item, index) => {
          const fill = colors.series[index];
          const marked = marksEveryPoint(series[index]) ? item : item.slice(-1);
          return (
            <g key={index}>
              {item.length > 1 ? (
                <path
                  data-part="series-line"
                  d={item.map((point, order) => `${order === 0 ? 'M' : 'L'} ${toX(point.x).toFixed(2)} ${toY(point.y).toFixed(2)}`).join(' ')}
                  fill="none"
                  strokeLinejoin="round"
                  {...seriesLineStyle(theme, index)}
                />
              ) : null}
              {marked.map((point, order) => (
                <Marker key={order} part="series-point" index={index} x={toX(point.x)} y={toY(point.y)} radius={radius} fill={fill} outline={colors.background} />
              ))}
              {direct ? (
                <TextLines
                  part="series-label"
                  lines={[series[index].label]}
                  x={toX(ends[index].x) + radius + 6}
                  y={labelYs[index]}
                  size={size}
                  anchor="start"
                  fill={inkFromColor(theme, fill)}
                  weight={600}
                  halo={colors.background}
                />
              ) : null}
            </g>
          );
        })}
      </SvgFrame>
    );
  },
);
