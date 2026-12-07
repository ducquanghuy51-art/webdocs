// Ngôn ngữ được nhận cho đoạn mã. Thêm tên mới ở đây, rồi nạp ngữ pháp của nó trong
// compiler/highlight-code.ts. "text" nghĩa là không tô màu.
export const CODE_LANGUAGES = [
  "text", "python", "cpp", "c", "java", "pascal", "javascript", "typescript",
  "html", "css", "sql", "json", "bash",
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

export function isCodeLanguage(value: string): value is CodeLanguage {
  return (CODE_LANGUAGES as readonly string[]).includes(value);
}
