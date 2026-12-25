import { defineDomainVisualView } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  Legend,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  layoutLegend,
  textWidth,
  wrapText,
  type LegendItem,
} from '../shared/plot.js';
import { pieDonutChartProfile } from './catalog.js';
import { percentText } from './describe.js';
import { DEFAULT_INNER_RATIO } from './limits.js';
import { percentages } from './percentages.js';
import type { PieDonutChartData } from './types.js';

const TURN = Math.PI * 2;
const START = -Math.PI / 2;

/**
 * Biểu đồ tròn / vành khuyên (Donut) minh họa cơ cấu tỷ trọng phần trăm.
 * Mỗi lát và dòng chú giải của nó mang cùng một số thứ tự, nên đọc được khi in đen trắng.
 */
export const PieDonutChartView = defineDomainVisualView<PieDonutChartData>(
  pieDonutChartProfile,
  ({ slices, innerRadiusRatio = DEFAULT_INNER_RATIO, centerLabel, theme, progress, width = 520, height = 340, title, className, description }) => {
    const { colors, stroke, fonts } = theme;
    const size = theme.textSizes.figureLabel;
    const badge = size * 0.78;
    const total = slices.reduce((sum, slice) => sum + slice.value, 0);
    const shares = percentages(slices.map((slice) => slice.value));
    const top = title ? TITLE_SPACE : FRAME_PADDING;

    // Lỗ đủ rộng thì chữ giữa nằm trong lỗ, không thì làm đầu đề của chú giải.
    const stacked = width < 420;
    const reach = badge * 2 + 8;
    const rOut = Math.max(50, Math.min(stacked ? width / 2 - reach - 8 : width * 0.24, (height - top - FRAME_PADDING) / 2 - (stacked ? 40 : reach)));
    const rIn = rOut * innerRadiusRatio;
    const centerLines = centerLabel ? wrapText(theme, centerLabel, rIn * 1.6, size) : [];
    const centerFits =
      centerLines.length > 0 &&
      centerLines.length * size * LINE_HEIGHT <= rIn * 1.4 &&
      centerLines.every((line) => textWidth(theme, line, size) <= rIn * 1.7);

    const cx = stacked ? width / 2 : FRAME_PADDING + reach + rOut;
    const legendX = stacked ? FRAME_PADDING : cx + rOut + reach + 8;
    const legendWidth = width - legendX - FRAME_PADDING;
    const legend = layoutLegend(theme, slices.map((slice, i) => `${slice.label}: ${percentText(shares[i])}`), legendWidth);
    // Chú giải bên cạnh xếp mỗi mục một hàng.
    let row = 0;
    const places = legend.places.map((place) => {
      const rowHeight = place.lines.length * size * LINE_HEIGHT + 8;
      const placed = { x: 0, y: row + rowHeight / 2, lines: place.lines };
      row += rowHeight;
      return placed;
    });
    const heading = centerLabel && !centerFits ? wrapText(theme, centerLabel, legendWidth, size) : [];
    const headingHeight = heading.length ? heading.length * size * LINE_HEIGHT + 8 : 0;
    const legendHeight = headingHeight + row;

    const pieSpace = (rOut + reach) * 2;
    const svgHeight = Math.max(height, Math.ceil(top + (stacked ? pieSpace + legendHeight : Math.max(pieSpace, legendHeight)) + FRAME_PADDING));
    const cy = stacked ? top + rOut + reach : top + (svgHeight - top - FRAME_PADDING) / 2;
    const legendY = stacked ? cy + rOut + reach : cy - legendHeight / 2;

    const point = (angle: number, radius: number) => `${(cx + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`;
    let cursor = 0;
    const parts = slices.map((slice, index) => {
      const from = cursor;
      cursor += slice.value / total;
      return { index, value: slice.value, mid: START + ((from + cursor) / 2) * TURN, from: START + from * TURN, sweep: (slice.value / total) * TURN };
    });
    const arcs = parts.filter((part) => part.value > 0);

    /** Cung chia đôi để lát chiếm cả vòng vẫn vẽ được. */
    const path = (from: number, sweep: number) => {
      const half = from + sweep / 2;
      const to = from + sweep;
      const outer = `A ${rOut} ${rOut} 0 0 1 ${point(half, rOut)} A ${rOut} ${rOut} 0 0 1 ${point(to, rOut)}`;
      if (rIn === 0) return `M ${cx} ${cy} L ${point(from, rOut)} ${outer} Z`;
      const inner = `A ${rIn} ${rIn} 0 0 0 ${point(half, rIn)} A ${rIn} ${rIn} 0 0 0 ${point(from, rIn)}`;
      const open = sweep >= TURN - 1e-9;
      return `M ${point(from, rOut)} ${outer} ${open ? 'M' : 'L'} ${point(to, rIn)} ${inner} Z`;
    };

    // Số thứ tự nằm trong lát nếu đủ chỗ, không thì ra ngoài và được dãn đều để không đè nhau.
    const middle = rIn > 0 ? (rOut + rIn) / 2 : rOut * 0.64;
    const thick = rIn > 0 ? rOut - rIn : rOut * 0.7;
    const inside = (sweep: number) => thick >= badge * 2 + 2 && 2 * middle * Math.sin(Math.min(sweep, Math.PI) / 2) >= badge * 2 + 4;
    const outside = rOut + badge + 7;
    const step = 2 * Math.asin(Math.min(1, (badge + 1.5) / outside));
    const outer = arcs.filter((part) => !inside(part.sweep)).map((part) => ({ ...part, angle: part.mid }));
    for (let pass = 0; pass < 40; pass += 1) {
      for (let i = 0; i < outer.length; i += 1) {
        const next = outer[(i + 1) % outer.length];
        if (next === outer[i]) break;
        const gap = next.angle + (i === outer.length - 1 ? TURN : 0) - outer[i].angle;
        if (gap < step) {
          outer[i].angle -= (step - gap) / 2;
          next.angle += (step - gap) / 2;
        }
      }
    }
    const badges = arcs.map((part) => {
      const moved = outer.find((item) => item.index === part.index);
      const angle = moved ? moved.angle : part.mid;
      const radius = moved ? outside : middle;
      return { ...part, x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius, leader: moved ? angle : undefined };
    });

    const numbered = (index: number, x: number, y: number) => (
      <g>
        <circle data-part="badge" cx={x} cy={y} r={badge} fill={colors.background} stroke={colors.series[index]} strokeWidth={stroke.axis * 1.4} />
        <TextLines part="badge" lines={[String(index + 1)]} x={x} y={y} size={size} fill={colors.textPrimary} weight={700} font={fonts.mono} />
      </g>
    );
    const items: LegendItem[] = slices.map((slice, index) => ({
      label: slice.label,
      sample: (x, y) => numbered(index, x + SAMPLE_WIDTH / 2, y),
    }));

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        {progress > 0
          ? arcs.map((part) => (
              <path
                key={part.index}
                data-part="slice"
                data-sweep={((part.sweep * progress * 180) / Math.PI).toFixed(3)}
                d={path(part.from, part.sweep * progress)}
                fill={colors.series[part.index]}
                stroke={colors.background}
                strokeWidth={stroke.axis}
                strokeLinejoin="round"
              />
            ))
          : null}
        {badges.map((part) => (
          <g key={part.index}>
            {part.leader === undefined ? null : (
              <path
                d={`M ${point(part.mid, rOut)} L ${point(part.leader, outside - badge)}`}
                fill="none"
                stroke={colors.textSecondary}
                strokeWidth={stroke.grid}
              />
            )}
            {numbered(part.index, part.x, part.y)}
          </g>
        ))}
        {centerFits ? <TextLines part="center-label" lines={centerLines} x={cx} y={cy} size={size} fill={colors.textPrimary} weight={800} /> : null}
        {heading.length > 0 ? (
          <TextLines part="center-label" lines={heading} x={legendX} y={legendY + (heading.length * size * LINE_HEIGHT) / 2} size={size} anchor="start" fill={colors.textPrimary} weight={800} />
        ) : null}
        <Legend theme={theme} items={items} layout={{ size, places, height: row }} x={legendX} y={legendY + headingHeight} />
      </SvgFrame>
    );
  },
);
