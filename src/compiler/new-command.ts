// Đọc phần gõ sau `mdx-books new` và in kết quả. Chỉ dùng phần theo thứ tự, không dùng
// tùy chọn dạng --tên, để PowerShell và npm không đọc nhầm.
import { CompileError } from "./errors.ts";
import { createBook, createChapter, createLesson, ScaffoldError, type Scaffolded } from "./scaffold.ts";

export const USAGE = `  mdx-books new book <thư mục sách> "Tên sách"
  mdx-books new chapter <thư mục sách> <id> "Tên chương"
  mdx-books new lesson <thư mục chương> <id> "Tên bài"`;

interface Output {
  log(message: string): void;
  error(message: string): void;
}

const COMMANDS: Record<string, { count: number; run: (values: string[]) => Scaffolded }> = {
  book: { count: 2, run: ([folder, title]) => createBook(folder!, title!) },
  chapter: { count: 3, run: ([folder, id, title]) => createChapter(folder!, id!, title!) },
  lesson: { count: 3, run: ([folder, id, title]) => createLesson(folder!, id!, title!) },
};

export function runNew(args: string[], output: Output): number {
  const [kind, ...values] = args;
  const command = kind !== undefined && Object.hasOwn(COMMANDS, kind) ? COMMANDS[kind] : undefined;
  if (!command || values.length !== command.count || values.some((value) => value.startsWith("--"))) {
    output.error(`Cách dùng:\n${USAGE}`);
    if (command && values.length > command.count) {
      output.error("Có nhiều phần hơn cần thiết. Tên có khoảng trắng phải đặt trong dấu nháy kép.");
    }
    return 1;
  }

  try {
    const result = command.run(values);
    for (const file of result.created) output.log(`Đã tạo   ${file}`);
    if (result.edited) output.log(`Đã thêm  dòng "${result.edited.line}" vào ${result.edited.file}`);
    if (result.temporaryIds.length) {
      output.log(
        `Lưu ý: lệnh đặt tạm các id: ${result.temporaryIds.join(", ")}. Hãy đổi cho đúng nghĩa TRƯỚC KHI ĐĂNG sách; đăng rồi thì không đổi được.`,
      );
    }
    return 0;
  } catch (error) {
    if (error instanceof CompileError) {
      output.error(`LỖI  Sách đang có lỗi, hãy sửa trước: ${error.format()}`);
    } else if (error instanceof ScaffoldError) {
      output.error(`LỖI  ${error.message}`);
    } else {
      throw error;
    }
    output.error("Không tạo và không sửa file nào.");
    return 1;
  }
}
