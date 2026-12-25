import { defineDomainVisualView } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  CategoryAxis,
  FRAME_PADDING,
  HorizontalTitle,
  LINE_HEIGHT,
  TITLE_SPACE,
  TextLines,
  YAxis,
  categoryColor,
  frameHeight,
  horizontalTitleSpace,
  labelFloor,
  layoutCategories,
  niceAxis,
  overhang,
  scaleY,
  textWidth,
  verticalTitleFit,
  yAxisSpace,
} from '../shared/plot.js';
import { formatVi, withUnit } from '../shared/vi-number.js';
import { barChartProfile } from './catalog.js';
import type { BarChartData } from './types.js';

/** Biểu đồ cột đứng, trục luôn chứa số 0. */
export const BarChartView = defineDomainVisualView<BarChartData>(
  barChartProfile,
  ({ bars, unit, xLabel, yLabel, theme, progress, width = 560, height = 280, title, className, description }) => {
    const { colors, stroke, radius } = theme;
    const values = bars.map((bar) => bar.value);
    const lowest = Math.min(0, ...values);
    const highest = Math.max(0, ...values);
    const axis = lowest === highest ? niceAxis(0, 1, 4) : niceAxis(lowest, highest, 4);

    const titleFit = verticalTitleFit(theme, yLabel, height);
    const left = FRAME_PADDING + yAxisSpace(theme, axis, yLabel, '', titleFit.length);
    const right = width - FRAME_PADDING;
    const slot = (right - left) / bars.length;
    const centers = bars.map((_, index) => left + slot * (index + 0.5));
    const categories = layoutCategories(theme, bars.map((bar) => bar.label), slot);

    const texts = values.map((value) => withUnit(formatVi(value), unit));
    const widest = (size: number) => Math.max(...texts.map((text) => textWidth(theme, text, size))) * 1.06;
    const valueSize = widest(theme.textSizes.figureLabel) <= slot - 4 ? theme.textSizes.figureLabel : labelFloor(theme);
    const uprightValues = widest(valueSize) > slot - 2;
    const valueSpace = (uprightValues ? widest(valueSize) : valueSize * LINE_HEIGHT) + 6;

    const top = (title ? TITLE_SPACE : FRAME_PADDING) + Math.max(8, overhang(axis, highest, valueSpace));
    const underBars = lowest < 0 ? overhang(axis, lowest, valueSpace) : 0;
    const labelSpace = categories.space + underBars + 6;
    const below = labelSpace + horizontalTitleSpace(theme, xLabel, right - left);
    const svgHeight = frameHeight(height, top, below, Math.max(120, titleFit.span));
    const rect = { left, right, top, bottom: svgHeight - below };
    const toY = scaleY(axis, rect);
    const zero = toY(0);
    const barWidth = Math.min(54, slot * 0.62);

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        <YAxis theme={theme} axis={axis} rect={rect} title={yLabel} titleLength={titleFit.length} />
        {xLabel ? <HorizontalTitle theme={theme} title={xLabel} left={left} right={right} top={rect.bottom + labelSpace} /> : null}
        {bars.map(({ value }, index) => {
          const end = zero + (toY(value) - zero) * progress;
          const size = Math.abs(end - zero);
          const x = centers[index] - barWidth / 2;
          const labelY = value < 0 ? end + valueSpace / 2 : end - valueSpace / 2;
          return (
            <g key={index}>
              {size > 0 ? (
                <rect
                  data-part="bar"
                  x={x}
                  y={Math.min(zero, end)}
                  width={barWidth}
                  height={size}
                  rx={Math.min(radius.sm, size / 2, barWidth / 6)}
                  fill={categoryColor(theme, index, bars.length)}
                />
              ) : null}
              {uprightValues ? (
                <text
                  data-part="value"
                  transform={`translate(${centers[index]} ${labelY}) rotate(-90)`}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={colors.textPrimary}
                  fontSize={valueSize}
                  fontWeight={600}
                  paintOrder="stroke fill"
                  stroke={colors.background}
                  strokeWidth={valueSize * 0.28}
                  strokeLinejoin="round"
                >
                  {texts[index]}
                </text>
              ) : (
                <TextLines part="value" lines={[texts[index]]} x={centers[index]} y={labelY} size={valueSize} fill={colors.textPrimary} weight={600} halo={colors.background} />
              )}
            </g>
          );
        })}
        <line data-part="zero-line" x1={left} y1={zero} x2={right} y2={zero} stroke={colors.axis} strokeWidth={stroke.axis} />
        <CategoryAxis
          theme={theme}
          labels={categories}
          centers={centers}
          top={rect.bottom + underBars}
          fill={colors.textSecondary}
        />
      </SvgFrame>
    );
  },
);
