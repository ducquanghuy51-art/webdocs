import { defineDomainVisualView } from '../../domain-visual-view.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  TITLE_SPACE,
  TextLines,
  labelFloor,
  textWidth,
  wrapText,
} from '../shared/plot.js';
import { summaryStatsPanelProfile } from './catalog.js';
import { statText } from './describe.js';
import { DIVISOR_NOTE, hasSpread } from './measures.js';
import type { SummaryStatsPanelData } from './types.js';

const GAP = 12;
const INSET = 14;
const isTex = (label: string) => /[\\^_{}]/.test(label);

/** Bảng chỉ số thống kê mô tả (n, trung bình, độ lệch chuẩn, ...) dạng lưới thẻ. */
export const SummaryStatsPanelView = defineDomainVisualView<SummaryStatsPanelData>(
  summaryStatsPanelProfile,
  (props) => {
    const { stats, columns = 3, subtitle, divisor, theme, progress, width = 560, height, title, className, description, latexMode = 'none' } = props;
    const { colors, fonts, radius, stroke } = theme;
    const size = theme.textSizes.figureLabel;
    const floor = labelFloor(theme);
    const room = width - FRAME_PADDING * 2;

    // Bớt cột khi thẻ quá hẹp cho con số dài nhất.
    const numbers = stats.map((item) => formatScientificText(statText(item.value)));
    let cols = Math.min(columns, stats.length);
    const cellWidth = () => (room - GAP * (cols - 1)) / cols;
    const widestNumber = Math.max(
      ...stats.map((item, index) => (typeof item.value === 'number' ? textWidth(theme, numbers[index], size * 1.3, 'mono') : 0)),
    );
    while (cols > 1 && widestNumber > cellWidth() - INSET * 2) cols -= 1;
    const cellW = cellWidth();
    const textRoom = cellW - INSET * 2;

    const cards = stats.map((item, index) => {
      const labelLines = isTex(item.label) ? [item.label] : wrapText(theme, item.label, textRoom, size);
      const mono = typeof item.value === 'number';
      const font = mono ? 'mono' : 'body';
      const value = numbers[index];
      // Số co cho vừa một dòng; lời chữ giữ cỡ đọc được và xuống dòng.
      const big = size * (mono ? 1.75 : 1.2);
      const fitted = mono ? Math.max(floor, Math.min(big, (big * textRoom) / textWidth(theme, value, big, font))) : big;
      const valueLines = textWidth(theme, value, fitted, font) <= textRoom + 0.5 ? [value] : wrapText(theme, value, textRoom, fitted);
      const unit = item.unit ?? '';
      const inline = unit !== '' && valueLines.length === 1 && textWidth(theme, value, fitted, font) + 5 + textWidth(theme, unit, size) <= textRoom;
      const unitLines = unit && !inline ? wrapText(theme, unit, textRoom, size) : [];
      const height = INSET + labelLines.length * size * LINE_HEIGHT + 4 + valueLines.length * fitted * LINE_HEIGHT + unitLines.length * size * LINE_HEIGHT + INSET - 4;
      return { labelLines, valueLines, fitted, mono, inline, unit, unitLines, height };
    });
    const rows = Array.from({ length: Math.ceil(cards.length / cols) }, (_, row) =>
      Math.max(...cards.slice(row * cols, (row + 1) * cols).map((card) => card.height)),
    );

    const headTop = title ? TITLE_SPACE - 8 : FRAME_PADDING;
    const subtitleLines = subtitle ? wrapText(theme, subtitle, room, size) : [];
    const gridTop = headTop + subtitleLines.length * size * LINE_HEIGHT + (subtitle ? 8 : title ? 8 : 0);
    // Ghi chú in nghiêng ở một số theme rộng hơn ước lượng; chừa thêm lề trên màn hẹp.
    const noteRoom = width <= 480 ? room * 0.9 : room;
    const noteLines = hasSpread(props) && divisor ? wrapText(theme, DIVISOR_NOTE[divisor], noteRoom, size) : [];
    const gridHeight = rows.reduce((sum, rowHeight) => sum + rowHeight + GAP, -GAP);
    const contentHeight = gridTop + gridHeight + (noteLines.length ? noteLines.length * size * LINE_HEIGHT + 8 : 0) + FRAME_PADDING;
    const svgHeight = Math.max(height ?? 0, Math.ceil(contentHeight));

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        {subtitleLines.length > 0 ? (
          <TextLines part="note" lines={subtitleLines} x={FRAME_PADDING} y={headTop + (subtitleLines.length * size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textSecondary} />
        ) : null}
        {cards.map((card, index) => {
          const shown = Math.max(0, Math.min(1, progress * (stats.length + 1) - index));
          if (shown === 0) return null;
          const row = Math.floor(index / cols);
          const x = FRAME_PADDING + (index % cols) * (cellW + GAP);
          const y = gridTop + rows.slice(0, row).reduce((sum, rowHeight) => sum + rowHeight + GAP, 0);
          const labelHeight = card.labelLines.length * size * LINE_HEIGHT;
          const valueY = y + INSET - 2 + labelHeight + 4 + (card.valueLines.length * card.fitted * LINE_HEIGHT) / 2;
          const textX = x + INSET;
          const valueWidth = textWidth(theme, card.valueLines[0], card.fitted, card.mono ? 'mono' : 'body');
          return (
            <g key={index} opacity={shown}>
              <rect data-part="card" x={x} y={y} width={cellW} height={rows[row]} rx={radius.md} fill={colors.surface} stroke={colors.grid} strokeWidth={stroke.grid} />
              <rect x={x} y={y + INSET} width={3.5} height={rows[row] - INSET * 2} rx={2} fill={colors.accent} />
              {isTex(stats[index].label) ? (
                <g data-part="label">
                  <SvgMathLabel x={textX} y={y + INSET - 2 + labelHeight / 2} text={stats[index].label} textAnchor="start" dominantBaseline="middle" fill={colors.textSecondary} fontSize={size} fontWeight={600} latexMode={latexMode} />
                </g>
              ) : (
                <TextLines part="label" lines={card.labelLines} x={textX} y={y + INSET - 2 + labelHeight / 2} size={size} anchor="start" fill={colors.textSecondary} />
              )}
              <TextLines part="value" lines={card.valueLines} x={textX} y={valueY} size={card.fitted} anchor="start" fill={colors.textPrimary} weight={700} font={card.mono ? fonts.mono : undefined} />
              {card.inline ? (
                <TextLines part="value" lines={[card.unit]} x={textX + valueWidth + 5} y={valueY + (card.fitted - size) * 0.3} size={size} anchor="start" fill={colors.textSecondary} />
              ) : null}
              {card.unitLines.length > 0 ? (
                <TextLines part="value" lines={card.unitLines} x={textX} y={valueY + (card.valueLines.length * card.fitted * LINE_HEIGHT) / 2 + (card.unitLines.length * size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textSecondary} />
              ) : null}
            </g>
          );
        })}
        {noteLines.length > 0 ? (
          <TextLines part="note" lines={noteLines} x={FRAME_PADDING} y={gridTop + gridHeight + 8 + (noteLines.length * size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textSecondary} />
        ) : null}
      </SvgFrame>
    );
  },
);
