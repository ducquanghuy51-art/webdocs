import type { FC } from 'react';
import { STUDIO_TARGETS, type StudioId } from '../types.js';

export interface StudioSwitcherProps {
  readonly activeStudio: StudioId;
  readonly onSelectStudio?: (studio: StudioId) => void;
}

export const StudioSwitcher: FC<StudioSwitcherProps> = ({ activeStudio, onSelectStudio }) => (
  <nav className="ws-switcher" aria-label="Chuyển studio" data-ws-varies="studio">
    {STUDIO_TARGETS.map((target) => (
      <a
        key={target.id}
        href={target.url}
        title={target.fullName}
        aria-current={target.id === activeStudio ? 'page' : undefined}
        data-item-id={target.id}
        onClick={(event) => {
          if (!onSelectStudio) return;
          event.preventDefault();
          onSelectStudio(target.id);
        }}
        className={`ws-switcher-btn ${target.id === activeStudio ? 'ws-active' : ''}`}
      >
        {target.label}
      </a>
    ))}
  </nav>
);
