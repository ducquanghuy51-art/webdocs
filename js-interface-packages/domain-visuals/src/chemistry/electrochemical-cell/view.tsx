import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { estimateTextWidth } from '../../label-layout.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { formulaRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { formatNumber, parenthesizeNegative } from '../shared/number.js';
import { wrapText } from '../shared/text-lines.js';
import { electrochemicalCellProfile } from './catalog.js';
import { cellPotential } from './model.js';
import type { ElectrochemicalCellData } from './types.js';

/** Khung gốc của bản vẽ: mọi tọa độ bên dưới tính theo khung này rồi giãn theo cỡ hình. */
const BASE = { width: 560, height: 246 };

/** Pin Galvani: hai ngăn điện cực, cầu muối, vôn kế và chiều electron ở mạch ngoài. */
function DrawElectrochemicalCell({
  theme,
  progress,
  width,
  height,
  title,
  className,
  idPrefix,
  latexMode,
  description,
  ...data
}: ElectrochemicalCellData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const { figureLabel: small, label: large } = textSizes;
  const { anodePotentialV, cathodePotentialV } = data;
  const hasFormula = anodePotentialV !== undefined && cathodePotentialV !== undefined;
  const top = title ? 34 * unit : 0;
  const captionHeight = large * 1.4 + small * 1.4 + (hasFormula ? small * 1.7 : 0) + 8;
  const w = width ?? BASE.width * unit;
  const h = height ?? top + BASE.height * unit + captionHeight;
  const X = (x: number) => (x / BASE.width) * w;
  const Y = (y: number) => top + (y / BASE.height) * (h - top - captionHeight);
  const r = 6 * unit;
  const arrowId = useSvgId('electron-arrow', idPrefix);

  const potential = cellPotential(data);
  const reading = potential === undefined ? 'V' : `${formatNumber(potential, 2, true)} V`;
  const wireY = Y(50);
  const meter = Math.min(wireY - top - 6, Math.max(22 * unit, estimateTextWidth(reading, small) / 2 + 7));
  const electronInk = inkFromColor(theme, colors.highlight);

  const fits = (runs: TextRuns, size: number, room: number) => Math.max(small, Math.min(size, (size * room) / runsWidth(theme, runs, size)));
  const sides = [
    { side: 'anode', x: 134, plate: 123, role: 'cực âm (anot)', sign: '−', signX: 100, label: data.anodeLabel, solution: data.electrolyteLeft, fill: colors.secondary },
    { side: 'cathode', x: 426, plate: 437, role: 'cực dương (catot)', sign: '+', signX: 460, label: data.cathodeLabel, solution: data.electrolyteRight, fill: colors.accent },
  ] as const;
  const bridge = `M ${X(184)} ${Y(158)} L ${X(184)} ${Y(98)} L ${X(376)} ${Y(98)} L ${X(376)} ${Y(158)}`;
  const bridgeWidth = 15 * unit;
  const captionY = Y(BASE.height) + large * 0.7;
  const wire = { stroke: colors.highlight, strokeWidth: stroke.primary, opacity: progress };
  const flowMargin = 14 * unit;
  const flows = [
    [X(123) + flowMargin, X(280) - meter - flowMargin],
    [X(280) + meter + flowMargin, X(437) - flowMargin],
  ] as const;

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
      </defs>
      {sides.map(({ side, x, plate, fill, solution }) => {
        const [left, right, base] = [X(x - 70), X(x + 70), Y(240)];
        const runs = solution ? formulaRuns(solution) : undefined;
        return (
          <g key={side}>
            <path
              data-part="solution"
              d={`M ${left} ${Y(142)} L ${right} ${Y(142)} L ${right} ${base - r} Q ${right} ${base} ${right - r} ${base} L ${left + r} ${base} Q ${left} ${base} ${left} ${base - r} Z`}
              fill={fill}
              fillOpacity={0.14}
            />
            <line x1={left} y1={Y(142)} x2={right} y2={Y(142)} stroke={colors.axis} strokeWidth={stroke.grid} />
            <path
              d={`M ${left} ${Y(118)} L ${left} ${base - r} Q ${left} ${base} ${left + r} ${base} L ${right - r} ${base} Q ${right} ${base} ${right} ${base - r} L ${right} ${Y(118)}`}
              fill="none"
              stroke={colors.axis}
              strokeWidth={stroke.axis}
              strokeLinecap="round"
            />
            <rect data-part={side} x={X(plate) - 11 * unit} y={Y(88)} width={22 * unit} height={Y(204) - Y(88)} rx={3 * unit} fill={fill} />
            {runs ? (
              <ChemLabel theme={theme} part="solution-label" x={X(x)} y={(Y(204) + base) / 2} runs={runs} fill={colors.textPrimary} fontSize={fits(runs, small, right - left - 10)} latexMode={latexMode} />
            ) : null}
          </g>
        );
      })}

      {/* Ống chữ U rỗng nối hai ngăn */}
      <path data-part="salt-bridge" d={bridge} fill="none" stroke={colors.borderStrong} strokeWidth={bridgeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d={bridge} fill="none" stroke={colors.surfaceElevated} strokeWidth={bridgeWidth - 2 * stroke.axis} strokeLinecap="round" strokeLinejoin="round" />
      {wrapText(data.saltBridgeLabel ?? 'Cầu muối', small, X(142)).map((line, i) => (
        <ChemLabel key={i} theme={theme} part="salt-bridge-label" x={X(280)} y={Y(98) + bridgeWidth / 2 + small * (0.95 + i * 1.3)} runs={formulaRuns(line)} fill={colors.textSecondary} fontSize={small} />
      ))}

      {progress > 0 ? (
        <g>
          <polyline data-part="wire" points={`${X(123)},${Y(88)} ${X(123)},${wireY} ${X(437)},${wireY} ${X(437)},${Y(88)}`} fill="none" strokeLinejoin="round" {...wire} />
          {flows.map(([from, to]) => (
            <g key={from}>
              <line data-part="electron-flow" x1={from} y1={wireY} x2={from + (to - from) * 0.62} y2={wireY} {...wire} markerEnd={`url(#${arrowId})`} />
              <g opacity={progress}>
                <ChemLabel theme={theme} part="electron-label" x={(from + to) / 2} y={wireY - small * 0.95} runs={[{ text: 'e' }, { text: '−', script: 'sup' }]} fill={electronInk} fontSize={small} latexMode={latexMode} />
              </g>
            </g>
          ))}
        </g>
      ) : null}
      <circle data-part="voltmeter" cx={X(280)} cy={wireY} r={meter} fill={colors.surface} stroke={colors.highlight} strokeWidth={stroke.axis} />
      <text data-part="voltmeter-reading" x={X(280)} y={wireY + small * 0.34} textAnchor="middle" fill={colors.textPrimary} fontSize={small} fontWeight={600}>
        {reading}
      </text>

      {sides.map(({ side, x, role, sign, signX, label }) => {
        const runs = formulaRuns(label);
        return (
          <g key={side}>
            <text data-part={`${side}-sign`} x={X(signX)} y={Y(96) + large * 0.34} textAnchor="middle" fill={colors.textPrimary} fontSize={large * 1.25} fontWeight={600}>
              {sign}
            </text>
            <ChemLabel theme={theme} part={`${side}-label`} x={X(x)} y={captionY} runs={runs} fill={colors.textPrimary} fontSize={fits(runs, large, X(134) * 2 - 16)} latexMode={latexMode} />
            <text x={X(x)} y={captionY + large * 0.7 + small * 0.95} textAnchor="middle" fill={colors.textSecondary} fontSize={small}>
              {role}
            </text>
          </g>
        );
      })}
      {hasFormula ? (
        <ChemLabel
          theme={theme}
          part="formula"
          x={X(280)}
          y={h - 6 - small * 0.8}
          runs={[
            { text: 'E', italic: true },
            { text: '°' },
            { text: 'pin', script: 'sub' },
            { text: ` = ${formatNumber(cathodePotentialV, 2, true)} − ${parenthesizeNegative(formatNumber(anodePotentialV, 2, true))} = ${formatNumber(cathodePotentialV - anodePotentialV, 2, true)} V` },
          ]}
          fill={colors.textPrimary}
          fontSize={small}
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
}

export const ElectrochemicalCellView = defineDomainVisualView(electrochemicalCellProfile, DrawElectrochemicalCell);
