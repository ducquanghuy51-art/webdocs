import type { DomainVisualBaseProps } from '../../theme.js';

export interface SummaryStatItem {
  readonly label: string;
  readonly value: number | string;
  readonly unit?: string;
}

export interface SummaryStatsPanelViewProps extends DomainVisualBaseProps {
  readonly stats: readonly SummaryStatItem[];
  readonly columns?: number;
  readonly subtitle?: string;
}
