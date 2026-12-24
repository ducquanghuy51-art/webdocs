import { useMemo, useState, type FC } from 'react';
import type { StudioExamplesGalleryProps } from '../types.js';

export const StudioExamplesGallery: FC<StudioExamplesGalleryProps> = ({
  title = 'Examples',
  subtitle,
  items,
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  maxVisible,
  onLoadMore,
  emptyText = 'Không có mục nào khớp bộ lọc hiện tại.',
}) => {
  const [internalSearch, setInternalSearch] = useState('');
  const [internalCategory, setInternalCategory] = useState('all');

  const query = searchQuery ?? internalSearch;
  const setQuery = onSearchChange ?? setInternalSearch;
  const currentCategory = activeCategory ?? internalCategory;
  const setCategory = onSelectCategory ?? setInternalCategory;

  const derivedCategories = useMemo(() => {
    if (categories && categories.length > 0) return categories;
    const set = new Set<string>();
    for (const item of items) {
      if (item.category) set.add(item.category);
    }
    return [...set];
  }, [categories, items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (currentCategory !== 'all' && item.category !== currentCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q) ||
        (item.tags ?? []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, query, currentCategory]);

  const visibleItems = maxVisible ? filtered.slice(0, maxVisible) : filtered;
  const remaining = Math.max(0, filtered.length - visibleItems.length);

  return (
    <div className="ws-ex-wrap" data-studio-examples-gallery="">
      <div className="ws-ex-head">
        <div className="ws-ex-title-block">
          <h1 className="ws-ex-title">
            {title} <span className="ws-ex-count ws-mono">{filtered.length}</span>
          </h1>
          {subtitle ? <p className="ws-ex-subtitle">{subtitle}</p> : null}
        </div>
        <div className="ws-ex-controls">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong Examples..."
            aria-label="Tìm trong Examples"
            className="ws-ex-search"
          />
        </div>
      </div>

      {derivedCategories.length > 0 ? (
        <div className="ws-ex-chips" role="tablist" aria-label="Lọc danh mục Examples">
          <button
            type="button"
            role="tab"
            aria-selected={currentCategory === 'all'}
            onClick={() => setCategory('all')}
            className={`ws-btn ws-chip ${currentCategory === 'all' ? 'ws-active' : ''}`}
          >
            Tất cả
          </button>
          {derivedCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={currentCategory === cat}
              onClick={() => setCategory(cat)}
              className={`ws-btn ws-chip ${currentCategory === cat ? 'ws-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      ) : null}

      {visibleItems.length === 0 ? (
        <div className="ws-ex-empty">{emptyText}</div>
      ) : (
        <div className="ws-ex-grid">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onSelect}
              className="ws-ex-card"
            >
              <div className="ws-ex-card-top">
                <div className="ws-ex-card-badges">
                  <span className="ws-ex-badge-medium">{item.mediumLabel}</span>
                  {item.themeBadge ? (
                    <span className="ws-ex-badge-theme ws-mono">{item.themeBadge}</span>
                  ) : null}
                </div>
                {item.metaLabel ? (
                  <span className="ws-ex-meta ws-mono">{item.metaLabel}</span>
                ) : null}
              </div>

              <div className="ws-ex-card-body">
                <div className="ws-ex-card-title">{item.title}</div>
                {item.description ? (
                  <div className="ws-ex-card-desc">{item.description}</div>
                ) : null}
              </div>

              <div className="ws-ex-card-foot">
                <div className="ws-ex-tags">
                  {(item.tags ?? []).slice(0, 3).map((tag) => (
                    <span key={tag} className="ws-workbench-tag ws-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="ws-ex-action">{item.actionLabel ?? 'Mở xem →'}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {remaining > 0 && onLoadMore ? (
        <div className="ws-ex-more-wrap">
          <button type="button" onClick={onLoadMore} className="ws-btn ws-btn-outline">
            Xem thêm (còn {remaining} mục)
          </button>
        </div>
      ) : null}
    </div>
  );
};
