// Dựng công thức lúc build, để máy người đọc không phải xử lý.
// KaTeX dàn ký hiệu toán bằng phông riêng; chữ trong \text{...} dùng phông của theme.
import katex from "katex";
import "katex/contrib/mhchem";

import { registerVietnameseText, restoreAccentedI } from "./vietnamese-text.ts";

registerVietnameseText();

/** Trả về HTML của công thức, kèm MathML cho trình đọc màn hình. Công thức sai thì ném lỗi. */
export function renderMath(tex: string, displayMode: boolean): string {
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
    output: "htmlAndMathml",
  });
  return restoreAccentedI(html);
}
