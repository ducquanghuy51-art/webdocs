import type { ReactNode } from 'react';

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
    fullName: 'Remotion Studio',
    port: 3100,
    url: 'http://localhost:3100',
  },
  {
    id: 'slidekit',
    label: 'SlideKit',
    fullName: 'SlideKit Studio',
    port: 3101,
    url: 'http://localhost:3101',
  },
  {
    id: 'mdxbook',
    label: 'MDX-Book',
    fullName: 'MDX-Book Studio',
    port: 3102,
    url: 'http://localhost:3102',
  },
];

export const JSATLAS_URL = 'http://localhost:5173';

export interface CanonicalThemeSwatch {
  readonly id: CanonicalShellThemeId;
  readonly label: string;
  readonly tone: 'Light' | 'Dark';
  readonly swatchHex: string;
}

export const CANONICAL_THEME_SWATCHES: readonly CanonicalThemeSwatch[] = [
  { id: 'editorial', label: 'Editorial', tone: 'Light', swatchHex: '#8a2a1f' },
  { id: 'modern', label: 'Modern', tone: 'Dark', swatchHex: '#38bdf8' },
  { id: 'blueprint', label: 'Blueprint', tone: 'Dark', swatchHex: '#38bdf8' },
  { id: 'chalkboard', label: 'Chalkboard', tone: 'Dark', swatchHex: '#facc15' },
];

export interface TemplateTreeStyleItem {
  readonly id: string;
  readonly themeId: CanonicalShellThemeId | string;
  readonly label: string;
  readonly swatchHex: string;
  readonly tone: 'Light' | 'Dark';
}

export interface TemplateTreeGroup {
  readonly purpose: string;
  readonly label: string;
  readonly badge?: string;
  readonly styles: readonly TemplateTreeStyleItem[];
}

export interface ComponentSlotMeta {
  readonly id: ComponentSlotId;
  readonly label: string;
  readonly count: number | string;
}

export interface StudioLabNavItem {
  readonly id: string;
  readonly label: string;
  readonly count?: number | string;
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
  readonly rightExtra?: ReactNode;
}

export type StudioInspectorTab = 'props' | 'code' | 'usage' | 'schema';

export interface StudioSchemaRow {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly description?: string;
}

export interface StudioInspectorDrawerProps {
  readonly open: boolean;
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

export interface StudioSyncTierMeta {
  readonly id: StudioSyncTier;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
}

export const STUDIO_SYNC_TIER_META: Readonly<Record<StudioSyncTier, StudioSyncTierMeta>> = {
  'synced-100': {
    id: 'synced-100',
    label: 'Đồng bộ 100% · 3 Studio',
    shortLabel: 'Đồng bộ 100%',
    description: 'Có bản tương đương 1-1 trên cả Remotion, SlideKit và MDX-Book.',
  },
  'studio-native': {
    id: 'studio-native',
    label: 'Đặc thù Studio',
    shortLabel: 'Đặc thù Studio',
    description: 'Thành phần phục vụ bản chất riêng của phương tiện hiện tại.',
  },
  'core-infra': {
    id: 'core-infra',
    label: 'Hạ tầng Lõi / Dev',
    shortLabel: 'Hạ tầng Lõi',
    description: 'Tầng tokens, runtime, provider và vỏ điều phối dùng nội bộ.',
  },
};

export interface StudioWorkbenchItem {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly description?: string;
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
  readonly onCopySnippet?: (item: StudioWorkbenchItem) => void;
  readonly copied?: boolean;
  readonly inspectorOpen?: boolean;
  readonly onToggleInspector?: () => void;
  readonly emptyText?: string;
}

export type StudioTemplateViewTab = 'preview' | 'mdx' | 'jsx';

export interface StudioTemplateWorkbenchProps {
  readonly purpose: string;
  readonly title: string;
  readonly description?: string;
  readonly themeId: CanonicalShellThemeId | string;
  readonly componentName?: string;
  readonly groupTag?: string;
  readonly mdxSnippet?: string;
  readonly jsxSnippet?: string;
  readonly stageFooter?: ReactNode;
  readonly activeViewTab?: StudioTemplateViewTab;
  readonly onViewTabChange?: (tab: StudioTemplateViewTab) => void;
  readonly mediaControls?: ReactNode;
  readonly inspectorOpen?: boolean;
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
  readonly actionLabel?: string;
  readonly onSelect: () => void;
}

export interface StudioExamplesGalleryProps {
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
  readonly examplesCount?: number | string;
  readonly templatesCount?: number | string;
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
  readonly allowBookDefaultTheme?: boolean;
  readonly breadcrumb?: readonly string[];
  readonly viewportControls?: ReactNode;
  readonly filterRibbon?: ReactNode;
  readonly inspectorOpen?: boolean;
  readonly onToggleInspector?: () => void;
  readonly inspectorProps?: StudioInspectorDrawerProps;
  readonly searchItems?: readonly StudioSearchItem[];
  readonly agentsDocContent?: ReactNode;
  readonly statusLeft?: string;
  readonly statusRight?: string;
  readonly children: ReactNode;
}
