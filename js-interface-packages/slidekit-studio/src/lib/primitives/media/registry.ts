import type { SlideBeforeAfterCompareProps, SlideDeviceMockupFrameProps, SlideMediaFrameProps } from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const mediaMaskFrameEntry: PrimitiveRegistryEntry<any> = {
  id: 'media-frame',
  componentName: 'SlideMediaFrame',
  title: 'Keynote Masked Media',
  category: 'media',
  origin: 'keynote',
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khung hình ảnh/minh họa khóa tỷ lệ 16:9, 4:3, 1:1, Golden Ratio kèm mặt nạ hình học (Arch, Chamfer, Diagonal, Circle) & chú thích.',
  tags: ['media', 'mask', 'frame', 'keynote', 'aspect-ratio'],
  defaultProps: {
    shape: 'arch',
    aspectRatio: '16 / 9',
    title: 'Giao thoa sóng',
    caption: 'Hình minh họa mặt cắt sóng giao thoa chuẩn hóa',
    source: 'SlideKit Studio',
    children: null,
  } satisfies SlideMediaFrameProps,
  buildJsxSnippet: (props: SlideMediaFrameProps) =>
    `<SlideMediaFrame\n  shape="${props.shape ?? 'rounded'}"\n  aspectRatio="${String(
      props.aspectRatio ?? '16 / 9',
    )}"\n  caption="${escapeJsxString(String(props.caption ?? ''))}"\n>\n  {/* Ảnh hoặc đồ họa SVG */}\n</SlideMediaFrame>`,
  buildMdxSnippet: (props: SlideMediaFrameProps) =>
    `<SlideMediaFrame shape="${props.shape ?? 'rounded'}" caption="${escapeJsxString(
      String(props.caption ?? ''),
    )}">\n  {/* Ảnh hoặc đồ họa SVG */}\n</SlideMediaFrame>`,
};

export const deviceMockupFrameEntry: PrimitiveRegistryEntry<any> = {
  id: 'device-mockup-frame',
  componentName: 'SlideDeviceMockupFrame',
  title: 'Minimalist Device Frame',
  category: 'media',
  origin: 'keynote',
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khung thiết bị vectơ tối giản (Browser, Laptop, Phone, Tablet) đường nét siêu mảnh tôn nội dung sản phẩm bên trong.',
  tags: ['device', 'mockup', 'browser', 'laptop', 'phone', 'keynote'],
  defaultProps: {
    device: 'browser',
    title: 'studio.slidekit.dev/preview',
    meta: '1280×720',
    children: null,
  } satisfies SlideDeviceMockupFrameProps,
  buildJsxSnippet: (props: SlideDeviceMockupFrameProps) =>
    `<SlideDeviceMockupFrame\n  device="${props.device ?? 'browser'}"\n  title="${escapeJsxString(
      props.title ?? 'app.slidekit.dev',
    )}"\n>\n  {/* Giao diện sản phẩm */}\n</SlideDeviceMockupFrame>`,
  buildMdxSnippet: (props: SlideDeviceMockupFrameProps) =>
    `<SlideDeviceMockupFrame device="${props.device ?? 'browser'}" title="${escapeJsxString(
      props.title ?? 'app.slidekit.dev',
    )}">\n  {/* Nội dung màn hình */}\n</SlideDeviceMockupFrame>`,
};

export const beforeAfterCompareEntry: PrimitiveRegistryEntry<any> = {
  id: 'before-after-compare',
  componentName: 'SlideBeforeAfterCompare',
  title: 'Split Comparison Lens',
  category: 'media',
  origin: 'keynote',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Thấu kính so sánh Trước / Sau hỗ trợ kéo tay trực tiếp, bàn phím và tự động trượt rèm theo StepContext (50/50 khi in PDF).',
  tags: ['compare', 'before-after', 'wipe', 'slider', 'keynote'],
  defaultProps: {
    title: 'So sánh Kiến trúc Trước & Sau Tối ưu',
    beforeLabel: 'Trước (FP32)',
    afterLabel: 'Sau (INT8)',
    initialPosition: 50,
    before: null,
    after: null,
  } satisfies SlideBeforeAfterCompareProps,
  buildJsxSnippet: (props: SlideBeforeAfterCompareProps) =>
    `<SlideBeforeAfterCompare\n  title="${escapeJsxString(props.title ?? 'So sánh Trước / Sau')}"\n  beforeLabel="${escapeJsxString(
      props.beforeLabel ?? 'Trước',
    )}"\n  afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}"\n  before={/* Nội dung trước */}\n  after={/* Nội dung sau */}\n/>`,
  buildMdxSnippet: (props: SlideBeforeAfterCompareProps) =>
    `<SlideBeforeAfterCompare beforeLabel="${escapeJsxString(
      props.beforeLabel ?? 'Trước',
    )}" afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}" before={null} after={null} />`,
};
