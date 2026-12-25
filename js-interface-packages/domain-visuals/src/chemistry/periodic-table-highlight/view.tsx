import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import { ELEMENT_SYMBOLS, elementPosition } from '../shared/elements.js';
import { periodicTableHighlightProfile } from './catalog.js';
import { positionText } from './describe.js';
import type { PeriodicTableHighlightData } from './types.js';

/** Hàng 8 và 9 là hai họ f; cột của chúng bắt đầu dưới nhóm 3. */
function cellOf(atomicNumber: number, showFSeries: boolean): { row: number; column: number } | undefined {
  const { group, period, inFSeries } = elementPosition(atomicNumber);
  const order = atomicNumber - (period === 6 ? 57 : 89);
  if (!inFSeries) return { row: period - 1, column: group - 1 };
  if (showFSeries) return { row: period + 1, column: 2 + order };
  return order === 0 ? { row: period - 1, column: 2 } : undefined;
}

/** Bảng 18 nhóm × 7 chu kỳ. Hai hàng họ f chỉ hiện khi có nguyên tố thuộc họ đó được đánh dấu. */
function DrawPeriodicTableHighlight({ highlighted, theme, progress, width, height, title, className, description }: PeriodicTableHighlightData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const smallest = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;
  const marked = new Map(highlighted.map((item) => [item.atomicNumber, item]));
  const showFSeries = highlighted.some(({ atomicNumber }) => elementPosition(atomicNumber).inFSeries);

  const left = 32 * unit;
  const top = (title ? 40 : 10) + smallest * 1.6;
  const w = width ?? 640 * unit;
  const rows = showFSeries ? 9.35 : 7;
  const footer = showFSeries ? 12 * unit : 14 * unit + smallest * 1.4;
  const h = height ?? top + rows * 36 * unit + footer;
  const cellWidth = (w - left - 16 * unit) / 18;
  const cellHeight = (h - top - footer) / rows;
  const cellX = (column: number) => left + column * cellWidth;
  const cellY = (row: number) => top + (row + (row > 6 ? 0.35 : 0)) * cellHeight;

  // Hai ký tự rộng nhất ("Mg") phải lọt trong ô.
  const symbolSize = Math.max(smallest, Math.min(textSizes.figureLabel, cellWidth * 0.46, cellHeight * 0.6));
  const showNumber = cellHeight >= smallest + symbolSize * 1.25;

  const legend = highlighted.filter((item) => item.label);
  const single = highlighted.length === 1 ? highlighted[0] : undefined;
  const legendX = cellX(2) + cellWidth * 0.5;
  const legendTop = cellY(0) + 2;
  const legendHeight = cellHeight * 3 - 8;
  const legendLines = single
    ? [`Số hiệu nguyên tử Z = ${single.atomicNumber}`, positionText(single).replace(/^./, (first) => first.toUpperCase()), ...(single.label ? [single.label] : [])]
    : legend.length > 0
      ? legend.map(({ symbol, label }) => `${symbol}: ${label}`)
      : [`${highlighted.length} nguyên tố được đánh dấu`];
  const legendSize = Math.max(smallest, Math.min(textSizes.figureLabel, legendHeight / Math.max(3, legendLines.length) / 1.3));
  const legendStep = Math.min(legendSize * 1.5, legendHeight / legendLines.length);
  const tile = cellHeight * 2.1;

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      {Array.from({ length: 18 }, (_, column) => (
        <text key={column} data-part="group-number" x={cellX(column) + cellWidth / 2} y={top - smallest * 0.5} textAnchor="middle" fill={colors.textSecondary} fontSize={smallest}>
          {column + 1}
        </text>
      ))}
      {Array.from({ length: 7 }, (_, row) => (
        <text key={row} data-part="period-number" x={left - 8 * unit} y={cellY(row) + cellHeight / 2} textAnchor="end" dominantBaseline="central" fill={colors.textSecondary} fontSize={smallest}>
          {row + 1}
        </text>
      ))}

      {ELEMENT_SYMBOLS.map((symbol, index) => {
        const atomicNumber = index + 1;
        const cell = cellOf(atomicNumber, showFSeries);
        if (!cell) return null;
        const item = marked.get(atomicNumber);
        const x = cellX(cell.column);
        const y = cellY(cell.row);
        const startsFSeries = !showFSeries && (atomicNumber === 57 || atomicNumber === 89);
        return (
          <g key={symbol} opacity={item ? 0.35 + 0.65 * progress : undefined}>
            <rect
              data-part={item ? 'highlighted-cell' : 'cell'}
              x={x + 1}
              y={y + 1}
              width={cellWidth - 2}
              height={cellHeight - 2}
              rx={theme.radius.sm / 2}
              fill={item ? colors.accent : colors.surface}
              stroke={item ? colors.accent : colors.border}
              strokeWidth={stroke.grid}
            />
            {item && showNumber ? (
              <text x={x + 4 * unit} y={y + smallest * 1.1} fill={colors.textOnAccent} fontSize={smallest}>
                {atomicNumber}
              </text>
            ) : null}
            <text
              x={x + cellWidth / 2}
              y={item && showNumber ? y + cellHeight - symbolSize * 0.78 : y + cellHeight / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fill={item ? colors.textOnAccent : colors.textSecondary}
              fontSize={symbolSize}
              fontWeight={item ? 700 : 400}
            >
              {startsFSeries ? `${symbol}*` : symbol}
            </text>
          </g>
        );
      })}

      <g data-part="legend">
        {single ? (
          <g>
            <rect x={legendX} y={legendTop + (legendHeight - tile) / 2} width={tile} height={tile} rx={theme.radius.sm} fill="none" stroke={colors.accent} strokeWidth={stroke.axis} />
            <text x={legendX + tile / 2} y={legendTop + legendHeight / 2} textAnchor="middle" dominantBaseline="central" fill={colors.accent} fontSize={tile * 0.5} fontWeight={600}>
              {single.symbol}
            </text>
          </g>
        ) : null}
        {legendLines.map((line, index) => (
          <text
            key={line}
            x={legendX + (single ? tile + 14 * unit : 0)}
            y={legendTop + legendHeight / 2 + (index - (legendLines.length - 1) / 2) * legendStep}
            dominantBaseline="central"
            fill={index === 0 && single ? colors.textPrimary : single ? colors.textSecondary : colors.textPrimary}
            fontSize={legendSize}
          >
            {line}
          </text>
        ))}
      </g>

      {showFSeries ? (
        <g data-part="f-series-note">
          {['57–71', '89–103'].map((range, index) => (
            <g key={range}>
              <text x={cellX(2) + cellWidth / 2} y={cellY(5 + index) + cellHeight / 2} textAnchor="middle" dominantBaseline="central" fill={colors.textSecondary} fontSize={symbolSize}>
                {'*'.repeat(index + 1)}
              </text>
              <text x={cellX(2) - 8 * unit} y={cellY(7 + index) + cellHeight / 2} textAnchor="end" dominantBaseline="central" fill={colors.textSecondary} fontSize={smallest}>
                {`${'*'.repeat(index + 1)} ${range}`}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <text data-part="f-series-note" x={left} y={h - smallest * 0.9} fill={colors.textSecondary} fontSize={smallest}>
          * Khối f xếp riêng: họ lanthanide (Z = 57–71), họ actinide (Z = 89–103)
        </text>
      )}
    </SvgFrame>
  );
}

export const PeriodicTableHighlightView = defineDomainVisualView(periodicTableHighlightProfile, DrawPeriodicTableHighlight);
