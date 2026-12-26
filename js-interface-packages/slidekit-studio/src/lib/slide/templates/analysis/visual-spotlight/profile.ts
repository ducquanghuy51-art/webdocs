import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { visualSpotlightSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'visual-spotlight'>;

export const buildSlideVisualSpotlightMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideVisualSpotlightTemplate', props.title, { ...props });

export const buildSlideVisualSpotlightJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideVisualSpotlightTemplate', 'VisualSpotlightSlide', { ...props });

export const visualSpotlightProfile: TemplateProfile<'slide', 'visual-spotlight'> = {
  id: 'visual-spotlight',
  medium: 'slide',
  purposeVi: 'Người học chỉ ra được trên hình từng thành phần mà chú thích nói tới.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Hình và đủ chú thích.',
    lastStepVi: 'Hình và đủ chú thích.',
    reducedMotion: 'all-steps',
  },
  fields: {
    annotations: 'Mỗi mục: badge, title, detail.',
    visual: 'Hình tự dựng; thay cho hình có sẵn.',
    figureCaption: 'Câu chú thích dưới hình.',
    figureNumber: 'Số hình.',
    diagramPreset: 'Sơ đồ SVG có sẵn.',
    fastGeoPreset: 'Hình hình học dựng bằng fastgeo.',
    fastCalcPreset: 'Hình tích phân dựng bằng fastcalc.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 34, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 44, max: 64 } },
    annotations: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 2, ideal: 50, max: 62 } },
    figureCaption: { characters: { min: 10, ideal: 60, max: 96 } },
    figureNumber: { characters: { min: 4, ideal: 8, max: 9 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'annotations', reasonVi: 'Hình chiếm phần lớn; chú thích dẫn mắt vào hình.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideVisualSpotlightMdx(samples.typical),
    jsx: buildSlideVisualSpotlightJsx(samples.typical),
  },
};
