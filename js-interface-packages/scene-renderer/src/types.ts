import type {
  HitTestResult,
  LatexLabel,
  Point2D,
  ThemeId,
  ThemeSpec,
  Viewport,
} from 'fastcalc/types';

/**
 * Lớp của SceneIR nhìn từ renderer. Mỗi gói có union primitive riêng, nên ở đây chỉ
 * đòi phần chung; renderer đọc từng trường theo `kind`.
 */
export interface SceneLayer {
  readonly id: string;
  readonly kind: string;
  readonly visible: boolean;
  readonly primitives: readonly { readonly kind?: string; readonly id?: string }[];
}

/**
 * SceneIR v1 của cả 12 gói `fast*` (design-003). Scene của gói nào cũng gán được vào kiểu này;
 * muốn gọi `renderSvg` của một gói thì phải giữ kiểu riêng của gói đó.
 */
export interface SceneIR {
  readonly kind: 'scene-ir';
  readonly schemaVersion: 1;
  readonly packageId: FastComputePackageId;
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: {
    readonly x: readonly [min: number, max: number];
    readonly y: readonly [min: number, max: number];
    readonly padding: readonly [top: number, right: number, bottom: number, left: number];
  };
  readonly layers: readonly SceneLayer[];
  readonly title: string | null;
  readonly metadata: Readonly<Record<string, unknown>>;
}

export type {
  HitTestResult,
  LatexLabel,
  Point2D,
  ThemeId,
  ThemeSpec,
  Viewport,
};

/**
 * Cấu hình khung hiển thị SceneIR dùng chung cho Slide (1280×720),
 * Video (1920×1080) và Sách MDX.
 */
export interface SceneViewportConfig {
  /** Chiều rộng logic đích (mặc định đọc từ scene.width) */
  width?: number;
  /** Chiều cao logic đích (mặc định đọc từ scene.height) */
  height?: number;
  /** Lề an toàn tính bằng px để nhãn biên không bị cắt */
  padding?: number;
  /** Cho phép co giãn responsive theo container trong khi giữ nguyên aspectRatio */
  responsive?: boolean;
  /** Giới hạn chiều rộng tối đa khi nhúng vào cột bài viết/sách */
  maxWidth?: number | string;
}

export const CANONICAL_THEME_IDS = [
  'editorial',
  'modern',
  'blueprint',
  'chalkboard',
] as const;

export type CanonicalThemeId = (typeof CANONICAL_THEME_IDS)[number];
export type InterfaceMedium = 'slide' | 'video' | 'book';

export interface CanonicalThemeSpec {
  readonly id: CanonicalThemeId;
  readonly label: string;
  readonly fastThemeId: ThemeId;
  readonly mediumAliases: Readonly<Record<InterfaceMedium, InterfaceThemeName>>;
}

/**
 * Tên theme chuẩn hóa từ 3 dự án giao diện trong js-interface-packages.
 */
export type InterfaceThemeName =
  | 'slidekit-editorial'
  | 'slidekit-kinetic'
  | 'slidekit-blueprint'
  | 'slidekit-chalkboard'
  | 'remotion-dark'
  | 'remotion-light'
  | 'remotion-chalkboard'
  | 'book-classic'
  | 'book-modern'
  | 'book-notebook'
  | 'book-chalkboard';

/**
 * Trạng thái phát/hiển thị theo bước rời rạc hoặc tiến trình liên tục 0..1.
 */
export interface ScenePlaybackState {
  /** Chỉ số bước hiển thị tích lũy (0..layers.length - 1); bỏ qua để hiện toàn bộ */
  stepIndex?: number;
  /** Tiến trình diễn hoạt chuẩn hóa 0..1 (dùng cho Remotion frame hoặc motion) */
  progress?: number;
  /** Bật vẽ nét tuần tự cho line / polyline / circle */
  animatePaths?: boolean;
}

/**
 * Cấu hình lớp phủ công thức toán học KaTeX cho các primitive mang nhãn `latex`.
 */
export interface SceneLatexOverlayConfig {
  enabled?: boolean;
  mode?: 'dom-overlay' | 'svg-foreign-object';
  scale?: number;
}

/**
 * Hợp đồng Props chuẩn duy nhất cho UnifiedSceneView ở mọi dự án interface.
 */
export interface UnifiedSceneRendererProps {
  scene: SceneIR;
  /** SVG tĩnh dự phòng cho SSR, in ấn PDF hoặc chế độ chưa hydrate */
  fallbackSvg?: string;
  theme?: CanonicalThemeId | InterfaceThemeName | ThemeId;
  viewport?: SceneViewportConfig;
  playback?: ScenePlaybackState;
  latexOverlay?: SceneLatexOverlayConfig;
  /** Bật kiểm tra tọa độ / tooltip khi hover bằng hitTestScene */
  interactive?: boolean;
  hitTestTolerancePx?: number;
  ariaLabel?: string;
  className?: string;
}

/**
 * Kết quả ánh xạ theme từ InterfaceThemeName/ThemeId sang ThemeSpec của js-compute.
 */
export interface UnifiedThemeResolution {
  requestedTheme: CanonicalThemeId | InterfaceThemeName | ThemeId;
  fastThemeId: ThemeId;
  spec: ThemeSpec;
  contrastRatio: number;
  passesWcagAa: boolean;
}

/**
 * Thông số khung hình đã chuẩn hóa sau khi tính padding an toàn và tỷ lệ.
 */
export interface SceneViewportMetrics {
  width: number;
  height: number;
  padding: number;
  viewBox: string;
  aspectRatio: number;
}

/**
 * Nhãn KaTeX đã quy đổi sang tọa độ pixel trên khung viewport chuẩn hóa.
 */
export interface UnifiedLatexOverlayItem {
  id: string;
  layerId: string;
  latex: string;
  xPx: number;
  yPx: number;
  xPercent: number;
  yPercent: number;
  /** Canh ngang của nhãn so với điểm neo. */
  align: 'start' | 'middle' | 'end';
}

/**
 * Danh sách định danh chuẩn hóa của 12 gói js-compute-packages hiện hữu.
 */
export const FAST_COMPUTE_PACKAGE_IDS = [
  'fastgeo',
  'fastcalc',
  'fastgraph',
  'faststats',
  'fastmechanicdynamics',
  'fastthermodynamics',
  'fastelectromagnetics',
  'fastnuclearquantum',
  'fastgeneralchemistry',
  'fastinorganicchemistry',
  'fastorganicchemistry',
  'fastappliedchemistry',
] as const;

export type FastComputePackageId = (typeof FAST_COMPUTE_PACKAGE_IDS)[number];
export type FastComputeDomain = 'math' | 'physics' | 'chemistry';

export interface FastComputePackageMeta {
  readonly id: FastComputePackageId;
  readonly displayName: string;
  readonly domain: FastComputeDomain;
}

export const FAST_COMPUTE_PACKAGES: readonly FastComputePackageMeta[] = [
  { id: 'fastgeo', displayName: 'FastGeo', domain: 'math' },
  { id: 'fastcalc', displayName: 'FastCalc', domain: 'math' },
  { id: 'fastgraph', displayName: 'FastGraph', domain: 'math' },
  { id: 'faststats', displayName: 'FastStats', domain: 'math' },
  { id: 'fastmechanicdynamics', displayName: 'FastMechanicDynamics', domain: 'physics' },
  { id: 'fastthermodynamics', displayName: 'FastThermodynamics', domain: 'physics' },
  { id: 'fastelectromagnetics', displayName: 'FastElectromagnetics', domain: 'physics' },
  { id: 'fastnuclearquantum', displayName: 'FastNuclearQuantum', domain: 'physics' },
  { id: 'fastgeneralchemistry', displayName: 'FastGeneralChemistry', domain: 'chemistry' },
  { id: 'fastinorganicchemistry', displayName: 'FastInorganicChemistry', domain: 'chemistry' },
  { id: 'fastorganicchemistry', displayName: 'FastOrganicChemistry', domain: 'chemistry' },
  { id: 'fastappliedchemistry', displayName: 'FastAppliedChemistry', domain: 'chemistry' },
];

export function isFastComputePackageId(value: string): value is FastComputePackageId {
  return (FAST_COMPUTE_PACKAGE_IDS as readonly string[]).includes(value);
}
