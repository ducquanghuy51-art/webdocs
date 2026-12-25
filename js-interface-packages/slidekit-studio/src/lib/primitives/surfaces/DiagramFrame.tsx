'use client';

import type { CSSProperties, ReactNode } from 'react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { useSlideTheme } from '../../core/tokens';
import { resolveAspectRatioValue, type DiagramAspectRatio } from '../shared/utils';

export interface DiagramFrameProps {
  /** Interactive SVG, Canvas, or chart element rendered inside the aspect-locked frame. */
  children: ReactNode;
  /** Locks frame proportions (`'16/9'`, `'4/3'`, `'3/2'`, `'1/1'`, `'auto'`, or custom ratio). */
  aspectRatio?: DiagramAspectRatio;
  /** Optional figure label (e.g., `Fig. 2.1`). */
  figureNumber?: string;
  /** Optional explanatory caption displayed beneath the visual frame. */
  caption?: string;
  /** Optional right-aligned legend or interaction hint in the caption bar. */
  meta?: ReactNode;
  /** Optional muted source/scale attribution displayed alongside `meta`. */
  source?: string;
  /** Optional subtle engineering coordinate grid behind children. Defaults to `false`. */
  showGrid?: boolean;
  /** Coordinate grid cell size in px when `showGrid` is enabled. Defaults to `24`. */
  gridStepPx?: number;
  /** Optional Magic Move shared-element identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Accessible label describing the visual diagram. */
  ariaLabel?: string;
  /** Style-neutral outer figure classes supplied by the consuming slide style. */
  className?: string;
  /** Style-neutral viewport classes for the diagram surface itself. */
  viewportClassName?: string;
  /** Optional caption classes supplied by the consuming slide style. */
  captionClassName?: string;
}

/**
 * Style-neutral aspect-ratio-locked frame for hosting SVG diagrams, Canvas visuals,
 * and interactive geometry charts inside fixed 1280×720 slides without layout shift.
 */
export function DiagramFrame({
  children,
  aspectRatio = '16/9',
  figureNumber,
  caption,
  meta,
  source,
  showGrid = false,
  gridStepPx = 24,
  morphId,
  ariaLabel,
  className = '',
  viewportClassName = '',
  captionClassName = '',
}: DiagramFrameProps) {
  const aspectRatioCss = resolveAspectRatioValue(aspectRatio);
  const theme = useSlideTheme();
  const clampedStep = Math.max(12, Math.min(64, Math.round(gridStepPx)));

  const gridLineColor = theme.colors.grid;
  const viewportStyle: CSSProperties = {
    ...(aspectRatioCss ? { aspectRatio: aspectRatioCss } : {}),
    backgroundColor: theme.colors.surfaceElevated,
    borderColor: theme.colors.border,
    borderRadius: `${theme.radius.md}px`,
    ...(showGrid
      ? {
          backgroundImage: `linear-gradient(to right, ${gridLineColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridLineColor} 1px, transparent 1px)`,
          backgroundSize: `${clampedStep}px ${clampedStep}px`,
        }
      : {}),
  };

  const figure = (
    <figure
      aria-label={ariaLabel ?? caption}
      data-testid="diagram-frame"
      data-primitive="diagram-frame"
      data-aspect-ratio={String(aspectRatio)}
      data-show-grid={showGrid ? 'true' : 'false'}
      className={`w-full flex flex-col ${className}`}
    >
      <div
        style={viewportStyle}
        className={`relative w-full overflow-hidden flex items-center justify-center border ${viewportClassName}`}
      >
        {children}
      </div>

      {(figureNumber || caption || meta || source) && (
        <figcaption
          style={{ color: theme.colors.textSecondary }}
          className={`mt-2.5 flex items-baseline justify-between gap-4 text-[13px] leading-[1.45] ${captionClassName}`}
        >
          <div className="flex items-baseline gap-2 min-w-0">
            {figureNumber && (
              <span
                style={{ color: theme.colors.textPrimary }}
                className="font-mono text-[12px] font-semibold tabular-nums shrink-0"
              >
                {figureNumber}
              </span>
            )}
            {caption && <span className="truncate">{caption}</span>}
          </div>
          {(meta || source) && (
            <div
              style={{ color: theme.colors.textSecondary }}
              className="shrink-0 flex items-baseline gap-2 text-[12px]"
            >
              {meta}
              {source && <span className="font-mono text-[11.5px]">{source}</span>}
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {figure}
      </SlideMorphElement>
    );
  }

  return figure;
}
