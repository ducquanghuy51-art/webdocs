import type { FC } from 'react';
import { CANONICAL_THEME_SWATCHES, type CanonicalShellThemeId } from '../types.js';

export interface StudioThemeSwatchesProps {
  readonly activeThemeId: CanonicalShellThemeId | 'book';
  readonly onSelectTheme: (themeId: CanonicalShellThemeId | 'book') => void;
  readonly allowBookDefault?: boolean;
}

export const StudioThemeSwatches: FC<StudioThemeSwatchesProps> = ({
  activeThemeId,
  onSelectTheme,
  allowBookDefault = false,
}) => {
  return (
    <div className="ws-seg-group" role="group" aria-label="4 Phong cách chuẩn">
      {allowBookDefault ? (
        <button
          type="button"
          onClick={() => onSelectTheme('book')}
          className={`ws-btn ws-seg-btn ${activeThemeId === 'book' ? 'ws-active' : ''}`}
        >
          <span>Theo sách</span>
        </button>
      ) : null}
      {CANONICAL_THEME_SWATCHES.map((theme) => (
        <button
          key={theme.id}
          type="button"
          onClick={() => onSelectTheme(theme.id)}
          className={`ws-btn ws-seg-btn ${activeThemeId === theme.id ? 'ws-active' : ''}`}
        >
          <span className="ws-swatch-dot" style={{ background: theme.swatchHex }} aria-hidden="true" />
          <span>{theme.label}</span>
        </button>
      ))}
    </div>
  );
};
