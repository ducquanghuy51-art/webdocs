'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';

export interface BeforeAfterCompareProps {
  /** Content rendered in the "Before" (left) state. */
  before: ReactNode;
  /** Content rendered in the "After" (right) state. */
  after: ReactNode;
  /** Label shown on the left side. Defaults to `'Trước'`. */
  beforeLabel?: string;
  /** Label shown on the right side. Defaults to `'Sau'`. */
  afterLabel?: string;
  /** Initial split percentage `[0, 100]`. Defaults to `50`. */
  initialPosition?: number;
  /** Optional title above the comparison lens. */
  title?: string;
  /** Optional subtitle above the comparison lens. */
  subtitle?: string;
  /** Connects wipe position (`22% -> 50% -> 78%`) to `StepContext`. Defaults to `false`. */
  stepSync?: boolean;
  /** Explicit 1-based step override. */
  activeStep?: number;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces static 50/50 split for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

const STEP_SPLIT_POSITIONS = [22, 50, 78];

/**
 * Apple Keynote-inspired Wipe Comparison Lens supporting both interactive pointer/keyboard
 * divider scrubbing and StepContext-synced reveal choreography.
 */
export function BeforeAfterCompare({
  before,
  after,
  beforeLabel = 'Trước',
  afterLabel = 'Sau',
  initialPosition = 50,
  title,
  subtitle,
  stepSync = false,
  activeStep: activeStepProp,
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: BeforeAfterCompareProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const containerRef = useRef<HTMLDivElement>(null);
  const [dragPosition, setDragPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  useEffect(() => {
    if (!stepSync || !isWithinDeck) return;
    registerStep(1);
    registerStep(2);
    registerStep(3);
  }, [stepSync, isWithinDeck, registerStep]);

  const effectiveStep =
    typeof activeStepProp === 'number'
      ? activeStepProp
      : stepSync && !effectivePrintMode
        ? currentStep
        : 0;

  const resolvedPosition = effectivePrintMode
    ? 50
    : stepSync && effectiveStep > 0
      ? STEP_SPLIT_POSITIONS[Math.min(effectiveStep - 1, STEP_SPLIT_POSITIONS.length - 1)]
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
      data-primitive="before-after-compare"
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border px-4 py-3.5 flex flex-col gap-2.5 ${className}`}
    >
      {(title || subtitle) && (
        <div className="flex items-baseline justify-between gap-3 shrink-0">
          <div className="min-w-0">
            {title && (
              <div
                style={{ color: tokens.inkPrimary }}
                className="text-[13.5px] font-semibold tracking-[-0.01em] truncate"
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div style={{ color: tokens.inkMuted }} className="text-[11.5px] truncate">
                {subtitle}
              </div>
            )}
          </div>
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[11px] tabular-nums shrink-0"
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
          borderColor: tokens.border,
          borderRadius: `${Math.max(4, tokens.radiusPx - 2)}px`,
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
            backgroundColor: tokens.panelBg,
            borderColor: tokens.border,
            color: tokens.inkPrimary,
            fontFamily: tokens.fontMono,
          }}
          className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 text-[10.5px] font-semibold border rounded-[4px]"
        >
          {beforeLabel}
        </span>
        <span
          style={{
            backgroundColor: tokens.panelBg,
            borderColor: tokens.accent,
            color: tokens.accent,
            fontFamily: tokens.fontMono,
          }}
          className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 text-[10.5px] font-semibold border rounded-[4px]"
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
            style={{ backgroundColor: tokens.accent }}
            className="w-[2px] h-full"
          />
          <span
            aria-hidden="true"
            style={{
              backgroundColor: tokens.panelBg,
              borderColor: tokens.accent,
              color: tokens.accent,
            }}
            className="absolute w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shadow-sm"
          >
            ↔
          </span>
        </div>
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {card}
      </SlideMorphElement>
    );
  }

  return card;
}
