// Chuyển lỗi của bộ đọc MDX sang tiếng Việt, kèm dòng và cột.
import { CompileError } from "./errors.ts";

interface ParserError {
  reason?: string;
  message: string;
  line?: number;
  column?: number;
}

interface Translation {
  pattern: RegExp;
  message: (match: RegExpMatchArray) => string;
  /** Lấy vị trí ghi trong câu thông báo (nhóm 2 và 3) khi lỗi không kèm vị trí. */
  positionInReason?: boolean;
}

const TRANSLATIONS: Translation[] = [
  {
    pattern: /^Expected a closing tag for `(<[^`]*>)` \((\d+):(\d+)/,
    message: (m) => `Thiếu thẻ đóng cho ${m[1]}. Vị trí được báo là nơi mở thẻ.`,
    positionInReason: true,
  },
  {
    pattern: /^Unexpected closing tag `(<\/[^`]*>)`, expected corresponding closing tag for `(<[^`]*>)` \((\d+):/,
    message: (m) =>
      `Gặp thẻ đóng ${m[1]} trong khi ${m[2]} (mở ở dòng ${m[3]}) chưa được đóng. ` +
      "Kiểm tra thẻ đóng bị thiếu hoặc viết sai tên.",
  },
  {
    pattern: /^Unexpected closing slash/,
    message: () => "Có thẻ đóng nhưng không có thẻ mở tương ứng.",
  },
  {
    pattern: /closing brace/,
    message: () => "Dấu { chưa được đóng. Muốn viết dấu { trong chữ thì gõ \\{.",
  },
  {
    pattern: /corresponding closing quote/,
    message: () => "Thuộc tính của thẻ thiếu dấu nháy đóng.",
  },
  {
    pattern: /before attribute value/,
    message: () => "Giá trị thuộc tính phải đặt trong dấu nháy kép.",
  },
  {
    pattern: /before name/,
    message: () => "Dấu < được hiểu là mở thẻ. Muốn viết dấu < trong chữ thì gõ \\<.",
  },
  {
    pattern: /parse import\/exports/,
    message: () => "Không dùng import hoặc export trong bài.",
  },
  {
    pattern: /parse expression/,
    message: () => "Không dùng biểu thức {...}. Muốn viết dấu { trong chữ thì gõ \\{.",
  },
];

export function mdxError(file: string, error: unknown): CompileError {
  const detail = error as ParserError;
  const reason = detail.reason ?? detail.message;
  for (const translation of TRANSLATIONS) {
    const match = reason.match(translation.pattern);
    if (!match) continue;
    const line = translation.positionInReason ? Number(match[2]) : detail.line;
    const column = translation.positionInReason ? Number(match[3]) : detail.column;
    return new CompileError(file, `${translation.message(match)} (Chi tiết: ${reason})`, line, column);
  }
  return new CompileError(file, `Lỗi cú pháp MDX. (Chi tiết: ${reason})`, detail.line, detail.column);
}
