import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel, measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { themeInk } from '../shared/theme-ink.js';
import { waveInterferenceProfile } from './catalog.js';
import { interferenceText, phaseText, wavesOf } from './model.js';
import type { WaveInterferenceData } from './types.js';

/** Điểm mẫu trên một bước sóng ngắn nhất. */
const PER_WAVE = 40;

/** Chồng chất hai sóng hình sin: hai sóng thành phần và sóng tổng hợp, cùng một thang li độ. */
function WaveInterferenceDrawing({
  theme,
  progress: p,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix = 'wi',
  latexMode,
  description,
  ...data
}: WaveInterferenceData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke, textSizes } = theme;
  const waves = wavesOf(data);
  const { amplitude1, amplitude2, wavelength1, wavelength2, span, y1, y2 } = waves;
  const label = { theme, latexMode };
  const row = textSizes.figureLabel * 1.55;
  const left = 20;
  const right = width - 20;

  // Khác bước sóng thì Δφ đổi theo vị trí: số ghi ra chỉ là giá trị tại x = 0.
  const phase = `Δφ${wavelength1 === wavelength2 ? '' : '_0'} = ${phaseText(waves.phaseShift)}`;
  const kind = interferenceText(data);
  const top = title ? 44 : 6;
  // Kiểu giao thoa và Δφ chung một dòng nếu đủ chỗ.
  const oneLine = measureLabel(theme, kind).width + measureLabel(theme, phase).width + 24 <= right - left;
  const bandsTop = top + row * (oneLine ? 1 : 2) + 4;

  const reach = [amplitude1, amplitude2, amplitude1 + amplitude2];
  const names = ['y1', 'y2', 'y = y1 + y2'];
  // Mỗi dải cao theo li độ lớn nhất của nó, nên ba dải chung một thang.
  const scale = Math.max(1, height - 8 - bandsTop - 3 * (row + 10)) / (2 * reach.reduce((sum, value) => sum + value, 0));
  let cursor = bandsTop;
  const bands = reach.map((value) => {
    const half = Math.max(3, value * scale);
    const header = cursor + row / 2;
    const zero = cursor + row + 5 + half;
    cursor = zero + half + 5;
    return { header, zero };
  });

  const count = Math.ceil((PER_WAVE * span) / Math.min(wavelength1, wavelength2));
  const shown = p > 0 ? Math.max(1, Math.round(count * p)) : 0;
  const toX = (x: number) => left + (x / span) * (right - left);
  const pointsOf = (fn: (x: number) => number, zero: number) =>
    Array.from({ length: shown + 1 }, (_, i) => {
      const x = (span * i) / count;
      return `${toX(x).toFixed(2)},${(zero - fn(x) * scale).toFixed(2)}`;
    }).join(' ');

  const curves = [
    { part: 'wave-1', fn: y1, style: seriesLineStyle(theme, 0, stroke.axis * 1.3) },
    { part: 'wave-2', fn: y2, style: seriesLineStyle(theme, 1, stroke.axis * 1.3) },
    { part: 'wave-sum', fn: (x: number) => y1(x) + y2(x), style: { ...seriesLineStyle(theme, 0, stroke.emphasis), stroke: colors.accent } },
  ];

  /** Đoạn đánh dấu một bước sóng, giữa hai đỉnh liền nhau ở bên phải tên sóng. */
  const lengthMarks = [
    { wavelength: wavelength1, shift: 0, name: 'λ1' },
    { wavelength: wavelength2, shift: waves.phaseShift, name: 'λ2' },
  ].map(({ wavelength, shift, name }, band) => {
    const text = `${name} = ${formatNumberVi(wavelength)}`;
    const size = measureLabel(theme, text);
    const nameRight = left + measureLabel(theme, names[band]).width + 16;
    const crest = (((Math.PI / 2 - shift) / (2 * Math.PI)) % 1 + 1) % 1;
    let from = toX(crest * wavelength);
    const step = (wavelength / span) * (right - left);
    while (from < nameRight) from += step;
    const to = from + step;
    const after = to + 8 + size.width <= right;
    return { text, from, to, x: after ? to + 8 : Math.max(nameRight, from - 8 - size.width), fits: to <= right + 0.5 };
  });

  const head = textSizes.figureLabel * 0.5;

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / stroke.axis} />
      </defs>
      <QuantityLabel {...label} x={left} y={top + row / 2} text={kind} textAnchor="start" fill={colors.textPrimary} part="interference" />
      <QuantityLabel
        {...label}
        x={right}
        y={top + row / 2 + (oneLine ? 0 : row)}
        text={phase}
        textAnchor="end"
        fill={colors.textPrimary}
        part="phase"
      />

      {bands.map(({ header, zero }, band) => (
        <g key={band}>
          <line data-part="zero-axis" x1={left} y1={zero} x2={right} y2={zero} stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray="4 4" />
          <QuantityLabel
            {...label}
            x={left}
            y={header}
            text={names[band]}
            textAnchor="start"
            fill={band === 2 ? themeInk(theme, colors.accent) : themeInk(theme, colors.series[band])}
            part="wave-name"
          />
        </g>
      ))}

      {lengthMarks.map(({ text, from, to, x, fits }, band) => {
        const y = bands[band].header + row * 0.28;
        return (
          <g key={text}>
            {fits
              ? [
                  [from, to],
                  [to, from],
                ].map(([a, b]) => (
                  <Arrow
                    key={a}
                    part="wavelength-mark"
                    from={{ x: (from + to) / 2, y }}
                    to={{ x: b, y }}
                    stroke={colors.textSecondary}
                    strokeWidth={stroke.axis}
                    markerId={arrowId}
                    head={head}
                  />
                ))
              : null}
            <QuantityLabel {...label} x={x} y={bands[band].header} text={text} textAnchor="start" fill={colors.textSecondary} part="wavelength" />
          </g>
        );
      })}

      {shown > 0
        ? curves.map(({ part, fn, style }, band) => (
            <polyline key={part} data-part={part} points={pointsOf(fn, bands[band].zero)} fill="none" strokeLinejoin="round" {...style} />
          ))
        : null}
    </SvgFrame>
  );
}

export const WaveInterferenceView = defineDomainVisualView(waveInterferenceProfile, WaveInterferenceDrawing);
