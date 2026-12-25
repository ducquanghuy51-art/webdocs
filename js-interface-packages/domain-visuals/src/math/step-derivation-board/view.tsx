import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { SvgFrame } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { isProse, measureMath } from '../shared/math-text.js';
import { breakFormula, wrapWords } from './breaks.js';
import { stepDerivationBoardProfile } from './catalog.js';
import type { StepDerivationBoardData } from './types.js';

/** Bảng biến đổi từng bước: mỗi thẻ gồm biểu thức và lý do biến đổi, lộ dần theo progress. */
function DrawStepDerivationBoard({
  steps,
  activeStep,
  theme,
  progress,
  width,
  height,
  title,
  className,
  latexMode,
  description,
}: StepDerivationBoardData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke, radius } = theme;
  const unit = theme.medium === 'video' ? 1.35 : 1;
  const w = width ?? 560 * unit;
  const latex = latexMode === 'svg-foreign-object';
  const size = textSizes.label;
  const small = textSizes.figureLabel;
  const badge = small * 0.8;
  const axisX = 16 + badge + 8;
  const textX = axisX + badge + 14;
  const room = w - textX - 28;
  const pad = small * 0.7;
  const gap = 10;

  let y = title ? 48 : 12;
  const cards = steps.map((step) => {
    // Dòng tiếp theo của công thức thụt vào; công thức không ngắt được thì thu chữ tới cỡ nhỏ nhất của nhãn.
    const fits = (fontSize: number) => (line: string) => measureMath(line, fontSize, latex).width <= room - fontSize;
    const lines = breakFormula(step.expression, fits(size));
    const widest = Math.max(...lines.map((line) => measureMath(line, size, latex).width + size));
    const fontSize = widest <= room ? size : Math.max(small, Math.floor((size * room) / widest));
    let at = y + pad;
    const formula = lines.map((text, index) => {
      const lineHeight = Math.max(measureMath(text, fontSize, latex && !isProse(text)).height + 6, fontSize * 1.5);
      const line = { text, x: textX + (index ? fontSize : 0), y: at + lineHeight / 2 };
      at += lineHeight;
      return line;
    });
    const reason = step.reason ? wrapWords(step.reason, room, small).map((text, i) => ({ text, y: at + small * (0.75 + i * 1.4) })) : [];
    at += reason.length * small * 1.4;
    const card = { y, height: at + pad - y, formula, fontSize, reason };
    y = at + pad + gap;
    return card;
  });
  const needed = y - gap + 12;
  const needWidth = Math.max(w, ...cards.flatMap((card) => card.formula.map((line) => line.x + measureMath(line.text, card.fontSize, latex).width + 28)));
  const shown = progress * steps.length;
  const current = activeStep ?? Math.max(0, Math.min(steps.length - 1, Math.ceil(shown) - 1));
  const center = (card: (typeof cards)[number]) => card.y + card.height / 2;

  return (
    <SvgFrame theme={theme} width={needWidth} height={Math.max(height ?? 0, needed)} title={title} ariaLabel={description} className={className}>
      {steps.length > 1 ? (
        <line x1={axisX} y1={center(cards[0])} x2={axisX} y2={center(cards[cards.length - 1])} stroke={colors.border} strokeWidth={stroke.axis} />
      ) : null}
      {cards.map((card, i) => {
        const active = i === current;
        return (
          <g key={i} opacity={Math.max(0, Math.min(1, shown - i))}>
            <rect
              data-part="step-card"
              x={8}
              y={card.y}
              width={needWidth - 16}
              height={card.height}
              rx={radius.md}
              fill={colors.surface}
              stroke={active ? colors.accent : colors.border}
              strokeWidth={active ? stroke.emphasis : stroke.grid}
            />
            {active ? <rect x={8} y={card.y + 6} width={5} height={card.height - 12} rx={2} fill={colors.accent} /> : null}
            <circle cx={axisX} cy={center(card)} r={badge} fill={active ? colors.accent : colors.surface} stroke={active ? colors.accent : colors.textSecondary} strokeWidth={stroke.axis} />
            <text data-part="step-number" x={axisX} y={center(card) + small * 0.35} textAnchor="middle" fill={active ? colors.textOnAccent : colors.textSecondary} fontSize={small} fontWeight={700}>
              {i + 1}
            </text>
            {card.formula.map((line, j) => (
              <MathTextLabel
                key={j}
                part="expression"
                x={line.x}
                y={line.y}
                text={line.text}
                textAnchor="start"
                fill={colors.textPrimary}
                fontSize={card.fontSize}
                fontWeight={active ? 700 : 500}
                latexMode={latexMode}
              />
            ))}
            {card.reason.map((line, j) => (
              <text key={j} data-part="reason" x={textX} y={line.y + small * 0.35} fill={colors.textSecondary} fontSize={small}>
                {line.text}
              </text>
            ))}
          </g>
        );
      })}
    </SvgFrame>
  );
}

export const StepDerivationBoardView = defineDomainVisualView(stepDerivationBoardProfile, DrawStepDerivationBoard);
