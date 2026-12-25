import type { SlideFlowStage, SlideSubjectTag } from '../../../lib/core/types';

const SUBJECT_SHORT_LABELS: Record<SlideSubjectTag, string> = {
  presentation: 'Trình bày',
  math: 'Toán',
  physics: 'Lý',
  chemistry: 'Hóa',
  cs: 'Tin',
};

const FLOW_STAGE_LABELS: Record<SlideFlowStage, string> = {
  opening: 'Mở bài',
  theory: 'Lý thuyết',
  visual: 'Trực quan',
  practice: 'Thực hành',
  closing: 'Kết bài',
};

/**
 * Normalizes Vietnamese & ASCII strings for diacritic-insensitive search.
 * Explicitly maps `đ/Đ` -> `d` before Unicode NFD decomposition.
 */
export function normalizeViSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getSubjectShortLabel(subject: SlideSubjectTag): string {
  return SUBJECT_SHORT_LABELS[subject] ?? subject;
}

export function getFlowStageLabel(stage?: SlideFlowStage): string {
  if (!stage) return '';
  return FLOW_STAGE_LABELS[stage] ?? stage;
}
