/** Lỗi nội dung sách, kèm vị trí để người soạn tìm đến. */
export class CompileError extends Error {
  readonly file: string;
  readonly line: number | undefined;
  readonly column: number | undefined;

  constructor(file: string, message: string, line?: number, column?: number) {
    super(message);
    this.name = "CompileError";
    this.file = file;
    this.line = line;
    this.column = column;
  }

  format(): string {
    const position = this.line === undefined ? "" : `:${this.line}:${this.column ?? 1}`;
    return `${this.file}${position}  ${this.message}`;
  }
}

export { CompileError as BookCompileError };
