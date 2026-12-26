import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { processFrameworkSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'process-framework'>;

export const buildSlideProcessFrameworkMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideProcessFrameworkTemplate', props.title, { ...props });

export const buildSlideProcessFrameworkJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideProcessFrameworkTemplate', 'ProcessFrameworkSlide', { ...props });

export const processFrameworkProfile: TemplateProfile<'slide', 'process-framework'> = {
  id: 'process-framework',
  medium: 'slide',
  purposeVi: 'Người học kể đúng thứ tự các giai đoạn và nêu được điều kiện áp dụng quy trình.',
  rules: {
    steps: ({ stages }) => stages.length + 1,
    firstStepVi: 'Các giai đoạn mờ, nguyên tắc và giới hạn.',
    lastStepVi: 'Mọi giai đoạn đã hiện.',
    reducedMotion: 'all-steps',
  },
  fields: {
    stages: 'Mỗi giai đoạn: title, detail, badge.',
    principle: 'Nguyên tắc xuyên suốt.',
    limitation: 'Khi nào quy trình không đủ.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 40, max: 58 } },
    subtitle: { characters: { min: 10, ideal: 56, max: 68 } },
    stages: { items: { min: 2, ideal: 4, max: 5 }, characters: { min: 4, ideal: 40, max: 54 } },
    principle: { characters: { min: 10, ideal: 60, max: 86 } },
    limitation: { characters: { min: 10, ideal: 60, max: 84 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'stages', reasonVi: 'Giai đoạn đang nói mang màu nhấn.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideProcessFrameworkMdx(samples.typical),
    jsx: buildSlideProcessFrameworkJsx(samples.typical),
  },
};
