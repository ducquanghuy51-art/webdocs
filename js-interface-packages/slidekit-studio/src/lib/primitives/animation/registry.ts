import type {
  SlideKineticTextProps,
  SlideMotionBlockProps,
  SlideMotionPathTrackProps,
  SlideSvgPathDrawProps,
} from './index';
import { jsxSnippet } from '../shared/snippet';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const motionBlockEntry: PrimitiveRegistryEntry<any> = {
  id: 'motion-block',
  componentName: 'SlideMotionBlock',
  title: 'Khối chuyển động',
  category: 'core',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Hiệu ứng vào, ra cho một khối bất kỳ, gắn với bước của slide.',
  tags: ['motion', 'animation'],
  defaultProps: {
    animation: 'float-in',
    children: 'Nội dung hiện theo hiệu ứng đã chọn',
  } satisfies SlideMotionBlockProps,
  buildJsxSnippet: (props: SlideMotionBlockProps) => jsxSnippet('SlideMotionBlock', props),
  buildMdxSnippet: (props: SlideMotionBlockProps) => jsxSnippet('SlideMotionBlock', props),
};

export const kineticTextEntry: PrimitiveRegistryEntry<any> = {
  id: 'kinetic-text',
  componentName: 'SlideKineticText',
  title: 'Chữ chuyển động',
  category: 'core',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: false,
  summary: 'Chữ vào theo từng từ hoặc ký tự.',
  tags: ['text', 'motion'],
  defaultProps: {
    text: 'Giới hạn tiến tới vô cực',
  } satisfies SlideKineticTextProps,
  buildJsxSnippet: (props: SlideKineticTextProps) => jsxSnippet('SlideKineticText', props),
  buildMdxSnippet: (props: SlideKineticTextProps) => jsxSnippet('SlideKineticText', props),
};

export const svgPathDrawEntry: PrimitiveRegistryEntry<any> = {
  id: 'svg-path-draw',
  componentName: 'SlideSvgPathDraw',
  title: 'Vẽ nét',
  category: 'core',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Một đường SVG được vẽ dần.',
  tags: ['svg', 'line-draw'],
  defaultProps: {
    d: 'M 10 90 Q 100 10, 190 90 T 370 90',
    strokeWidth: 4,
  } satisfies SlideSvgPathDrawProps,
  buildJsxSnippet: (props: SlideSvgPathDrawProps) => jsxSnippet('SlideSvgPathDraw', props),
  buildMdxSnippet: (props: SlideSvgPathDrawProps) => jsxSnippet('SlideSvgPathDraw', props),
};

export const motionPathTrackEntry: PrimitiveRegistryEntry<any> = {
  id: 'motion-path-track',
  componentName: 'SlideMotionPathTrack',
  title: 'Chạy theo đường',
  category: 'core',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Vật di chuyển theo cung, quỹ đạo hoặc các điểm mốc.',
  tags: ['motion-path'],
  defaultProps: {
    mode: 'arc',
    showGuidePath: true,
    children: '●',
  } satisfies SlideMotionPathTrackProps,
  buildJsxSnippet: (props: SlideMotionPathTrackProps) => jsxSnippet('SlideMotionPathTrack', props),
  buildMdxSnippet: (props: SlideMotionPathTrackProps) => jsxSnippet('SlideMotionPathTrack', props),
};
