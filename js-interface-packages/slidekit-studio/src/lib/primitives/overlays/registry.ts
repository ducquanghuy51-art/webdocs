import type {
  SlideCalloutProps,
  SlideFootnoteReferenceBarProps,
  SlideQuoteBlockProps,
  SlideSectionHeaderProps,
  SlideStepItemProps,
  SlideSumiInkAnnotationProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import { jsxSnippet } from '../shared/snippet';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const stepItemEntry: PrimitiveRegistryEntry<any> = {
  id: 'step-item',
  componentName: 'SlideStepItem',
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
  } satisfies SlideStepItemProps,
  buildJsxSnippet: (props: SlideStepItemProps) =>
    `<SlideStepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  {/* Nội dung xuất hiện theo bước */}\n</SlideStepItem>`,
  buildMdxSnippet: (props: SlideStepItemProps) =>
    `<SlideStepItem order={${props.order}}${
      props.animation ? ` animation="${props.animation}"` : ` mode="${props.mode ?? 'fade-up'}"`
    }>\n  Nội dung bước ${props.order}\n</SlideStepItem>`,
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

export const quoteBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'quote-block',
  componentName: 'SlideQuoteBlock',
  title: 'Trích dẫn',
  category: 'media',
  origin: 'keynote',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Câu trích cỡ lớn kèm người nói và nguồn.',
  tags: ['quote', 'editorial'],
  defaultProps: {
    quote: 'Sách của tự nhiên được viết bằng ngôn ngữ toán học.',
    author: 'Galileo Galilei',
    source: 'Il Saggiatore, 1623',
  } satisfies SlideQuoteBlockProps,
  buildJsxSnippet: (props: SlideQuoteBlockProps) => jsxSnippet('SlideQuoteBlock', props),
  buildMdxSnippet: (props: SlideQuoteBlockProps) => jsxSnippet('SlideQuoteBlock', props),
};

export const sectionHeaderEntry: PrimitiveRegistryEntry<any> = {
  id: 'section-header',
  componentName: 'SlideSectionHeader',
  title: 'Tiêu đề mục',
  category: 'media',
  origin: 'academic',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Nhãn dẫn, tên mục, mô tả ngắn và số hiệu của một phần bài.',
  tags: ['section', 'header', 'title'],
  defaultProps: {
    eyebrow: 'Chương 2 · Giải tích',
    badge: '2.1',
    title: 'Giới hạn của hàm số',
    subtitle: 'Giá trị hàm số tiến tới đâu khi biến tiến tới một điểm?',
  } satisfies SlideSectionHeaderProps,
  buildJsxSnippet: (props: SlideSectionHeaderProps) => jsxSnippet('SlideSectionHeader', props),
  buildMdxSnippet: (props: SlideSectionHeaderProps) => jsxSnippet('SlideSectionHeader', props),
};

export const footnoteReferenceBarEntry: PrimitiveRegistryEntry<any> = {
  id: 'footnote-reference-bar',
  componentName: 'SlideFootnoteReferenceBar',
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
  } satisfies SlideFootnoteReferenceBarProps,
  buildJsxSnippet: (props: SlideFootnoteReferenceBarProps) =>
    `<SlideFootnoteReferenceBar\n  sectionTag="${escapeJsxString(props.sectionTag ?? '')}"\n  references={${JSON.stringify(props.references, null, 2)}}\n/>`,
  buildMdxSnippet: (props: SlideFootnoteReferenceBarProps) =>
    `<SlideFootnoteReferenceBar references={${JSON.stringify(props.references)}} />`,
};

export const sumiInkAnnotationEntry: PrimitiveRegistryEntry<any> = {
  id: 'sumi-ink-annotation',
  componentName: 'SlideSumiInkAnnotation',
  title: 'Sumi-e Ink Emphasis',
  category: 'signature',
  origin: 'signature',
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Nét bút mực hữu cơ (gạch chân sóng, khoanh tròn, móc ngoặc, tô nền) tự vẽ bằng SlideSvgPathDraw để nhấn mạnh từ khóa trong dòng chữ.',
  tags: ['sumi-e', 'ink', 'calligraphy', 'emphasis', 'svg', 'signature'],
  defaultProps: {
    variant: 'underline',
    children: 'đại lượng bất biến',
  } satisfies SlideSumiInkAnnotationProps,
  buildJsxSnippet: (props: SlideSumiInkAnnotationProps) =>
    `<SlideSumiInkAnnotation variant="${props.variant ?? 'underline'}">\n  ${escapeJsxString(String(props.children ?? 'từ khóa trọng tâm'))}\n</SlideSumiInkAnnotation>`,
  buildMdxSnippet: (props: SlideSumiInkAnnotationProps) =>
    `<SlideSumiInkAnnotation variant="${props.variant ?? 'underline'}">${escapeJsxString(
      String(props.children ?? 'từ khóa trọng tâm'),
    )}</SlideSumiInkAnnotation>`,
};
