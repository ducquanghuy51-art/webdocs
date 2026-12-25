import { blendOver, withAlpha } from '@webdocs/scene-renderer/theme';
import { defineDomainVisualView } from '../../domain-visual-view.js';
import { inkOnFill } from '../../figure-colors.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  CategoryAxis,
  FRAME_PADDING,
  LINE_HEIGHT,
  TITLE_SPACE,
  TextLines,
  labelFloor,
  layoutCategories,
  layoutRowLabels,
  textWidth,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { contingencyTableProfile } from './catalog.js';
import { totals } from './totals.js';
import type { ContingencyTableData } from './types.js';

const TOTAL = 'Tổng';
const EXPECTED_NOTE = 'Số trong ngoặc: tần số kỳ vọng.';

/** Bảng tần số chéo (contingency) với tổng lề, nền nhiệt và tần số kỳ vọng tùy chọn. */
export const ContingencyTableView = defineDomainVisualView<ContingencyTableData>(
  contingencyTableProfile,
  ({ rowLabels, columnLabels, counts, expected, showMarginals = true, highlightCell, theme, progress, width = 560, height, title, className, description }) => {
    const { colors, stroke, fonts, radius } = theme;
    const size = theme.textSizes.figureLabel;
    const floor = labelFloor(theme);
    const sum = totals(counts);
    const extra = showMarginals ? 1 : 0;
    const maxCell = Math.max(1, ...counts.flat());

    const rows = layoutRowLabels(theme, showMarginals ? [...rowLabels, TOTAL] : rowLabels, width * 0.28);
    const padL = FRAME_PADDING + rows.width + 14;
    const right = width - FRAME_PADDING;
    const cellW = (right - padL) / (columnLabels.length + extra);
    const columns = layoutCategories(theme, showMarginals ? [...columnLabels, TOTAL] : columnLabels, cellW);

    // Cỡ số: vừa ô thì để lớn, không vừa thì về cỡ sàn, vẫn không vừa thì viết dọc.
    const texts = [...counts.flat(), ...(showMarginals ? [...sum.rows, ...sum.columns, sum.total] : [])].map((value) => formatVi(value));
    const expectedTexts = expected?.map((row) => row.map((value) => `(${formatVi(Number(value.toFixed(2)))})`));
    const widest = (items: readonly string[], fontSize: number) => Math.max(0, ...items.map((text) => textWidth(theme, text, fontSize, 'mono')));
    const numberSize = widest(texts, size * 1.2) <= cellW - 8 ? size * 1.2 : floor;
    const allTexts = [...texts, ...(expectedTexts?.flat() ?? [])];
    const upright = widest(allTexts, floor) > cellW - 4;
    const stacked = expected ? numberSize * LINE_HEIGHT + floor * LINE_HEIGHT : numberSize * LINE_HEIGHT;
    const longest = widest(allTexts, numberSize);
    const content = upright ? longest : stacked;
    const cellH = Math.max(36, rows.rowHeight + 8, content + 14);

    const headTop = title ? TITLE_SPACE - 4 : FRAME_PADDING;
    const tableTop = headTop + columns.space + 4;
    const bodyBottom = tableTop + rowLabels.length * cellH;
    const tableBottom = bodyBottom + extra * cellH;
    const noteHeight = expected ? size * LINE_HEIGHT + 8 : 0;
    const svgHeight = Math.max(height ?? 0, Math.ceil(tableBottom + noteHeight + FRAME_PADDING));
    const centers = Array.from({ length: columnLabels.length + extra }, (_, index) => padL + cellW * (index + 0.5));

    const number = (part: string, value: string, x: number, y: number, fill: string, fontSize: number, weight = 700) =>
      upright ? (
        <text
          data-part={part}
          transform={`translate(${x} ${y}) rotate(-90)`}
          textAnchor="middle"
          dominantBaseline="central"
          fill={fill}
          fontSize={fontSize}
          fontWeight={weight}
          fontFamily={fonts.mono}
        >
          {value}
        </text>
      ) : (
        <TextLines part={part} lines={[value]} x={x} y={y} size={fontSize} fill={fill} weight={weight} font={fonts.mono} />
      );
    const rowName = (index: number, fill: string) => (
      <TextLines part="row" lines={rows.lines[index]} x={padL - 12} y={tableTop + cellH * (index + 0.5)} size={rows.size} anchor="end" fill={fill} weight={700} />
    );
    const rule = (y: number, width_: number) => (
      <line data-part="rule" x1={FRAME_PADDING} y1={y} x2={right} y2={y} stroke={colors.axis} strokeWidth={width_} />
    );

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        {rule(headTop, stroke.axis * 1.3)}
        {rule(tableTop, stroke.axis * 0.8)}
        {showMarginals ? rule(bodyBottom, stroke.grid) : null}
        {rule(tableBottom, stroke.axis * 1.3)}
        <CategoryAxis theme={theme} labels={columns} centers={centers} top={headTop - 4} fill={colors.textPrimary} weight={700} part="column" />

        {rowLabels.map((_, r) => (
          <g key={r}>
            {rowName(r, colors.textPrimary)}
            {columnLabels.map((_, c) => {
              const shown = Math.max(0, Math.min(1, progress * (1.5 + (rowLabels.length + columnLabels.length) * 0.05) - (r + c) * 0.05));
              if (shown === 0) return null;
              const alpha = Number((0.04 + 0.22 * (counts[r][c] / maxCell)).toFixed(3));
              const ink = inkOnFill(theme, blendOver(withAlpha(colors.accent, alpha), colors.background) as typeof colors.accent);
              const x = padL + c * cellW;
              const y = tableTop + r * cellH;
              const cx = x + cellW / 2;
              const marked = highlightCell?.[0] === r && highlightCell[1] === c;
              const both = expected !== undefined;
              const offset = both ? (upright ? Math.min(cellW / 4, floor * 0.7) : (floor * LINE_HEIGHT) / 2) : 0;
              return (
                <g key={c} opacity={shown}>
                  <rect data-part="cell" x={x + 2} y={y + 2} width={cellW - 4} height={cellH - 4} rx={radius.sm} fill={colors.accent} fillOpacity={alpha} />
                  {marked ? (
                    <rect data-part="highlight" x={x + 2} y={y + 2} width={cellW - 4} height={cellH - 4} rx={radius.sm} fill="none" stroke={colors.highlight} strokeWidth={stroke.emphasis} />
                  ) : null}
                  {upright ? (
                    <>
                      {number('count', formatVi(counts[r][c]), cx - offset, y + cellH / 2, ink, numberSize)}
                      {expectedTexts ? number('expected', expectedTexts[r][c], cx + offset, y + cellH / 2, ink, floor, 400) : null}
                    </>
                  ) : (
                    <>
                      {number('count', formatVi(counts[r][c]), cx, y + cellH / 2 - offset, ink, numberSize)}
                      {expectedTexts ? number('expected', expectedTexts[r][c], cx, y + cellH / 2 + (numberSize * LINE_HEIGHT) / 2, ink, floor, 400) : null}
                    </>
                  )}
                </g>
              );
            })}
            {showMarginals && progress > 0 ? number('row-total', formatVi(sum.rows[r]), centers[columnLabels.length], tableTop + cellH * (r + 0.5), colors.textPrimary, numberSize) : null}
          </g>
        ))}
        {showMarginals ? (
          <g>
            {rowName(rowLabels.length, colors.textSecondary)}
            {progress > 0
              ? sum.columns.map((value, c) => <g key={c}>{number('column-total', formatVi(value), centers[c], bodyBottom + cellH / 2, colors.textPrimary, numberSize)}</g>)
              : null}
            {progress > 0 ? number('total', formatVi(sum.total), centers[columnLabels.length], bodyBottom + cellH / 2, colors.textPrimary, numberSize, 800) : null}
          </g>
        ) : null}
        {expected && progress > 0 ? (
          <TextLines part="note" lines={[EXPECTED_NOTE]} x={FRAME_PADDING} y={tableBottom + 8 + (size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textSecondary} />
        ) : null}
      </SvgFrame>
    );
  },
);
