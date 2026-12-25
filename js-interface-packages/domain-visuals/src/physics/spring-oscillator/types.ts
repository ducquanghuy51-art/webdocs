import type { DomainVisualBaseProps } from '../../theme.js';

export interface SpringOscillatorViewProps extends DomainVisualBaseProps {
  readonly amplitude: number;
  /** Chu kỳ dao động (s). */
  readonly period: number;
  /** Thời điểm hiện tại (s); nếu bỏ trống sẽ lấy theo progress × 2 chu kỳ. */
  readonly time?: number;
  readonly massLabel?: string;
  readonly springConstantLabel?: string;
}
