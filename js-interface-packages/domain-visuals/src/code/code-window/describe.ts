import type { CodeWindowData } from './types.js';

/** Các dòng để hiển thị; dấu xuống dòng ở cuối tệp không sinh thêm dòng. */
export function sourceLines(code: string): readonly string[] {
  return code.replace(/\r?\n$/, '').split(/\r?\n/);
}

export function describeCodeWindow({ code, language, highlightLines = [] }: CodeWindowData): string {
  const marked = highlightLines.length > 0 ? `; dòng được đánh dấu: ${[...highlightLines].sort((a, b) => a - b).join(', ')}` : '';
  return `Đoạn mã ${language ? `${language} ` : ''}gồm ${sourceLines(code).length} dòng${marked}.`;
}
