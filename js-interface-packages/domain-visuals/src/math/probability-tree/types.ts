import type { DomainVisualBaseProps } from '../../theme.js';

export interface ProbabilityTreeNode {
  readonly id: string;
  readonly label: string;
  readonly probability?: string;
  readonly children?: readonly ProbabilityTreeNode[];
  readonly highlight?: boolean;
}

export interface ProbabilityTreeViewProps extends DomainVisualBaseProps {
  readonly root: ProbabilityTreeNode;
  readonly orientation?: 'horizontal' | 'vertical';
}
