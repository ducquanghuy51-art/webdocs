import { useState, type FC } from 'react';
import {
  STUDIO_SYNC_TIER_META,
  type StudioComponentWorkbenchProps,
  type StudioSyncTier,
} from '../types.js';

function getTierBadgeClass(tier: StudioSyncTier): string {
  if (tier === 'synced-100') return 'ws-tier-badge ws-tier-badge--synced';
  if (tier === 'studio-native') return 'ws-tier-badge ws-tier-badge--native';
  return 'ws-tier-badge ws-tier-badge--infra';
}

export const StudioComponentWorkbench: FC<StudioComponentWorkbenchProps> = ({
  items,
  activeItemId,
  onSelectItem,
  viewMode,
  onViewModeChange,
  filterBar,
  mediaControls,
  renderStage,
  onCopySnippet,
  copied = false,
  inspectorOpen = false,
  onToggleInspector,
  emptyText = 'Không có component phù hợp với bộ lọc hiện tại.',
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | StudioSyncTier>('all');

  const tierCounts = {
    'synced-100': items.filter((i) => i.syncTier === 'synced-100').length,
    'studio-native': items.filter((i) => i.syncTier === 'studio-native').length,
    'core-infra': items.filter((i) => i.syncTier === 'core-infra').length,
  };
  const distinctTierCount = (
    ['synced-100', 'studio-native', 'core-infra'] as const
  ).filter((t) => tierCounts[t] > 0).length;
  const showTierFilter = distinctTierCount >= 2;

  const visibleItems =
    tierFilter === 'all' || !showTierFilter
      ? items
      : items.filter((i) => i.syncTier === tierFilter);

  const activeIndex = Math.max(
    0,
    visibleItems.findIndex((it) => it.id === activeItemId),
  );
  const activeItem = visibleItems[activeIndex] ?? visibleItems[0];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < visibleItems.length - 1;

  return (
    <div className="ws-workbench" data-studio-workbench={viewMode}>
      {viewMode !== 'stage' && (filterBar || showTierFilter) ? (
        <div className="ws-workbench-filter">
          {filterBar}
          {showTierFilter ? (
            <div
              className="ws-tier-filter-row"
              role="group"
              aria-label="Lọc theo mức độ đồng bộ"
            >
              <span className="ws-tier-filter-label">Phân loại đồng bộ:</span>
              <button
                type="button"
                onClick={() => setTierFilter('all')}
                className={`ws-btn ws-chip ${tierFilter === 'all' ? 'ws-active' : ''}`}
              >
                Tất cả ({items.length})
              </button>
              {(['synced-100', 'studio-native', 'core-infra'] as const).map((tier) =>
                tierCounts[tier] > 0 ? (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`ws-btn ws-chip ${tierFilter === tier ? 'ws-active' : ''}`}
                  >
                    {STUDIO_SYNC_TIER_META[tier].shortLabel} ({tierCounts[tier]})
                  </button>
                ) : null,
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      {visibleItems.length === 0 || !activeItem ? (
        <div className="ws-workbench-empty">{emptyText}</div>
      ) : viewMode === 'grid' ? (
        <div className="ws-workbench-grid">
          {visibleItems.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectItem(item.id);
                  onViewModeChange('stage');
                }}
                className={`ws-workbench-card ${isSelected ? 'ws-active' : ''}`}
              >
                <div className="ws-workbench-card-top">
                  <span className="ws-mono ws-workbench-card-name">{item.name}</span>
                  <span className="ws-workbench-badge">{item.categoryLabel}</span>
                </div>
                {item.preview ? (
                  <div className="ws-workbench-card-preview">{item.preview}</div>
                ) : null}
                <div className="ws-workbench-card-title">{item.title}</div>
                {item.description ? (
                  <div className="ws-workbench-card-desc">{item.description}</div>
                ) : null}
                <div className="ws-workbench-card-tags">
                  {item.syncTier ? (
                    <span className={getTierBadgeClass(item.syncTier)}>
                      {STUDIO_SYNC_TIER_META[item.syncTier].shortLabel}
                    </span>
                  ) : null}
                  {item.badges?.slice(0, 3).map((b) => (
                    <span key={b} className="ws-mono ws-workbench-tag">
                      {b}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      ) : viewMode === 'list' ? (
        <div className="ws-workbench-list" role="list">
          {visibleItems.map((item) => {
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                onClick={() => {
                  onSelectItem(item.id);
                  onViewModeChange('stage');
                }}
                className={`ws-workbench-list-row ${isSelected ? 'ws-active' : ''}`}
              >
                <div className="ws-workbench-list-main">
                  <div className="ws-workbench-list-head">
                    <span className="ws-mono ws-workbench-card-name">{item.name}</span>
                    <span className="ws-workbench-badge">{item.categoryLabel}</span>
                    {item.syncTier ? (
                      <span className={getTierBadgeClass(item.syncTier)}>
                        {STUDIO_SYNC_TIER_META[item.syncTier].shortLabel}
                      </span>
                    ) : null}
                  </div>
                  <div className="ws-workbench-list-title">{item.title}</div>
                  {item.description ? (
                    <div className="ws-workbench-list-desc">{item.description}</div>
                  ) : null}
                </div>
                <div className="ws-workbench-list-tags">
                  {item.badges?.slice(0, 3).map((b) => (
                    <span key={b} className="ws-mono ws-workbench-tag">
                      {b}
                    </span>
                  ))}
                  <span className="ws-workbench-list-arrow" aria-hidden="true">→</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="ws-workbench-stage-wrap">
          <div className="ws-workbench-toolbar">
            <div className="ws-workbench-toolbar-left">
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                className="ws-btn ws-btn-outline"
              >
                ← Danh sách ({visibleItems.length})
              </button>
              <div className="ws-workbench-heading">
                <span className="ws-mono ws-workbench-name">{activeItem.name}</span>
                <span className="ws-workbench-badge">{activeItem.categoryLabel}</span>
                {activeItem.syncTier ? (
                  <span className={getTierBadgeClass(activeItem.syncTier)}>
                    {STUDIO_SYNC_TIER_META[activeItem.syncTier].shortLabel}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="ws-workbench-toolbar-right">
              {mediaControls}
              <div className="ws-seg-group" role="group" aria-label="Điều hướng Component">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() => hasPrev && onSelectItem(visibleItems[activeIndex - 1].id)}
                  className="ws-btn ws-seg-btn"
                >
                  ‹ Prev
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  onClick={() => hasNext && onSelectItem(visibleItems[activeIndex + 1].id)}
                  className="ws-btn ws-seg-btn"
                >
                  Next ›
                </button>
              </div>
              {onCopySnippet ? (
                <button
                  type="button"
                  onClick={() => onCopySnippet(activeItem)}
                  className="ws-btn ws-btn-outline"
                >
                  {copied ? 'Đã sao chép ✓' : 'Copy Snippet'}
                </button>
              ) : null}
            </div>
          </div>

          <div className="ws-workbench-meta">
            <h2 className="ws-workbench-title">{activeItem.title}</h2>
            {activeItem.description ? (
              <p className="ws-workbench-desc">{activeItem.description}</p>
            ) : null}
            {activeItem.syncNote ? (
              <p className="ws-workbench-sync-note">{activeItem.syncNote}</p>
            ) : null}
          </div>

          <div className="ws-workbench-stage">{renderStage(activeItem)}</div>
        </div>
      )}
    </div>
  );
};
