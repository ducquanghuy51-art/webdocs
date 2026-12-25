// Cho KaTeX biết các chữ tiếng Việt trong \text{...}.
//
// KaTeX không có sẵn các chữ này, nên tách ví dụ "ế" thành chữ "e" rồi chồng hai dấu rời
// lên, làm lệch dấu. Khai chúng là ký tự chữ thường thì KaTeX giữ nguyên cả cụm, để
// trình duyệt tự vẽ bằng phông chữ của theme.
import katex from "katex";
import fontMetricsData from "katex/src/fontMetricsData.js";

const BASES = "aăâeêioôơuưy";
/** Không dấu, huyền, sắc, hỏi, ngã, nặng. */
const TONES = ["", "̀", "́", "̉", "̃", "̣"];

/** Mọi chữ cái tiếng Việt ngoài bảng ASCII, cả chữ thường và chữ hoa. */
export const VIETNAMESE_LETTERS: readonly string[] = [
  ...[...BASES].flatMap((base) => TONES.map((tone) => (base + tone).normalize("NFC"))),
  "đ",
]
  .filter((letter) => letter.charCodeAt(0) > 127)
  .flatMap((letter) => [letter, letter.toUpperCase()]);

// __defineSymbol là hàm nội bộ của KaTeX, không có trong khai báo kiểu. Phiên bản KaTeX
// được ghim cố định; khi nâng cấp, test chữ Việt sẽ báo nếu hàm này đổi.
type DefineSymbol = (
  mode: "text",
  font: "main",
  group: "textord",
  replace: string,
  name: string,
) => void;

/**
 * KaTeX còn tự đổi "ì", "í", "î" thành chữ i không chấm kèm dấu rời. Đổi lại thành chữ
 * liền. Dấu toán học như \hat{\imath} được dựng bằng thẻ riêng nên không khớp mẫu này.
 */
export function restoreAccentedI(html: string): string {
  return html
    .replaceAll("ı̀", "ì")
    .replaceAll("ı́", "í")
    .replaceAll("ı̂", "î");
}

// Chiều cao, chiều sâu (đơn vị em) của chữ trong EB Garamond, đo bằng trình duyệt ngày
// 01/12/2026 trên cả bốn kiểu 400/600, đứng/nghiêng; mỗi nhóm lấy giá trị lớn nhất.
// Đổi phông chữ của theme thì phải đo lại.
/** Theo số dấu nằm phía trên chữ: 0, 1, 2. */
const HEIGHT = { lower: [0.719, 0.688, 0.797], upper: [0.797, 0.86, 1.0] } as const;
/** Chữ có dấu nặng hoặc chữ y thò xuống dưới dòng; các chữ còn lại gần như không. */
const DEPTH = { deep: 0.297, flat: 0.032 } as const;

export function letterSize(letter: string): { height: number; depth: number } {
  const [base = "", ...marks] = letter.normalize("NFD");
  const upper = base !== base.toLowerCase();
  // U+0323 (dấu nặng) ở dưới, U+031B (móc của ơ, ư) nằm bên cạnh.
  const above = marks.filter((mark) => mark !== "̣" && mark !== "̛").length;
  const deep = marks.includes("̣") || base.toLowerCase() === "y";
  return {
    height: HEIGHT[upper ? "upper" : "lower"][Math.min(above, 2)] as number,
    depth: deep ? DEPTH.deep : DEPTH.flat,
  };
}

// File số đo của KaTeX viết theo kiểu ES module trong một gói không khai "type", nên khai
// báo kiểu của nó không khớp khi dựng thư viện. Ép kiểu ở đúng một chỗ. Node tự nhận ra
// kiểu file này từ 22.12, vì vậy package.json yêu cầu Node 22.12 trở lên.
const METRICS = fontMetricsData as unknown as Record<string, Record<number, number[]>>;

/** Các bộ số đo mà chữ trong \text, \textbf, \textit dùng tới. */
const METRIC_FONTS = ["Main-Regular", "Main-Bold", "Main-Italic", "Main-BoldItalic"] as const;

/**
 * Không có số đo, KaTeX coi mọi chữ lạ cao bằng chữ "M", nên nét phân số, nét căn, khung
 * và gạch trên cắt ngang dấu. Khai chiều cao thật; các số đo khác mượn của chữ gốc.
 */
function registerLetterSizes(): void {
  const setMetrics = (
    katex as unknown as {
      __setFontMetrics: (font: string, metrics: Record<number, number[]>) => void;
    }
  ).__setFontMetrics;
  for (const font of METRIC_FONTS) {
    const table = METRICS[font] as Record<number, number[]>;
    const added: Record<number, number[]> = {};
    for (const letter of VIETNAMESE_LETTERS) {
      const base = letter === "đ" ? "d" : letter === "Đ" ? "D" : (letter.normalize("NFD")[0] as string);
      const [, , italic = 0, skew = 0, width = 0.5] = table[base.charCodeAt(0)] ?? [];
      const { height, depth } = letterSize(letter);
      added[letter.charCodeAt(0)] = [depth, height, italic, skew, width];
    }
    setMetrics(font, { ...table, ...added });
  }
}

export function registerVietnameseText(): void {
  const define = (katex as unknown as { __defineSymbol: DefineSymbol }).__defineSymbol;
  for (const letter of VIETNAMESE_LETTERS) define("text", "main", "textord", letter, letter);
  registerLetterSizes();
}
