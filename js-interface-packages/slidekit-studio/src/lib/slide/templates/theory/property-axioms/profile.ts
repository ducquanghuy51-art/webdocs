import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { propertyAxiomsSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'property-axioms'>;

export const buildSlidePropertyAxiomsMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlidePropertyAxiomsTemplate', props.title, { ...props });

export const buildSlidePropertyAxiomsJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlidePropertyAxiomsTemplate', 'PropertyAxiomsSlide', { ...props });

export const propertyAxiomsProfile: TemplateProfile<'slide', 'property-axioms'> = {
  id: 'property-axioms',
  medium: 'slide',
  purposeVi: 'Người học liệt kê được hệ tiên đề hoặc tính chất và đọc được công thức của từng ý.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Đủ mọi tiên đề.',
    lastStepVi: 'Đủ mọi tiên đề.',
    reducedMotion: 'all-steps',
  },
  fields: {
    axioms: 'Mỗi mục: title, latex, detail.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 54 } },
    subtitle: { characters: { min: 10, ideal: 42, max: 42 } },
    axioms: { items: { min: 2, ideal: 3, max: 6 }, characters: { min: 3, ideal: 36, max: 38 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và cỡ chữ; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'axioms', reasonVi: 'Các công thức là nội dung chính, trình bày ngang hàng.' },
  layout: 'grid',
  samples,
  docs: {
    mdx: buildSlidePropertyAxiomsMdx(samples.typical),
    jsx: buildSlidePropertyAxiomsJsx(samples.typical),
  },
};
