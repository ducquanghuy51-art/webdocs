'use client';

import type { ReactNode } from 'react';
import { AlertTriangle, BookOpen, Compass, FileText, Lightbulb } from 'lucide-react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { CalloutSemanticKind } from './types';
import type { PrimitiveSurface } from '../shared/types';

export interface CalloutBoxProps {
  /** Semantic callout role (`definition` | `intuition` | `warning` | `insight` | `note`). Defaults to `'insight'`. */
  kind?: CalloutSemanticKind;
  /** Optional custom heading override (defaults to localized semantic label). */
  title?: string;
  /** Optional short reference tag aligned right in the hairline header (e.g., `"Định nghĩa 2.1"`). */
  reference?: string;
  /** Body content inside the callout block. */
  children: ReactNode;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  className?: string;
}

const CALLOUT_LABELS: Record<CalloutSemanticKind, string> = {
  definition: 'Định nghĩa',
  intuition: 'Trực giác cốt lõi',
  warning: 'Lưu ý quan trọng',
  insight: 'Điểm mấu chốt',
  note: 'Ghi chú học thuật',
};

function CalloutIcon({ kind, color }: { kind: CalloutSemanticKind; color: string }) {
  const props = { size: 14, strokeWidth: 1.75, style: { color } };
  switch (kind) {
    case 'definition':
      return <BookOpen {...props} />;
    case 'intuition':
      return <Compass {...props} />;
    case 'warning':
      return <AlertTriangle {...props} />;
    case 'note':
      return <FileText {...props} />;
    case 'insight':
    default:
      return <Lightbulb {...props} />;
  }
}

/**
 * Swiss editorial semantic callout block using a refined hairline header strip and thin
 * architectural stroke icon — intentionally avoids the cliché `border-l-4` stripe pattern.
 */
export function CalloutBox({
  kind = 'insight',
  title,
  reference,
  children,
  surface = 'editorial',
  morphId,
  className = '',
}: CalloutBoxProps) {
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  const toneColor =
    kind === 'warning'
      ? tokens.warning
      : kind === 'intuition'
        ? tokens.positive
        : kind === 'note'
          ? tokens.inkSecondary
          : tokens.accent;

  const headerTint =
    kind === 'warning'
      ? tokens.warningSoft
      : kind === 'intuition'
        ? tokens.positiveSoft
        : kind === 'note'
          ? tokens.panelElevatedBg
          : tokens.accentSoft;

  const resolvedTitle = title ?? CALLOUT_LABELS[kind];

  const box = (
    <aside
      data-testid="callout-box"
      data-primitive="callout-box"
      data-kind={kind}
      data-surface={tokens.surface}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full border overflow-hidden flex flex-col ${className}`}
    >
      {/* Hairline semantic header bar (zero border-l-4) */}
      <div
        style={{
          backgroundColor: headerTint,
          borderColor: tokens.border,
        }}
        className="px-4 py-2 border-b flex items-center justify-between gap-3 shrink-0"
      >
        <div className="flex items-center gap-2 min-w-0">
          <CalloutIcon kind={kind} color={toneColor} />
          <span
            style={{ color: toneColor }}
            className="text-[12px] font-semibold tracking-[0.01em] truncate"
          >
            {resolvedTitle}
          </span>
        </div>
        {reference && (
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[10.5px] shrink-0"
          >
            {reference}
          </span>
        )}
      </div>

      <div
        style={{ color: tokens.inkPrimary }}
        className="px-4 py-3 text-[13px] leading-relaxed"
      >
        {children}
      </div>
    </aside>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {box}
      </SlideMorphElement>
    );
  }

  return box;
}
