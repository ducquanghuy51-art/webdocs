import { contrastRatio } from '@webdocs/scene-renderer';
import { MIN_TEXT_CONTRAST, blendOver, withAlpha } from '@webdocs/scene-renderer/theme';
import type { HexColor, ResolvedTheme } from '@webdocs/scene-renderer/theme';
import { defineDomainVisualView } from '../../domain-visual-view.js';
import { inkOnFill } from '../../figure-colors.js';
import { SvgFrame, useSvgId } from '../../svg-frame.js';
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
  wrapText,
} from '../shared/plot.js';
import { heatmapMatrixProfile } from './catalog.js';
import { cellText } from './describe.js';
import { ALPHAS, heatScale } from './scale.js';
import type { HeatmapMatrixData } from './types.js';

const BAR_WIDTH = 14;
const NEGATIVE_NOTE = 'Ô viền đứt: giá trị âm.';

const inkOver = (theme: ResolvedTheme, hue: HexColor, alpha: number) => {
  const fill = blendOver(withAlpha(hue, alpha), theme.colors.background) as HexColor;
  const ink = inkOnFill(theme, fill);
  return { ink, readable: contrastRatio(ink, fill) >= MIN_TEXT_CONTRAST };
};

/**
 * Độ đậm 0..1 thành độ mờ, chỉ dùng những mức mà chữ trên mọi màu của thang đều đủ tương phản.
 * Giá trị lớn hơn không bao giờ nhạt hơn.
 */
function alphaScale(theme: ResolvedTheme, hues: readonly HexColor[]): (strength: number) => number {
  const usable = ALPHAS.filter((alpha) => hues.every((hue) => inkOver(theme, hue, alpha).readable));
  return (strength) => usable[Math.round(Math.max(0, Math.min(1, strength)) * (usable.length - 1))];
}

/** Bản đồ nhiệt ma trận 2D biểu diễn cường độ giá trị theo màu sắc và số liệu trong ô. */
export const HeatmapMatrixView = defineDomainVisualView<HeatmapMatrixData>(heatmapMatrixProfile, (props) => {
  const { rowLabels, columnLabels, values, theme, progress, width = 560, height = 360, title, className, idPrefix, description } = props;
  const { colors, stroke, fonts, radius } = theme;
  const size = theme.textSizes.figureLabel;
  const floor = labelFloor(theme);
  const gradientId = useSvgId('heat', idPrefix);
  const scale = heatScale(props);
  const hueOf = (value: number) => (scale.diverging && value < 0 ? colors.series[1] : colors.accent);

  const alphaOf = alphaScale(theme, scale.diverging ? [colors.accent, colors.series[1]] : [colors.accent]);
  const ticks = [scale.hi, ...(scale.diverging ? [0] : []), ...(scale.hi > scale.lo ? [scale.lo] : [])];
  const tickWidth = Math.max(...ticks.map((tick) => textWidth(theme, cellText(tick), size, 'mono')));
  const rows = layoutRowLabels(theme, rowLabels, width * 0.24);
  const left = FRAME_PADDING + rows.width + 10;
  const barX = width - FRAME_PADDING - tickWidth - 6 - BAR_WIDTH;
  const right = barX - 14;
  const cellW = (right - left) / columnLabels.length;
  const columns = layoutCategories(theme, columnLabels, cellW);

  const texts = values.map((row) => row.map(cellText));
  const widest = (fontSize: number) => Math.max(...texts.flat().map((text) => textWidth(theme, text, fontSize, 'mono')));
  const valueSize = widest(size) <= cellW - 8 ? size : floor;
  const upright = widest(valueSize) > cellW - 6;

  const headTop = title ? TITLE_SPACE - 4 : FRAME_PADDING / 2;
  const top = headTop + columns.space + 4;
  const noteLines = scale.diverging ? wrapText(theme, NEGATIVE_NOTE, width - FRAME_PADDING * 2, size) : [];
  const below = FRAME_PADDING + (noteLines.length ? noteLines.length * size * LINE_HEIGHT + 8 : 0);
  const minCell = Math.max(rows.rowHeight, upright ? widest(valueSize) + 10 : valueSize * 1.6);
  const cellH = Math.max(minCell, (height - top - below) / rowLabels.length);
  const bottom = top + cellH * rowLabels.length;
  const svgHeight = Math.ceil(bottom + below);

  const tickY = (tick: number) => (scale.hi > scale.lo ? bottom - 2 - ((tick - scale.lo) / (scale.hi - scale.lo)) * (bottom - top - 4) : (top + bottom) / 2);
  const zero = scale.diverging ? -scale.lo / (scale.hi - scale.lo) : 0;
  // Thanh thang màu lấy đúng độ mờ của ô, mỗi phía vài mốc.
  const steps = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
  const stops = (scale.diverging
    ? [...[...steps].reverse().map((k) => scale.lo * k), ...steps.map((k) => scale.hi * k)]
    : steps.map((k) => scale.lo + (scale.hi - scale.lo) * k)
  ).map((value, index) => [
    scale.diverging ? (value - scale.lo) / (scale.hi - scale.lo) : steps[index],
    scale.diverging && index < steps.length ? colors.series[1] : colors.accent,
    alphaOf(scale.diverging ? scale.strength(value) : steps[index]),
  ] as const);
  // Vạch số sát nhau quá thì bỏ vạch giữa, giữ hai đầu thang.
  const shownTicks = ticks.filter((tick) => tick !== 0 || (Math.abs(tickY(0) - tickY(scale.hi)) > size * 1.3 && Math.abs(tickY(0) - tickY(scale.lo)) > size * 1.3));

  return (
    <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
          {stops.map(([offset, color, opacity], index) => (
            <stop key={index} offset={offset} stopColor={color} stopOpacity={opacity} />
          ))}
        </linearGradient>
      </defs>
      <CategoryAxis
        theme={theme}
        labels={columns}
        centers={columnLabels.map((_, c) => left + cellW * (c + 0.5))}
        top={headTop - 4}
        fill={colors.textSecondary}
        weight={700}
        part="column"
      />
      {rowLabels.map((_, r) => (
        <TextLines key={r} part="row" lines={rows.lines[r]} x={left - 10} y={top + cellH * (r + 0.5)} size={rows.size} anchor="end" fill={colors.textSecondary} weight={700} />
      ))}
      {values.map((row, r) =>
        row.map((value, c) => {
          const shown = Math.max(0, Math.min(1, progress * 2 - (r + c) / (rowLabels.length + columnLabels.length)));
          if (shown === 0) return null;
          const hue = hueOf(value);
          const alpha = alphaOf(scale.strength(value));
          const { ink } = inkOver(theme, hue, alpha);
          const x = left + cellW * c;
          const y = top + cellH * r;
          const cx = x + cellW / 2;
          const cy = y + cellH / 2;
          const gap = Math.min(2, cellW * 0.06);
          return (
            <g key={`${r}-${c}`} opacity={shown}>
              <rect data-part="cell" x={x + gap} y={y + gap} width={cellW - gap * 2} height={cellH - gap * 2} rx={radius.sm} fill={hue} fillOpacity={alpha} />
              {scale.diverging && value < 0 ? (
                <rect data-part="negative" x={x + gap + 2} y={y + gap + 2} width={cellW - gap * 2 - 4} height={cellH - gap * 2 - 4} rx={radius.sm} fill="none" stroke={ink} strokeWidth={stroke.grid} strokeDasharray="4 3" />
              ) : null}
              {upright ? (
                <text data-part="value" transform={`translate(${cx} ${cy}) rotate(-90)`} textAnchor="middle" dominantBaseline="central" fill={ink} fontSize={valueSize} fontWeight={700} fontFamily={fonts.mono}>
                  {texts[r][c]}
                </text>
              ) : (
                <TextLines part="value" lines={[texts[r][c]]} x={cx} y={cy} size={valueSize} fill={ink} weight={700} font={fonts.mono} />
              )}
            </g>
          );
        }),
      )}
      <rect data-part="scale" x={barX} y={top + 2} width={BAR_WIDTH} height={bottom - top - 4} rx={radius.sm} fill={`url(#${gradientId})`} stroke={colors.grid} strokeWidth={stroke.grid} />
      {shownTicks.map((tick) => (
        <TextLines
          key={tick}
          part="scale-tick"
          lines={[cellText(tick)]}
          x={barX + BAR_WIDTH + 6}
          y={Math.max(top + size / 2, Math.min(bottom - size / 2, tickY(tick)))}
          size={size}
          anchor="start"
          fill={colors.textSecondary}
          font={fonts.mono}
        />
      ))}
      {noteLines.length > 0 ? (
        <TextLines part="note" lines={noteLines} x={FRAME_PADDING} y={bottom + 8 + (noteLines.length * size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textSecondary} />
      ) : null}
    </SvgFrame>
  );
});
