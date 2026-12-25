/**
 * Màu và phông của theme đang áp, dùng được trong `style`. Mỗi giá trị trỏ vào biến CSS mà `tokens.css`
 * của theme khai, nên tự đổi theo kiểu đọc và thành bản giấy khi in. Không có mã màu ở đây.
 */
export const BOOK_THEME_TOKENS = {
  background: "var(--theme-background)",
  surface: "var(--theme-surface)",
  surfaceElevated: "var(--theme-surface-elevated)",
  codeBackground: "var(--theme-code-background)",
  border: "var(--theme-border)",
  textPrimary: "var(--theme-text-primary)",
  textSecondary: "var(--theme-text-secondary)",
  accent: "var(--theme-accent)",
  accentSoft: "var(--theme-accent-soft)",
  fontBody: "var(--theme-font-body)",
  fontMono: "var(--theme-font-mono)",
} as const;
