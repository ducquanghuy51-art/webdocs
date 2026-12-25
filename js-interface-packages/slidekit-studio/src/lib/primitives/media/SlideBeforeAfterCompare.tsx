'use client';

import { useRef, useState } from 'react';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideMorph, useSlideReveal } from '../surfaces/slide-step';

export type SlideBeforeAfterCompareProps = CorePrimitiveProps<'slide', 'BeforeAfterCompare'>;

const STEP_SPLIT_POSITIONS = [22, 50, 78];

/** Vạch kéo so sánh trước và sau, bằng chuột, bàn phím hoặc theo ba bước của slide; in ra ở giữa. */
export function SlideBeforeAfterCompare({
  before,
  after,
  beforeLabel = 'Trước',
  afterLabel = 'Sau',
  initialPosition = 50,
  title,
  caption,
  stepSync = false,
  activeStep,
  morphId,
  printMode,
  className = '',
  style,
}: SlideBeforeAfterCompareProps) {
  const reveal = useSlideReveal(3, { stepSync, activeStep, printMode });
  const effectivePrintMode = reveal.printing;
  const theme = useSlideTheme();

  const containerRef = useRef<HTMLDivElement>(null);
  const [dragPosition, setDragPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const resolvedPosition = effectivePrintMode
    ? 50
    : reveal.controlled && reveal.step > 0
      ? STEP_SPLIT_POSITIONS[Math.min(reveal.step, STEP_SPLIT_POSITIONS.length) - 1]
      : dragPosition;

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setDragPosition(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const card = (
    <div
      data-testid="before-after-compare"
      data-primitive="slide-before-after-compare"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
        ...style,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2.5 ${className}`}
    >
      {title && (
        <div className="flex items-baseline justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div style={{ fontSize: theme.textSizes.label }} className="font-semibold truncate">
              {title}
            </div>
          </div>
          <span
            style={{
              color: theme.colors.textSecondary,
              fontFamily: theme.fonts.mono,
              fontSize: theme.textSizes.figureLabel,
            }}
            className="tabular-nums shrink-0"
          >
            {Math.round(resolvedPosition)}% / {Math.round(100 - resolvedPosition)}%
          </span>
        </div>
      )}

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          if (effectivePrintMode || stepSync) return;
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        style={{
          borderColor: theme.colors.border,
          borderRadius: `${Math.max(4, theme.radius.md - 2)}px`,
        }}
        className={`relative flex-1 min-h-[150px] border overflow-hidden select-none ${
          effectivePrintMode || stepSync ? 'cursor-default' : 'cursor-ew-resize'
        }`}
      >
        {/* Base Layer: After (Right) */}
        <div className="absolute inset-0">{after}</div>

        {/* Clipped Layer: Before (Left) */}
        <div
          style={{
            clipPath: `inset(0 ${100 - resolvedPosition}% 0 0)`,
            transition: isDragging ? 'none' : 'clip-path 240ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-0"
        >
          {before}
        </div>

        {/* Corner Labels */}
        <span
          style={{
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            color: theme.colors.textPrimary,
            fontSize: theme.textSizes.figureLabel,
          }}
          className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 font-semibold border rounded-[4px]"
        >
          {beforeLabel}
        </span>
        <span
          style={{
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.accent,
            color: theme.colors.accent,
            fontSize: theme.textSizes.figureLabel,
          }}
          className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 font-semibold border rounded-[4px]"
        >
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          role="slider"
          aria-label="Vị trí rèm so sánh Trước và Sau"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(resolvedPosition)}
          tabIndex={effectivePrintMode || stepSync ? -1 : 0}
          onKeyDown={(e) => {
            if (effectivePrintMode || stepSync) return;
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setDragPosition((p) => Math.max(8, p - 5));
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              setDragPosition((p) => Math.min(92, p + 5));
            }
          }}
          style={{
            left: `${resolvedPosition}%`,
            transition: isDragging ? 'none' : 'left 240ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-y-0 -translate-x-1/2 flex items-center justify-center focus:outline-none"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.colors.accent }}
            className="w-[2px] h-full"
          />
          <span
            aria-hidden="true"
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.accent,
              color: theme.colors.accent,
              fontSize: theme.textSizes.figureLabel,
            }}
            className="absolute w-7 h-7 rounded-full border-2 flex items-center justify-center font-bold"
          >
            ↔
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <SlideMorph morphId={morphId}>
      {card}
      {caption ? (
        <div style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.caption, marginTop: theme.spacing[8] }}>
          {caption}
        </div>
      ) : null}
    </SlideMorph>
  );
}
