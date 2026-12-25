import type { BeforeAfterCompareProps, DeviceMockupFrameProps, MediaMaskFrameProps } from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const mediaMaskFrameEntry: PrimitiveRegistryEntry<any> = {
  id: 'media-mask-frame',
  componentName: 'MediaMaskFrame',
  title: 'Keynote Masked Media',
  category: 'media',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khung hình ảnh/minh họa khóa tỷ lệ 16:9, 4:3, 1:1, Golden Ratio kèm mặt nạ hình học (Arch, Chamfer, Diagonal, Circle) & chú thích.',
  tags: ['media', 'mask', 'frame', 'keynote', 'aspect-ratio'],
  defaultProps: {
    shape: 'arch',
    aspectRatio: '16/9',
    caption: 'Hình minh họa mặt cắt sóng giao thoa chuẩn hóa',
    credit: 'SlideKit Studio',
    surface: 'editorial',
  } satisfies MediaMaskFrameProps,
  buildJsxSnippet: (props: MediaMaskFrameProps) =>
    `<MediaMaskFrame\n  shape="${props.shape ?? 'rounded'}"\n  aspectRatio="${String(
      props.aspectRatio ?? '16/9',
    )}"\n  caption="${escapeJsxString(props.caption ?? '')}"\n  surface="${
      props.surface ?? 'editorial'
    }"\n>\n  {/* Ảnh hoặc đồ họa SVG */}\n</MediaMaskFrame>`,
  buildMdxSnippet: (props: MediaMaskFrameProps) =>
    `<MediaMaskFrame shape="${props.shape ?? 'rounded'}" caption="${escapeJsxString(
      props.caption ?? '',
    )}" />`,
};

export const deviceMockupFrameEntry: PrimitiveRegistryEntry<any> = {
  id: 'device-mockup-frame',
  componentName: 'DeviceMockupFrame',
  title: 'Minimalist Device Frame',
  category: 'media',
  origin: 'keynote',
  recommendedSurfaces: ['kinetic', 'blueprint', 'editorial'],
  supportsStepSync: false,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khung thiết bị vectơ tối giản (Browser, Laptop, Phone, Tablet) đường nét siêu mảnh tôn nội dung sản phẩm bên trong.',
  tags: ['device', 'mockup', 'browser', 'laptop', 'phone', 'keynote'],
  defaultProps: {
    device: 'browser',
    title: 'studio.slidekit.dev/preview',
    meta: '1280×720',
    surface: 'kinetic',
    children: null,
  } satisfies DeviceMockupFrameProps,
  buildJsxSnippet: (props: DeviceMockupFrameProps) =>
    `<DeviceMockupFrame\n  device="${props.device ?? 'browser'}"\n  title="${escapeJsxString(
      props.title ?? 'app.slidekit.dev',
    )}"\n  surface="${props.surface ?? 'kinetic'}"\n>\n  {/* Giao diện sản phẩm */}\n</DeviceMockupFrame>`,
  buildMdxSnippet: (props: DeviceMockupFrameProps) =>
    `<DeviceMockupFrame device="${props.device ?? 'browser'}" title="${escapeJsxString(
      props.title ?? 'app.slidekit.dev',
    )}">\n  {/* Nội dung màn hình */}\n</DeviceMockupFrame>`,
};

export const beforeAfterCompareEntry: PrimitiveRegistryEntry<any> = {
  id: 'before-after-compare',
  componentName: 'BeforeAfterCompare',
  title: 'Split Comparison Lens',
  category: 'media',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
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
    surface: 'editorial',
    before: null,
    after: null,
  } satisfies BeforeAfterCompareProps,
  buildJsxSnippet: (props: BeforeAfterCompareProps) =>
    `<BeforeAfterCompare\n  title="${escapeJsxString(props.title ?? 'So sánh Trước / Sau')}"\n  beforeLabel="${escapeJsxString(
      props.beforeLabel ?? 'Trước',
    )}"\n  afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}"\n  before={/* Nội dung trước */}\n  after={/* Nội dung sau */}\n/>`,
  buildMdxSnippet: (props: BeforeAfterCompareProps) =>
    `<BeforeAfterCompare beforeLabel="${escapeJsxString(
      props.beforeLabel ?? 'Trước',
    )}" afterLabel="${escapeJsxString(props.afterLabel ?? 'Sau')}" before={null} after={null} />`,
};
