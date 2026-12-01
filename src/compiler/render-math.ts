// Dựng công thức lúc build, để máy người đọc không phải xử lý.
import katex from "katex";
import "katex/contrib/mhchem";

import { fixMathml } from "./mathml-fixes.ts";
import { registerVietnameseText, restoreAccentedI } from "./vietnamese-text.ts";

registerVietnameseText();

/**
 * "katex-html" (đang dùng thử làm mặc định): KaTeX dàn ký hiệu toán bằng phông riêng;
 * chữ trong \text{...} dùng phông của theme.
 * "mathml": trình duyệt dàn công thức; còn giữ để so sánh cho tới khi chủ dự án chốt.
 */
export type MathStyle = "mathml" | "katex-html";

/**
 * Những thứ trình duyệt theo chuẩn MathML Core không vẽ, làm mất nội dung mà không báo gì.
 * Trả về lời giải thích nếu công thức có dùng.
 */
export function mathmlLimitation(mathml: string): string | undefined {
  if (mathml.includes("<menclose")) {
    return "Cách hiển thị công thức hiện tại chưa vẽ được nét gạch bỏ và đóng khung (\\cancel, \\boxed...).";
  }
  if (/<mtable[^>]*\s(columnlines|rowlines)="[^"]*(solid|dashed)/.test(mathml)) {
    return "Cách hiển thị công thức hiện tại chưa vẽ được đường kẻ trong bảng (| hoặc \\hline).";
  }
  return undefined;
}

/** Trả về HTML của công thức. Công thức sai thì ném lỗi. */
export function renderMath(
  tex: string,
  displayMode: boolean,
  style: MathStyle = "katex-html",
): string {
  // NFC: chữ gõ dạng "chữ gốc + dấu rời" được ghép lại trước khi KaTeX đọc.
  const html = katex.renderToString(tex.normalize("NFC"), {
    displayMode,
    throwOnError: true,
    // Không cho phép các lệnh chèn liên kết hay HTML.
    trust: false,
    // KaTeX không có số đo cho một số chữ có dấu tiếng Việt, nên phải bỏ qua hai
    // cảnh báo dưới đây. Chữ có dấu viết ngoài \text{...} vẫn bị báo lỗi qua mã
    // "unicodeTextInMathMode".
    strict: (errorCode: string) =>
      errorCode === "unknownSymbol" || errorCode === "symbolNotInFont" ? "ignore" : "error",
    output: style === "mathml" ? "mathml" : "htmlAndMathml",
  });
  if (style === "katex-html") return restoreAccentedI(html);
  // Bỏ lớp bọc "katex" của KaTeX, để kiểu chữ chỉ do theme quyết.
  const math = /<math[\s\S]*<\/math>/.exec(html)?.[0];
  if (!math) throw new Error("KaTeX không trả về MathML.");
  return fixMathml(math);
}
