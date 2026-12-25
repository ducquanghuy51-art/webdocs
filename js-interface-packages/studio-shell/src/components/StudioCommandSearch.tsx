import { useEffect, useId, useMemo, useState, type FC, type KeyboardEvent } from 'react';
import { foldText, matchesQuery } from '../search-text.js';
import type { StudioSearchItem } from '../types.js';
import { IconSearch } from './StudioIcons.js';
import { useDialog } from './use-dialog.js';

export interface StudioCommandSearchProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly items: readonly StudioSearchItem[];
}

const LIMIT = 40;

export const StudioCommandSearch: FC<StudioCommandSearchProps> = ({ open, onClose, items }) => {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const listId = useId();
  const ref = useDialog<HTMLDivElement>(open, onClose);

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);
  useEffect(() => setCursor(0), [query, open]);

  const found = useMemo(() => {
    const matched = items.filter((item) => matchesQuery(query, [item.title, item.category, item.id]));
    const start = foldText(query.trim());
    if (!start) return matched;
    // Tên bắt đầu bằng đúng chữ đang gõ thì lên trước; còn lại giữ thứ tự danh mục.
    const leads = (item: StudioSearchItem) => (foldText(item.title).startsWith(start) ? 0 : 1);
    return [...matched].sort((a, b) => leads(a) - leads(b));
  }, [items, query]);
  const shown = found.slice(0, LIMIT);

  useEffect(() => {
    if (open) document.getElementById(`${listId}-${cursor}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, cursor, listId]);

  if (!open) return null;

  const choose = (item: StudioSearchItem | undefined) => {
    if (!item) return;
    onClose();
    item.onSelect();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    // Bộ gõ tiếng Việt dùng Enter và mũi tên để chốt chữ.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      choose(shown[cursor]);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && shown.length > 0) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setCursor((current) => (current + step + shown.length) % shown.length);
    }
  };

  return (
    <div
      className="ws-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div ref={ref} className="ws-modal-box" role="dialog" aria-modal="true" aria-label="Tìm nhanh" data-studio-region="search">
        <div className="ws-search-head">
          <IconSearch size={18} />
          <input
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={shown.length > 0 ? `${listId}-${cursor}` : undefined}
            aria-label="Tìm nhanh"
            data-autofocus=""
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Tên mẫu, hình, khối hoặc ví dụ"
          />
          <button type="button" onClick={onClose} aria-label="Esc, đóng ô tìm" className="ws-btn ws-kbd">
            Esc
          </button>
        </div>

        <ul id={listId} className="ws-search-list" role="listbox" aria-label="Kết quả">
          {shown.map((item, index) => (
            <li
              key={item.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === cursor}
              data-item-id={item.id}
              onMouseMove={() => setCursor(index)}
              onClick={() => choose(item)}
              className={`ws-search-item ${index === cursor ? 'ws-active' : ''}`}
            >
              <span>{item.title}</span>
              <span className="ws-search-category">{item.category}</span>
            </li>
          ))}
        </ul>
        <p className="ws-search-note" role="status">
          {found.length === 0
            ? query.trim()
              ? `Không có kết quả cho “${query.trim()}”.`
              : 'Chưa có mục nào để tìm.'
            : found.length > LIMIT
              ? `Hiện ${LIMIT} trong ${found.length} kết quả. Gõ thêm để thu hẹp.`
              : `${found.length} kết quả`}
        </p>
      </div>
    </div>
  );
};
