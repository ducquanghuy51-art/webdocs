import { defineDomainVisualView } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { SvgMathLabel, estimateMathBox } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { relativeDensity } from '../shared/distribution.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  Legend,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  XAxis,
  fixedAxis,
  frameHeight,
  layoutLegend,
  scaleX,
  textWidth,
  wrapText,
  type LegendItem,
  type PlotRect,
} from '../shared/plot.js';
import { decimalsOf, formatVi } from '../shared/vi-number.js';
import { hypothesisTestStageProfile } from './catalog.js';
import { comparisonText, conclusionText, drawnStatistic, runTest } from './model.js';
import type { HypothesisTestStageData } from './types.js';

const CURVE_STEPS = 160;
const CRITICAL_DASH = '5 3';

/** Câu chữ không đưa qua KaTeX: ở chế độ toán, KaTeX bỏ khoảng trắng và in nghiêng từng chữ. */
const isSentence = (text: string) => !text.includes('\\') && /\p{L}{2,}/u.test(text);

/** Đường phân phối với miền bác bỏ, thống kê kiểm định và kết luận về H₀. */
export const HypothesisTestStageView = defineDomainVisualView<HypothesisTestStageData>(hypothesisTestStageProfile, (props) => {
  const { h0, h1, statisticValue, degreesOfFreedom, criticalValue, theme, progress, width = 560, height = 320, title, className, latexMode = 'none', description } = props;
  const { colors, stroke, fonts, textSizes } = theme;
  const size = textSizes.figureLabel;
  const line = size * LINE_HEIGHT;
  const test = runTest(props);
  const { halfWidth, criticals } = test;
  const inner = width - FRAME_PADDING * 2;

  const hypotheses = [
    { mark: 'H₀', tex: 'H_0', text: h0, fill: colors.textPrimary },
    { mark: 'H₁', tex: 'H_1', text: h1, fill: colors.textSecondary },
  ].flatMap(({ mark, tex, text, fill }) => {
    if (!text) return [];
    // Chuỗi có lệnh LaTeX chỉ đọc được qua KaTeX, kể cả khi latexMode là "none".
    const math = !isSentence(text) && (latexMode === 'svg-foreign-object' || text.includes('\\'));
    const formula = `${tex}:\\; ${text.replace(/(\d),(\d)/g, '$1{,}$2')}`;
    const lines = math ? [formula] : wrapText(theme, `${mark}: ${text}`, inner, size);
    return [{ math, lines, fill, height: math ? Math.max(line * 1.3, estimateMathBox(formula, size).height) : lines.length * line + 2 }];
  });
  const hypothesesTop = title ? TITLE_SPACE : FRAME_PADDING;
  const hypothesesHeight = hypotheses.reduce((sum, item) => sum + item.height, 0);

  const conclusion = wrapText(theme, `${comparisonText(test)}  →  ${conclusionText(test)}`, inner, size);
  const regionColor = colors.highlight;
  const items: LegendItem[] = [
    {
      label: `Miền bác bỏ, α = ${formatVi(test.alpha)}`,
      sample: (x, y) => (
        <rect x={x} y={y - 6} width={SAMPLE_WIDTH - 4} height={12} fill={regionColor} fillOpacity={0.35} stroke={regionColor} strokeWidth={stroke.axis} />
      ),
    },
  ];
  const legend = layoutLegend(theme, items.map((item) => item.label), inner);

  // Phía trên đỉnh đường cong chừa một dòng cho giá trị thống kê.
  const top = hypothesesTop + hypothesesHeight + line + 8;
  const axisSpace = size * 1.4 + 14;
  const below = axisSpace + legend.height + conclusion.length * line + 14;
  const svgHeight = frameHeight(height, top, below, 110);
  const rect: PlotRect = { left: FRAME_PADDING + size, right: width - FRAME_PADDING - size, top, bottom: svgHeight - below };
  const axis = fixedAxis([-halfWidth, halfWidth], 5);
  const toX = scaleX(axis, rect);
  const toY = (value: number) => rect.bottom - relativeDensity(value, degreesOfFreedom) * (rect.bottom - rect.top);
  const point = (value: number) => `${toX(value).toFixed(2)},${toY(value).toFixed(2)}`;
  const curve = (from: number, to: number) => {
    const steps = Math.max(8, Math.ceil((CURVE_STEPS * (to - from)) / (2 * halfWidth)));
    return Array.from({ length: steps + 1 }, (_, step) => point(from + ((to - from) * step) / steps));
  };

  // Ghi đúng số chữ số người soạn đã dùng, ví dụ 1,645.
  const criticalDigits = criticalValue === undefined ? 2 : Math.min(4, Math.max(2, decimalsOf(criticalValue)));
  const criticalLabels = criticals.map(({ value }) => {
    const text = formatVi(value, criticalDigits);
    return { x: toX(value), text, half: textWidth(theme, text, size, 'mono') / 2 };
  });
  const nearCritical = (x: number, half: number) => criticalLabels.some((label) => Math.abs(label.x - x) < label.half + half + 8);

  const shownAt = drawnStatistic(statisticValue, test);
  const outside = shownAt !== statisticValue;
  const statisticX = toX(shownAt);
  const outward = statisticValue < 0 ? -1 : 1;
  const mathLabel = latexMode === 'svg-foreign-object';
  const statisticText = `${test.symbol} = ${mathLabel ? formatVi(statisticValue).replace(',', '{,}') : formatVi(statisticValue)}`;
  const statisticWidth = mathLabel ? estimateMathBox(statisticText, size).width : textWidth(theme, statisticText, size) * 1.08;
  // Nhãn đứng về phía đường cong đi xuống; hết chỗ thì lùi vào và nằm cao hơn mọi điểm của đường cong bên dưới nó.
  const start = outward > 0 ? Math.min(statisticX, width - FRAME_PADDING - statisticWidth) : Math.max(statisticX - statisticWidth, FRAME_PADDING);
  const toValue = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * 2 * halfWidth - halfWidth;
  const nearest = Math.max(toValue(start), Math.min(toValue(start + statisticWidth), 0));
  const statisticTop = Math.min(toY(nearest), rect.bottom - 18) - 6;
  const dangerInk = colors.tones.danger.ink;

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      {hypotheses.map((item, index) => {
        const y = hypothesesTop + hypotheses.slice(0, index).reduce((sum, before) => sum + before.height, 0) + item.height / 2;
        return item.math ? (
          <g key={index} data-part="hypothesis">
            <SvgMathLabel x={FRAME_PADDING} y={y} text={item.lines[0]} textAnchor="start" dominantBaseline="central" fill={item.fill} fontSize={size} latexMode="svg-foreign-object" />
          </g>
        ) : (
          <TextLines key={index} part="hypothesis" lines={item.lines} x={FRAME_PADDING} y={y} size={size} anchor="start" fill={item.fill} weight={600} />
        );
      })}
      {progress > 0
        ? criticals.map(({ value, side }) => {
            const [from, to] = side === 'left' ? [-halfWidth, value] : [value, halfWidth];
            return (
              <polygon
                key={side}
                data-part="rejection-region"
                points={[`${toX(from).toFixed(2)},${rect.bottom}`, ...curve(from, to), `${toX(to).toFixed(2)},${rect.bottom}`].join(' ')}
                fill={regionColor}
                fillOpacity={0.35 * progress}
              />
            );
          })
        : null}
      <XAxis theme={theme} axis={axis} rect={rect} grid={false} skipTick={nearCritical} />
      <path data-part="curve" d={`M ${curve(-halfWidth, halfWidth).join(' L ')}`} fill="none" stroke={colors.accent} strokeWidth={stroke.primary} />
      {criticals.map(({ value, side }, index) => (
        <g key={side}>
          <line
            data-part="critical-line"
            x1={toX(value)}
            y1={rect.bottom + 5}
            x2={toX(value)}
            y2={Math.min(toY(value), rect.bottom - 14)}
            stroke={regionColor}
            strokeWidth={stroke.primary * 0.8}
            strokeDasharray={CRITICAL_DASH}
          />
          <TextLines
            part="critical-value"
            lines={[criticalLabels[index].text]}
            x={criticalLabels[index].x}
            y={rect.bottom + 6 + size * 0.7}
            size={size}
            fill={inkFromColor(theme, regionColor)}
            weight={700}
            font={fonts.mono}
          />
        </g>
      ))}
      {progress > 0.3 ? (
        <>
          <line data-part="statistic" x1={statisticX} y1={rect.bottom} x2={statisticX} y2={statisticTop} stroke={dangerInk} strokeWidth={stroke.primary} />
          {outside ? (
            <polygon
              data-part="statistic-arrow"
              points={`${statisticX + outward * 9},${rect.bottom} ${statisticX},${rect.bottom - 5} ${statisticX},${rect.bottom + 5}`}
              fill={dangerInk}
            />
          ) : null}
        </>
      ) : null}
      <g data-part="statistic-value">
        <SvgMathLabel
          x={start + statisticWidth / 2}
          y={statisticTop - size * 0.7}
          text={statisticText}
          fill={dangerInk}
          fontSize={size}
          fontWeight={700}
          dominantBaseline="central"
          latexMode={latexMode}
          haloColor={colors.background}
        />
      </g>
      <Legend theme={theme} items={items} layout={legend} x={FRAME_PADDING} y={rect.bottom + axisSpace} />
      {progress > 0.7 ? (
        <TextLines
          part="conclusion"
          lines={conclusion}
          x={FRAME_PADDING}
          y={svgHeight - 10 - (conclusion.length * line) / 2}
          size={size}
          anchor="start"
          fill={test.rejected ? inkFromColor(theme, regionColor) : colors.textPrimary}
          weight={700}
        />
      ) : null}
    </SvgFrame>
  );
});
