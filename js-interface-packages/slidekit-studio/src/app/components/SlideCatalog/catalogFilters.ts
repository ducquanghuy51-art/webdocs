import type {
  SlideFlowStage,
  SlidePurposeMeta,
  SlideSubjectTag,
} from '../../../lib';

export type SubjectFilterValue = 'all' | SlideSubjectTag;
export type FlowStageFilterValue = 'all' | SlideFlowStage;

export interface SubjectFilterOption {
  id: SubjectFilterValue;
  label: string;
  shortLabel: string;
}

export interface FlowStageFilterOption {
  id: FlowStageFilterValue;
  label: string;
}

export const SUBJECT_FILTER_OPTIONS: SubjectFilterOption[] = [
  { id: 'all', label: 'Tất cả môn học', shortLabel: 'Tất cả' },
  { id: 'presentation', label: 'Thuyết trình', shortLabel: 'Trình bày' },
  { id: 'math', label: 'Toán học', shortLabel: 'Toán' },
  { id: 'physics', label: 'Vật lý', shortLabel: 'Lý' },
  { id: 'chemistry', label: 'Hóa học', shortLabel: 'Hóa' },
  { id: 'cs', label: 'Tin học & CS', shortLabel: 'Tin' },
];

export const FLOW_STAGE_FILTER_OPTIONS: FlowStageFilterOption[] = [
  { id: 'all', label: 'Mọi chặng' },
  { id: 'opening', label: 'Mở bài' },
  { id: 'theory', label: 'Lý thuyết' },
  { id: 'visual', label: 'Trực quan' },
  { id: 'practice', label: 'Thực hành' },
  { id: 'closing', label: 'Kết bài' },
];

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

export interface SlidePurposeFilterOptions {
  subject?: SubjectFilterValue;
  flowStage?: FlowStageFilterValue;
  query?: string;
}

export function filterSlidePurposes(
  purposes: SlidePurposeMeta[],
  options: SlidePurposeFilterOptions = {},
): SlidePurposeMeta[] {
  const { subject = 'all', flowStage = 'all', query = '' } = options;
  const normalizedQuery = normalizeViSearch(query);

  return purposes.filter((purposeMeta) => {
    if (subject !== 'all') {
      const subjects = purposeMeta.subjects ?? [];
      if (!subjects.includes(subject)) return false;
    }

    if (flowStage !== 'all') {
      if (purposeMeta.flowStage !== flowStage) return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack = normalizeViSearch(
        [
          purposeMeta.purpose,
          purposeMeta.label,
          purposeMeta.viLabel,
          purposeMeta.description,
          ...(purposeMeta.subjects ?? []).map((s) => `${s} ${getSubjectShortLabel(s)}`),
          purposeMeta.flowStage ? getFlowStageLabel(purposeMeta.flowStage) : '',
          ...purposeMeta.styles.map((s) => `${s.styleLabel} ${s.componentName}`),
        ].join(' '),
      );
      return haystack.includes(normalizedQuery);
    }

    return true;
  });
}

export function countPurposesBySubject(
  purposes: SlidePurposeMeta[],
): Record<SubjectFilterValue, number> {
  const counts: Record<SubjectFilterValue, number> = {
    all: purposes.length,
    presentation: 0,
    math: 0,
    physics: 0,
    chemistry: 0,
    cs: 0,
  };

  for (const p of purposes) {
    for (const s of p.subjects ?? []) {
      counts[s] = (counts[s] ?? 0) + 1;
    }
  }

  return counts;
}
