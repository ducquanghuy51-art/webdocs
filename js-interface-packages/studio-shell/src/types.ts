import type { ReactNode } from 'react';
import { STUDIO_NAMES } from './generated/catalog.js';
import { THEME_SWATCHES } from './generated/theme-swatches.js';

export type StudioId = 'remotion' | 'slidekit' | 'mdxbook';

export type StudioPillarId = 'overview' | 'examples' | 'templates' | 'components' | 'lab';

export type ComponentSlotId = 'domains' | 'primitives' | 'layouts' | 'compute' | 'core';

export type CanonicalShellThemeId = 'editorial' | 'modern' | 'blueprint' | 'chalkboard';

export type StudioViewMode = 'stage' | 'grid' | 'list';

export interface StudioTargetInfo {
  readonly id: StudioId;
  readonly label: string;
  readonly fullName: string;
  readonly port: number;
  readonly url: string;
}

export const STUDIO_TARGETS: readonly StudioTargetInfo[] = [
  {
    id: 'remotion',
    label: 'Remotion',
    fullName: STUDIO_NAMES.remotion.name,
    port: 3100,
    url: 'http://localhost:3100',
  },
  {
    id: 'slidekit',
    label: 'SlideKit',
    fullName: STUDIO_NAMES.slidekit.name,
    port: 3101,
    url: 'http://localhost:3101',
  },
  {
    id: 'mdxbook',
    label: 'MDX-Book',
    fullName: STUDIO_NAMES.mdxbook.name,
    port: 3102,
    url: 'http://localhost:3102',
  },
];

export const JSATLAS_URL = 'http://localhost:5173';

/** Ô chọn theme: màu và chất liệu nền lấy từ nguồn theme chung (xem scripts/sync-sources.mjs). */
export interface CanonicalThemeSwatch {
  readonly id: CanonicalShellThemeId;
  readonly label: string;
  readonly tone: 'Light' | 'Dark';
  /** Màu nhấn chính. */
  readonly swatchHex: string;
  readonly backgroundHex: string;
  readonly cardHex: string;
  readonly inkHex: string;
  readonly texture: 'none' | 'paper' | 'grid' | 'chalk';
}

export const CANONICAL_THEME_SWATCHES: readonly CanonicalThemeSwatch[] = THEME_SWATCHES;

export interface TemplateTreeStyleItem {
  readonly id: string;
  readonly themeId: CanonicalShellThemeId | string;
}

/** Một template và mã mở nó ở từng theme. `purpose` là `id` trong danh mục chung. */
export interface TemplateTreeGroup {
  readonly purpose: string;
  /** Chỉ hiện khi `purpose` không có trong danh mục chung. */
  readonly label?: string;
  readonly styles: readonly TemplateTreeStyleItem[];
}

export interface ComponentSlotMeta {
  readonly id: ComponentSlotId;
  /** Khung không đọc, tên lấy từ danh mục chung. Xóa khi ba app thôi truyền. */
  readonly label?: string;
  readonly count: number;
}

export interface StudioLabNavItem {
  readonly id: string;
  readonly label: string;
  readonly count?: number;
}

export interface StudioSearchItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly onSelect: () => void;
}

export interface StudioFilterChip {
  readonly id: string;
  readonly label: string;
  readonly count?: number;
}

export interface StudioFilterRibbonProps {
  readonly chips: readonly StudioFilterChip[];
  readonly activeChipId: string;
  readonly onSelectChip: (id: string) => void;
  readonly packageOptions?: readonly { readonly id: string; readonly label: string }[];
  readonly activePackageId?: string;
  readonly onSelectPackage?: (id: string) => void;
  readonly viewMode?: StudioViewMode;
  readonly onViewModeChange?: (mode: StudioViewMode) => void;
  /** Ô tìm trong danh sách; hiện khi có `onQueryChange`. */
  readonly query?: string;
  readonly onQueryChange?: (query: string) => void;
  readonly queryPlaceholder?: string;
  readonly rightExtra?: ReactNode;
}

export type StudioInspectorTab = 'props' | 'usage' | 'schema';

export interface StudioSchemaRow {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly description?: string;
}

export interface StudioInspectorDrawerProps {
  readonly open: boolean;
  readonly onClose?: () => void;
  readonly activeTab: StudioInspectorTab;
  readonly onTabChange: (tab: StudioInspectorTab) => void;
  readonly propsPanel?: ReactNode;
  readonly codeText?: string;
  readonly codeTitle?: string;
  readonly customCodePanel?: ReactNode;
  readonly schemaRows?: readonly StudioSchemaRow[];
  readonly schemaPanel?: ReactNode;
}

export type StudioSyncTier = 'synced-100' | 'studio-native' | 'core-infra';

export interface StudioWorkbenchItem {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly description?: string;
  /** Mã nhóm trong danh mục chung (môn, nhóm khối, nhóm bố cục), để lọc và đo. */
  readonly group?: string;
  readonly categoryLabel: string;
  readonly slot?: ComponentSlotId;
  readonly badges?: readonly string[];
  readonly syncTier?: StudioSyncTier;
  readonly syncNote?: string;
  readonly preview?: ReactNode;
}

export interface StudioSyncSummaryGroup {
  readonly label: string;
  readonly count: number | string;
  readonly detail?: string;
}

export interface StudioSyncSummaryCardProps {
  readonly studioLabel: string;
  readonly syncedGroups: readonly StudioSyncSummaryGroup[];
  readonly nativeGroups: readonly StudioSyncSummaryGroup[];
  readonly infraGroups?: readonly StudioSyncSummaryGroup[];
  readonly onSelectSynced?: () => void;
  readonly onSelectNative?: () => void;
}

export interface StudioComponentWorkbenchProps {
  readonly items: readonly StudioWorkbenchItem[];
  readonly activeItemId: string;
  readonly onSelectItem: (id: string) => void;
  readonly viewMode: StudioViewMode;
  readonly onViewModeChange: (mode: StudioViewMode) => void;
  readonly filterBar?: ReactNode;
  readonly mediaControls?: ReactNode;
  readonly renderStage: (item: StudioWorkbenchItem) => ReactNode;
  /** Mã nhúng của mục đang mở; có thì hiện ba phần xem Preview, MDX, JSX. */
  readonly getSnippets?: (item: StudioWorkbenchItem) => StudioSnippets;
  /** Thanh điều khiển riêng của studio, đặt dưới sân khấu. */
  /** Lối đi riêng của studio, đặt dưới lưới để dải lọc ba app giống nhau. */
  readonly gridFooter?: ReactNode;
  readonly stageFooter?: ReactNode;
  readonly onCopySnippet?: (item: StudioWorkbenchItem) => void;
  readonly copied?: boolean;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly inspectorOpen?: boolean;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly onToggleInspector?: () => void;
  readonly emptyText?: string;
}

export type StudioTemplateViewTab = 'preview' | 'mdx' | 'jsx';

export interface StudioSnippets {
  readonly mdx?: string;
  readonly jsx?: string;
}

export interface StudioTemplateWorkbenchProps {
  readonly purpose: string;
  readonly title: string;
  readonly description?: string;
  readonly themeId: CanonicalShellThemeId | string;
  readonly componentName?: string;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly groupTag?: string;
  readonly mdxSnippet?: string;
  readonly jsxSnippet?: string;
  readonly stageFooter?: ReactNode;
  readonly activeViewTab?: StudioTemplateViewTab;
  readonly onViewTabChange?: (tab: StudioTemplateViewTab) => void;
  readonly mediaControls?: ReactNode;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly inspectorOpen?: boolean;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly onToggleInspector?: () => void;
  readonly children: ReactNode;
}

export interface StudioExampleCardItem {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly mediumLabel: string;
  readonly themeBadge?: string;
  readonly metaLabel?: string;
  readonly category?: string;
  readonly tags?: readonly string[];
  /** Lý do mục này không mở được. */
  readonly problem?: string;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly actionLabel?: string;
  readonly onSelect: () => void;
}

export interface StudioExamplesGalleryProps {
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly title?: string;
  readonly subtitle?: string;
  readonly items: readonly StudioExampleCardItem[];
  readonly categories?: readonly string[];
  readonly activeCategory?: string;
  readonly onSelectCategory?: (category: string) => void;
  readonly searchQuery?: string;
  readonly onSearchChange?: (query: string) => void;
  readonly maxVisible?: number;
  readonly onLoadMore?: () => void;
  readonly emptyText?: string;
}

export type StudioExampleViewMode = 'preview' | 'split' | 'code';

export type StudioExampleCodeTab = 'compute' | 'interface' | 'mdx' | 'runtime';

export interface StudioExampleCodeSources {
  readonly compute?: string;
  readonly interface?: string;
  readonly mdx?: string;
  readonly runtime?: string;
}

export interface StudioExampleDetailViewProps {
  readonly title: string;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly backLabel?: string;
  readonly onBack: () => void;
  readonly secondaryBackLabel?: string;
  readonly onSecondaryBack?: () => void;
  readonly badges?: readonly string[];
  readonly metaText?: string;
  readonly defaultViewMode?: StudioExampleViewMode;
  readonly viewMode?: StudioExampleViewMode;
  readonly onViewModeChange?: (mode: StudioExampleViewMode) => void;
  readonly hasPrev?: boolean;
  readonly hasNext?: boolean;
  readonly onPrev?: () => void;
  readonly onNext?: () => void;
  readonly codeSources?: StudioExampleCodeSources;
  readonly codeFilenameMap?: Partial<Record<StudioExampleCodeTab, string>>;
  readonly customInspector?: ReactNode;
  readonly stageFooter?: ReactNode;
  readonly children: ReactNode;
}

export interface StudioShellLayoutProps {
  readonly activeStudio: StudioId;
  readonly onSelectStudio?: (studio: StudioId) => void;
  readonly activePillar: StudioPillarId;
  readonly onSelectPillar: (pillar: StudioPillarId) => void;
  readonly examplesCount?: number;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly templatesCount?: number;
  readonly templateGroups?: readonly TemplateTreeGroup[];
  readonly activeTemplateId?: string;
  readonly onSelectTemplate?: (templateId: string, themeId: string) => void;
  readonly componentSlots?: readonly ComponentSlotMeta[];
  readonly activeComponentSlot?: ComponentSlotId;
  readonly onSelectComponentSlot?: (slot: ComponentSlotId) => void;
  readonly labItems?: readonly StudioLabNavItem[];
  readonly activeLabId?: string;
  readonly onSelectLab?: (labId: string) => void;
  readonly devMode?: boolean;
  readonly onToggleDevMode?: (enabled: boolean) => void;
  readonly shellDark?: boolean;
  readonly onToggleShellDark?: () => void;
  readonly activeThemeId?: CanonicalShellThemeId | 'book';
  readonly onSelectTheme?: (themeId: CanonicalShellThemeId | 'book') => void;
  /** Tên mục đang mở, nối vào cuối đường dẫn. Template và Lab đã có sẵn tên nên không cần truyền. */
  readonly itemTitle?: string;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly breadcrumb?: readonly string[];
  readonly viewportControls?: ReactNode;
  readonly filterRibbon?: ReactNode;
  readonly inspectorOpen?: boolean;
  readonly onToggleInspector?: () => void;
  readonly inspectorProps?: StudioInspectorDrawerProps;
  readonly searchItems?: readonly StudioSearchItem[];
  readonly agentsDocContent?: ReactNode;
  /** Khung không đọc. Xóa khi ba app thôi truyền. */
  readonly statusLeft?: string;
  readonly children: ReactNode;
}
