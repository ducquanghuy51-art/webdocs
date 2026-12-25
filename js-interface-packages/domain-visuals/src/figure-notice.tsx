import type { ContractIssue, ResolvedTheme } from '@webdocs/scene-renderer/theme';

const MAX_ISSUES = 5;

export interface FigureNoticeProps {
  readonly theme: ResolvedTheme;
  /** Tên hình cho người đọc, ví dụ "Bảng xét dấu". */
  readonly figureName: string;
  readonly issues: readonly ContractIssue[];
  readonly width?: number;
  readonly className?: string;
}

/** Hiện thay cho hình khi dữ liệu sai: nêu từng trường và cần sửa gì, không vẽ khung trống. */
export function FigureNotice({ theme, figureName, issues, width, className }: FigureNoticeProps) {
  const { colors, textSizes } = theme;
  return (
    <div
      role="alert"
      data-part="figure-notice"
      className={className}
      style={{
        boxSizing: 'border-box',
        width,
        maxWidth: '100%',
        padding: theme.spacing[16],
        border: `${theme.stroke.axis}px solid ${colors.tones.danger.ink}`,
        borderRadius: theme.radius.md,
        background: colors.surface,
        color: colors.textPrimary,
        fontFamily: theme.fonts.body,
        fontSize: textSizes.caption,
        lineHeight: theme.lineHeights.body,
        overflowWrap: 'anywhere',
      }}
    >
      <strong style={{ color: colors.tones.danger.ink, fontWeight: 600 }}>Không vẽ được hình “{figureName}”</strong>
      <ul style={{ margin: `${theme.spacing[8]}px 0 0`, paddingLeft: theme.spacing[16], listStyle: 'disc' }}>
        {issues.slice(0, MAX_ISSUES).map(({ path, message }, index) => (
          <li key={index}>
            {path ? <code style={{ fontFamily: theme.fonts.mono }}>{path}</code> : null}
            {path ? ': ' : null}
            {message}
          </li>
        ))}
        {issues.length > MAX_ISSUES ? <li>Còn {issues.length - MAX_ISSUES} lỗi khác.</li> : null}
      </ul>
    </div>
  );
}
