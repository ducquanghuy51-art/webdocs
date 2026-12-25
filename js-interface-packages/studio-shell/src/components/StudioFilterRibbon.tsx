import type { FC } from 'react';
import { FILTER_CATALOGS, type FilterCatalogId } from '../catalog.js';
import type { StudioFilterRibbonProps, StudioViewMode } from '../types.js';
import { StudioSearchField } from './StudioSearchField.js';
import { StudioSegmented } from './StudioSegmented.js';

const VIEW_MODES: readonly { readonly id: StudioViewMode; readonly label: string }[] = [
  { id: 'grid', label: 'Lưới' },
  { id: 'list', label: 'Danh sách' },
  { id: 'stage', label: 'Sân khấu' },
];

export const StudioFilterRibbon: FC<StudioFilterRibbonProps> = ({
  chips,
  activeChipId,
  onSelectChip,
  packageOptions,
  activePackageId = 'all',
  onSelectPackage,
  viewMode,
  onViewModeChange,
  query = '',
  onQueryChange,
  queryPlaceholder,
  rightExtra,
}) => (
  <div className="ws-filter-ribbon">
    <div className="ws-chip-row" role="group" aria-label="Bộ lọc nhanh">
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          aria-pressed={chip.id === activeChipId}
          data-item-id={chip.id}
          data-item-group="filter"
          data-count={chip.count}
          onClick={() => onSelectChip(chip.id)}
          className={`ws-btn ws-chip ${chip.id === activeChipId ? 'ws-active' : ''}`}
        >
          <span>{chip.label}</span>
          {chip.count !== undefined && !chip.label.includes(`(${chip.count})`) ? (
            <span className="ws-chip-count">{chip.count}</span>
          ) : null}
        </button>
      ))}
    </div>

    <div className="ws-filter-tools">
      {onQueryChange ? (
        <StudioSearchField value={query} onChange={onQueryChange} label={queryPlaceholder ?? 'Tìm theo tên'} />
      ) : null}
      {packageOptions && onSelectPackage ? (
        <select
          className="ws-select"
          aria-label="Lọc theo gói tính toán"
          value={activePackageId}
          onChange={(event) => onSelectPackage(event.target.value)}
        >
          {packageOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      ) : null}
      {rightExtra}
      {viewMode && onViewModeChange ? (
        <StudioSegmented label="Cách hiển thị" options={VIEW_MODES} activeId={viewMode} onSelect={onViewModeChange} />
      ) : null}
    </div>
  </div>
);

export interface StudioCatalogFilterProps extends Omit<StudioFilterRibbonProps, 'chips'> {
  readonly catalog: FilterCatalogId;
  /** Số mục đếm được của từng nhóm. Nhóm không có mục nào thì không hiện. */
  readonly counts: Readonly<Record<string, number>>;
}

/** Dải lọc có nhãn và thứ tự lấy từ danh mục chung; app chỉ đưa số đếm. */
export const StudioCatalogFilter: FC<StudioCatalogFilterProps> = ({ catalog, counts, ...ribbon }) => {
  const groups = FILTER_CATALOGS[catalog].filter((entry) => counts[entry.id] > 0);
  const total = groups.reduce((sum, entry) => sum + counts[entry.id], 0);
  return (
    <StudioFilterRibbon
      {...ribbon}
      chips={[
        { id: 'all', label: 'Tất cả', count: total },
        ...groups.map((entry) => ({ id: entry.id, label: entry.labelVi, count: counts[entry.id] })),
      ]}
    />
  );
};
