export {
  STUDIO_TARGETS,
  JSATLAS_URL,
  CANONICAL_THEME_SWATCHES,
  type StudioId,
  type StudioSyncTier,
  type StudioSyncSummaryGroup,
  type StudioSyncSummaryCardProps,
  type StudioPillarId,
  type ComponentSlotId,
  type CanonicalShellThemeId,
  type StudioViewMode,
  type StudioTargetInfo,
  type CanonicalThemeSwatch,
  type TemplateTreeStyleItem,
  type TemplateTreeGroup,
  type ComponentSlotMeta,
  type StudioLabNavItem,
  type StudioSearchItem,
  type StudioFilterChip,
  type StudioFilterRibbonProps,
  type StudioInspectorTab,
  type StudioSchemaRow,
  type StudioInspectorDrawerProps,
  type StudioWorkbenchItem,
  type StudioComponentWorkbenchProps,
  type StudioExampleCardItem,
  type StudioExampleCodeSources,
  type StudioExampleCodeTab,
  type StudioExampleDetailViewProps,
  type StudioExampleViewMode,
  type StudioExamplesGalleryProps,
  type StudioSnippets,
  type StudioTemplateViewTab,
  type StudioTemplateWorkbenchProps,
  type StudioShellLayoutProps,
} from './types.js';

export {
  FILTER_CATALOGS,
  navEntry,
  templateEntry,
  type CatalogEntry,
  type FilterCatalogId,
  type NavId,
  type TemplateCatalogEntry,
  type TemplateGroupId,
} from './catalog.js';
export { foldText, matchesQuery } from './search-text.js';
export {
  StudioErrorBoundary,
  StudioLazyBoundary,
  StudioStateView,
  type StudioErrorBoundaryProps,
  type StudioStateKind,
  type StudioStateViewProps,
} from './components/StudioStates.js';
export {
  STUDIO_VIEWPORTS,
  StudioSegmented,
  StudioViewportControls,
  type StudioSegmentedProps,
  type StudioViewportControlsProps,
  type StudioViewportId,
} from './components/StudioSegmented.js';
export { StudioSearchField, type StudioSearchFieldProps } from './components/StudioSearchField.js';
export { StudioSwitcher, type StudioSwitcherProps } from './components/StudioSwitcher.js';
export { StudioThemeSwatches, type StudioThemeSwatchesProps } from './components/StudioThemeSwatches.js';
export { useStudioShellDark, useStudioTheme } from './components/use-studio-theme.js';
export { StudioSidebar, type StudioSidebarProps } from './components/StudioSidebar.js';
export { StudioTopBar, type StudioTopBarProps } from './components/StudioTopBar.js';
export {
  StudioCatalogFilter,
  StudioFilterRibbon,
  type StudioCatalogFilterProps,
} from './components/StudioFilterRibbon.js';
export { StudioInspectorDrawer } from './components/StudioInspectorDrawer.js';
export { StudioCommandSearch, type StudioCommandSearchProps } from './components/StudioCommandSearch.js';
export { AgentsDocModal, type AgentsDocModalProps } from './components/AgentsDocModal.js';
export { StudioShellLayout } from './components/StudioShellLayout.js';
export { StudioComponentWorkbench } from './components/StudioComponentWorkbench.js';
export { StudioTemplateWorkbench } from './components/StudioTemplateWorkbench.js';
export {
  StudioOverview,
  type StudioOverviewProps,
  type StudioOverviewSectionId,
} from './components/StudioOverview.js';
export { StudioSyncSummaryCard } from './components/StudioSyncSummaryCard.js';
export { StudioExamplesGallery } from './components/StudioExamplesGallery.js';
export { StudioExampleDetailView } from './components/StudioExampleDetailView.js';
export {
  StudioCompilerWorkbench,
  type StudioCompilerWorkbenchProps,
  type StudioLabModeTab,
} from './components/StudioCompilerWorkbench.js';
export {
  StudioLabWorkbench,
  type StudioLabWorkbenchProps,
  type StudioLabInspectorTab,
} from './components/StudioLabWorkbench.js';
