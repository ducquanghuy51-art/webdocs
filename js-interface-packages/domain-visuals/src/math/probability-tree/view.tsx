import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkOnFill } from '../../figure-colors.js';
import { SvgFrame } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { readableInk } from '../shared/readable-ink.js';
import { isProse, measureMath } from '../shared/math-text.js';
import { probabilityTreeProfile } from './catalog.js';
import type { ProbabilityTreeData, ProbabilityTreeNode } from './types.js';

interface Placed {
  readonly node: ProbabilityTreeNode;
  readonly depth: number;
  /** Vị trí theo chiều ngang của cây (đơn vị: thứ tự lá). */
  readonly order: number;
  readonly parent?: Placed;
}

/** Lá xếp đều theo thứ tự; nút trong nằm giữa các con của nó. */
function placeNodes(root: ProbabilityTreeNode): readonly Placed[] {
  const placed: { node: ProbabilityTreeNode; depth: number; order: number; parent?: Placed }[] = [];
  let leaf = 0;
  const visit = (node: ProbabilityTreeNode, depth: number, parent?: Placed): number => {
    const item = { node, depth, order: 0, parent };
    placed.push(item);
    const children = node.children ?? [];
    item.order = children.length ? children.reduce((sum, child) => sum + visit(child, depth + 1, item), 0) / children.length : leaf++;
    return item.order;
  };
  visit(root, 0);
  return placed;
}

/** Cây xác suất: xác suất có điều kiện trên nhánh, biến cố ở nút, kết cục ở lá. */
function DrawProbabilityTree({
  root,
  orientation = 'horizontal',
  theme,
  progress,
  width,
  height,
  title,
  className,
  latexMode,
  description,
}: ProbabilityTreeData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke, radius } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const size = textSizes.figureLabel;
  const latex = latexMode === 'svg-foreign-object';
  const flat = orientation === 'horizontal';

  const nodes = placeNodes(root);
  const depths = Math.max(1, ...nodes.map((item) => item.depth));
  const leafCount = nodes.filter((item) => !item.node.children?.length).length;
  const isLeaf = (item: Placed) => item.depth > 0 && !item.node.children?.length;
  // KaTeX chừa khoảng rộng hai bên các phép toán tập hợp và dấu quan hệ, nên cộng thêm cho chúng.
  const textWidth = (text: string) => {
    const math = latex && !isProse(text);
    const spaced = math ? (text.match(/[∩∪=|]|\\(?:cap|cup|mid)/g)?.length ?? 0) * size * 0.45 : 0;
    return measureMath(text, size, math).width * (math ? 1.15 : 1) + spaced;
  };
  const pillH = size * 1.9;
  const pillW = (item: Placed) => Math.max(pillH, textWidth(item.node.label) + size);
  const dot = 6 * unit;
  const probabilityW = Math.max(size * 2, ...nodes.map((item) => (item.node.probability ? textWidth(item.node.probability) + size * 0.8 : 0)));
  const probabilityH = nodes.some((item) => item.node.probability?.includes('/')) ? size * 2.6 : size * 1.6;
  const top = title ? 48 : 12;
  const pad = 16;

  const columns = Array.from({ length: depths + 1 }, (_, depth) => nodes.filter((item) => item.depth === depth));
  const columnW = columns.map((column) => Math.max(0, ...column.map((item) => (isLeaf(item) ? dot * 2 : pillW(item)))));
  const outcomeGap = size * 0.9;
  const hasOutcome = nodes.some((item) => isLeaf(item) && item.node.outcome);
  const nameW = Math.max(0, ...nodes.filter(isLeaf).map((item) => textWidth(item.node.label)));
  const outcomeW = Math.max(0, ...nodes.filter(isLeaf).map((item) => (item.node.outcome ? textWidth(item.node.outcome) : 0)));
  // Hướng ngang ghi kết cục sau tên biến cố; hướng dọc ghi ngay dưới tên.
  const leafLabelW = flat ? nameW + (hasOutcome ? outcomeGap + outcomeW : 0) : Math.max(nameW, outcomeW);
  const outcomeRow = !flat && hasOutcome ? size * 1.6 : 0;

  let w: number;
  let h: number;
  let position: (item: Placed) => { x: number; y: number };
  if (flat) {
    const row = Math.max(probabilityH * 1.9, pillH + 10);
    const tail = leafLabelW + 10;
    const minGap = probabilityW * 1.7;
    const needW = pad * 2 + columnW.reduce((sum, value) => sum + value, 0) + minGap * depths + tail;
    w = Math.max(width ?? 560 * unit, needW);
    const gap = minGap + (w - needW) / depths;
    const needH = top + row * leafCount + 12;
    h = Math.max(height ?? 0, needH);
    const span = (h - top - 12) / leafCount;
    const centers = columnW.map((value, depth) => pad + columnW.slice(0, depth).reduce((sum, item) => sum + item + gap, 0) + value / 2);
    position = (item) => ({ x: centers[item.depth], y: top + span * (item.order + 0.5) });
  } else {
    const column = Math.max(probabilityW * 1.5, leafLabelW + 14, ...nodes.map((item) => (isLeaf(item) ? 0 : pillW(item) + 10)));
    w = Math.max(width ?? 560 * unit, column * leafCount + pad * 2);
    const level = probabilityH * 2 + pillH + 12;
    const needH = top + pillH + level * depths + size * 2.4 + outcomeRow;
    h = Math.max(height ?? 0, needH);
    const gap = (h - top - pillH - size * 2.4 - outcomeRow) / depths;
    const span = (w - pad * 2) / leafCount;
    position = (item) => ({ x: pad + span * (item.order + 0.5), y: top + pillH / 2 + gap * item.depth });
  }

  /** Nhánh nối mép nút cha với mép nút con, theo chiều phát triển của cây. */
  const edge = (item: Placed) => {
    const from = position(item.parent!);
    const to = position(item);
    const reach = isLeaf(item) ? dot : flat ? pillW(item) / 2 : pillH / 2;
    return flat
      ? { x1: from.x + pillW(item.parent!) / 2, y1: from.y, x2: to.x - reach, y2: to.y }
      : { x1: from.x, y1: from.y + pillH / 2, x2: to.x, y2: to.y - reach };
  };
  const opacity = (depth: number) => Math.max(0, Math.min(1, progress * (depths + 0.5) - (depth - 1)));

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      {nodes.map((item, i) => {
        if (!item.parent) return null;
        const line = edge(item);
        const emphasis = item.node.emphasis;
        const color = emphasis ? colors.highlight : colors.secondary;
        // Nhãn đặt gần phía con để các nhánh cùng gốc đã tách xa nhau.
        const at = 0.6;
        const mx = line.x1 + (line.x2 - line.x1) * at;
        const my = line.y1 + (line.y2 - line.y1) * at;
        const text = item.node.probability;
        const boxW = text ? textWidth(text) + size * 0.8 : 0;
        return (
          <g key={item.node.id} opacity={opacity(item.depth)}>
            <line data-part={`branch-${i}`} {...line} stroke={color} strokeWidth={emphasis ? stroke.emphasis : stroke.axis} strokeLinecap="round" />
            {text ? (
              <g>
                <rect x={mx - boxW / 2} y={my - probabilityH / 2} width={boxW} height={probabilityH} rx={radius.sm} fill={colors.background} stroke={color} strokeWidth={emphasis ? stroke.primary : stroke.grid} />
                <MathTextLabel part={`probability-${i}`} x={mx} y={my} text={text} fill={readableInk(theme, color)} fontSize={size} fontWeight={emphasis ? 800 : 600} latexMode={latexMode} />
              </g>
            ) : null}
          </g>
        );
      })}
      {nodes.map((item) => {
        const { x, y } = position(item);
        const emphasis = item.node.emphasis;
        const color = emphasis ? colors.highlight : item.depth === 0 ? colors.accent : colors.textPrimary;
        const { label } = item.node;
        if (isLeaf(item)) {
          return (
            <g key={item.node.id}>
              <circle data-part="node" cx={x} cy={y} r={dot} fill={emphasis ? colors.highlight : colors.surface} stroke={color} strokeWidth={stroke.axis} />
              <MathTextLabel
                part="node-label"
                x={flat ? x + dot + 6 : x}
                y={flat ? y : y + dot + size}
                text={label}
                textAnchor={flat ? 'start' : 'middle'}
                fill={emphasis ? readableInk(theme, colors.highlight) : colors.textPrimary}
                fontSize={size}
                fontWeight={emphasis ? 800 : 600}
                latexMode={latexMode}
              />
              {item.node.outcome ? (
                <MathTextLabel
                  part="outcome"
                  x={flat ? x + dot + 6 + nameW + outcomeGap : x}
                  y={flat ? y : y + dot + size + outcomeRow}
                  text={item.node.outcome}
                  textAnchor={flat ? 'start' : 'middle'}
                  fill={emphasis ? readableInk(theme, colors.highlight) : colors.textSecondary}
                  fontSize={size}
                  fontWeight={emphasis ? 800 : 600}
                  latexMode={latexMode}
                />
              ) : null}
            </g>
          );
        }
        return (
          <g key={item.node.id}>
            <rect data-part="node" x={x - pillW(item) / 2} y={y - pillH / 2} width={pillW(item)} height={pillH} rx={pillH / 2} fill={emphasis ? colors.highlight : colors.surface} stroke={color} strokeWidth={stroke.axis} />
            <MathTextLabel part="node-label" x={x} y={y} text={label} fill={emphasis ? inkOnFill(theme, colors.highlight) : color} fontSize={size} fontWeight={700} latexMode={latexMode} />
          </g>
        );
      })}
    </SvgFrame>
  );
}

export const ProbabilityTreeView = defineDomainVisualView(probabilityTreeProfile, DrawProbabilityTree);
