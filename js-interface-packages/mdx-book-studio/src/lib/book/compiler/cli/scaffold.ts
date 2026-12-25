// Tạo sách, chương, bài mới (M2 nhóm 6). Quy ước: kiểm hết rồi mới ghi; không ghi đè;
// file YAML có sẵn chỉ được thêm đúng một dòng; tạo xong sách phải build được, nếu không
// thì trả mọi thứ về như cũ.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { isScalar, isSeq, parse as parseYaml, parseDocument, stringify } from "yaml";

import { ID_PATTERN } from "../../../../schema/blocks.ts";
import type { BlockNode } from "../../../../schema/document.ts";
import { compileBook, type CompiledBook } from "../parser/read-book.ts";

/** Lỗi do cách gọi lệnh hoặc do tình trạng thư mục; thông báo dành cho người soạn. */
export class ScaffoldError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScaffoldError";
  }
}

export interface Scaffolded {
  /** File mới tạo. */
  created: string[];
  /** File có sẵn được thêm một dòng. */
  edited?: { file: string; line: string };
  /** Những `id` do lệnh tự đặt, cần đổi cho đúng nghĩa trước khi đăng. */
  temporaryIds: string[];
}

const shown = (file: string) => path.relative(process.cwd(), file).replaceAll("\\", "/") || file;

function checkId(value: string, what: string): void {
  if (!ID_PATTERN.test(value)) {
    throw new ScaffoldError(
      `${what} "${value}" sai dạng: dùng chữ thường không dấu, số, gạch ngang; bắt đầu bằng chữ; không có khoảng trắng.`,
    );
  }
}

function checkTitle(title: string): void {
  if (!title.trim() || /[\r\n]/.test(title)) {
    throw new ScaffoldError("Tên không được để trống và phải nằm trên một dòng.");
  }
}

/** YAML tự đặt dấu nháy khi tên cần, và không bẻ tên dài thành nhiều dòng. */
const yamlText = (data: unknown) => stringify(data, { lineWidth: 0 });

const lessonSource = (id: string, title: string) =>
  `---\n${yamlText({ id, title })}---\n\nViết nội dung bài ở đây.\n`;

/**
 * Thêm `value` vào cuối danh sách `key`, chỉ chèn đúng một dòng. Trả `null` nếu không
 * chắc sửa được mà giữ nguyên mọi thứ khác.
 */
export function appendToList(source: string, key: string, value: string): string | null {
  const document = parseDocument(source);
  if (document.errors.length) return null;
  const list = document.get(key, true);
  if (!isSeq(list) || list.flow || list.items.length === 0) return null;
  const last = list.items[list.items.length - 1];
  if (!isScalar(last) || !last.range) return null;

  const [start, end] = last.range;
  const lineStart = source.lastIndexOf("\n", start) + 1;
  const marker = /^([ \t]*)-[ \t]+$/.exec(source.slice(lineStart, start).replace(/["']$/, ""));
  if (!marker) return null;
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  const line = `${marker[1]}- ${value}`;
  const breakAt = source.indexOf("\n", end);
  const result =
    breakAt < 0
      ? `${source}${eol}${line}`
      : `${source.slice(0, breakAt + 1)}${line}${eol}${source.slice(breakAt + 1)}`;

  // Đọc lại để chắc: dữ liệu mới chỉ khác ở đúng một phần tử được thêm.
  const before = document.toJS() as Record<string, unknown[]>;
  const expected = { ...before, [key]: [...(before[key] ?? []), value] };
  const after = parseDocument(result);
  return !after.errors.length && isDeepStrictEqual(after.toJS(), expected) ? result : null;
}

/** Mọi `id` đang dùng trong cuốn sách: chương, bài, trang phụ, khối. */
function usedIds({ book, lessons }: CompiledBook): Set<string> {
  const ids = new Set<string>(book.chapters.map((chapter) => chapter.id));
  const visit = (nodes: BlockNode[]) => {
    for (const node of nodes) {
      if (node.type === "list") node.items.forEach(visit);
      if (node.type !== "block") continue;
      if (node.id) ids.add(node.id);
      visit(node.children);
    }
  };
  for (const lesson of lessons) {
    ids.add(lesson.id);
    visit(lesson.blocks);
  }
  return ids;
}

function checkUnused(ids: Set<string>, id: string): void {
  if (ids.has(id)) throw new ScaffoldError(`id "${id}" đã được dùng trong cuốn sách này.`);
}

/** Số kế tiếp sau số lớn nhất trong tên các thư mục khớp mẫu, kể cả thư mục chưa liệt kê. */
function nextNumber(folder: string, pattern: RegExp): string {
  const numbers = readdirSync(folder).map((name) => Number(pattern.exec(name)?.[1] ?? 0));
  return String(Math.max(0, ...numbers) + 1).padStart(2, "0");
}

interface Plan {
  /** Thư mục mới, chưa được có sẵn. Hỏng giữa chừng thì xóa đúng thư mục này. */
  folder: string;
  /** Đường dẫn trong `folder` và nội dung. */
  files: [string, string][];
  list?: { file: string; key: string; value: string };
  /** Cuốn sách phải build được sau khi tạo. */
  book: string;
}

function apply(plan: Plan): Omit<Scaffolded, "temporaryIds"> {
  if (existsSync(plan.folder)) {
    throw new ScaffoldError(`Đã có "${shown(plan.folder)}", lệnh không ghi đè.`);
  }
  let edit: { file: string; before: string; after: string } | undefined;
  if (plan.list) {
    const { file, key, value } = plan.list;
    const before = readFileSync(file, "utf8");
    const after = appendToList(before, key, value);
    if (after === null) {
      throw new ScaffoldError(
        `Không chắc sửa được danh sách "${key}" trong ${shown(file)} mà giữ nguyên phần còn lại. ` +
          `Hãy viết danh sách mỗi mục một dòng bắt đầu bằng "- ", hoặc tự thêm tay.`,
      );
    }
    edit = { file, before, after };
  }

  let wrote = false;
  try {
    for (const [name, content] of plan.files) {
      const file = path.join(plan.folder, name);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content, "utf8");
    }
    if (edit) {
      writeFileSync(edit.file, edit.after, "utf8");
      wrote = true;
    }
    compileBook(plan.book);
  } catch (error) {
    if (edit && wrote) writeFileSync(edit.file, edit.before, "utf8");
    rmSync(plan.folder, { recursive: true, force: true });
    throw error;
  }
  return {
    created: plan.files.map(([name]) => shown(path.join(plan.folder, name))),
    ...(edit && plan.list
      ? { edited: { file: shown(edit.file), line: `- ${plan.list.value}` } }
      : {}),
  };
}

function peekId(folder: string): unknown {
  try {
    return (parseYaml(readFileSync(path.join(folder, "book.yaml"), "utf8")) as { id?: unknown })?.id;
  } catch {
    return undefined;
  }
}

export function createBook(folder: string, title: string): Scaffolded {
  const root = path.resolve(folder);
  const id = path.basename(root);
  checkId(id, "Tên thư mục sách (cũng là id sách)");
  checkTitle(title);
  const parent = path.dirname(root);
  if (existsSync(parent)) {
    const twin = readdirSync(parent).find(
      (name) => name !== id && peekId(path.join(parent, name)) === id,
    );
    if (twin) throw new ScaffoldError(`id sách "${id}" đã được dùng ở thư mục "${twin}".`);
  }
  const chapterId = `${id}-part-one`;
  const lessonId = "introduction";
  return {
    ...apply({
      folder: root,
      book: root,
      files: [
        ["book.yaml", yamlText({ id, title, theme: "editorial", chapters: ["chapter-01"] })],
        ["chapter-01/chapter.yaml", yamlText({ id: chapterId, title: "Chương mở đầu", lessons: ["01-introduction"] })],
        ["chapter-01/01-introduction/lesson.mdx", lessonSource(lessonId, "Mở đầu")],
      ],
    }),
    temporaryIds: [chapterId, lessonId],
  };
}

function requireFile(folder: string, name: string, what: string): string {
  const file = path.join(folder, name);
  if (!existsSync(file) || !statSync(file).isFile()) {
    throw new ScaffoldError(`"${shown(folder)}" không phải ${what}: không thấy ${name}.`);
  }
  return file;
}

export function createChapter(bookFolder: string, id: string, title: string): Scaffolded {
  const root = path.resolve(bookFolder);
  const bookFile = requireFile(root, "book.yaml", "thư mục sách");
  checkId(id, "id chương");
  checkTitle(title);
  // Sách đang lỗi thì dừng ở đây, với đúng lỗi đó.
  const ids = usedIds(compileBook(root));
  const lessonId = `${id}-intro`;
  checkUnused(ids, id);
  checkUnused(ids, lessonId);
  const name = `chapter-${nextNumber(root, /^chapter-(\d+)$/)}`;
  const lessonFolder = `01-${lessonId}`;
  return {
    ...apply({
      folder: path.join(root, name),
      book: root,
      list: { file: bookFile, key: "chapters", value: name },
      files: [
        ["chapter.yaml", yamlText({ id, title, lessons: [lessonFolder] })],
        [`${lessonFolder}/lesson.mdx`, lessonSource(lessonId, "Mở đầu")],
      ],
    }),
    temporaryIds: [lessonId],
  };
}

export function createLesson(chapterFolder: string, id: string, title: string): Scaffolded {
  const chapter = path.resolve(chapterFolder);
  const chapterFile = requireFile(chapter, "chapter.yaml", "thư mục chương");
  const root = path.dirname(chapter);
  const bookFile = requireFile(root, "book.yaml", "thư mục sách");
  checkId(id, "id bài");
  checkTitle(title);
  const ids = usedIds(compileBook(root));
  const listed = (parseYaml(readFileSync(bookFile, "utf8")) as { chapters: string[] }).chapters;
  if (!listed.includes(path.basename(chapter))) {
    throw new ScaffoldError(
      `Chương "${path.basename(chapter)}" chưa được liệt kê trong chapters của book.yaml, nên bài mới sẽ không vào sách.`,
    );
  }
  checkUnused(ids, id);
  const name = `${nextNumber(chapter, /^(\d+)-/)}-${id}`;
  return {
    ...apply({
      folder: path.join(chapter, name),
      book: root,
      list: { file: chapterFile, key: "lessons", value: name },
      files: [["lesson.mdx", lessonSource(id, title)]],
    }),
    temporaryIds: [],
  };
}
