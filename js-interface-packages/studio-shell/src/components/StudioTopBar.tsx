import type { FC, ReactNode } from 'react';
import type { CanonicalShellThemeId } from '../types.js';
import { IconMenu, IconMoon, IconPanelRight, IconSun } from './StudioIcons.js';
import { StudioThemeSwatches } from './StudioThemeSwatches.js';

export interface StudioTopBarProps {
  readonly breadcrumb: readonly string[];
  readonly activeThemeId?: CanonicalShellThemeId | 'book';
  readonly onSelectTheme?: (themeId: CanonicalShellThemeId | 'book') => void;
  readonly allowBookDefaultTheme?: boolean;
  readonly viewportControls?: ReactNode;
  readonly shellDark?: boolean;
  readonly onToggleShellDark?: () => void;
  readonly inspectorOpen?: boolean;
  readonly onToggleInspector?: () => void;
  readonly onOpenMobileSidebar?: () => void;
}

export const StudioTopBar: FC<StudioTopBarProps> = ({
  breadcrumb,
  activeThemeId,
  onSelectTheme,
  allowBookDefaultTheme = false,
  viewportControls,
  shellDark = false,
  onToggleShellDark,
  inspectorOpen = false,
  onToggleInspector,
  onOpenMobileSidebar,
}) => {
  return (
    <header className="ws-topbar">
      <div className="ws-topbar-left">
        {onOpenMobileSidebar ? (
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Mở menu điều hướng"
            className="ws-btn ws-mobile-only ws-icon-btn"
          >
            <IconMenu />
          </button>
        ) : null}

        <nav className="ws-breadcrumb" aria-label="Đường dẫn hiện tại">
          {breadcrumb.map((part, idx) => {
            const isLast = idx === breadcrumb.length - 1;
            return (
              <span
                key={`${part}-${idx}`}
                className={isLast ? 'ws-bc-seg ws-bc-seg-last' : 'ws-bc-seg'}
              >
                {idx > 0 ? (
                  <span className="ws-bc-sep" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <span className={isLast ? 'ws-bc-current' : 'ws-bc-part'} title={part}>
                  {part}
                </span>
              </span>
            );
          })}
        </nav>
      </div>

      <div className="ws-topbar-controls">
        {activeThemeId && onSelectTheme ? (
          <StudioThemeSwatches
            activeThemeId={activeThemeId}
            onSelectTheme={onSelectTheme}
            allowBookDefault={allowBookDefaultTheme}
          />
        ) : null}

        {viewportControls}

        {onToggleShellDark ? (
          <button
            type="button"
            onClick={onToggleShellDark}
            aria-label="Đổi nền Sáng/Tối vỏ Studio"
            title="Đổi nền Sáng/Tối vỏ Studio"
            className="ws-btn ws-icon-btn"
            style={{ flexShrink: 0 }}
          >
            {shellDark ? <IconSun /> : <IconMoon />}
          </button>
        ) : null}

        {onToggleInspector ? (
          <button
            type="button"
            onClick={onToggleInspector}
            aria-label="Bật/tắt Inspector"
            title="Bật/tắt Inspector"
            className={`ws-btn ws-icon-btn ${inspectorOpen ? 'ws-active' : ''}`}
            style={{ flexShrink: 0 }}
          >
            <IconPanelRight />
          </button>
        ) : null}
      </div>
    </header>
  );
};
