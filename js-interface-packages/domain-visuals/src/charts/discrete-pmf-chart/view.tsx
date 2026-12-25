import { defineDomainVisualView } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  Legend,
  Marker,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  YAxis,
  fixedAxis,
  frameHeight,
  layoutLegend,
  niceAxis,
  scaleY,
  textWidth,
  yAxisSpace,
  type LegendItem,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { discretePMFChartProfile } from './catalog.js';
import { probabilityText, valueText } from './describe.js';
import { hasNumericValues } from './moments.js';
import type { DiscretePMFChartData } from './types.js';

const LEFT_TITLE = 'P(X = k)';
const RIGHT_TITLE = 'F(x)';

/** Biểu đồ hàm khối xác suất (PMF) dạng que, tùy chọn hàm phân phối tích lũy bậc thang. */
export const DiscretePMFChartView = defineDomainVisualView<DiscretePMFChartData>(
  discretePMFChartProfile,
  ({
    points,
    highlightKs = [],
    showCumulative = false,
    expectedValue,
    variance,
    tailProbability,
    theme,
    progress,
    width = 560,
    height = 290,
    title,
    className,
    description,
    latexMode = 'none',
  }) => {
    const { colors, stroke, fonts } = theme;
    const size = theme.textSizes.figureLabel;
    const numeric = hasNumericValues(points);
    const axis = niceAxis(0, Math.max(...points.map((point) => point.probability)), 4);
    const cdfAxis = fixedAxis([0, 1], 4);
    const highlighted = points.map(({ k }) => highlightKs.some((item) => item === k));

    const left = FRAME_PADDING + yAxisSpace(theme, axis, LEFT_TITLE);
    const right = width - FRAME_PADDING - (showCumulative ? yAxisSpace(theme, cdfAxis, RIGHT_TITLE) : 0);

    // Giá trị số đặt đúng tỉ lệ trên trục; tên thì chia đều.
    const values = points.map((point) => Number(point.k));
    const gap = numeric && points.length > 1 ? Math.min(...values.slice(1).map((value, index) => value - values[index])) : 1;
    const span = numeric ? values[values.length - 1] - values[0] + gap : points.length;
    const xOfValue = (value: number) => left + ((value - values[0] + gap / 2) / span) * (right - left);
    const centers = points.map((_, index) => (numeric ? xOfValue(values[index]) : left + ((index + 0.5) / points.length) * (right - left)));
    const slot = ((right - left) * (numeric ? gap : 1)) / span;
    const radius = Math.max(2.5, Math.min(5, slot * 0.3));
    const stemWidth = Math.max(1.5, Math.min(7, slot * 0.22));

    const momentsText = [
      expectedValue === undefined ? '' : `E[X] = ${formatVi(expectedValue)}`,
      variance === undefined ? '' : `Var(X) = ${formatVi(variance)}`,
    ]
      .filter(Boolean)
      .join(' · ');
    const tailText = tailProbability ? `Đuôi không vẽ: P = ${probabilityText(tailProbability)}` : '';
    const headers = [momentsText, tailText].filter(Boolean);

    const cdfStyle = seriesLineStyle(theme, 1);
    const stemColor = colors.series[0];
    const stemSample = (color: string, index: number): LegendItem['sample'] => (x, y) => (
      <g>
        <line x1={x + SAMPLE_WIDTH / 2} y1={y + 7} x2={x + SAMPLE_WIDTH / 2} y2={y - 3} stroke={color} strokeWidth={stroke.primary} />
        <Marker index={index} x={x + SAMPLE_WIDTH / 2} y={y - 3} radius={4} fill={color} outline={colors.background} />
      </g>
    );
    const legendItems: (LegendItem & { label: string })[] = [
      { label: 'P(X = k)', sample: stemSample(stemColor, 0) },
      ...(highlighted.some(Boolean) ? [{ label: 'Biến cố đang xét', sample: stemSample(colors.highlight, 3) }] : []),
      ...(showCumulative
        ? [{ label: 'F(x) = P(X ≤ x)', sample: ((x, y) => <line x1={x} y1={y} x2={x + SAMPLE_WIDTH} y2={y} {...cdfStyle} />) as LegendItem['sample'] }]
        : []),
    ];
    const items = legendItems.length > 1 ? legendItems : [];
    const legend = layoutLegend(theme, items.map((item) => item.label), width - FRAME_PADDING * 2);

    const top = (title ? TITLE_SPACE : FRAME_PADDING) + headers.length * size * LINE_HEIGHT + size + radius + 8;
    const below = size * 1.6 + 8 + (legend.height > 0 ? legend.height + 6 : 0) + 6;
    const svgHeight = frameHeight(height, top, below);
    const rect = { left, right, top, bottom: svgHeight - below };
    const toY = scaleY(axis, rect);
    const toCdfY = scaleY(cdfAxis, rect);

    // Chỉ ghi số ở những chỗ không chạm nhau; giá trị được nhấn và xác suất lớn được ưu tiên.
    const order = points
      .map((_, index) => index)
      .sort((a, b) => Number(highlighted[b]) - Number(highlighted[a]) || points[b].probability - points[a].probability);
    const pick = (boxes: (index: number) => readonly [number, number, number]) => {
      const taken: (readonly [number, number, number])[] = [];
      const kept = new Set<number>();
      for (const index of order) {
        const [x, y, half] = boxes(index);
        if (taken.every(([ox, oy, oh]) => Math.abs(ox - x) >= oh + half + 6 || Math.abs(oy - y) >= size * 1.1)) {
          taken.push([x, y, half]);
          kept.add(index);
        }
      }
      return kept;
    };
    const valueY = (index: number) => toY(points[index].probability * progress) - radius - size / 2 - 3;
    const shownValues = pick((index) => [centers[index], valueY(index), textWidth(theme, probabilityText(points[index].probability), size, 'mono') / 2]);
    const shownKeys = pick((index) => [centers[index], 0, textWidth(theme, valueText(points[index].k), size) / 2]);

    let total = 0;
    const cumulative = points.map((point) => (total += point.probability));
    const meanX = expectedValue === undefined ? undefined : xOfValue(expectedValue);
    const headerX = (text: string) => {
      const half = (textWidth(theme, text, size) * 1.1) / 2;
      return Math.max(half + 4, Math.min(width - half - 4, (left + right) / 2));
    };

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        <YAxis theme={theme} axis={axis} rect={rect} title={LEFT_TITLE} />
        {showCumulative ? <YAxis theme={theme} axis={cdfAxis} rect={rect} side="right" title={RIGHT_TITLE} /> : null}
        <line data-part="axis" x1={left} y1={rect.bottom} x2={right} y2={rect.bottom} stroke={colors.axis} strokeWidth={stroke.axis} />

        {showCumulative && progress > 0
          ? [left, ...centers].map((from, index) => {
              const level = index === 0 ? 0 : cumulative[index - 1];
              const to = centers[index] ?? right;
              const y = toCdfY(Math.min(1, level) * progress);
              return <line key={index} data-part="cdf" x1={from} y1={y} x2={to} y2={y} {...cdfStyle} />;
            })
          : null}

        {meanX !== undefined && progress > 0.5 ? (
          <line data-part="mean" x1={meanX} y1={rect.top - size} x2={meanX} y2={rect.bottom} stroke={colors.tones.danger.ink} strokeWidth={stroke.axis} strokeDasharray="10 4" />
        ) : null}

        {progress > 0
          ? points.map((point, index) => {
              const x = centers[index];
              const y = toY(point.probability * progress);
              const color = highlighted[index] ? colors.highlight : stemColor;
              return (
                <g key={index}>
                  <line data-part="stem" x1={x} y1={rect.bottom} x2={x} y2={y} stroke={color} strokeWidth={highlighted[index] ? stemWidth * 1.4 : stemWidth} />
                  <Marker part="marker" index={highlighted[index] ? 3 : 0} x={x} y={y} radius={radius} fill={color} outline={colors.background} />
                </g>
              );
            })
          : null}

        {showCumulative && progress > 0
          ? points.map((_, index) => (
              <g key={index}>
                <circle data-part="cdf-jump" cx={centers[index]} cy={toCdfY(Math.min(1, index ? cumulative[index - 1] : 0) * progress)} r={radius * 0.6} fill={colors.background} stroke={cdfStyle.stroke} strokeWidth={1.2} />
                <circle data-part="cdf-jump" cx={centers[index]} cy={toCdfY(Math.min(1, cumulative[index]) * progress)} r={radius * 0.6} fill={cdfStyle.stroke} />
              </g>
            ))
          : null}

        {points.map((point, index) => (
          <g key={index}>
            {progress > 0.6 && point.probability > 0 && shownValues.has(index) ? (
              <TextLines part="value" lines={[probabilityText(point.probability)]} x={centers[index]} y={valueY(index)} size={size} fill={colors.textPrimary} font={fonts.mono} halo={colors.background} />
            ) : null}
            {shownKeys.has(index) ? (
              <TextLines part="category" lines={[valueText(point.k)]} x={centers[index]} y={rect.bottom + 6 + size * 0.7} size={size} fill={colors.textSecondary} />
            ) : null}
          </g>
        ))}

        {progress > 0.5
          ? headers.map((text, index) => {
              const y = (title ? TITLE_SPACE : FRAME_PADDING) + (index + 0.5) * size * LINE_HEIGHT;
              const fill = index === 0 && momentsText ? colors.tones.danger.ink : colors.textSecondary;
              return latexMode === 'none' || !momentsText || index > 0 ? (
                <TextLines key={index} part="moments" lines={[text]} x={headerX(text)} y={y} size={size} fill={fill} weight={600} />
              ) : (
                <g key={index} data-part="moments">
                  {/* Dấu phẩy thập phân trong TeX phải bọc ngoặc để không bị giãn như dấu ngăn cách. */}
                  <SvgMathLabel x={headerX(text)} y={y} text={text.replace(/(\d),(\d)/g, '$1{,}$2')} fill={fill} fontSize={size} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={colors.background} />
                </g>
              );
            })
          : null}

        <Legend theme={theme} items={items} layout={legend} x={FRAME_PADDING} y={svgHeight - legend.height - 6} />
      </SvgFrame>
    );
  },
);
