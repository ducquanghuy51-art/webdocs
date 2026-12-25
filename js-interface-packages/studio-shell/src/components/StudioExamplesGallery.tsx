import { useMemo, useState, type FC } from 'react';
import { navEntry } from '../catalog.js';
import { matchesQuery } from '../search-text.js';
import { CANONICAL_THEME_SWATCHES, type StudioExampleCardItem, type StudioExamplesGalleryProps } from '../types.js';
import { StudioFilterRibbon } from './StudioFilterRibbon.js';
import { StudioStateView } from './StudioStates.js';

const themeLabel = (badge: string | undefined) =>
  CANONICAL_THEME_SWATCHES.find((theme) => theme.id === badge?.toLowerCase())?.label ?? badge;

const metaLine = (item: StudioExampleCardItem) =>
  [item.mediumLabel, item.metaLabel, themeLabel(item.themeBadge)].filter(Boolean).join(' · ');

export const StudioExamplesGallery: FC<StudioExamplesGalleryProps> = ({
  subtitle,
  items,
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  maxVisible,
  onLoadMore,
  emptyText = 'Không có ví dụ nào khớp. Đổi từ khóa hoặc chọn “Tất cả”.',
}) => {
  const [internalSearch, setInternalSearch] = useState('');
  const [internalCategory, setInternalCategory] = useState('all');
  const query = searchQuery ?? internalSearch;
  const category = activeCategory ?? internalCategory;

  const chips = useMemo(() => {
    const counts = new Map<string, number>((categories ?? []).map((name) => [name, 0]));
    for (const item of items) {
      if (item.category) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return [
      { id: 'all', label: 'Tất cả', count: items.length },
      ...[...counts].map(([name, count]) => ({ id: name, label: name, count })),
    ];
  }, [categories, items]);

  const filtered = items.filter(
    (item) =>
      (category === 'all' || item.category === category) &&
      matchesQuery(query, [item.title, item.description, ...(item.tags ?? [])]),
  );
  const visible = maxVisible ? filtered.slice(0, maxVisible) : filtered;
  const remaining = filtered.length - visible.length;

  return (
    <div className="ws-workbench" data-studio-examples-gallery="">
      <div className="ws-filter-strip" data-studio-region="filter">
        <StudioFilterRibbon
          chips={chips}
          activeChipId={category}
          onSelectChip={onSelectCategory ?? setInternalCategory}
          query={query}
          onQueryChange={onSearchChange ?? setInternalSearch}
          queryPlaceholder="Tìm ví dụ"
        />
      </div>

      <div className="ws-page-head">
        <h1>{navEntry('examples').labelVi}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>

      {visible.length === 0 ? (
        <StudioStateView kind="empty" title={items.length === 0 ? 'Chưa có ví dụ nào' : emptyText} />
      ) : (
        <ul className="ws-ex-grid" data-count={filtered.length}>
          {visible.map((item) => (
            <li key={item.id} className="ws-ex-card" data-item-id={item.id} data-item-group={item.category}>
              <span className="ws-item-meta">{metaLine(item)}</span>
              <button type="button" onClick={item.onSelect} className="ws-btn ws-card-open">
                {item.title}
              </button>
              {item.description ? <span className="ws-card-desc">{item.description}</span> : null}
              {item.problem ? <span className="ws-card-problem">{item.problem}</span> : null}
              {item.tags && item.tags.length > 0 ? (
                <span className="ws-card-tags ws-mono">{item.tags.slice(0, 3).join('  ')}</span>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {remaining > 0 && onLoadMore ? (
        <button type="button" onClick={onLoadMore} data-studio-control="more" className="ws-btn ws-btn-outline ws-more">
          Xem thêm (còn {remaining})
        </button>
      ) : null}
    </div>
  );
};
