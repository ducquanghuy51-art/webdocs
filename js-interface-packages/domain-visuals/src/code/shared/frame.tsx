import type { CSSProperties, FC, ReactNode } from 'react';
import { normalizeVisualText, type ResolvedTheme } from '../../theme.js';

export interface CodeFrameProps {
  readonly kind: 'window' | 'diff' | 'trace-table';
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly description: string;
  readonly title?: string;
  readonly className?: string;
  /** Phần bên phải thanh tiêu đề: tên ngôn ngữ, số dòng thêm và xóa. */
  readonly aside?: ReactNode;
  readonly children: ReactNode;
}

/** Khung thẻ có thanh tiêu đề, dùng chung cho ba hình mã nguồn. */
export const CodeFrame: FC<CodeFrameProps> = ({ kind, theme, width, description, title, className, aside, children }) => {
  const header: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[12],
    padding: `${theme.spacing[8]}px ${theme.spacing[16]}px`,
    borderBottom: `${theme.stroke.grid}px solid ${theme.colors.borderSubtle}`,
    background: theme.colors.surfaceElevated,
    fontFamily: theme.fonts.body,
    fontSize: theme.textSizes.label,
    lineHeight: theme.lineHeights.heading,
    color: theme.colors.textPrimary,
  };
  return (
    <div
      role="figure"
      aria-label={description}
      className={className}
      data-domain-code={kind}
      // Hình này là một tấm mã: nền của nó là nền khối mã, thanh tiêu đề là mặt nổi (cổng theme đọc).
      data-theme-background="codeBackground surfaceElevated"
      style={{
        boxSizing: 'border-box',
        width,
        maxWidth: '100%',
        textAlign: 'left',
        background: theme.colors.codeBackground,
        border: `${theme.stroke.grid}px ${theme.stroke.borderStyle} ${theme.colors.border}`,
        borderRadius: theme.radius.lg,
        overflow: 'hidden',
        fontVariantNumeric: 'tabular-nums',
        color: theme.colors.textPrimary,
      }}
    >
      {title || aside ? (
        <div data-part="header" style={header}>
          <span style={{ fontWeight: 600, minWidth: 0, overflowWrap: 'anywhere' }}>
            {title ? normalizeVisualText(title) : null}
          </span>
          {aside}
        </div>
      ) : null}
      {children}
    </div>
  );
};
