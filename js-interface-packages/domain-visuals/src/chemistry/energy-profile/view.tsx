import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor, seriesLineStyle } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { quantityRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { energyProfileProfile } from './catalog.js';
import { energyLabels } from './describe.js';
import type { EnergyProfileData } from './types.js';

/** Nhãn dài hơn `room` thì chia hai dòng ở khoảng trắng gần giữa nhất. */
function breakLabel(theme: ResolvedTheme, label: string, fontSize: number, room: number): readonly TextRuns[] {
  const words = label.split(' ');
  const width = (text: string) => runsWidth(theme, quantityRuns(text), fontSize);
  if (words.length < 2 || width(label) <= room) return [quantityRuns(label)];
  const cuts = words.slice(1).map((_, index) => [words.slice(0, index + 1).join(' '), words.slice(index + 1).join(' ')]);
  const best = cuts.reduce((a, b) => (Math.max(...a.map(width)) <= Math.max(...b.map(width)) ? a : b));
  return best.map(quantityRuns);
}

/** Phông của KaTeX thiếu chữ có dấu tiếng Việt, nên nhãn tiếng Việt viết bằng phông của theme. */
const isVietnamese = (label: string) => /[À-ỹ]/.test(label);

/** Đường năng lượng theo tiến trình phản ứng, có mũi tên đo Ea và ΔH, thêm đường nét đứt khi có xúc tác. */
function DrawEnergyProfile({
  theme,
  progress: p,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
  ...data
}: EnergyProfileData & DomainVisualDrawProps) {
  const { reactantsEnergy, activationEnergy, productsEnergy, catalyzedActivationEnergy, unit } = data;
  const arrowId = useSvgId('arrow', idPrefix ?? 'ep');
  const { colors, stroke, textSizes } = theme;
  const fontSize = textSizes.figureLabel;
  const line = fontSize * 1.35;
  const scale = theme.medium === 'video' ? 1.5 : 1;
  const w = width ?? 520 * scale;
  const labels = energyLabels(data);
  // Bản nào màu nhấn quá nhạt để viết chữ thì nhãn dùng màu chữ chính; hình chỉ được dùng màu có sẵn của theme.
  const activationInk = inkFromColor(theme, colors.highlight) === colors.highlight ? colors.highlight : colors.textPrimary;
  const catalyzedStyle = seriesLineStyle(theme, 1);

  // Trục và năm mốc theo chiều ngang.
  const axisX = 28 * scale;
  const right = w - 24 * scale;
  const plotWidth = right - axisX;
  const at = (ratio: number) => axisX + plotWidth * ratio;
  const [x1, xPeak, x2] = [at(0.27), at(0.48), at(0.68)];
  const { reactantsLabel = 'Chất đầu', productsLabel = 'Sản phẩm', transitionLabel = '‡' } = data;
  const reactantLines = breakLabel(theme, reactantsLabel, fontSize, x1 - axisX - 6);
  const productLines = breakLabel(theme, productsLabel, fontSize, right - x2);

  // Từ trên xuống: tiêu đề, chú giải xúc tác, nhãn đỉnh, vùng vẽ, nhãn dưới mức thấp nhất, trục, tên trục.
  const legendY = (title ? 46 : 12) + line / 2;
  // Khung hẹp không đủ chỗ cho hai mục chú giải cạnh nhau thì xếp thành hai dòng.
  const stacked =
    catalyzedActivationEnergy !== undefined && at(0.02) + 38 * scale + runsWidth(theme, [{ text: 'Không xúc tác' }], fontSize) + 8 * scale > at(0.4);
  const [secondX, secondY] = stacked ? [at(0.02), legendY + line] : [at(0.4), legendY];
  const axisTop = catalyzedActivationEnergy === undefined ? legendY - line / 2 + 4 : secondY + line * 0.8;
  // Mũi tên Ea đứng ở khoảng trống bên trái đường cong. Khung hẹp không đủ chỗ cho nhãn ở đó thì nhãn lên hàng riêng trên đỉnh.
  const activationX = at(0.07);
  const raisedLabel = activationX + 8 * scale + runsWidth(theme, quantityRuns(labels.activation), fontSize) > at(0.36);
  const peakTop = axisTop + line * (raisedLabel ? 3 : 1.25);
  const deltaH = productsEnergy - reactantsEnergy;
  const productBelow = deltaH <= 0;
  const linesBelow = Math.max(deltaH >= 0 ? reactantLines.length : 0, productBelow ? productLines.length : 0, 1);
  // Khung quá thấp thì hình cao thêm, để đường cong vẫn còn đọc ra rào năng lượng.
  const h = Math.max(height ?? 300 * scale, peakTop + line * 6 + linesBelow * line + 8 + line * 1.6);
  const axisY = h - line * 1.6;
  const plotBottom = axisY - linesBelow * line - 8;

  const peakEnergy = reactantsEnergy + activationEnergy;
  const lowest = Math.min(reactantsEnergy, productsEnergy);
  const toY = (energy: number) => peakTop + ((peakEnergy - energy) / (peakEnergy - lowest)) * (plotBottom - peakTop);
  const yReactants = toY(reactantsEnergy);
  const yProducts = toY(productsEnergy);
  const yPeak = toY(peakEnergy);

  const curve = (y: number) =>
    `M ${axisX} ${yReactants} L ${x1} ${yReactants} C ${at(0.36)} ${yReactants}, ${at(0.39)} ${y}, ${xPeak} ${y} C ${at(0.57)} ${y}, ${at(0.6)} ${yProducts}, ${x2} ${yProducts} L ${right} ${yProducts}`;

  const enthalpyX = right - 8 * scale;
  const enthalpyGap = Math.abs(yProducts - yReactants);
  // Hai mức quá sát nhau thì nhãn ΔH đứng ngoài khe, ở phía đường gióng mức chất đầu.
  const enthalpyY = enthalpyGap > line * 1.3 ? (yReactants + yProducts) / 2 : yReactants + (deltaH > 0 ? 1 : -1) * line * 0.75;
  const productY = (index: number) =>
    productBelow ? yProducts + line * (index + 0.75) : yProducts - line * (productLines.length - index - 0.25);

  const text = { theme, fontSize, latexMode, haloColor: colors.background };
  const modeOf = (label: string) => (isVietnamese(label) ? 'none' : latexMode);
  const guide = { stroke: colors.textSecondary, strokeWidth: stroke.grid, strokeDasharray: '4 4' };

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
      </defs>

      <line data-part="axis" x1={axisX} y1={axisY} x2={axisX} y2={axisTop} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <line data-part="axis" x1={axisX} y1={axisY} x2={right + 10 * scale} y2={axisY} stroke={colors.axis} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
      <ChemLabel {...text} part="axis-label" x={axisX + 10 * scale} y={axisTop + 4} runs={[{ text: 'E', italic: true }, ...(unit ? [{ text: ` (${unit})` }] : [])]} fill={colors.textSecondary} textAnchor="start" />
      <text data-part="axis-label" x={(axisX + right) / 2} y={axisY + line * 0.85} textAnchor="middle" dominantBaseline="middle" fill={colors.textSecondary} fontSize={fontSize}>
        Tiến trình phản ứng
      </text>

      <line data-part="reactants-level" x1={x1} y1={yReactants} x2={right} y2={yReactants} {...guide} />
      <line data-part="products-level" x1={x2} y1={yProducts} x2={right} y2={yProducts} {...guide} />
      {p > 0.4 ? <line data-part="peak-level" x1={activationX - 8 * scale} y1={yPeak} x2={xPeak + 30 * scale} y2={yPeak} {...guide} opacity={p} /> : null}

      {catalyzedActivationEnergy !== undefined && p > 0.45 ? (
        // Hiện dần sau khi đường chính qua đỉnh, để người xem so hai độ cao.
        <g data-part="catalyzed-curve" opacity={(p - 0.45) / 0.55}>
          <line data-part="catalyzed-peak-level" x1={xPeak - 14 * scale} y1={toY(reactantsEnergy + catalyzedActivationEnergy)} x2={xPeak + 14 * scale} y2={toY(reactantsEnergy + catalyzedActivationEnergy)} {...guide} />
          <path d={curve(toY(reactantsEnergy + catalyzedActivationEnergy))} fill="none" {...catalyzedStyle} />
        </g>
      ) : null}
      <path data-part="curve" d={curve(yPeak)} fill="none" stroke={colors.accent} strokeWidth={stroke.primary} strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - p)} opacity={p > 0 ? 1 : 0} />

      {catalyzedActivationEnergy !== undefined && labels.catalyzed && p > 0.4 ? (
        <g data-part="catalyst-legend" opacity={p}>
          <line x1={at(0.02)} y1={legendY} x2={at(0.02) + 30 * scale} y2={legendY} stroke={colors.accent} strokeWidth={stroke.primary} strokeLinecap="round" />
          <ChemLabel {...text} x={at(0.02) + 38 * scale} y={legendY} runs={[{ text: 'Không xúc tác' }]} fill={colors.textPrimary} textAnchor="start" latexMode="none" />
          <line x1={secondX} y1={secondY} x2={secondX + 34 * scale} y2={secondY} {...catalyzedStyle} />
          <ChemLabel {...text} x={secondX + 42 * scale} y={secondY} runs={[{ text: 'Có xúc tác: ' }, ...quantityRuns(labels.catalyzed)]} fill={colors.textPrimary} textAnchor="start" latexMode="none" />
        </g>
      ) : null}

      {p > 0.45 ? (
        <g>
          <circle cx={xPeak} cy={yPeak} r={4 * scale} fill={colors.highlight} stroke={colors.background} strokeWidth={1.5 * scale} />
          <ChemLabel {...text} part="transition-label" x={xPeak} y={yPeak - line * 0.85} runs={quantityRuns(transitionLabel)} fill={activationInk} latexMode={modeOf(transitionLabel)} />
        </g>
      ) : null}

      {p > 0.4 ? (
        <g opacity={p}>
          <line data-part="activation-arrow" x1={activationX} y1={yReactants - 2} x2={activationX} y2={yPeak + 1} stroke={colors.highlight} strokeWidth={stroke.axis} markerStart={`url(#${arrowId})`} markerEnd={`url(#${arrowId})`} />
          <ChemLabel {...text} part="activation-label" x={raisedLabel ? activationX - 8 * scale : activationX + 8 * scale} y={raisedLabel ? yPeak - line * 1.8 : yPeak + Math.min((yReactants - yPeak) / 2, line * 1.4)} runs={quantityRuns(labels.activation)} fill={activationInk} textAnchor="start" latexMode={modeOf(labels.activation)} />
        </g>
      ) : null}

      {p > 0.6 ? (
        <g opacity={p}>
          {enthalpyGap > 10 * scale ? (
            <line data-part="enthalpy-arrow" x1={enthalpyX} y1={yReactants} x2={enthalpyX} y2={yProducts + (deltaH > 0 ? 2 : -2)} stroke={colors.secondary} strokeWidth={stroke.axis} markerEnd={`url(#${arrowId})`} />
          ) : null}
          <ChemLabel {...text} part="enthalpy-label" x={enthalpyX - 10 * scale} y={enthalpyY} runs={quantityRuns(labels.deltaH)} fill={colors.secondary} textAnchor="end" latexMode={modeOf(labels.deltaH)} />
        </g>
      ) : null}

      {reactantLines.map((runs, index) => (
        <ChemLabel key={index} {...text} part="level-label" x={axisX + 8 * scale} y={yReactants + line * (index + 0.75)} runs={runs} fill={colors.textPrimary} textAnchor="start" latexMode={modeOf(reactantsLabel)} />
      ))}
      {productLines.map((runs, index) => (
        <ChemLabel key={index} {...text} part="level-label" x={(x2 + right) / 2} y={productY(index)} runs={runs} fill={colors.textPrimary} latexMode={modeOf(productsLabel)} />
      ))}
    </SvgFrame>
  );
}

export const EnergyProfileView = defineDomainVisualView(energyProfileProfile, DrawEnergyProfile);
