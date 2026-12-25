import { defineDomainVisualView } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import { SvgFrame } from '../../svg-frame.js';
import {
  FRAME_PADDING,
  LINE_HEIGHT,
  Legend,
  Marker,
  SAMPLE_WIDTH,
  TITLE_SPACE,
  TextLines,
  layoutLegend,
  textWidth,
  wrapText,
  type LegendItem,
} from '../shared/plot.js';
import { formatVi } from '../shared/vi-number.js';
import { radarChartProfile } from './catalog.js';
import { scaleTop } from './limits.js';
import type { RadarChartData } from './types.js';

const RINGS = [0.25, 0.5, 0.75, 1];
const LABEL_GAP = 8;

/** Biểu đồ mạng nhện đa trục so sánh nhiều chiều dữ liệu định lượng. */
export const RadarChartView = defineDomainVisualView<RadarChartData>(
  radarChartProfile,
  ({ axes, series, maxValue: written, theme, progress, width = 500, height = 380, title, className, description }) => {
    const { colors, stroke, fonts } = theme;
    const size = theme.textSizes.figureLabel;
    const maxValue = scaleTop({ axes, series, maxValue: written });
    const angle = (index: number) => -Math.PI / 2 + (index / axes.length) * Math.PI * 2;

    const legendItems = series.length > 1 ? series : [];
    const legend = layoutLegend(theme, legendItems.map((item) => item.label), width - FRAME_PADDING * 2);
    const top = title ? TITLE_SPACE : FRAME_PADDING;
    const below = (legend.height > 0 ? legend.height + 8 : 0) + FRAME_PADDING / 2;

    const names = axes.map((axis, index) => {
      const lines = wrapText(theme, axis, width * 0.24, size);
      const cos = Math.cos(angle(index));
      return {
        lines,
        width: Math.max(...lines.map((line) => textWidth(theme, line, size))) * 1.05,
        height: lines.length * size * LINE_HEIGHT,
        side: cos > 0.25 ? 1 : cos < -0.25 ? -1 : 0,
      };
    });
    /** Mép trên, mép dưới của hình so với tâm, và hình có vừa bề ngang hay không. */
    const extent = (r: number) => {
      let up = r;
      let down = 0;
      let fits = true;
      names.forEach((name, index) => {
        const x = Math.cos(angle(index)) * (r + LABEL_GAP);
        const sin = Math.sin(angle(index));
        const y = sin * (r + LABEL_GAP) + (sin * name.height) / 2;
        up = Math.max(up, name.height / 2 - y);
        down = Math.max(down, y + name.height / 2);
        const from = name.side === 1 ? x : name.side === -1 ? x - name.width : x - name.width / 2;
        if (from < FRAME_PADDING / 2 - width / 2 || from + name.width > width / 2 - FRAME_PADDING / 2) fits = false;
      });
      return { up, down, fits };
    };
    // Vành đủ rộng để bốn số của thang không chạm nhau.
    const minRadius = Math.max(56, size * LINE_HEIGHT * RINGS.length);
    let r = Math.min(width / 2, height / 2);
    while (r > minRadius) {
      const { up, down, fits } = extent(r);
      if (fits && up + down <= height - top - below) break;
      r -= 2;
    }
    const { up, down } = extent(r);
    const svgHeight = Math.max(height, Math.ceil(top + up + down + below));
    const cx = width / 2;
    const cy = top + up + (svgHeight - top - below - up - down) / 2;
    const at = (index: number, ratio: number) => ({ x: cx + Math.cos(angle(index)) * r * ratio, y: cy + Math.sin(angle(index)) * r * ratio });
    const polygon = (ratios: readonly number[]) =>
      `${ratios.map((ratio, i) => `${i === 0 ? 'M' : 'L'} ${at(i, ratio).x.toFixed(2)} ${at(i, ratio).y.toFixed(2)}`).join(' ')} Z`;

    const items: LegendItem[] = legendItems.map((item, index) => {
      const style = seriesLineStyle(theme, index);
      return {
        label: item.label,
        sample: (x, y) => (
          <g>
            <line x1={x} y1={y} x2={x + SAMPLE_WIDTH} y2={y} {...style} />
            <Marker index={index} x={x + SAMPLE_WIDTH / 2} y={y} radius={4} fill={style.stroke} outline={colors.background} />
          </g>
        ),
      };
    });

    return (
      <SvgFrame theme={theme} width={width} height={svgHeight} title={title} ariaLabel={description} className={className}>
        {RINGS.map((ring) => (
          <path key={ring} data-part="ring" d={polygon(axes.map(() => ring))} fill="none" stroke={ring === 1 ? colors.axis : colors.grid} strokeWidth={ring === 1 ? stroke.grid : stroke.grid * 1.2} />
        ))}
        {axes.map((_, index) => (
          <line key={index} data-part="spoke" x1={cx} y1={cy} x2={at(index, 1).x} y2={at(index, 1).y} stroke={colors.grid} strokeWidth={stroke.grid} />
        ))}
        {progress > 0
          ? series.map((item, s) => {
              const style = seriesLineStyle(theme, s);
              const ratios = item.values.map((value) => (value / maxValue) * progress);
              return (
                <g key={s}>
                  <path data-part="area" d={polygon(ratios)} fill={style.stroke} fillOpacity={series.length > 3 ? 0.06 : 0.14} strokeLinejoin="round" {...style} />
                  {ratios.map((ratio, i) => (
                    <Marker key={i} part="vertex" index={s} x={at(i, ratio).x} y={at(i, ratio).y} radius={4} fill={style.stroke} outline={colors.background} />
                  ))}
                </g>
              );
            })
          : null}
        {RINGS.map((ring) => (
          <TextLines
            key={ring}
            part="scale-tick"
            lines={[formatVi(Number((maxValue * ring).toPrecision(4)))]}
            x={cx + 4}
            y={cy - r * ring}
            size={size}
            anchor="start"
            fill={colors.textSecondary}
            font={fonts.mono}
            halo={colors.background}
          />
        ))}
        {names.map((name, index) => {
          const end = { x: cx + Math.cos(angle(index)) * (r + LABEL_GAP), y: cy + Math.sin(angle(index)) * (r + LABEL_GAP) };
          return (
            <TextLines
              key={index}
              part="axis-label"
              lines={name.lines}
              x={end.x}
              y={end.y + (Math.sin(angle(index)) * name.height) / 2}
              size={size}
              anchor={name.side === 1 ? 'start' : name.side === -1 ? 'end' : 'middle'}
              fill={colors.textPrimary}
              weight={600}
            />
          );
        })}
        <Legend theme={theme} items={items} layout={legend} x={FRAME_PADDING} y={svgHeight - legend.height - 8} />
      </SvgFrame>
    );
  },
);
