import { useState, type FC, type ReactNode } from 'react';
import type { StudioComponentWorkbenchProps, StudioSyncTier, StudioTemplateViewTab, StudioWorkbenchItem } from '../types.js';
import { StudioErrorBoundary, StudioStateView } from './StudioStates.js';
import { useTabsId } from './StudioTabs.js';
import { StageView, ViewTabs } from './StudioViews.js';

/** Mức đồng bộ do studio khai báo (guide-008, mục 2). Khối lõi là mặc định nên không gắn nhãn. */
const TIERS: readonly { readonly id: StudioSyncTier; readonly label: string }[] = [
  { id: 'synced-100', label: 'Lõi chung' },
  { id: 'studio-native', label: 'Đặc thù' },
  { id: 'core-infra', label: 'Nội bộ' },
];

/** Gọi trong lúc React dựng, để lỗi của một mục rơi vào đúng ErrorBoundary của mục đó. */
const Render: FC<{ readonly render: () => ReactNode }> = ({ render }) => <>{render()}</>;

const ItemMeta: FC<{ readonly item: StudioWorkbenchItem }> = ({ item }) => {
  const tier = item.syncTier === 'synced-100' ? undefined : TIERS.find((entry) => entry.id === item.syncTier)?.label;
  return (
    <span className="ws-item-meta">
      {[item.categoryLabel, tier, ...(item.badges?.slice(0, 3) ?? [])].filter(Boolean).join(' · ')}
    </span>
  );
};

export const StudioComponentWorkbench: FC<StudioComponentWorkbenchProps> = ({
  items,
  activeItemId,
  onSelectItem,
  viewMode,
  onViewModeChange,
  filterBar,
  mediaControls,
  renderStage,
  getSnippets,
  stageFooter,
  gridFooter,
  onCopySnippet,
  copied = false,
  emptyText = 'Không có mục nào khớp bộ lọc. Đổi từ khóa hoặc chọn “Tất cả”.',
}) => {
  const [tierFilter, setTierFilter] = useState<'all' | StudioSyncTier>('all');
  const [view, setView] = useState<StudioTemplateViewTab>('preview');
  const idBase = useTabsId();

  const tiers = TIERS.map((tier) => ({ ...tier, count: items.filter((item) => item.syncTier === tier.id).length })).filter(
    (tier) => tier.count > 0,
  );
  const showTierFilter = tiers.length >= 2;
  const visibleItems =
    showTierFilter && tierFilter !== 'all' ? items.filter((item) => item.syncTier === tierFilter) : items;

  const activeIndex = Math.max(0, visibleItems.findIndex((item) => item.id === activeItemId));
  const activeItem = visibleItems[activeIndex];
  const previous = visibleItems[activeIndex - 1];
  const next = visibleItems[activeIndex + 1];

  const open = (id: string) => {
    onSelectItem(id);
    onViewModeChange('stage');
  };

  if (viewMode === 'stage' && activeItem) {
    const snippets = getSnippets?.(activeItem);
    return (
      <div className="ws-workbench" data-studio-workbench="stage">
        <div className="ws-stage-head">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            data-studio-control="back"
            className="ws-btn ws-btn-outline"
          >
            ← Danh sách ({visibleItems.length})
          </button>
          <div className="ws-stage-tools">
            {mediaControls}
            {snippets ? <ViewTabs idBase={idBase} view={view} onSelect={setView} /> : null}
            <div className="ws-btn-pair" role="group" aria-label="Chuyển mục">
              <button
                type="button"
                disabled={!previous}
                onClick={() => previous && onSelectItem(previous.id)}
                data-studio-control="prev"
                className="ws-btn ws-btn-outline"
              >
                Trước
              </button>
              <button
                type="button"
                disabled={!next}
                onClick={() => next && onSelectItem(next.id)}
                data-studio-control="next"
                className="ws-btn ws-btn-outline"
              >
                Sau
              </button>
            </div>
            {onCopySnippet ? (
              <button type="button" onClick={() => onCopySnippet(activeItem)} className="ws-btn ws-btn-outline">
                {copied ? 'Đã sao chép' : 'Sao chép mã'}
              </button>
            ) : null}
          </div>
        </div>

        <div
          className="ws-stage-title"
          data-item-id={activeItem.id}
          data-item-group={activeItem.group ?? activeItem.categoryLabel}
        >
          <h1>{activeItem.title}</h1>
          <p className="ws-stage-sub">
            <ItemMeta item={activeItem} />
            <span className="ws-mono">{activeItem.name}</span>
          </p>
          {activeItem.description ? <p className="ws-stage-desc">{activeItem.description}</p> : null}
          {activeItem.syncNote ? <p className="ws-stage-desc">{activeItem.syncNote}</p> : null}
        </div>

        <StageView idBase={idBase} view={snippets ? view : 'preview'} snippets={snippets}>
          <StudioErrorBoundary label={activeItem.title} resetKey={activeItem.id}>
            <Render render={() => renderStage(activeItem)} />
          </StudioErrorBoundary>
        </StageView>
        {stageFooter ? (
          <div className="ws-stage-footer" data-ws-varies="stage-controls">
            {stageFooter}
          </div>
        ) : null}
      </div>
    );
  }

  const layout = viewMode === 'list' ? 'list' : 'grid';
  return (
    <div className="ws-workbench" data-studio-workbench={layout}>
      {filterBar || showTierFilter ? (
        <div className="ws-filter-strip" data-studio-region="filter">
          {filterBar}
          {showTierFilter ? (
            <div className="ws-chip-row ws-tier-row" role="group" aria-label="Lọc theo phạm vi">
              <span className="ws-tier-label">Phạm vi</span>
              {[{ id: 'all' as const, label: 'Tất cả', count: items.length }, ...tiers].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={tierFilter === tier.id}
                  data-item-id={tier.id}
                  data-item-group="tier"
                  data-count={tier.count}
                  onClick={() => setTierFilter(tier.id)}
                  className={`ws-btn ws-chip ${tierFilter === tier.id ? 'ws-active' : ''}`}
                >
                  <span>{tier.label}</span>
                  <span className="ws-chip-count">{tier.count}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {visibleItems.length === 0 ? (
        <StudioStateView kind="empty" title={emptyText} />
      ) : (
        <ul className={layout === 'grid' ? 'ws-workbench-grid' : 'ws-workbench-list'} data-count={visibleItems.length}>
          {visibleItems.map((item) => (
            <li
              key={item.id}
              data-item-id={item.id}
              data-item-group={item.group ?? item.categoryLabel}
              className={`${layout === 'grid' ? 'ws-workbench-card' : 'ws-workbench-list-row'} ${item.id === activeItemId ? 'ws-active' : ''}`}
            >
              {/* Bản xem chỉ để nhìn: nút bên trong không được nhận Tab hay bấm. */}
              {layout === 'grid' && item.preview ? (
                <div className="ws-card-preview" inert>
                  <StudioErrorBoundary compact label={item.title} resetKey={item.id}>
                    {item.preview}
                  </StudioErrorBoundary>
                </div>
              ) : null}
              <button type="button" onClick={() => open(item.id)} className="ws-btn ws-card-open">
                {item.title}
              </button>
              <span className="ws-mono ws-workbench-card-name">{item.name}</span>
              {item.description ? <span className="ws-card-desc">{item.description}</span> : null}
              <ItemMeta item={item} />
            </li>
          ))}
        </ul>
      )}
      {gridFooter}
    </div>
  );
};
