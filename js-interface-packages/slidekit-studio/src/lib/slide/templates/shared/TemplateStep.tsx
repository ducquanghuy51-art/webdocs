'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { Step } from '../../../core/state/StepContext';

export interface TemplateStepProps {
  /** Bước hiện khối này, đếm từ 1; trạng thái đầu của slide là trước bước 1. */
  readonly order: number;
  readonly children: ReactNode;
}

/** Một khối hiện theo bước. Người chọn giảm chuyển động thấy đủ ngay (`reducedMotion: 'all-steps'`). */
export function TemplateStep({ order, children }: TemplateStepProps) {
  return useReducedMotion() ? <div>{children}</div> : <Step order={order}>{children}</Step>;
}
