import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { placeLabels, type Segment } from '../../label-layout.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { readableInk } from '../shared/readable-ink.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import { unitCircleProfile } from './catalog.js';
import type { UnitCircleData } from './types.js';
import { trigReadout, trigValue } from './values.js';

const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
/** Đoạn tang dài tới mức này (lần bán kính) thì còn thu nhỏ đường tròn cho vừa; dài hơn thì cắt. */
const MAX_FIT = 1.8;

/** Đường tròn đơn vị: điểm (cos θ, sin θ), cung góc và các đoạn sin, cos, tan, cot. */
function DrawUnitCircle({
  angleDeg,
  showSin = true,
  showCos = true,
  showTan = false,
  showCotAxis = false,
  angleLabel,
  pointLabel,
  specialAngles = SPECIAL,
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
}: UnitCircleData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const w = width ?? 480 * unit;
  const h = height ?? 460 * unit;
  const size = textSizes.figureLabel;
  const arrowId = useSvgId('uc', idPrefix);

  const shown = angleDeg * progress;
  const names = [showCos && 'cos', showSin && 'sin', showTan && 'tan', showCotAxis && 'cot'].filter(Boolean) as ('cos' | 'sin' | 'tan' | 'cot')[];
  const readouts = names.map((name) => ({ name, text: trigReadout(name, shown) }));
  const widest = Math.max(0, ...readouts.map(({ text }) => measureMath(text, size, false).width + 40));
  const columns = widest * 2 <= w - 24 ? 2 : 1;
  const rowHeight = size * 1.75;
  const readoutHeight = names.length ? Math.ceil(names.length / columns) * rowHeight + 10 : 0;

  // Kích thước tính theo góc đích để đường tròn không co giãn khi quét góc.
  const finalTan = showTan ? (trigValue('tan', angleDeg) ?? 0) : 0;
  const up = Math.max(1, Math.min(MAX_FIT, finalTan));
  const down = Math.max(1, Math.min(MAX_FIT, -finalTan));
  const top = title ? 44 : 10;
  const room = h - top - readoutHeight - size * 4;
  const finalCot = showCotAxis ? Math.abs(trigValue('cot', angleDeg) ?? 0) : 0;
  const across = Math.max(1, Math.min(MAX_FIT, finalCot));
  const R = Math.max(48, Math.min(w / 2 - size * 3 - 12, (w / 2 - 16) / across, room / (up + down)));
  const cx = w / 2;
  const cy = top + size * 2 + R * up + (room - R * (up + down)) / 2;
  const at = (deg: number, radius = R) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy - radius * Math.sin(rad) };
  };
  const cos = trigValue('cos', shown)!;
  const sin = trigValue('sin', shown)!;
  const M = { x: cx + R * cos, y: cy - R * sin };
  const foot = { x: M.x, y: cy };

  const tan = showTan ? trigValue('tan', shown) : undefined;
  const plotTop = top + 4;
  const plotBottom = h - readoutHeight - 4;
  const tanEnd = tan === undefined ? undefined : Math.max(plotTop, Math.min(plotBottom, cy - R * tan));
  const tanClipped = tanEnd !== undefined && Math.abs(tanEnd - (cy - R * tan!)) > 0.5;
  const cot = showCotAxis ? trigValue('cot', shown) : undefined;
  const cotEnd = cot === undefined ? undefined : Math.max(10, Math.min(w - 10, cx + R * cot));
  const cotClipped = cotEnd !== undefined && Math.abs(cotEnd - (cx + R * cot!)) > 0.5;

  const styles = {
    cos: { stroke: colors.secondary, strokeWidth: stroke.emphasis, strokeDasharray: undefined },
    sin: { stroke: colors.highlight, strokeWidth: stroke.emphasis, strokeDasharray: `${stroke.emphasis * 2.4} ${stroke.emphasis * 1.4}` },
    tan: { stroke: colors.tones.danger.ink, strokeWidth: stroke.emphasis, strokeDasharray: `${stroke.emphasis * 0.2} ${stroke.emphasis * 1.8}` },
    cot: {
      stroke: colors.series[3],
      strokeWidth: stroke.emphasis,
      strokeDasharray: `${stroke.emphasis * 2.4} ${stroke.emphasis * 1.5} ${stroke.emphasis * 0.2} ${stroke.emphasis * 1.5}`,
    },
  } as const;

  // Cung góc: quá một vòng thì xoắn dần ra ngoài để đếm được số vòng.
  const arcR = R * 0.2;
  const turns = Math.abs(shown) / 360;
  const radiusAt = (fraction: number) => arcR * (1 + 0.22 * fraction * Math.max(0, turns - 1 + (turns > 1 ? 1 : 0)));
  const steps = Math.max(2, Math.ceil(Math.abs(shown) / 6));
  const arc = Array.from({ length: steps + 1 }, (_, i) => at((shown * i) / steps, radiusAt(i / steps)));
  const arcPath = arc.map((point, i) => `${i ? 'L' : 'M'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ');

  const cardinals = [
    { text: '0', x: cx + R + size * 0.9, y: cy + size },
    { text: '\\frac{\\pi}{2}', x: cx + size * 1.2, y: cy - R - size * 1.25 },
    { text: '\\pi', x: cx - R - size * 0.9, y: cy + size },
    { text: '\\frac{3\\pi}{2}', x: cx + size * 1.4, y: cy + R + size * 1.25 },
  ];

  const circleSegments: Segment[] = Array.from({ length: 48 }, (_, i) => [at(i * 7.5), at((i + 1) * 7.5)] as const);
  const segments: Segment[] = [
    ...circleSegments,
    [{ x: cx - R - 20, y: cy }, { x: cx + R + 20, y: cy }],
    [{ x: cx, y: cy - R - 20 }, { x: cx, y: cy + R + 20 }],
    [{ x: cx, y: cy }, M],
    [foot, M],
    ...arc.slice(1).map((point, i) => [arc[i], point] as const),
    ...(tanEnd !== undefined ? [[{ x: cx + R, y: cy }, { x: cx + R, y: tanEnd }] as const, [M, { x: cx + R, y: tanEnd }] as const] : []),
    ...(cotEnd !== undefined ? [[{ x: cx, y: cy - R }, { x: cotEnd, y: cy - R }] as const] : []),
  ];

  const angleText = angleLabel ?? `θ = ${formatNumberVi(shown, progress < 1 ? 0 : 2)}°`;
  const mid = shown / 2;
  const marks = [
    { part: 'angle', text: angleText, fill: colors.accent, at: at(mid, radiusAt(0.5)), preferred: -mid },
    // M nằm trên đường tròn, nhiều góc trùng với trục: chừa khoảng hở để chữ không dính nét trục.
    ...(pointLabel ? [{ part: 'point', text: pointLabel, fill: colors.textPrimary, at: M, preferred: -shown, gap: size * 0.8 }] : []),
    ...(showCos && Math.abs(cos) > 0.25
      ? [{ part: 'cos', text: 'cos θ', fill: readableInk(theme, styles.cos.stroke), at: { x: cx + (R * cos) / 2, y: cy }, preferred: sin < 0 ? 270 : 90 }]
      : []),
    ...(showSin && Math.abs(sin) > 0.25
      ? [{ part: 'sin', text: 'sin θ', fill: readableInk(theme, styles.sin.stroke), at: { x: M.x, y: cy - (R * sin) / 2 }, preferred: cos < 0 ? 180 : 0 }]
      : []),
    ...(tanEnd !== undefined && Math.abs(cy - tanEnd) > size
      ? [{ part: 'tan', text: 'tan θ', fill: readableInk(theme, styles.tan.stroke), at: { x: cx + R, y: (cy + tanEnd) / 2 }, preferred: 0 }]
      : []),
    ...(cotEnd !== undefined && Math.abs(cotEnd - cx) > size * 2
      ? [{ part: 'cot', text: 'cot θ', fill: readableInk(theme, styles.cot.stroke), at: { x: (cx + cotEnd) / 2, y: cy - R }, preferred: 270 }]
      : []),
  ];
  const placed = placeLabels(
    marks.map((mark) => {
      const box = measureMath(mark.text, size, latexMode === 'svg-foreign-object');
      // KaTeX chừa khoảng quanh ngoặc và dấu nên nhãn tọa độ rộng hơn phần ước lượng.
      const width = mark.part === 'point' && latexMode === 'svg-foreign-object' ? box.width * 1.18 : box.width;
      return { at: mark.at, width, height: box.height, preferredDeg: mark.preferred, gap: 'gap' in mark ? mark.gap : undefined };
    }),
    { x: 4, y: plotTop, width: w - 8, height: plotBottom - plotTop },
    {
      boxes: cardinals.map(({ text, x, y }) => {
        const box = measureMath(text, size, true);
        return { x: x - box.width / 2, y: y - box.height / 2, width: box.width, height: box.height };
      }),
      segments,
    },
  );

  const line = (from: { x: number; y: number }, to: { x: number; y: number }) => ({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
        <ArrowMarker id={`${arrowId}-cut`} size={3.5} />
      </defs>
      <line x1={cx - R - 20} y1={cy} x2={cx + R + 22} y2={cy} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <line x1={cx} y1={cy + R + 20} x2={cx} y2={cy - R - 22} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <circle data-part="circle" cx={cx} cy={cy} r={R} fill="none" stroke={colors.textSecondary} strokeWidth={stroke.axis} />
      {specialAngles.map((deg, index) => {
        const point = at(deg);
        return <circle key={index} cx={point.x} cy={point.y} r={2.4 * unit} fill={colors.textSecondary} />;
      })}
      {cardinals.map((mark) => (
        <MathTextLabel key={mark.text} part="axis-label" {...mark} fill={colors.textSecondary} fontSize={size} latexMode={latexMode} haloColor={colors.background} />
      ))}

      {tanEnd !== undefined ? (
        <g>
          <line x1={cx + R} y1={plotTop} x2={cx + R} y2={plotBottom} stroke={colors.borderStrong} strokeWidth={stroke.grid} />
          <line {...line(M, { x: cx + R, y: tanEnd })} stroke={colors.textSecondary} strokeWidth={stroke.grid} strokeDasharray="4 4" />
        </g>
      ) : null}
      {cotEnd !== undefined ? (
        <g>
          <line x1={cx - R - 16} y1={cy - R} x2={cx + R + 16} y2={cy - R} stroke={colors.borderStrong} strokeWidth={stroke.grid} />
          <line {...line(M, { x: cotEnd, y: cy - R })} stroke={colors.textSecondary} strokeWidth={stroke.grid} strokeDasharray="4 4" />
          <line data-part={cotClipped ? 'cot-clipped' : 'cot'} {...line({ x: cx, y: cy - R }, { x: cotEnd, y: cy - R })} {...styles.cot} markerEnd={cotClipped ? `url(#${arrowId}-cut)` : undefined} />
        </g>
      ) : null}

      <line data-part="radius" {...line({ x: cx, y: cy }, M)} stroke={colors.textPrimary} strokeWidth={stroke.primary} strokeLinecap="round" />
      {showCos ? <line data-part="cos" {...line({ x: cx, y: cy }, foot)} {...styles.cos} /> : null}
      {showSin ? <line data-part="sin" {...line(foot, M)} {...styles.sin} /> : null}
      {tanEnd !== undefined ? (
        <line
          data-part={tanClipped ? 'tan-clipped' : 'tan'}
          {...line({ x: cx + R, y: cy }, { x: cx + R, y: tanEnd })}
          {...styles.tan}
          strokeLinecap="round"
          markerEnd={tanClipped ? `url(#${arrowId}-cut)` : undefined}
        />
      ) : null}
      <path data-part="angle-arc" d={arcPath} fill="none" stroke={colors.accent} strokeWidth={stroke.axis} markerEnd={Math.abs(shown) > 8 ? `url(#${arrowId})` : undefined} />
      <circle data-part="point" cx={M.x} cy={M.y} r={5 * unit} fill={colors.accent} stroke={colors.background} strokeWidth={1.8} />

      {marks.map((mark, i) => (
        <MathTextLabel
          key={mark.part}
          part={`${mark.part}-label`}
          x={placed[i].x}
          y={placed[i].y}
          text={mark.text}
          fill={mark.fill}
          fontSize={size}
          latexMode={latexMode}
          haloColor={colors.background}
        />
      ))}

      {readouts.map(({ name, text }, index) => {
        const column = index % columns;
        const x = columns === 2 ? 20 + column * (w / 2 - 8) : (w - widest) / 2;
        const y = h - readoutHeight + Math.floor(index / columns) * rowHeight + rowHeight / 2;
        return (
          <g key={name} data-part="readout">
            <line x1={x} y1={y} x2={x + 28} y2={y} {...styles[name]} />
            <text x={x + 36} y={y + size * 0.35} fill={readableInk(theme, styles[name].stroke)} fontSize={size} fontWeight={600}>
              {text}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
}

export const UnitCircleView = defineDomainVisualView(unitCircleProfile, DrawUnitCircle);
