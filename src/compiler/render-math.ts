// Dựng công thức lúc build, để máy người đọc không phải xử lý.
import katex from "katex";
import "katex/contrib/mhchem";

/** Trả về HTML của công thức. Công thức sai thì ném lỗi. */
export function renderMath(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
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
}
