import type { FC } from 'react';
import { STUDIO_TARGETS, type StudioId } from '../types.js';

export interface StudioSwitcherProps {
  readonly activeStudio: StudioId;
  readonly onSelectStudio?: (studio: StudioId) => void;
}

export const StudioSwitcher: FC<StudioSwitcherProps> = ({
  activeStudio,
  onSelectStudio,
}) => {
  return (
    <div className="ws-switcher" role="tablist" aria-label="Chuyển đổi Studio trong hệ sinh thái">
      {STUDIO_TARGETS.map((target) => {
        const isActive = target.id === activeStudio;
        if (onSelectStudio) {
          return (
            <button
              key={target.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectStudio(target.id)}
              className={`ws-btn ws-switcher-btn ${isActive ? 'ws-active' : ''}`}
            >
              <span>{target.label}</span>
              <span className="ws-switcher-port">:{target.port}</span>
            </button>
          );
        }

        return (
          <a
            key={target.id}
            href={target.url}
            role="tab"
            aria-selected={isActive}
            className={`ws-switcher-btn ${isActive ? 'ws-active' : ''}`}
          >
            <span>{target.label}</span>
            <span className="ws-switcher-port">:{target.port}</span>
          </a>
        );
      })}
    </div>
  );
};
