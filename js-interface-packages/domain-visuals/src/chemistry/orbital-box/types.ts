import type { DomainVisualBaseProps } from '../../theme.js';
import type { NobleGas } from '../shared/elements.js';

export type OrbitalOccupancy = 'up' | 'down' | 'both' | 'empty';

export interface OrbitalBoxItem {
  readonly subshell: string;
  readonly boxes: readonly OrbitalOccupancy[];
}

export interface OrbitalBoxData {
  readonly orbitals: readonly OrbitalBoxItem[];
  /** Phần lõi viết gọn: `Ar` nghĩa là `[Ar]` đứng trước các ô đã vẽ. */
  readonly core?: NobleGas;
  /** Bỏ trống thì hiểu là nguyên tử trung hòa có đúng số electron đã vẽ. */
  readonly atomicNumber?: number;
  /** Điện tích của ion; cần đi cùng `atomicNumber`. */
  readonly charge?: number;
}

export interface OrbitalBoxViewProps extends DomainVisualBaseProps, OrbitalBoxData {}
