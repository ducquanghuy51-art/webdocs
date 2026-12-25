import type { DomainVisualBaseProps } from '../../theme.js';

export interface DerivationBoardStep {
  /** Biểu thức của bước, viết LaTeX hoặc Unicode. */
  readonly expression: string;
  readonly reason?: string;
}

export interface StepDerivationBoardData {
  readonly steps: readonly DerivationBoardStep[];
  /** Chỉ số bước nhấn mạnh, đếm từ 0 (mặc định: bước mới nhất đang hiện). */
  readonly activeStep?: number;
}

export interface StepDerivationBoardViewProps extends DomainVisualBaseProps, StepDerivationBoardData {}
