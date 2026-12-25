import { defineDomainVisualView } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  TITLE_SPACE,
  TextLines,
  XAxis,
  categoryColor,
  fixedAxis,
  frameHeight,
  layoutRowLabels,
  niceAxis,
  scaleX,
  textWidth,
  wrapText,
  xAxisSpace,
  xTickTarget,
  type PlotRect,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { confidenceIntervalPlotProfile } from './catalog.js';
import { headerText, plottedValues, valueTexts } from './model.js';
import type { ConfidenceIntervalPlotData } from './types.js';

const REFERENCE_DASH = '6 4';
const COLUMN_GAP = 14;
/** Hẹp hơn mức này thì cột số chuyển xuống dưới tên hàng, nhường chỗ cho vùng vẽ. */
const MIN_PLOT_WIDTH = 200;

/** Các khoảng tin cậy nằm ngang, mỗi nhóm một hàng. */
export const ConfidenceIntervalPlotView = defineDomainVisualView<ConfidenceIntervalPlotData>(confidenceIntervalPlotProfile, (props) => {
  const { intervals, referenceValue, domain, theme, progress, width = 560, height = 280, title, className, description } = props;
  const { colors, stroke, fonts, textSizes } = theme;
  const size = textSizes.figureLabel;
  const line = size * LINE_HEIGHT;
  const texts = valueTexts(props);
  const valueWidth = Math.max(...texts.map((text) => textWidth(theme, text, size, 'mono')));

  const rows = layoutRowLabels(theme, intervals.map((item) => item.label), width * 0.26);
  const stacked = width - FRAME_PADDING * 2 - rows.width - valueWidth - COLUMN_GAP * 2 < MIN_PLOT_WIDTH;
  const labelWidth = stacked ? Math.max(rows.width, valueWidth) : rows.width;
  const rowHeight = rows.rowHeight + (stacked ? line : 0);
  const left = FRAME_PADDING + labelWidth + COLUMN_GAP;
  const right = width - FRAME_PADDING - (stacked ? size : valueWidth + COLUMN_GAP);

  const values = plottedValues(props);
  const [low, high] = [Math.min(...values), Math.max(...values)];
  const tickCount = xTickTarget(theme, [low, high], right - left);
  const axis = domain ? fixedAxis(domain, tickCount) : niceAxis(low, high, tickCount);

  const header = wrapText(theme, headerText(props), stacked ? labelWidth : valueWidth, size);
  const reference = referenceValue === undefined ? '' : `H₀: ${formatVi(referenceValue)}`;
  const top = title ? TITLE_SPACE : FRAME_PADDING;
  const plotTop = top + Math.max(header.length, reference ? 1 : 0) * line + 6;
  const below = xAxisSpace(theme) + 6;
  const svgHeight = frameHeight(height, plotTop, below, Math.max(100, rowHeight * intervals.length));
  const rect: PlotRect = { left, right, top: plotTop, bottom: svgHeight - below };
  const toX = scaleX(axis, rect);
  const lane = (rect.bottom - rect.top) / intervals.length;
  const shown = progress > 0.6;

  // Nhãn H₀ không lấn sang cột bên cạnh khi đường tham chiếu nằm sát mép vùng vẽ.
  const half = textWidth(theme, reference, size) * 0.53;
  const referenceX = referenceValue === undefined ? 0 : toX(referenceValue);

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      <XAxis theme={theme} axis={axis} rect={rect} />
      <TextLines
        part="header"
        lines={header}
        x={stacked ? left - COLUMN_GAP : width - FRAME_PADDING}
        y={plotTop - 6 - (header.length * line) / 2}
        size={size}
        anchor="end"
        fill={colors.textSecondary}
        weight={600}
      />
      {referenceValue === undefined ? null : (
        <>
          <line
            data-part="reference"
            x1={referenceX}
            y1={rect.top - 4}
            x2={referenceX}
            y2={rect.bottom}
            stroke={colors.textSecondary}
            strokeWidth={stroke.axis}
            strokeDasharray={REFERENCE_DASH}
          />
          <TextLines
            part="reference-label"
            lines={[reference]}
            x={Math.min(Math.max(referenceX, left + half), right - half)}
            y={plotTop - 6 - line / 2}
            size={size}
            fill={colors.textSecondary}
            weight={700}
          />
        </>
      )}
      {intervals.map((item, index) => {
        const y = rect.top + lane * (index + 0.5);
        const color = categoryColor(theme, index, intervals.length);
        const middle = toX(item.estimate);
        const reveal = (value: number) => middle + (toX(value) - middle) * progress;
        const lines = rows.lines[index];
        const labelY = stacked ? y - line / 2 : y;
        return (
          <g key={index}>
            <TextLines part="category" lines={lines} x={left - COLUMN_GAP} y={labelY} size={size} anchor="end" fill={colors.textPrimary} weight={600} />
            {progress > 0 ? (
              <line data-part="interval" x1={reveal(item.lower)} y1={y} x2={reveal(item.upper)} y2={y} stroke={color} strokeWidth={stroke.primary * 1.2} />
            ) : null}
            {shown ? (
              <>
                {[item.lower, item.upper].map((value, side) => (
                  <line key={side} data-part="cap" x1={toX(value)} y1={y - 7} x2={toX(value)} y2={y + 7} stroke={color} strokeWidth={stroke.primary * 0.8} />
                ))}
                <TextLines
                  part="value"
                  lines={[texts[index]]}
                  x={stacked ? left - COLUMN_GAP : width - FRAME_PADDING}
                  y={stacked ? labelY + ((lines.length + 1) * line) / 2 : y}
                  size={size}
                  anchor="end"
                  fill={colors.textSecondary}
                  font={fonts.mono}
                />
              </>
            ) : null}
            <circle data-part="estimate" cx={middle} cy={y} r={Math.max(5, stroke.primary * 1.8)} fill={color} stroke={colors.background} strokeWidth={1.4} />
          </g>
        );
      })}
    </SvgFrame>
  );
});
