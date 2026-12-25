import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookCodeWalkthroughSectionProps extends BookSectionTemplateBaseProps {
  code?: string;
}

export function BookCodeWalkthroughSection(props: BookCodeWalkthroughSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const code =
    props.code ??
    `export function lowerBound(arr: number[], target: number): number {
  let left = 0, right = arr.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (arr[mid] < target) left = mid + 1;
    else right = mid;
  }
  return left;
}`;
  return (
    <BookSectionScaffold
      purpose="code-walkthrough"
      groupTag="PRACTICE · 02"
      defaultEyebrow="Phân tích Mã nguồn"
      defaultTitle="Bảo toàn Bất biến Khoảng tìm kiếm trong Binary Search"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <pre
        style={{
          margin: 0,
          padding: 14,
          borderRadius: 8,
          backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
          fontFamily: `var(--font-code, ${theme.fontMono})`,
          fontSize: 13,
          overflowX: "auto",
        }}
      >
        <code>{code}</code>
      </pre>
      {children}
    </BookSectionScaffold>
  );
}
