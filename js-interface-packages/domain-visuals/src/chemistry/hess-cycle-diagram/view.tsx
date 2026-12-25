import type { Point2D } from '../../geometry-utils.js';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import type { Box, Segment } from '../../label-layout.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { formulaRuns, quantityRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel, runsWidth } from '../shared/chem-text.js';
import { findFreeSpot } from '../shared/free-spot.js';
import { hessCycleDiagramProfile } from './catalog.js';
import { enthalpyDigits, hessEquation, stepText } from './model.js';
import type { HessCycleDiagramData } from './types.js';

/** Gom các mẩu chữ thành dòng không rộng quá `room`; mẩu quá dài đứng riêng một dòng. */
function packLines(pieces: readonly string[], room: number, measure: (text: string) => number): readonly string[] {
  return pieces.reduce<string[]>((lines, piece) => {
    const joined = lines.length > 0 ? `${lines[lines.length - 1]} ${piece}` : piece;
    return lines.length > 0 && measure(joined) <= room ? [...lines.slice(0, -1), joined] : [...lines, piece];
  }, []);
}

/** Trạng thái xếp theo chiều kim đồng hồ: hàng trên từ trái sang, hàng dưới từ phải sang. */
function layoutStates(sizes: readonly { readonly width: number; readonly height: number }[], area: Box, lift: number): readonly Box[] {
  const topCount = Math.ceil(sizes.length / 2);
  const rows = sizes.length === 2 ? [[0, 1]] : [sizes.slice(0, topCount).map((_, i) => i), sizes.slice(topCount).map((_, i) => sizes.length - 1 - i)];
  const boxes: Box[] = [];
  rows.forEach((row, rowIndex) => {
    const tallest = Math.max(...row.map((i) => sizes[i].height));
    const edge = rowIndex === 0 ? area.y + tallest / 2 : area.y + area.height - tallest / 2;
    row.forEach((state, column) => {
      const { width, height } = sizes[state];
      // Hàng ba ô: ô giữa nằm phía ngoài để mũi tên nối hai ô bên không đâm qua nó.
      const inward = row.length === 3 && column !== 1 ? lift : 0;
      const centerY = rows.length === 1 ? area.y + area.height / 2 : edge + (rowIndex === 0 ? inward : -inward);
      const x = row.length === 1 ? area.x + (area.width - width) / 2 : area.x + ((area.width - width) * column) / (row.length - 1);
      boxes[state] = { x, y: centerY - height / 2, width, height };
    });
  });
  return boxes;
}

/** Quãng đi từ tâm hộp ra tới viền theo hướng `(ux, uy)`, khi xuất phát ở điểm `from` trong hộp. */
function exitDistance(box: Box, from: Point2D, ux: number, uy: number): number {
  const along = (start: number, low: number, size: number, step: number) =>
    Math.abs(step) < 1e-6 ? Infinity : ((step > 0 ? low + size : low) - start) / step;
  return Math.max(0, Math.min(along(from.x, box.x, box.width, ux), along(from.y, box.y, box.height, uy)));
}

/** Chu trình Hess: tổng biến thiên enthalpy giữa hai trạng thái không phụ thuộc đường đi. */
function DrawHessCycleDiagram({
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
}: HessCycleDiagramData & DomainVisualDrawProps) {
  const { states, steps, enthalpyUnit = 'kJ' } = data;
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const { figureLabel: small, label: large } = textSizes;
  const arrowId = useSvgId('step-arrow', idPrefix);
  const w = width ?? 560 * unit;
  const margin = 16 * unit;

  const equation = hessEquation(data);
  const equationLines = equation ? packLines(equation, w - margin * 2, (text) => runsWidth(theme, quantityRuns(text), large)) : [];
  const footer = equationLines.length > 0 ? equationLines.length * large * 1.5 + 6 : 0;
  const threeColumns = states.length > 4;
  const top = (title ? 34 * unit : 0) + margin;
  const h = height ?? top + (states.length === 2 ? 130 : threeColumns ? 370 : 250) * unit + margin + footer;

  const boxRoom = w * (threeColumns ? 0.27 : 0.36) - 20 * unit;
  const stateLines = states.map((state) =>
    packLines(
      state.split(/\s\+\s/).map((part, i) => (i === 0 ? part : `+ ${part}`)),
      boxRoom,
      (text) => runsWidth(theme, formulaRuns(text), large),
    ).map((line) => formulaRuns(line)),
  );
  const lineHeight = large * 1.4;
  const boxes = layoutStates(
    stateLines.map((lines) => ({
      width: Math.max(...lines.map((line) => runsWidth(theme, line, large)), 60 * unit) + 24 * unit,
      height: Math.max(42 * unit, lines.length * lineHeight + 14 * unit),
    })),
    { x: margin, y: top, width: w - margin * 2, height: h - top - margin - footer },
    lineHeight * 2 + 24 * unit,
  );
  const center = (box: Box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

  const arrows = steps.map(({ from, to }, index) => {
    const twins = steps.flatMap((step, i) => ((step.from === from && step.to === to) || (step.from === to && step.to === from) ? [i] : []));
    const [a, b] = [center(boxes[from]), center(boxes[to])];
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [ux, uy] = [(b.x - a.x) / length, (b.y - a.y) / length];
    // Hai mũi tên cùng cặp trạng thái nằm song song, mỗi mũi tên một phía của đường nối tâm.
    const side = (twins.length > 1 ? (twins.indexOf(index) === 0 ? 1 : -1) : 0) * (from < to ? 1 : -1);
    const shift = { x: uy * side * 11 * unit, y: -ux * side * 11 * unit };
    const [p, q] = [a, b].map((point) => ({ x: point.x + shift.x, y: point.y + shift.y }));
    const [leave, arrive] = [exitDistance(boxes[from], p, ux, uy) + 4 * unit, exitDistance(boxes[to], q, -ux, -uy) + 5 * unit];
    const start = { x: p.x + ux * leave, y: p.y + uy * leave };
    const end = { x: q.x - ux * arrive, y: q.y - uy * arrive };
    const middle = { x: (start.x + end.x) / 2 + shift.x * 0.6, y: (start.y + end.y) / 2 + shift.y * 0.6 };
    return { start, end, middle };
  });
  const segments: readonly Segment[] = arrows.map(({ start, end }) => [start, end]);
  const taken: Box[] = [...boxes];
  const bounds = { x: 6, y: title ? 34 * unit : 4, width: w - 12, height: h - footer - 4 - (title ? 34 * unit : 4) };
  const digits = enthalpyDigits(steps);
  const labels = steps.map((step, i) => {
    const pieces = stepText(step, digits, enthalpyUnit);
    const place = (texts: readonly string[]) => {
      const lines: readonly TextRuns[] = texts.map(quantityRuns);
      const spot = findFreeSpot({
        width: Math.max(...lines.map((line) => runsWidth(theme, line, small))) + 4,
        height: lines.length * small * 1.4,
        bounds,
        segments,
        boxes: taken,
        near: arrows[i].middle,
        enough: 4 * unit,
      });
      return spot && { ...spot, lines };
    };
    const [flat, stacked] = [place([pieces.join(' ')]), pieces.length > 1 ? place(pieces) : undefined];
    const crowded = !flat || flat.clearance < 2 * unit || flat.distance > small * 1.5;
    const label = crowded && stacked && (!flat || stacked.clearance > flat.clearance + unit || stacked.distance < flat.distance) ? stacked : flat;
    if (label) taken.push(label.box);
    return label;
  });

  const settle = Math.max(0, Math.min(1, (progress - 0.75) * 4));
  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
      </defs>
      {progress > 0
        ? arrows.map(({ start, end }, i) => (
            <line
              key={i}
              data-part="step"
              x1={start.x}
              y1={start.y}
              x2={start.x + (end.x - start.x) * progress}
              y2={start.y + (end.y - start.y) * progress}
              stroke={steps[i].emphasis ? colors.highlight : colors.accent}
              strokeWidth={stroke.primary * (steps[i].emphasis ? 1.7 : 0.8)}
              markerEnd={progress >= 0.25 ? `url(#${arrowId})` : undefined}
            />
          ))
        : null}
      {boxes.map((box, i) => (
        <g key={i}>
          <rect data-part="state" {...box} rx={8 * unit} fill={colors.surface} stroke={colors.borderStrong} strokeWidth={stroke.axis} />
          {stateLines[i].map((runs, line) => (
            <ChemLabel
              key={line}
              theme={theme}
              part="state-label"
              x={box.x + box.width / 2}
              y={box.y + box.height / 2 + (line - (stateLines[i].length - 1) / 2) * lineHeight}
              runs={runs}
              fill={colors.textPrimary}
              fontSize={large}
              latexMode={latexMode}
            />
          ))}
        </g>
      ))}
      {labels.map((label, i) =>
        label ? (
          <g key={i} data-part="step-label">
            {label.lines.map((runs, line) => (
              <ChemLabel
                key={line}
                theme={theme}
                x={label.x}
                y={label.y + (line - (label.lines.length - 1) / 2) * small * 1.4}
                runs={runs}
                fill={steps[i].emphasis ? inkFromColor(theme, colors.highlight) : colors.accent}
                fontSize={small}
                latexMode={latexMode}
              />
            ))}
          </g>
        ) : null,
      )}
      {settle > 0 && equationLines.length > 0 ? (
        <g data-part="equation" opacity={settle}>
          {equationLines.map((line, i) => (
            <ChemLabel
              key={i}
              theme={theme}
              x={w / 2}
              y={h - footer + large * (0.75 + i * 1.5)}
              runs={equationRuns(line)}
              fill={colors.textPrimary}
              fontSize={large}
              latexMode={latexMode}
            />
          ))}
        </g>
      ) : null}
    </SvgFrame>
  );
}

/** Đẳng thức nhiều ký hiệu ΔH: mỗi ký hiệu in nghiêng chữ H như trên mũi tên. */
function equationRuns(line: string): TextRuns {
  return line.split(/(?=Δ|\\Delta)/).flatMap((piece) => {
    const trailing = piece.match(/\s+$/)?.[0] ?? '';
    return trailing ? [...quantityRuns(piece), { text: '\u00a0' }] : quantityRuns(piece);
  });
}

export const HessCycleDiagramView = defineDomainVisualView(hessCycleDiagramProfile, DrawHessCycleDiagram);
