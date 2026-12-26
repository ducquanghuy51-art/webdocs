import type { SumiInkVariant } from './types';
import { roundCoord } from '../shared/utils';

/**
 * Generates deterministic, organic calligraphic SVG paths for `SlideSumiInkAnnotation`
 * (`underline`, `circle`, `bracket`, or `highlight`) normalized to `(width, height)`.
 */
export function buildSumiInkPath(
  variant: SumiInkVariant,
  width = 200,
  height = 44,
): { primary: string; secondary?: string } {
  const w = Math.max(24, width);
  const h = Math.max(18, height);

  if (variant === 'underline') {
    const yBase = h - 6;
    const primary = `M 4 ${roundCoord(yBase)} Q ${roundCoord(w * 0.34)} ${roundCoord(yBase - 4.2)}, ${roundCoord(w * 0.68)} ${roundCoord(yBase - 1.2)} T ${roundCoord(w - 4)} ${roundCoord(yBase - 2.6)}`;
    const secondary = `M ${roundCoord(w * 0.08)} ${roundCoord(yBase + 3)} Q ${roundCoord(w * 0.52)} ${roundCoord(yBase + 0.6)}, ${roundCoord(w * 0.9)} ${roundCoord(yBase + 2.2)}`;
    return { primary, secondary };
  }

  if (variant === 'circle') {
    const rx = w * 0.48;
    const ry = h * 0.44;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const primary = [
      `M ${roundCoord(cx - rx * 0.82)} ${roundCoord(cy - ry * 0.55)}`,
      `C ${roundCoord(cx - rx * 0.15)} ${roundCoord(cy - ry * 1.18)}, ${roundCoord(cx + rx * 0.96)} ${roundCoord(cy - ry * 0.92)}, ${roundCoord(cx + rx * 0.98)} ${roundCoord(cy + ry * 0.04)}`,
      `C ${roundCoord(cx + rx * 1.02)} ${roundCoord(cy + ry * 0.98)}, ${roundCoord(cx - rx * 0.64)} ${roundCoord(cy + ry * 1.12)}, ${roundCoord(cx - rx * 0.96)} ${roundCoord(cy + ry * 0.18)}`,
      `C ${roundCoord(cx - rx * 1.04)} ${roundCoord(cy - ry * 0.42)}, ${roundCoord(cx - rx * 0.55)} ${roundCoord(cy - ry * 0.92)}, ${roundCoord(cx - rx * 0.25)} ${roundCoord(cy - ry * 0.94)}`,
    ].join(' ');
    return { primary };
  }

  if (variant === 'bracket') {
    const primary = `M ${roundCoord(w - 14)} 4 Q 6 6, 6 ${roundCoord(h * 0.5)} Q 6 ${roundCoord(h - 6)}, ${roundCoord(w - 14)} ${roundCoord(h - 4)}`;
    return { primary };
  }

  // 'highlight' soft brush wash bar
  const midY = h * 0.56;
  const primary = `M 4 ${roundCoord(midY + 2)} Q ${roundCoord(w * 0.48)} ${roundCoord(midY - 3)}, ${roundCoord(w - 4)} ${roundCoord(midY + 1)}`;
  return { primary };
}
