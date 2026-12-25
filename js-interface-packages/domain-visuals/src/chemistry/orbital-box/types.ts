import type { DomainVisualBaseProps } from '../../theme.js';

export interface OrbitalBoxItem {
  readonly subshell: string;
  readonly boxes: readonly ('up' | 'down' | 'both' | 'empty')[];
}

export interface OrbitalBoxViewProps extends DomainVisualBaseProps {
  readonly orbitals: readonly OrbitalBoxItem[];
}
