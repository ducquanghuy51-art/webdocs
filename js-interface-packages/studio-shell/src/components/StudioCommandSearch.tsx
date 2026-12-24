import { useEffect, useMemo, useState, type FC } from 'react';
import type { StudioSearchItem } from '../types.js';
import { IconSearch } from './StudioIcons.js';

export interface StudioCommandSearchProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly items: readonly StudioSearchItem[];
}

export const StudioCommandSearch: FC<StudioCommandSearchProps> = ({
  open,
  onClose,
  items,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 24);
    return items
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q) ||
          it.id.toLowerCase().includes(q),
      )
      .slice(0, 32);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="ws-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh Studio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ws-modal-box">
        <div className="ws-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flex: 1 }}>
            <IconSearch />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm template, component, bài mẫu..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: 'inherit',
                fontSize: 13.5,
              }}
            />
          </div>
          <button type="button" onClick={onClose} className="ws-btn ws-kbd">
            ESC
          </button>
        </div>

        <div className="ws-modal-list">
          {filtered.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--ws-ink-3)', fontSize: 13 }}>
              Không tìm thấy kết quả phù hợp.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect();
                  onClose();
                }}
                className="ws-btn ws-modal-item"
              >
                <span>{item.title}</span>
                <span className="ws-badge-atlas">{item.category}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
