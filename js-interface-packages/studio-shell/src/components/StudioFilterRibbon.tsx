import type { FC } from 'react';
import type { StudioFilterRibbonProps } from '../types.js';

export const StudioFilterRibbon: FC<StudioFilterRibbonProps> = ({
  chips,
  activeChipId,
  onSelectChip,
  packageOptions,
  activePackageId = 'all',
  onSelectPackage,
  viewMode,
  onViewModeChange,
  rightExtra,
}) => {
  return (
    <div className="ws-filter-ribbon">
      <div className="ws-chip-row" role="group" aria-label="Bộ lọc nhanh">
        {chips.map((chip) => {
          const isActive = chip.id === activeChipId;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => onSelectChip(chip.id)}
              className={`ws-btn ws-chip ${isActive ? 'ws-active' : ''}`}
            >
              <span>{chip.label}</span>
              {typeof chip.count === 'number' && !chip.label.includes(`(${chip.count})`) ? (
                <span className="ws-mono" style={{ opacity: 0.72, fontSize: 10.5 }}>
                  {chip.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="ws-chip-row">
        {packageOptions && onSelectPackage ? (
          <select
            className="ws-select-mini"
            aria-label="Lọc theo gói js-compute"
            value={activePackageId}
            onChange={(e) => onSelectPackage(e.target.value)}
          >
            {packageOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : null}

        {viewMode && onViewModeChange ? (
          <div className="ws-seg-group" role="group" aria-label="Chế độ hiển thị">
            <button
              type="button"
              onClick={() => onViewModeChange('stage')}
              className={`ws-btn ws-seg-btn ${viewMode === 'stage' ? 'ws-active' : ''}`}
            >
              Stage
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={`ws-btn ws-seg-btn ${viewMode === 'grid' ? 'ws-active' : ''}`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              className={`ws-btn ws-seg-btn ${viewMode === 'list' ? 'ws-active' : ''}`}
            >
              List
            </button>
          </div>
        ) : null}

        {rightExtra}
      </div>
    </div>
  );
};
