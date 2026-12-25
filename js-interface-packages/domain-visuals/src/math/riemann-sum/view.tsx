import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { placeLabels } from '../../label-layout.js';
import { ArrowMarker, SvgFrame, niceTicks, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import { riemannSumProfile } from './catalog.js';
import { RULE_NAMES, boundText, partition, sumOf, toFunction } from './sums.js';
import type { RiemannSumData } from './types.js';

/** Tổng Riemann: các hình chữ nhật hoặc hình thang xấp xỉ diện tích dưới đồ thị hàm số trên [a, b]. */
function DrawRiemannSum({
  fn,
  a,
  b,
  n,
  rule = 'left',
  exactValue,
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
}: RiemannSumData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const w = width ?? 560 * unit;
  const h = height ?? 380 * unit;
  const size = textSizes.figureLabel;
  const latex = latexMode === 'svg-foreign-object';
  const arrowId = useSvgId('rs', idPrefix);
  const hatchId = `${arrowId}-hatch`;

  const f = toFunction(fn)!;
  const pieces = partition({ fn, a, b, n, rule }, f);
  const sum = sumOf(pieces);
  const samples = Array.from({ length: 401 }, (_, i) => {
    const x = a + ((b - a) * i) / 400;
    return { x, y: f(x) };
  });
  const values = [...samples.map((s) => s.y), ...pieces.flatMap((p) => [p.y0, p.y1])];
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const span = high - low || 1;
  const yTicks = niceTicks(low, high || 1, 4);

  const top = (title ? 44 : 10) + size * 2;
  const resultRows = exactValue === undefined ? 1 : 2;
  const rowHeight = size * (latex ? 2.1 : 1.7);
  const hasNegative = pieces.some((p) => p.y0 < 0 || p.y1 < 0);
  const bottom = h - resultRows * rowHeight - size * 3;
  const left = Math.max(...yTicks.map((tick) => measureMath(formatNumberVi(tick, 4), size, latex).width)) + 16;
  const right = w - size * 2;
  const toX = (x: number) => left + ((x - a) / (b - a)) * (right - left);
  const toY = (y: number) => bottom - ((y - low) / span) * (bottom - top);
  const zero = toY(0);

  const ends = [a, b];
  const inner = niceTicks(a, b, 6).filter((tick) => ends.every((end) => Math.abs(toX(tick) - toX(end)) > size * 3));
  const xTicks = [...inner.map((x) => ({ x, text: formatNumberVi(x, 4) })), ...ends.map((x) => ({ x, text: boundText(x) }))];

  const curve = samples.map((s, i) => `${i ? 'L' : 'M'} ${toX(s.x).toFixed(2)} ${toY(s.y).toFixed(2)}`).join(' ');
  const visible = Math.round(n * progress);
  const lineWidth = n > 60 ? 0.6 : stroke.axis;

  /** Phần âm và phần dương của một đoạn hình thang đổi dấu được tô riêng. */
  const areas = pieces.slice(0, visible).flatMap(({ x0, x1, y0, y1 }) => {
    if (y0 * y1 < 0) {
      const cross = x0 + (y0 / (y0 - y1)) * (x1 - x0);
      return [
        { negative: y0 < 0, points: [[x0, 0], [x0, y0], [cross, 0]] },
        { negative: y1 < 0, points: [[cross, 0], [x1, y1], [x1, 0]] },
      ];
    }
    return [{ negative: y0 + y1 < 0, points: [[x0, 0], [x0, y0], [x1, y1], [x1, 0]] }];
  });

  const curveName = typeof fn === 'string' ? `y = ${fn}` : 'y = f(x)';
  const nameBox = measureMath(curveName, size, latex);
  const namePoint = samples[Math.round(samples.length * 0.82)];
  const [name] = placeLabels(
    [{ at: { x: toX(namePoint.x), y: toY(namePoint.y) }, ...nameBox, preferredDeg: 225, gap: 8 }],
    { x: left + 4, y: top - size, width: right - left - 4, height: bottom - top + size },
    {
      segments: [
        ...samples.slice(1).map((s, i) => [{ x: toX(samples[i].x), y: toY(samples[i].y) }, { x: toX(s.x), y: toY(s.y) }] as const),
        ...pieces.map((p) => [{ x: toX(p.x0), y: toY(p.y0) }, { x: toX(p.x1), y: toY(p.y1) }] as const),
        ...pieces.flatMap((p) => [[{ x: toX(p.x0), y: zero }, { x: toX(p.x0), y: toY(p.y0) }] as const, [{ x: toX(p.x1), y: zero }, { x: toX(p.x1), y: toY(p.y1) }] as const]),
      ],
    },
  );

  const number = (value: number) => formatNumberVi(value, 4);
  const [from, to] = [boundText(a), boundText(b)];
  const results = [
    latex ? `S_{${n}} \\approx ${number(sum)}` : `S${[...String(n)].map((d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)]).join('')} ≈ ${number(sum)}`,
    ...(exactValue === undefined
      ? []
      : [
          latex
            ? `\\int_{${from}}^{${to}} f(x)\\,dx = ${number(exactValue)}`
            : `∫ f(x) dx trên [${from}; ${to}] = ${number(exactValue)}`,
        ]),
  ];

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
        <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={colors.highlight} strokeWidth="2.4" />
        </pattern>
      </defs>
      <text data-part="method" x={right} y={(title ? 44 : 10) + size} textAnchor="end" fill={colors.textSecondary} fontSize={size} fontWeight={600}>
        {`${RULE_NAMES[rule]} · n = ${n}${hasNegative ? ' · gạch chéo: phần âm' : ''}`}
      </text>

      {yTicks.map((tick) => (
        <g key={tick}>
          <line x1={left} y1={toY(tick)} x2={right} y2={toY(tick)} stroke={colors.grid} strokeWidth={stroke.grid} />
          <MathTextLabel part="axis" x={left - 8} y={toY(tick)} text={formatNumberVi(tick, 4)} textAnchor="end" fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
        </g>
      ))}

      {areas.map((area, i) => (
        <polygon
          key={i}
          data-part="sum-area"
          points={area.points.map(([x, y]) => `${toX(x).toFixed(2)},${toY(y).toFixed(2)}`).join(' ')}
          fill={area.negative ? `url(#${hatchId})` : colors.accent}
          fillOpacity={area.negative ? 0.55 : 0.2}
          stroke={area.negative ? colors.highlight : colors.accent}
          strokeWidth={lineWidth}
          strokeLinejoin="round"
        />
      ))}
      {pieces.slice(0, visible).map((p, i) => (
        <line key={i} data-part="sum-top" x1={toX(p.x0)} y1={toY(p.y0)} x2={toX(p.x1)} y2={toY(p.y1)} stroke={p.y0 + p.y1 < 0 ? colors.highlight : colors.accent} strokeWidth={n > 60 ? 1 : stroke.primary} />
      ))}

      <line x1={left} y1={zero} x2={right + size} y2={zero} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <line x1={left} y1={bottom} x2={left} y2={top - size * 0.9} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <line data-part="interval" x1={toX(a)} y1={zero} x2={toX(b)} y2={zero} stroke={colors.axis} strokeWidth={stroke.axis} />
      {xTicks.map(({ x, text }) => (
        <g key={x}>
          <line x1={toX(x)} y1={bottom} x2={toX(x)} y2={bottom + 5} stroke={colors.axis} strokeWidth={stroke.grid} />
          <MathTextLabel part="axis" x={toX(x)} y={bottom + size * 1.65} text={text} fill={colors.textSecondary} fontSize={size} latexMode={latexMode} />
        </g>
      ))}

      <path data-part="curve" d={curve} fill="none" stroke={colors.textPrimary} strokeWidth={stroke.primary} strokeLinecap="round" strokeLinejoin="round" />
      {n <= 30
        ? pieces.slice(0, visible).flatMap((p, i) =>
            p.at.map((x) => (
              <circle key={`${i}-${x}`} data-part="sample" cx={toX(x)} cy={toY(f(x))} r={3 * unit} fill={colors.textPrimary} stroke={colors.background} strokeWidth={1.2} />
            )),
          )
        : null}
      <MathTextLabel part="curve-name" x={name.x} y={name.y} text={curveName} fill={colors.textPrimary} fontSize={size} latexMode={latexMode} haloColor={colors.background} />

      {results.map((text, i) => (
        <MathTextLabel
          key={text}
          part="result"
          x={w / 2}
          y={h - (results.length - i - 0.5) * rowHeight - 4}
          text={text}
          fill={colors.textPrimary}
          fontSize={textSizes.label}
          fontWeight={700}
          latexMode={latexMode}
        />
      ))}
    </SvgFrame>
  );
}

export const RiemannSumView = defineDomainVisualView(riemannSumProfile, DrawRiemannSum);
