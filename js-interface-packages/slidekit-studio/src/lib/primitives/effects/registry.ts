import type { FocusSpotlightLensProps } from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const focusSpotlightLensEntry: PrimitiveRegistryEntry<any> = {
  id: 'focus-spotlight-lens',
  componentName: 'FocusSpotlightLens',
  title: 'Dynamic Focus Spotlight',
  category: 'signature',
  origin: 'signature',
  recommendedSurfaces: ['kinetic', 'editorial', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Khẩu độ ánh sáng SVG di chuyển mượt (spring) đến từng vùng (x, y, w, h) theo StepContext, tự neo hộp giải thích ngoài vùng sáng và hiển thị đầy đủ khi in.',
  tags: ['spotlight', 'focus', 'lens', '3b1b', 'step-sync', 'signature'],
  defaultProps: {
    title: 'Phân tích Luồng Dữ liệu theo Tiêu điểm',
    surface: 'kinetic',
    stepSync: true,
    regions: [
      {
        id: 'r1',
        x: 6,
        y: 16,
        width: 36,
        height: 36,
        label: '1. Bộ Mã hóa Đầu vào',
        detail: 'Biến đổi chuỗi token thành vector nhúng chiều d=512.',
      },
      {
        id: 'r2',
        x: 52,
        y: 44,
        width: 40,
        height: 38,
        label: '2. Khối Tự Chú ý (Attention)',
        detail: 'Tính ma trận tương quan Q·Kᵀ chuẩn hóa theo √dₖ.',
      },
    ],
    children: null,
  } satisfies FocusSpotlightLensProps,
  buildJsxSnippet: (props: FocusSpotlightLensProps) =>
    `<FocusSpotlightLens\n  title="${escapeJsxString(props.title ?? '')}"\n  surface="${
      props.surface ?? 'kinetic'
    }"\n  regions={${JSON.stringify(props.regions, null, 2)}}\n>\n  {/* Sơ đồ hoặc giao diện cần soi tiêu điểm */}\n</FocusSpotlightLens>`,
  buildMdxSnippet: (props: FocusSpotlightLensProps) =>
    `<FocusSpotlightLens title="${escapeJsxString(props.title ?? '')}" regions={${JSON.stringify(
      props.regions,
    )}}>\n  {/* Nội dung */}\n</FocusSpotlightLens>`,
};
