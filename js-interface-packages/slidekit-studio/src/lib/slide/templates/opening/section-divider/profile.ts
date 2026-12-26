import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { sectionDividerSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'section-divider'>;

export const buildSlideSectionDividerMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideSectionDividerTemplate', props.title, { ...props });

export const buildSlideSectionDividerJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideSectionDividerTemplate', 'SectionDividerSlide', { ...props });

export const sectionDividerProfile: TemplateProfile<'slide', 'section-divider'> = {
  id: 'section-divider',
  medium: 'slide',
  purposeVi: 'Người học nhận ra đã sang phần mới và phần này bàn chuyện gì.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Số hiệu, tên phần và lời dẫn.',
    lastStepVi: 'Như bước đầu.',
    reducedMotion: 'all-steps',
  },
  fields: {
    sectionNumber: 'Số hiệu của phần, ví dụ 2, 3.1 hoặc IV.',
    lead: 'Một đoạn ngắn nối phần trước với phần này.',
    courseLabel: 'Tên bài giảng.',
    durationLabel: 'Thời lượng của phần.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 28, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 48 } },
    sectionNumber: { characters: { min: 1, ideal: 2, max: 5 } },
    lead: { characters: { min: 20, ideal: 100, max: 160 } },
    courseLabel: { characters: { min: 2, ideal: 24, max: 24 } },
    durationLabel: { characters: { min: 2, ideal: 8, max: 16 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu cỡ chữ và khoảng cách; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'sectionNumber', reasonVi: 'Số hiệu cỡ rất lớn là thứ duy nhất mang màu nhấn.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideSectionDividerMdx(samples.typical),
    jsx: buildSlideSectionDividerJsx(samples.typical),
  },
};
