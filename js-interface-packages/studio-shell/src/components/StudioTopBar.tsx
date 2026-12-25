import type { FC, ReactNode } from 'react';
import type { CanonicalShellThemeId } from '../types.js';
import { IconMenu, IconMoon, IconPanelRight, IconSun } from './StudioIcons.js';
import { StudioThemeSwatches } from './StudioThemeSwatches.js';

export interface StudioTopBarProps {
  /** Từ ngoài vào trong; phần tử đầu là tên studio. */
  readonly trail: readonly string[];
  readonly activeThemeId?: CanonicalShellThemeId | 'book';
  readonly onSelectTheme?: (themeId: CanonicalShellThemeId | 'book') => void;
  readonly viewportControls?: ReactNode;
  readonly shellDark?: boolean;
  readonly onToggleShellDark?: () => void;
  readonly inspectorOpen?: boolean;
  /** Phần đang mở không có bảng thông tin thì nút bị tắt, không biến mất. */
  readonly inspectorAvailable?: boolean;
  readonly onToggleInspector?: () => void;
  readonly onOpenMenu: () => void;
}

export const StudioTopBar: FC<StudioTopBarProps> = ({
  trail,
  activeThemeId,
  onSelectTheme,
  viewportControls,
  shellDark = false,
  onToggleShellDark,
  inspectorOpen = false,
  inspectorAvailable = true,
  onToggleInspector,
  onOpenMenu,
}) => (
  <header className="ws-topbar" data-studio-region="topbar">
    <button
      type="button"
      onClick={onOpenMenu}
      aria-label="Mở thanh điều hướng"
      data-studio-control="menu"
      className="ws-btn ws-icon-btn ws-menu-btn"
    >
      <IconMenu />
    </button>

    <nav className="ws-breadcrumb" aria-label="Đường dẫn hiện tại">
      <ol>
        {trail.map((part, index) => (
          <li
            key={index}
            title={part}
            aria-current={index === trail.length - 1 ? 'page' : undefined}
            data-ws-varies={index === 0 ? 'studio' : undefined}
          >
            {part}
          </li>
        ))}
      </ol>
    </nav>

    <div className="ws-topbar-tools">
      {activeThemeId && onSelectTheme ? (
        <StudioThemeSwatches activeThemeId={activeThemeId} onSelectTheme={onSelectTheme} />
      ) : null}
      {viewportControls ? (
        <div className="ws-viewport" data-studio-control="viewport" data-ws-varies="viewport">
          {viewportControls}
        </div>
      ) : null}
    </div>

    <div className="ws-topbar-toggles">
      {onToggleShellDark ? (
        <button
          type="button"
          onClick={onToggleShellDark}
          aria-label={shellDark ? 'Chuyển khung sang nền sáng' : 'Chuyển khung sang nền tối'}
          title={shellDark ? 'Khung nền sáng' : 'Khung nền tối'}
          data-studio-control="shell-dark"
          className="ws-btn ws-icon-btn"
        >
          {shellDark ? <IconSun /> : <IconMoon />}
        </button>
      ) : null}
      {onToggleInspector ? (
        <button
          type="button"
          onClick={onToggleInspector}
          disabled={!inspectorAvailable}
          aria-label="Bảng thông tin"
          aria-pressed={inspectorAvailable && inspectorOpen}
          title="Bảng thông tin"
          data-studio-control="inspector"
          className={`ws-btn ws-icon-btn ${inspectorAvailable && inspectorOpen ? 'ws-active' : ''}`}
        >
          <IconPanelRight />
        </button>
      ) : null}
    </div>
  </header>
);
