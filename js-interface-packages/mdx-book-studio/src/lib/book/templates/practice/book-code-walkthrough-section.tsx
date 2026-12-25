import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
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
    <BookTemplateFrame
      id="code-walkthrough"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? "Phân tích Mã nguồn"}
      title={title ?? "Bảo toàn Bất biến Khoảng tìm kiếm trong Binary Search"}
      subtitle={subtitle}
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
          backgroundColor: theme.codeBackground,
          fontFamily: theme.fontMono,
          fontSize: 13,
          overflowX: "auto",
        }}
      >
        <code>{code}</code>
      </pre>
      {children}
    </BookTemplateFrame>
  );
}
