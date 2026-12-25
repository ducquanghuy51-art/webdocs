import type {
  SlideCalloutProps,
  FootnoteReferenceBarProps,
  QuotePullBlockProps,
  StepItemProps,
  SumiInkAnnotationProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const stepItemEntry: PrimitiveRegistryEntry<any> = {
  id: 'step-item',
  componentName: 'StepItem',
  title: 'Step Choreography Wrapper',
  category: 'core',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Khối đồng bộ xuất hiện theo StepContext, hỗ trợ cả 4 chế độ cơ bản và toàn bộ 42 hiệu ứng Animation Engine v2.',
  tags: ['step', 'build-order', 'animation', 'core'],
  defaultProps: {
    order: 1,
    mode: 'highlight',
    children: 'Bước 01 — Thiết lập bất biến vòng lặp',
  } satisfies StepItemProps,
  buildJsxSnippet: (props: StepItemProps) =>
    `<StepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  {/* Nội dung xuất hiện theo bước */}\n</StepItem>`,
  buildMdxSnippet: (props: StepItemProps) =>
    `<StepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  Nội dung bước ${props.order}\n</StepItem>`,
};

function calloutAttrs({ tone = 'neutral', title }: SlideCalloutProps): string {
  return typeof title === 'string' ? `tone="${tone}" title={${JSON.stringify(title)}}` : `tone="${tone}"`;
}

export const calloutBoxEntry: PrimitiveRegistryEntry<any> = {
  id: 'callout-box',
  componentName: 'SlideCallout',
  title: 'Hộp ghi chú',
  category: 'media',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Năm sắc thái (ghi chú, cần nhớ, mẹo, lưu ý, sai lầm thường gặp), mỗi sắc thái có biểu tượng và nhãn riêng.',
  tags: ['callout', 'note', 'warning', 'tone'],
  defaultProps: {
    tone: 'info',
    title: 'Bất biến vòng lặp',
    reference: 'Định nghĩa 2.1',
    children: 'Vị từ đúng trước vòng lặp và vẫn đúng sau mỗi lần lặp.',
  } satisfies SlideCalloutProps,
  buildJsxSnippet: (props: SlideCalloutProps) =>
    `<SlideCallout ${calloutAttrs(props)}>\n  ${escapeJsxString(String(props.children ?? ''))}\n</SlideCallout>`,
  buildMdxSnippet: (props: SlideCalloutProps) =>
    `<SlideCallout ${calloutAttrs(props)}>\n  ${escapeJsxString(String(props.children ?? ''))}\n</SlideCallout>`,
};

export const quotePullBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'quote-pull-block',
  componentName: 'QuotePullBlock',
  title: 'Typographic Pull Quote',
  category: 'media',
  origin: 'keynote',
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khối trích dẫn tạp chí biên tập với dấu ngoặc kép điêu khắc, nhịp chữ serif/display thoáng đãng và dòng ghi nguồn căn chuẩn.',
  tags: ['quote', 'typography', 'editorial', 'keynote'],
  defaultProps: {
    quote:
      'Sự rõ ràng về mặt thị giác không đến từ việc thêm nhiều chi tiết, mà từ việc giữ lại đúng cấu trúc giúp người nghe hiểu ngay lập tức.',
    author: 'Edward R. Tufte',
    source: 'The Visual Display of Quantitative Information',
    align: 'left',
  } satisfies QuotePullBlockProps,
  buildJsxSnippet: (props: QuotePullBlockProps) =>
    `<QuotePullBlock\n  quote="${escapeJsxString(props.quote)}"\n  author="${escapeJsxString(
      props.author,
    )}"\n  source="${escapeJsxString(props.source ?? '')}"\n/>`,
  buildMdxSnippet: (props: QuotePullBlockProps) =>
    `<QuotePullBlock quote="${escapeJsxString(props.quote)}" author="${escapeJsxString(
      props.author,
    )}" />`,
};

export const footnoteReferenceBarEntry: PrimitiveRegistryEntry<any> = {
  id: 'footnote-reference-bar',
  componentName: 'FootnoteReferenceBar',
  title: 'Academic Citation Footer',
  category: 'media',
  origin: 'academic',
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Dải chú thích học thuật neo đáy slide 1280×720 với đường kẻ hairline, chỉ số [1], [2] tabular-nums và nhãn học phần bên phải.',
  tags: ['footnote', 'citation', 'footer', 'academic', 'references'],
  defaultProps: {
    sectionTag: 'CS204 · Slide 12',
    references: [
      { id: 'f1', text: 'Cormen et al., Introduction to Algorithms, 4th Ed. (MIT Press, 2022).' },
      { id: 'f2', text: 'Reingold & Tilford, Tidier Drawings of Trees, IEEE TSE (1981).' },
    ],
  } satisfies FootnoteReferenceBarProps,
  buildJsxSnippet: (props: FootnoteReferenceBarProps) =>
    `<FootnoteReferenceBar\n  sectionTag="${escapeJsxString(props.sectionTag ?? '')}"\n  references={${JSON.stringify(props.references, null, 2)}}\n/>`,
  buildMdxSnippet: (props: FootnoteReferenceBarProps) =>
    `<FootnoteReferenceBar references={${JSON.stringify(props.references)}} />`,
};

export const sumiInkAnnotationEntry: PrimitiveRegistryEntry<any> = {
  id: 'sumi-ink-annotation',
  componentName: 'SumiInkAnnotation',
  title: 'Sumi-e Ink Emphasis',
  category: 'signature',
  origin: 'signature',
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Nét bút mực hữu cơ (gạch chân sóng, khoanh tròn, móc ngoặc, tô nền) tự vẽ bằng SvgPathDraw để nhấn mạnh từ khóa trong dòng chữ.',
  tags: ['sumi-e', 'ink', 'calligraphy', 'emphasis', 'svg', 'signature'],
  defaultProps: {
    variant: 'underline',
    children: 'đại lượng bất biến',
  } satisfies SumiInkAnnotationProps,
  buildJsxSnippet: (props: SumiInkAnnotationProps) =>
    `<SumiInkAnnotation variant="${props.variant ?? 'underline'}">\n  ${escapeJsxString(String(props.children ?? 'từ khóa trọng tâm'))}\n</SumiInkAnnotation>`,
  buildMdxSnippet: (props: SumiInkAnnotationProps) =>
    `<SumiInkAnnotation variant="${props.variant ?? 'underline'}">${escapeJsxString(
      String(props.children ?? 'từ khóa trọng tâm'),
    )}</SumiInkAnnotation>`,
};
