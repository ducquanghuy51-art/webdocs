import { defineDomainVisualView } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import type { Point2D } from '../../geometry-utils.js';
import { SvgMathLabel, estimateMathBox } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  TITLE_SPACE,
  XAxis,
  YAxis,
  frameHeight,
  niceAxis,
  scaleX,
  scaleY,
  textWidth,
  verticalTitleFit,
  xAxisSpace,
  xTickTarget,
  yAxisSpace,
  type PlotRect,
} from '../shared/plot.js';
import { scatterRegressionProfile } from './catalog.js';
import { equationText, fitLine, rSquaredText, wantsLine } from './model.js';
import type { ScatterRegressionData } from './types.js';

const RESIDUAL_DASH = '3 3';
const CORNER_GAP = 8;

/** KaTeX coi dấu phẩy là dấu liệt kê và chèn khoảng trắng sau nó, trừ khi đặt trong ngoặc nhọn. */
const toLatex = (text: string) => text.replace(/,/g, '{,}').replace('ŷ', '\\hat{y}');

/** Góc vùng vẽ còn trống cho khối chữ `width × height`; `undefined` khi góc nào cũng có điểm hoặc đường. */
function findFreeCorner(rect: PlotRect, width: number, height: number, marks: readonly Point2D[], rising: boolean) {
  const x = { left: rect.left + CORNER_GAP, right: rect.right - CORNER_GAP - width };
  const y = { top: rect.top + 2, bottom: rect.bottom - 4 - height };
  const corners = rising
    ? ([['left', 'top'], ['right', 'bottom'], ['right', 'top'], ['left', 'bottom']] as const)
    : ([['right', 'top'], ['left', 'bottom'], ['left', 'top'], ['right', 'bottom']] as const);
  const margin = 7;
  const free = corners.find(([side, edge]) =>
    marks.every(
      (mark) =>
        mark.x < x[side] - margin || mark.x > x[side] + width + margin || mark.y < y[edge] - margin || mark.y > y[edge] + height + margin,
    ),
  );
  return free && { left: x[free[0]], top: y[free[1]], end: free[0] === 'right' };
}

/** Biểu đồ phân tán, kèm đường hồi quy tuyến tính khi `wantsLine`. */
export const ScatterRegressionView = defineDomainVisualView<ScatterRegressionData>(scatterRegressionProfile, (props) => {
  const { points, xLabel, yLabel, rSquared, showEquation = false, showR2 = true, showResiduals = false } = props;
  const { theme, progress, width = 560, height = 300, title, className, latexMode = 'none', description } = props;
  const { colors, stroke, textSizes } = theme;
  const size = textSizes.figureLabel;
  // Vẽ theo hệ số tính lại, để hệ số đã làm tròn không làm lệch đường.
  const regression = fitLine(points);
  const fit = wantsLine(props) ? regression : undefined;
  const predict = (x: number) => (fit ? fit.slope * x + fit.intercept : 0);

  const xs = points.map((point) => point.x);
  const [minX, maxX] = [Math.min(...xs), Math.max(...xs)];
  const ys = [...points.map((point) => point.y), ...(fit ? [predict(minX), predict(maxX)] : [])];
  const yAxis = niceAxis(Math.min(...ys), Math.max(...ys), 4);
  const titleFit = verticalTitleFit(theme, yLabel, height);
  const left = FRAME_PADDING + yAxisSpace(theme, yAxis, yLabel, '', titleFit.length);
  const right = width - FRAME_PADDING - size;
  const xAxis = niceAxis(minX, maxX, xTickTarget(theme, [minX, maxX], right - left, 5));

  const math = latexMode === 'svg-foreign-object';
  const labels = [
    ...(showEquation && fit ? [{ part: 'equation', text: `ŷ = ${equationText(fit)}`, fill: inkFromColor(theme, colors.highlight) }] : []),
    ...(showR2 && (rSquared !== undefined || props.showR2 === true) && regression?.rSquared !== undefined
      ? [{ part: 'r-squared', text: `R² ${rSquaredText(regression.rSquared)}`, fill: colors.textSecondary }]
      : []),
  ];
  const labelWidth = Math.max(
    0,
    ...labels.map(({ text }) => (math ? estimateMathBox(toLatex(text), size).width : textWidth(theme, text, size) * 1.06)),
  );
  const rowHeight = size * (math ? 1.7 : LINE_HEIGHT);
  const labelHeight = labels.length * rowHeight;

  const top = title ? TITLE_SPACE : FRAME_PADDING;
  const below = xAxisSpace(theme, xLabel, right - left) + 6;
  const layout = (above: number) => {
    const svgHeight = frameHeight(height, top + above, below, Math.max(120, titleFit.span));
    const rect: PlotRect = { left, right, top: top + above, bottom: svgHeight - below };
    return { svgHeight, rect, toX: scaleX(xAxis, rect), toY: scaleY(yAxis, rect) };
  };
  const inside = layout(0);
  const lineMarks = fit
    ? Array.from({ length: 41 }, (_, step) => minX + ((maxX - minX) * step) / 40).map((x) => ({ x: inside.toX(x), y: inside.toY(predict(x)) }))
    : [];
  const pointMarks = points.map((point) => ({ x: inside.toX(point.x), y: inside.toY(point.y) }));
  const corner = findFreeCorner(inside.rect, labelWidth, labelHeight, [...lineMarks, ...pointMarks], !fit || fit.slope >= 0);
  // Không góc nào trống thì đưa chữ lên trên vùng vẽ.
  const { svgHeight, rect, toX, toY } = corner || labels.length === 0 ? inside : layout(labelHeight + 6);
  const block = corner ?? { left: rect.right - labelWidth, top, end: true };
  const radius = Math.max(4.5, stroke.primary * 1.6);
  const lineEnd = minX + (maxX - minX) * progress;

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      <XAxis theme={theme} axis={xAxis} rect={rect} title={xLabel} />
      <YAxis theme={theme} axis={yAxis} rect={rect} title={yLabel} titleLength={titleFit.length} />
      {showResiduals && fit && progress > 0.1
        ? points.map((point, index) => (
            <line
              key={index}
              data-part="residual"
              x1={toX(point.x)}
              y1={toY(point.y)}
              x2={toX(point.x)}
              y2={toY(predict(point.x))}
              stroke={colors.tones.danger.ink}
              strokeWidth={stroke.axis}
              strokeDasharray={RESIDUAL_DASH}
            />
          ))
        : null}
      {fit && progress > 0.05 ? (
        <line
          data-part="regression-line"
          x1={toX(minX)}
          y1={toY(predict(minX))}
          x2={toX(lineEnd)}
          y2={toY(predict(lineEnd))}
          stroke={colors.highlight}
          strokeWidth={stroke.primary}
          strokeLinecap={stroke.cap}
        />
      ) : null}
      {progress > 0.05
        ? points.map((point, index) => (
            <circle
              key={index}
              data-part="point"
              cx={toX(point.x)}
              cy={toY(point.y)}
              r={radius}
              fill={colors.accent}
              stroke={colors.background}
              strokeWidth={1.2}
            />
          ))
        : null}
      {labels.map(({ part, text, fill }, index) => (
        <g key={part} data-part={part}>
          <SvgMathLabel
            x={block.left + (block.end ? labelWidth : 0)}
            y={block.top + rowHeight * (index + 0.5)}
            text={math ? toLatex(text) : text}
            textAnchor={block.end ? 'end' : 'start'}
            dominantBaseline="central"
            fill={fill}
            fontSize={size}
            fontWeight={600}
            latexMode={latexMode}
            haloColor={colors.background}
          />
        </g>
      ))}
    </SvgFrame>
  );
});
