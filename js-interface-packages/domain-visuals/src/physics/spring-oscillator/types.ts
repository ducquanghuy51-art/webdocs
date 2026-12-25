import type { DomainVisualBaseProps } from '../../theme.js';

export interface SpringOscillatorData {
  readonly amplitude: number;
  /** Chu kì dao động (s). */
  readonly period: number;
  /** Thời điểm hiện tại (s); bỏ trống thì lấy theo progress × 2 chu kì. */
  readonly time?: number;
  readonly massLabel?: string;
  readonly springConstantLabel?: string;
}

export interface SpringOscillatorViewProps extends DomainVisualBaseProps, SpringOscillatorData {}
