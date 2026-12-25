import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { seriesLineStyle } from '../../figure-colors.js';
import { SvgFrame, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { isProse, measureMath } from '../shared/math-text.js';
import { vennProbabilityProfile } from './catalog.js';
import type { VennProbabilityData } from './types.js';
import { isUnionLabel, nestedSets, unionFormula, vennNumbers } from './values.js';

/** Biểu đồ Venn hai hoặc ba biến cố: tên và giá trị ghi ngoài hình tròn, phần giao được chỉ riêng. */
function DrawVennProbability(props: VennProbabilityData & DomainVisualDrawProps) {
  const {
    sets,
    intersectionLabel,
    universeLabel = 'Ω',
    emphasizeIntersection = true,
    theme,
    progress,
    width,
    height,
    title,
    className,
    idPrefix,
    latexMode,
    description,
  } = props;
  const { colors, textSizes, stroke, radius } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const w = width ?? 560 * unit;
  const h = height ?? 440 * unit;
  const size = textSizes.figureLabel;
  const latex = latexMode === 'svg-foreign-object';
  const id = useSvgId('venn', idPrefix);
  const three = sets.length === 3;
  const textWidth = (text: string, fontSize = size) => {
    const math = latex && !isProse(text);
    const spaced = math ? (text.match(/[∩∪=+−]/g)?.length ?? 0) * fontSize * 0.55 : 0;
    return measureMath(text, fontSize, math).width * (math ? 1.16 : 1) + spaced;
  };

  const formula = unionFormula(props);
  const top = title ? 46 : 8;
  const boxX = 10;
  const boxW = w - 20;
  const boxH = h - top - 10 - (formula ? size * 2.4 : 0);
  const headerH = textSizes.label * 1.5 + (sets.some((set) => set.value) ? size * 1.6 : 0);
  const headerW = sets.map((set) => Math.max(textWidth(set.label, textSizes.label), set.value ? textWidth(set.value) : 0));
  const pillW = intersectionLabel ? textWidth(intersectionLabel) + size : 0;
  const pillH = size * 2;
  const cx = w / 2;

  // Ba biến cố: hai bên hình tròn dưới dành cho tên biến cố thứ ba và nhãn phần giao.
  const sideNeed = three ? Math.max(headerW[2], pillW) + 16 : 0;
  const bottomH = three ? 0 : intersectionLabel ? pillH + 22 : 8;
  const inside = boxH - headerH - bottomH - 24;
  const r = Math.max(
    40,
    Math.min(inside / (three ? 2.8 : 2), (boxW / 2 - 12) / (three ? 1.5 : 1.56), three ? boxW / 2 - sideNeed - 8 : Infinity),
  );
  const offset = r * 0.56;
  const { intersection } = vennNumbers(props);
  const disjoint = !three && intersection === 0;
  const spread = disjoint ? r * 1.08 : offset * (three ? 0.9 : 1);
  const nested = nestedSets(props);
  // Biến cố con: hình tròn nhỏ nằm trọn trong hình tròn lớn; hai biến cố trùng nhau thì hai viền sát nhau.
  const innerRadius = nested?.equal ? r - 7 : r * 0.54;
  const radii = sets.map((_, i) => (nested && i === nested.inner ? innerRadius : r));
  const union = isUnionLabel(intersectionLabel);
  const used = three ? r * 2 + offset * 1.3 : r * 2;
  const cy = top + headerH + 12 + r + Math.max(0, inside - used) / 2;
  const centers = nested
    ? sets.map((_, i) => ({ x: cx + (i === nested.inner && !nested.equal ? r * 0.32 : 0), y: cy }))
    : three
      ? [
        { x: cx - spread, y: cy },
        { x: cx + spread, y: cy },
        { x: cx, y: cy + offset * 1.3 },
      ]
    : [
        { x: cx - spread, y: cy },
        { x: cx + spread, y: cy },
      ];
  const headers = centers.map((center, i) => {
    if (three && i === 2) return { x: cx - r - 10 - headerW[2] / 2, y: center.y + r * 0.45 };
    const half = headerW[i] / 2;
    // Hai hình tròn lồng nhau thì tên biến cố chứa đứng bên trái, tên biến cố con bên phải.
    const left = nested ? i === nested.outer : i === 0;
    const wanted = (nested ? cx : center.x) + (left ? -1 : 1) * r * (nested ? 0.8 : 0.3);
    const x = left ? Math.max(boxX + half + 8, Math.min(wanted, cx - half - 6)) : Math.min(boxX + boxW - half - 8, Math.max(wanted, cx + half + 6));
    return { x, y: center.y - r - headerH + textSizes.label * 0.6 };
  });
  const anchor = three ? { x: cx, y: cy + offset * 0.42 } : nested ? { x: centers[nested.inner].x, y: cy + innerRadius * 0.45 } : { x: cx, y: cy + r * 0.3 };
  const pill = three ? { x: cx + r + 10 + pillW / 2, y: cy + offset * 1.3 + r * 0.45 } : { x: cx, y: cy + r + 16 + pillH / 2 };
  const shown = progress > 0.4 ? 1 : 0;

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        {centers.map((center, i) => (
          <clipPath key={i} id={`${id}-clip${i}`}>
            <circle cx={center.x} cy={center.y} r={radii[i] * progress} />
          </clipPath>
        ))}
        <pattern id={`${id}-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={colors.highlight} strokeWidth="3" />
        </pattern>
      </defs>
      <rect data-part="universe" x={boxX} y={top} width={boxW} height={boxH} rx={radius.lg} fill={colors.surface} stroke={colors.borderStrong} strokeWidth={stroke.axis} />
      <MathTextLabel part="universe-label" x={boxX + 14} y={top + textSizes.label} text={universeLabel} textAnchor="start" fill={colors.textSecondary} fontSize={textSizes.label} latexMode={latexMode} />

      {centers.map((center, i) => (
        <circle key={i} data-part="set" cx={center.x} cy={center.y} r={radii[i] * progress} fill={colors.series[i]} fillOpacity={0.12} />
      ))}
      {emphasizeIntersection && !disjoint && !union && intersectionLabel !== undefined ? (
        <g data-part="intersection" opacity={shown}>
          {centers.reduceRight(
            (inner, _, i) => <g clipPath={`url(#${id}-clip${i})`}>{inner}</g>,
            <rect x={boxX} y={top} width={boxW} height={boxH} fill={`url(#${id}-hatch)`} fillOpacity={0.6} />,
          )}
        </g>
      ) : null}
      {centers.map((center, i) => (
        <circle key={i} cx={center.x} cy={center.y} r={radii[i] * progress} fill="none" {...seriesLineStyle(theme, i)} />
      ))}

      {centers.map((_, i) => {
        const set = sets[i];
        return (
          <g key={i} opacity={progress}>
            {nested && i === nested.inner ? (
              <line
                x1={headers[i].x}
                y1={headers[i].y + textSizes.label * 0.75 + (set.value ? size * 1.6 : 0)}
                x2={centers[i].x + radii[i] * 0.5}
                y2={centers[i].y - radii[i] * 0.866}
                stroke={colors.textSecondary}
                strokeWidth={stroke.grid}
              />
            ) : null}
            {/* Mẫu nét cạnh tên để nối tên với đúng hình tròn khi in đen trắng. */}
            <line
              x1={headers[i].x - textWidth(set.label, textSizes.label) / 2 - 30}
              y1={headers[i].y}
              x2={headers[i].x - textWidth(set.label, textSizes.label) / 2 - 8}
              y2={headers[i].y}
              {...seriesLineStyle(theme, i)}
            />
            <MathTextLabel part="set-label" x={headers[i].x} y={headers[i].y} text={set.label} fill={colors.textPrimary} fontSize={textSizes.label} fontWeight={800} latexMode={latexMode} />
            {set.value ? (
              <MathTextLabel part="set-value" x={headers[i].x} y={headers[i].y + textSizes.label * 0.75 + size * 0.75} text={set.value} fill={colors.textPrimary} fontSize={size} latexMode={latexMode} />
            ) : null}
          </g>
        );
      })}

      {intersectionLabel ? (
        <g opacity={shown}>
          {disjoint || union ? null : (
            <g>
              <line x1={anchor.x} y1={anchor.y} x2={three ? pill.x - pillW / 2 : pill.x} y2={three ? pill.y : pill.y - pillH / 2} stroke={colors.textPrimary} strokeWidth={stroke.axis} />
              <circle cx={anchor.x} cy={anchor.y} r={3.5 * unit} fill={colors.textPrimary} />
            </g>
          )}
          <rect x={pill.x - pillW / 2} y={pill.y - pillH / 2} width={pillW} height={pillH} rx={radius.sm} fill={colors.background} stroke={colors.highlight} strokeWidth={stroke.primary} />
          <MathTextLabel part="intersection-label" x={pill.x} y={pill.y} text={intersectionLabel} fill={colors.textPrimary} fontSize={size} fontWeight={700} latexMode={latexMode} />
        </g>
      ) : null}

      {formula ? (
        <MathTextLabel part="formula" x={cx} y={h - size * 1.3} text={formula} fill={colors.textPrimary} fontSize={size} fontWeight={700} latexMode={latexMode} />
      ) : null}
    </SvgFrame>
  );
}

export const VennProbabilityView = defineDomainVisualView(vennProbabilityProfile, DrawVennProbability);
