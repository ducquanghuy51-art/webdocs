import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { estimateTextWidth } from '../../label-layout.js';
import { SvgFrame } from '../../svg-frame.js';
import { electronConfigRuns, type TextRuns } from '../shared/chem-notation.js';
import { ChemLabel } from '../shared/chem-text.js';
import { SHELL_NAMES, chargeText } from '../shared/elements.js';
import { bohrAtomProfile } from './catalog.js';
import type { BohrAtomData } from './types.js';

/** Hạt nhân và các lớp electron đồng tâm; electron cách đều nhau trên từng lớp. */
function DrawBohrAtom({
  symbol,
  atomicNumber,
  shells,
  charge = 0,
  condensedNotation,
  theme,
  progress,
  width,
  height,
  title,
  className,
  latexMode,
  description,
}: BohrAtomData & DomainVisualDrawProps) {
  const { colors, textSizes, stroke } = theme;
  const unit = theme.medium === 'video' ? 1.5 : 1;
  const w = width ?? 360 * unit;
  const h = height ?? 360 * unit;
  const smallest = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;

  const counts = shells.map((count, index) => `${SHELL_NAMES[index]} ${count}`).join('  ·  ');
  const countSize = Math.max(smallest, Math.min(textSizes.figureLabel, ((w - 24) / estimateTextWidth(counts, 1))));
  const lineHeight = textSizes.label * 1.5;
  const notationY = h - 8 - lineHeight / 2;
  const countsY = condensedNotation ? notationY - lineHeight : notationY;

  const top = title ? 40 : 12;
  const bottom = h - 8 - lineHeight * (condensedNotation ? 2 : 1) - 4;
  const electronRadius = 4.5 * unit;
  const center = { x: w / 2, y: (top + bottom) / 2 };
  const outer = Math.min(w - 24, bottom - top) / 2 - electronRadius;

  const symbolRuns: TextRuns = [{ text: symbol }, ...(charge ? [{ text: chargeText(charge), script: 'sup' } as const] : [])];
  const zText = `Z = ${atomicNumber}`;
  // Hạt nhân đủ rộng để dòng Z không chạm viền.
  const nucleus = Math.max(24 * unit, Math.hypot(estimateTextWidth(zText, smallest) / 2 + 2, smallest * 1.35));
  const step = (outer - nucleus) / shells.length;

  return (
    <SvgFrame theme={theme} width={w} height={h} title={title} ariaLabel={description} className={className}>
      {shells.map((count, shell) => {
        const radius = nucleus + step * (shell + 1);
        return (
          <g key={shell}>
            <circle data-part="shell" cx={center.x} cy={center.y} r={radius} fill="none" stroke={colors.borderStrong} strokeWidth={stroke.grid} />
            {Array.from({ length: Math.round(count * progress) }, (_, index) => {
              const angle = (2 * Math.PI * index) / count - Math.PI / 2;
              return (
                <circle
                  key={index}
                  data-part="electron"
                  cx={center.x + Math.cos(angle) * radius}
                  cy={center.y + Math.sin(angle) * radius}
                  r={electronRadius}
                  fill={colors.highlight}
                  stroke={colors.background}
                  strokeWidth={1.2 * unit}
                />
              );
            })}
          </g>
        );
      })}

      <circle data-part="nucleus" cx={center.x} cy={center.y} r={nucleus} fill={colors.accent} />
      <ChemLabel theme={theme} x={center.x} y={center.y - smallest * 0.5} runs={symbolRuns} fill={colors.textOnAccent} fontSize={textSizes.label} />
      <text x={center.x} y={center.y + smallest * 1.15} textAnchor="middle" fill={colors.textOnAccent} fontSize={smallest} fontWeight={600}>
        {zText}
      </text>

      <text data-part="shell-counts" x={center.x} y={countsY} textAnchor="middle" dominantBaseline="middle" fill={colors.textSecondary} fontSize={countSize} style={{ whiteSpace: 'pre' }}>
        {counts}
      </text>
      {condensedNotation ? (
        <ChemLabel
          theme={theme}
          part="notation"
          x={center.x}
          y={notationY}
          runs={electronConfigRuns(condensedNotation)}
          fill={colors.textPrimary}
          fontSize={textSizes.label}
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
}

export const BohrAtomView = defineDomainVisualView(bohrAtomProfile, DrawBohrAtom);
