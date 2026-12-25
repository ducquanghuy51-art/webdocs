import {
  StudioCatalogFilter,
  StudioComponentWorkbench,
  StudioFilterRibbon,
  FILTER_CATALOGS,
  navEntry,
  type StudioSyncTier,
  type StudioWorkbenchItem,
} from '@webdocs/studio-shell';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import type {ShowcaseItem} from '../showcase/registry';
import {ItemStage} from '../studio/ItemStage';
import {ShowcaseFilters} from '../studio/ShowcaseFilters';
import {coreSpec, layoutGroup, primitiveGroup, SLOT_ITEMS} from '../studio/slots';
import type {StudioApp} from '../studio/useStudioApp';

const LAYOUT_GROUP_LABELS = {core: 'Bố cục lõi', frame: 'Khung hình và HUD'} as const;

function countBy(ids: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of ids) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}

function mapCompatibilityToSyncTier(tier: ShowcaseItem['compatibilityTier']): StudioSyncTier {
  if (tier === 'canonical-cross-studio') return 'synced-100';
  if (tier === 'backend-infra') return 'core-infra';
  return 'studio-native';
}

/** Các ngăn Primitives, Layouts, Compute, Core và phần hình đặc thù của Remotion. */
export function renderComponentLibraryWorkbench(app: StudioApp) {
  const {
    componentSlot,
    screen,
    setScreen,
    primSubgroupFilter,
    setPrimSubgroupFilter,
    primQuery,
    setPrimQuery,
    layoutGroupFilter,
    setLayoutGroupFilter,
    layoutQuery,
    setLayoutQuery,
    setShowNativeDomains,
    wbViewMode,
    setWbViewMode,
    copiedId,
    renderMode,
    setRenderMode,
    activeItem,
    slotItems,
    handleSelectItem,
    handleCopyUsage,
  } = app;
  const viewMode = screen === 'detail' ? 'stage' : wbViewMode;
  const onViewModeChange = (mode: typeof viewMode) => {
    setWbViewMode(mode);
    setScreen(mode === 'stage' ? 'detail' : 'gallery');
  };

  const toWorkbenchItem = (item: ShowcaseItem): StudioWorkbenchItem => {
    const base = {
      id: item.id,
      name: item.name,
      title: item.name,
      description: item.summary,
      categoryLabel: item.libraryLabel,
      badges: [item.packageName, `${item.width}×${item.height}`],
      syncTier: mapCompatibilityToSyncTier(item.compatibilityTier),
      syncNote: item.selectionHint,
    };
    if (componentSlot === 'primitives') {
      const core = coreSpec(item.name);
      return {
        ...base,
        title: core?.labelVi ?? item.name,
        group: primitiveGroup(item.name),
        categoryLabel: FILTER_CATALOGS.primitives.find((entry) => entry.id === primitiveGroup(item.name))!.labelVi,
        // Nhóm "Đặc thù" của bộ lọc đã tách khối ngoài lõi; không thêm dải "Phạm vi" và nhãn phụ.
        syncTier: undefined,
        badges: undefined,
        syncNote:
          item.name === 'EquationSweep'
            ? 'Biến thể quét hiệu ứng video; bản dùng chung ba studio là VideoEquationDerivation.'
            : item.name === 'TitleCard'
              ? 'Thẻ mở đầu video; mẫu đầy đủ ở Mẫu dựng sẵn, mục Mở đầu bài học.'
              : item.selectionHint,
      };
    }
    if (componentSlot === 'layouts') {
      const group = layoutGroup(item.name);
      return {
        ...base,
        group,
        categoryLabel: LAYOUT_GROUP_LABELS[group],
        syncTier: undefined,
        badges: undefined,
        syncNote: group === 'core' ? undefined : 'Khung hình đặc thù video của Remotion.',
      };
    }
    if (componentSlot === 'compute') {
      return {
        ...base,
        categoryLabel: navEntry('compute').labelVi,
        syncTier: 'synced-100',
        syncNote: 'Cầu nối @webdocs/scene-renderer cho kết quả của các gói js-compute.',
      };
    }
    return base;
  };

  const layoutCounts = countBy(SLOT_ITEMS.layouts.map((item) => layoutGroup(item.name)));

  const filterBar =
    componentSlot === 'primitives' ? (
      <StudioCatalogFilter
        catalog="primitives"
        counts={countBy(SLOT_ITEMS.primitives.map((item) => primitiveGroup(item.name)))}
        activeChipId={primSubgroupFilter}
        onSelectChip={setPrimSubgroupFilter}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        query={primQuery}
        onQueryChange={setPrimQuery}
        queryPlaceholder="Tìm khối"
      />
    ) : componentSlot === 'layouts' ? (
      <StudioFilterRibbon
        chips={[
          {id: 'all', label: 'Tất cả', count: SLOT_ITEMS.layouts.length},
          ...(['core', 'frame'] as const).map((id) => ({id, label: LAYOUT_GROUP_LABELS[id], count: layoutCounts[id]})),
        ]}
        activeChipId={layoutGroupFilter}
        onSelectChip={setLayoutGroupFilter}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        query={layoutQuery}
        onQueryChange={setLayoutQuery}
        queryPlaceholder="Tìm bố cục"
      />
    ) : componentSlot === 'compute' ? undefined : (
      <div>
        {componentSlot === 'domains' ? (
          <div style={{display: 'flex', justifyContent: 'flex-end', marginBottom: 8}}>
            <button type="button" onClick={() => setShowNativeDomains(false)} className="ws-btn ws-btn-outline">
              ← Chỉ hiện hình dùng chung ({DOMAIN_CATALOG_METADATA.length})
            </button>
          </div>
        ) : null}
        <ShowcaseFilters app={app} />
      </div>
    );

  return (
    <StudioComponentWorkbench
      items={slotItems.map(toWorkbenchItem)}
      activeItemId={activeItem.id}
      onSelectItem={(id) => {
        const found = slotItems.find((item) => item.id === id);
        if (found) handleSelectItem(found);
      }}
      viewMode={viewMode}
      onViewModeChange={onViewModeChange}
      filterBar={filterBar}
      mediaControls={
        <button
          type="button"
          onClick={() => setRenderMode((mode) => (mode === 'player' ? 'static' : 'player'))}
          className="ws-btn ws-btn-outline"
        >
          {renderMode === 'player' ? 'Phát' : 'Khung tĩnh'}
        </button>
      }
      onCopySnippet={() => void handleCopyUsage()}
      copied={copiedId === activeItem.id}
      renderStage={(wbItem) => (
        <ItemStage app={app} item={slotItems.find((item) => item.id === wbItem.id) ?? activeItem} />
      )}
    />
  );
}
