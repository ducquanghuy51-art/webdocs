import type { FC } from 'react';
import { CANONICAL_THEME_SWATCHES, type CanonicalShellThemeId, type CanonicalThemeSwatch } from '../types.js';

export interface StudioThemeSwatchesProps {
  readonly activeThemeId: CanonicalShellThemeId | 'book';
  readonly onSelectTheme: (themeId: CanonicalShellThemeId | 'book') => void;
}

/** Một trang thu nhỏ: nền, chất liệu, thẻ, dòng chữ và nét nhấn của theme. */
const Swatch: FC<{ readonly theme: CanonicalThemeSwatch }> = ({ theme }) => (
  <svg className="ws-icon ws-swatch" width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
    <rect width="28" height="20" fill={theme.backgroundHex} />
    {theme.texture === 'grid' ? (
      <path d="M0 5h28M0 10h28M0 15h28M7 0v20M14 0v20M21 0v20" stroke={theme.inkHex} strokeOpacity="0.22" strokeWidth="0.6" />
    ) : null}
    <rect x="13" y="4" width="15" height="16" fill={theme.cardHex} />
    <path d="M4 5v10" stroke={theme.swatchHex} strokeWidth="3" />
    <path d="M16.5 9H25M16.5 13h5.5" stroke={theme.inkHex} strokeWidth="1.5" />
  </svg>
);

export const StudioThemeSwatches: FC<StudioThemeSwatchesProps> = ({ activeThemeId, onSelectTheme }) => (
  <div className="ws-seg-group ws-themes" role="group" aria-label="Theme của nội dung" data-studio-control="theme">
    {CANONICAL_THEME_SWATCHES.map((theme) => (
      <button
        key={theme.id}
        type="button"
        aria-pressed={activeThemeId === theme.id}
        title={theme.label}
        data-item-id={theme.id}
        onClick={() => onSelectTheme(theme.id)}
        className={`ws-btn ws-seg-btn ${activeThemeId === theme.id ? 'ws-active' : ''}`}
      >
        <Swatch theme={theme} />
        <span className="ws-theme-name">{theme.label}</span>
      </button>
    ))}
  </div>
);
