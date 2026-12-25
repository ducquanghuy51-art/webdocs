import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import type { TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { orbitalBoxProfile } from './catalog.js';
import { countElectrons } from './electrons.js';
import type { OrbitalBoxData, OrbitalOccupancy } from './types.js';

interface PlacedGroup {
  readonly x: number;
  readonly row: number;
  readonly width: number;
}

/** Xếp các nhóm ô từ trái sang phải, hết chỗ thì xuống hàng. */
function flowGroups(widths: readonly number[], room: number, gap: number): { groups: readonly PlacedGroup[]; rowWidths: readonly number[] } {
  const rowWidths: number[] = [0];
  const groups = widths.map((width) => {
    let row = rowWidths.length - 1;
    if (rowWidths[row] > 0 && rowWidths[row] + gap + width > room) {
      rowWidths.push(0);
      row += 1;
    }
    const x = rowWidths[row] === 0 ? 0 : rowWidths[row] + gap;
    rowWidths[row] = x + width;
    return { x, row, width };
  });
  return { groups, rowWidths };
}

/** Mũi tên spin nửa đầu: ngạnh bên phải là chiều lên, bên trái là chiều xuống, nên đọc được cả khi in đen trắng. */
function SpinArrow({ x, y, size, up, color, strokeWidth }: { x: number; y: number; size: number; up: boolean; color: string; strokeWidth: number }) {
  const direction = up ? 1 : -1;
  const reach = size * 0.29 * direction;
  const tip = y - reach;
  return (
    <path
      data-part="electron"
      d={`M ${x} ${y + reach} L ${x} ${tip} L ${x + size * 0.14 * direction} ${tip + size * 0.17 * direction}`}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const upOffset = (box: OrbitalOccupancy) => (box === 'both' ? -0.17 : 0);

/** Các ô lượng tử gom theo phân lớp, mỗi electron là một mũi tên spin. */
function DrawOrbitalBox({ orbitals, core, theme, progress, width, height, title, className, latexMode, description }: OrbitalBoxData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const w = width ?? 580 * unit;
  const margin = 24 * unit;
  const top = title ? 46 : 20 * unit;
  const labelSize = textSizes.label;
  const labelRow = labelSize * 1.7;
  const rowGap = 14 * unit;
  const coreRuns: TextRuns | undefined = core ? [{ text: `[${core}]` }] : undefined;

  const layout = (box: number) => {
    const gap = Math.round(box * 0.1);
    const widths = orbitals.map(({ boxes }) => boxes.length * box + (boxes.length - 1) * gap);
    const flow = flowGroups([...(coreRuns ? [runsWidth(theme, coreRuns, labelSize)] : []), ...widths], w - margin * 2, Math.max(18 * unit, box * 0.5));
    const rows = flow.rowWidths.length;
    return { box, gap, ...flow, total: rows * (box + labelRow) + (rows - 1) * rowGap };
  };
  // Ô to nhất còn nằm gọn trong khung; nhiều phân lớp thì ô nhỏ lại và xuống hàng.
  const limit = height ? height - top - 14 : 270 * unit;
  let fitted = layout(44 * unit);
  while (fitted.box > 20 && fitted.total > limit) fitted = layout(fitted.box - 2);
  const { box, gap, groups, rowWidths, total } = fitted;
  const h = height ?? Math.max(150 * unit, top + total + 14 * unit);
  const startY = top + Math.max(0, (h - top - 14 - total) / 2);
  const placed = (index: number) => {
    const { x, row } = groups[index];
    return { x: (w - rowWidths[row]) / 2 + x, y: startY + row * (box + labelRow + rowGap) };
  };
  const coreAt = placed(0);

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      {coreRuns ? (
        <ChemLabel theme={theme} part="core" x={coreAt.x} y={coreAt.y + box / 2} runs={coreRuns} fill={colors.textPrimary} fontSize={labelSize} textAnchor="start" latexMode={latexMode} />
      ) : null}
      {orbitals.map((orbital, index) => {
        const at = placed(index + (coreRuns ? 1 : 0));
        const groupWidth = groups[index + (coreRuns ? 1 : 0)].width;
        const shown = Math.min(1, Math.max(0, progress * orbitals.length - index));
        const electrons = countElectrons(orbital);
        const label: TextRuns = [{ text: orbital.subshell }, ...(electrons > 0 ? [{ text: String(electrons), script: 'sup' } as const] : [])];
        return (
          <g key={orbital.subshell} data-part="subshell" opacity={0.25 + 0.75 * shown}>
            {orbital.boxes.map((occupancy, boxIndex) => {
              const x = at.x + boxIndex * (box + gap);
              const middle = { x: x + box / 2, y: at.y + box / 2 };
              return (
                <g key={boxIndex}>
                  <rect x={x} y={at.y} width={box} height={box} rx={theme.radius.sm / 2} fill={colors.surface} stroke={colors.axis} strokeWidth={stroke.axis} />
                  {occupancy === 'up' || occupancy === 'both' ? (
                    <SpinArrow x={middle.x + upOffset(occupancy) * box} y={middle.y} size={box} up color={colors.accent} strokeWidth={stroke.axis * 1.25} />
                  ) : null}
                  {occupancy === 'down' || occupancy === 'both' ? (
                    <SpinArrow x={middle.x - upOffset(occupancy) * box} y={middle.y} size={box} up={false} color={colors.secondary} strokeWidth={stroke.axis * 1.25} />
                  ) : null}
                </g>
              );
            })}
            <ChemLabel theme={theme} part="subshell-label" x={at.x + groupWidth / 2} y={at.y + box + labelRow * 0.58} runs={label} fill={colors.textSecondary} fontSize={labelSize} latexMode={latexMode} />
          </g>
        );
      })}
    </SvgFrame>
  );
}

export const OrbitalBoxView = defineDomainVisualView(orbitalBoxProfile, DrawOrbitalBox);
