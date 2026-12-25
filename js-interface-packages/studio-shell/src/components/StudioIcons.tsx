import type { FC, ReactNode } from 'react';

interface IconProps {
  readonly size?: number;
}

/** Mọi biểu tượng của khung: lưới 24, nét 1.75, đầu tròn. */
function icon(shape: ReactNode): FC<IconProps> {
  return function StudioIcon({ size = 16 }) {
    return (
      <svg
        className="ws-icon"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {shape}
      </svg>
    );
  };
}

export const IconPlay = icon(<path d="M7 4.5v15l12-7.5z" />);
export const IconMonitor = icon(<><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8.5 20h7M12 16v4" /></>);
export const IconBook = icon(<path d="M12 6.5C10 5 7 4.5 3.5 4.5v13c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-13C17 4.5 14 5 12 6.5zm0 0v13" />);
export const IconSearch = icon(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.3-4.3" /></>);
export const IconSun = icon(<><circle cx="12" cy="12" r="4" /><path d="M12 3v1.5M12 19.5V21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M3 12h1.5M19.5 12H21M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" /></>);
export const IconMoon = icon(<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />);
export const IconPanelRight = icon(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M15 4v16" /></>);
export const IconMenu = icon(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IconClose = icon(<path d="m6 6 12 12M18 6 6 18" />);
export const IconChevron = icon(<path d="m9.5 6 6 6-6 6" />);
export const IconAlert = icon(<><circle cx="12" cy="12" r="8.5" /><path d="M12 8v4.5M12 15.8v.1" /></>);
export const IconEmpty = icon(<><rect x="4" y="5" width="16" height="14" rx="2" strokeDasharray="3 3" /></>);

/** Biểu tượng của từng mục ở thanh bên, theo mã trong danh mục chung. */
export const NAV_ICONS: Readonly<Record<string, FC<IconProps>>> = {
  overview: icon(<><path d="M4 11 12 4.5 20 11" /><path d="M6 9.8V19.5h12V9.8" /></>),
  examples: icon(<><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m10.5 9 4.5 3-4.5 3z" /></>),
  templates: icon(<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9.5h16M10 9.5V20" /></>),
  domains: icon(<><path d="M4 4v16h16" /><path d="M7.5 15.5c3 0 3.5-8 6.5-8s2.5 4 5.5 4" /></>),
  primitives: icon(<><circle cx="7.5" cy="7.5" r="3.5" /><rect x="13.5" y="4" width="7" height="7" rx="1" /><path d="m12 13.5 4 7H8z" /></>),
  layouts: icon(<><rect x="4" y="4" width="7" height="16" rx="1" /><rect x="14" y="4" width="6" height="6.5" rx="1" /><rect x="14" y="13.5" width="6" height="6.5" rx="1" /></>),
  compute: icon(<path d="M17.5 7V4.5h-11L12.5 12l-6 7.5h11V17" />),
  lab: icon(<path d="M9.5 4h5M10.5 4v6L5.5 18.5A1 1 0 0 0 6.4 20h11.2a1 1 0 0 0 .9-1.5L13.5 10V4M8 15h8" />),
  core: icon(<><rect x="6.5" y="6.5" width="11" height="11" rx="1.5" /><path d="M10 3.5v3M14 3.5v3M10 17.5v3M14 17.5v3M3.5 10h3M3.5 14h3M17.5 10h3M17.5 14h3" /></>),
};
