import type { DomainVisualBaseProps } from '../../theme.js';

export interface DerivationBoardStep {
  readonly expression: string;
  readonly reason?: string;
}

export interface StepDerivationBoardViewProps extends DomainVisualBaseProps {
  readonly steps: readonly DerivationBoardStep[];
  /** Chỉ số bước nhấn mạnh (mặc định: bước mới nhất đang hiện). */
  readonly activeStep?: number;
}
