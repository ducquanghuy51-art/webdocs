// Đọc một cuốn sách ở thư mục bất kỳ. Quy ước: docs/authoring/book-structure.md.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { LineCounter, parseDocument } from "yaml";

import { assetPath, mediaPath, simulationPath, type ImageFile } from "../../../../schema/assets.ts";
import { DEFAULT_LEVELS, ID_PATTERN, type Level } from "../../../../schema/blocks.ts";
import {
  BOOK_THEMES,
  FORMAT_VERSION,
  type BookDocument,
  type LessonDocument,
  type PageLink,
  type PagePart,
} from "../../../../schema/document.ts";
import { CompileError } from "../cli/errors.ts";
import { numberBook, type ChapterSource, type LessonSource } from "./number-book.ts";
import { parseLesson, type DomainFigureLoader, type FastFigureLoader, type LoadedFigure } from "./parse-lesson.ts";
import { isInside, readImage, type LoadedImage } from "../assets/read-image.ts";
import { readAudio, audioSource, type LoadedAudio } from "../assets/read-audio.ts";
import { readSimulation, simulationSource, type LoadedSimulation } from "../assets/read-simulation.ts";
import { figurePath, isImageSource, runDomainFigure, runFastFigure, runFigure } from "../../../compute/runtime/run-figure.ts";
import { emptyStatementPage, fillStatementPage, hasStatements } from "../assets/statement-list.ts";

export interface CompiledBook {
  book: BookDocument;
  lessons: LessonDocument[];
  /** Ảnh cần ghi ra cùng JSON. `path` tính từ thư mục build của cuốn. */
  assets: BookAsset[];
  /** id chương, bài hoặc trang phụ cho đọc thử (khóa preview trong book.yaml). Không nằm trong book.json. */
  preview: string[];
  warnings: string[];
}

export interface BookAsset {
  path: string;
  /** `null`: ảnh của cả cuốn (bìa). */
  lessonId: string | null;
  file: string;
  bytes: Buffer;
}

const FOLDER_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

function display(file: string): string {
  return path.relative(process.cwd(), file).replaceAll("\\", "/") || file;
}

function readText(file: string): string {
  if (!existsSync(file)) throw new CompileError(display(file), "Không tìm thấy file.");
  return readFileSync(file, "utf8").replace(/^﻿/, "");
}

function readYaml(
  file: string,
  required: readonly string[],
  optional: readonly string[],
): Record<string, unknown> {
  const lineCounter = new LineCounter();
  const document = parseDocument(readText(file), { lineCounter });
  const problem = document.errors[0];
  if (problem) {
    const { line, col } = lineCounter.linePos(problem.pos[0]);
    throw new CompileError(display(file), `YAML sai cú pháp: ${problem.message}`, line, col);
  }
  const data = document.toJS() as unknown;
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new CompileError(display(file), "File phải gồm các dòng dạng 'tên: giá trị'.");
  }
  const record = data as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!required.includes(key) && !optional.includes(key)) {
      throw new CompileError(display(file), `Có trường lạ "${key}".`);
    }
  }
  for (const key of required) {
    if (record[key] === undefined || record[key] === null || record[key] === "") {
      throw new CompileError(display(file), `Thiếu trường bắt buộc "${key}".`);
    }
  }
  return record;
}

function text(file: string, record: Record<string, unknown>, key: string): string {
  const value = record[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new CompileError(display(file), `Trường "${key}" phải là chữ.`);
  }
  return value;
}

function identifier(file: string, record: Record<string, unknown>, key = "id"): string {
  const value = text(file, record, key);
  if (!ID_PATTERN.test(value)) {
    throw new CompileError(display(file), `${key} "${value}" sai dạng.`);
  }
  return value;
}

function stringList(file: string, record: Record<string, unknown>, key: string): string[] {
  const value = record[key];
  if (!Array.isArray(value) || value.length === 0 || !value.every((v) => typeof v === "string")) {
    throw new CompileError(display(file), `Trường "${key}" phải là danh sách và không được rỗng.`);
  }
  return value as string[];
}

/** Kiểm danh sách thư mục con và cảnh báo thư mục không được liệt kê. */
function checkFolders(
  file: string,
  parent: string,
  names: string[],
  marker: string,
  warnings: string[],
): void {
  const seen = new Set<string>();
  for (const name of names) {
    if (!FOLDER_PATTERN.test(name)) {
      throw new CompileError(display(file), `Tên thư mục "${name}" sai dạng.`);
    }
    if (seen.has(name)) throw new CompileError(display(file), `"${name}" được liệt kê hai lần.`);
    seen.add(name);
    const folder = path.join(parent, name);
    if (!existsSync(folder) || !statSync(folder).isDirectory()) {
      throw new CompileError(display(file), `Không có thư mục "${name}".`);
    }
  }
  for (const entry of readdirSync(parent, { withFileTypes: true })) {
    if (entry.isDirectory() && !seen.has(entry.name) && existsSync(path.join(parent, entry.name, marker))) {
      warnings.push(`${display(path.join(parent, entry.name))}: không được liệt kê, nên không vào sách.`);
    }
  }
}

function readLevels(file: string, value: unknown): readonly Level[] {
  if (value === undefined) return DEFAULT_LEVELS;
  const invalid = () =>
    new CompileError(display(file), "levels phải là danh sách gồm id và label, không trùng id.");
  if (!Array.isArray(value) || value.length === 0) throw invalid();
  const levels = value.map((item: unknown): Level => {
    const level = (item ?? {}) as Partial<Level>;
    if (typeof level.id !== "string" || !ID_PATTERN.test(level.id) || typeof level.label !== "string") {
      throw invalid();
    }
    return { id: level.id, label: level.label };
  });
  if (new Set(levels.map((l) => l.id)).size !== levels.length) throw invalid();
  return levels;
}

/** Lời giới thiệu: chữ trơn, dòng trống ngăn đoạn. */
function paragraphs(file: string, record: Record<string, unknown>, key: string): string[] {
  // Viết kiểu `>` thì YAML đã tự đổi mỗi dòng trống thành một lần xuống dòng.
  const folded = new RegExp(`^${key}:[ \\t]*>`, "m").test(readText(file));
  return text(file, record, key)
    .replaceAll("\r\n", "\n")
    .split(folded ? /\n+/ : /\n[ \t]*\n/)
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter((part) => part !== "");
}

export function compileBook(bookFolder: string): CompiledBook {
  const root = path.resolve(bookFolder);
  const bookFile = path.join(root, "book.yaml");
  const meta = readYaml(
    bookFile,
    ["id", "title", "theme", "chapters"],
    ["subtitle", "authors", "description", "cover", "preview", "levels", "front", "back", "theorem-list"],
  );
  const bookId = identifier(bookFile, meta);
  const bookTitle = text(bookFile, meta, "title");
  const theme = BOOK_THEMES.find((id) => id === meta.theme);
  if (!theme) {
    const names = BOOK_THEMES.map((id) => `"${id}"`);
    throw new CompileError(display(bookFile), `theme chỉ nhận ${names.slice(0, -1).join(", ")} hoặc ${names.at(-1)}.`);
  }
  const details: Pick<BookDocument, "subtitle" | "authors" | "description"> = {
    ...(meta.subtitle !== undefined ? { subtitle: text(bookFile, meta, "subtitle") } : {}),
    ...(meta.authors !== undefined ? { authors: stringList(bookFile, meta, "authors") } : {}),
    ...(meta.description !== undefined ? { description: paragraphs(bookFile, meta, "description") } : {}),
  };
  const levels = readLevels(bookFile, meta.levels);
  const warnings: string[] = [];

  const assets = new Map<string, BookAsset>();
  /** Đọc một ảnh và ghi nhận nó vào danh sách cần ghi ra. */
  const keepImage = (lessonId: string | null, full: string): ImageFile => {
    const { bytes, warning, ...image }: LoadedImage = readImage(full);
    if (warning) warnings.push(`${display(full)}: ${warning}`);
    const target = assetPath(lessonId, image.file);
    assets.set(target, { path: target, lessonId, file: image.file, bytes });
    return image;
  };

  let cover: ImageFile | undefined;
  if (meta.cover !== undefined) {
    const full = path.resolve(root, text(bookFile, meta, "cover"));
    if (!existsSync(full)) throw new CompileError(display(bookFile), "cover trỏ tới file không có.");
    if (!isInside(root, full)) {
      throw new CompileError(display(bookFile), "cover phải nằm trong thư mục sách.");
    }
    try {
      cover = keepImage(null, full);
    } catch (error) {
      throw new CompileError(display(bookFile), `cover: ${(error as Error).message}`);
    }
  }
  const chapterFolders = stringList(bookFile, meta, "chapters");
  checkFolders(bookFile, root, chapterFolders, "chapter.yaml", warnings);

  const chapters = chapterFolders.map((folder) => {
    const chapterRoot = path.join(root, folder);
    const chapterFile = path.join(chapterRoot, "chapter.yaml");
    const data = readYaml(chapterFile, ["id", "title", "lessons"], []);
    const lessonFolders = stringList(chapterFile, data, "lessons");
    checkFolders(chapterFile, chapterRoot, lessonFolders, "lesson.mdx", warnings);
    const source: ChapterSource = {
      id: identifier(chapterFile, data),
      file: display(chapterFile),
      lessons: lessonFolders.map((lesson) => {
        const lessonRoot = path.join(chapterRoot, lesson);
        const lessonFile = path.join(lessonRoot, "lesson.mdx");
        // Ảnh được ghi nhận sau, khi đã biết chắc id của bài.
        const found: { full: string; image: ImageFile }[] = [];
        const load = (src: string, idPrefix: string): LoadedFigure => {
          const full = figurePath(lessonRoot, src);
          if (!isImageSource(src)) return runFigure(full, idPrefix);
          const { bytes: _bytes, warning: _warning, ...image } = readImage(full);
          found.push({ full, image });
          return { image };
        };
        const simulations: LoadedSimulation[] = [];
        const loadSimulation = (src: string): LoadedSimulation => {
          const loaded = readSimulation(simulationSource(lessonRoot, src));
          simulations.push(loaded);
          return loaded;
        };
        const audios: { full: string; loaded: LoadedAudio }[] = [];
        const loadAudio = (src: string): LoadedAudio => {
          const full = audioSource(lessonRoot, src);
          const loaded = readAudio(full);
          audios.push({ full, loaded });
          return loaded;
        };
        const loadFastFigure: FastFigureLoader = (request) => {
          const file = request.src ? figurePath(lessonRoot, request.src) : undefined;
          if (file && isImageSource(request.src!)) {
            throw new Error("<FastFigure> chỉ nhận file *.fig.ts hoặc preset tính toán, không nhận ảnh tĩnh.");
          }
          return runFastFigure({
            engine: request.engine,
            ...(file ? { file } : {}),
            ...(request.preset ? { preset: request.preset } : {}),
            idPrefix: request.idPrefix,
            alt: request.alt,
            ...(request.caption ? { caption: request.caption } : {}),
            ...(request.interactive ? { interactive: true } : {}),
          });
        };
        const loadDomainFigure: DomainFigureLoader = (request) => {
          const file = figurePath(lessonRoot, request.src);
          if (isImageSource(request.src)) {
            throw new Error("<DomainFigure> chỉ nhận file *.fig.ts khi dùng thuộc tính src.");
          }
          return runDomainFigure({
            engine: request.engine,
            file,
            domain: request.domain,
            component: request.component,
          });
        };
        const parsed = parseLesson(
          readText(lessonFile),
          display(lessonFile),
          levels,
          load,
          "lesson",
          loadSimulation,
          loadAudio,
          loadFastFigure,
          loadDomainFigure,
        );
        for (const { full } of found) keepImage(parsed.id, full);
        // Âm thanh được ghi nhận sau, khi đã biết chắc id của bài.
        for (const { full, loaded } of audios) {
          if (loaded.warning) warnings.push(`${display(full)}: ${loaded.warning}`);
          const target = mediaPath(parsed.id, loaded.file);
          assets.set(target, { path: target, lessonId: parsed.id, file: loaded.file, bytes: loaded.bytes });
        }
        // File mô phỏng được ghi nhận sau, khi đã biết chắc id của bài.
        for (const simulation of simulations) {
          const target = simulationPath(parsed.id, simulation.file);
          assets.set(target, { path: target, lessonId: parsed.id, file: simulation.file, bytes: simulation.bytes });
        }
        return { file: display(lessonFile), parsed };
      }),
    };
    return { source, title: text(chapterFile, data, "title") };
  });

  /** Đọc các trang phụ của một phần: `front-matter/<tên>/page.mdx`. */
  const readPages = (part: PagePart): LessonSource[] => {
    const folder = path.join(root, `${part}-matter`);
    const names = meta[part] === undefined ? [] : stringList(bookFile, meta, part);
    if (names.length || existsSync(folder)) {
      checkFolders(bookFile, folder, names, "page.mdx", warnings);
    }
    return names.map((name) => {
      const file = path.join(folder, name, "page.mdx");
      // Trang phụ không có Figure, nên không có hình hay ảnh để đọc.
      const noFigure = (): never => {
        throw new Error("Trang phụ chưa nhận hình.");
      };
      return {
        file: display(file),
        parsed: parseLesson(readText(file), display(file), levels, noFigure, "page"),
      };
    });
  };
  const front = readPages("front");
  const back = readPages("back");

  const listed = meta["theorem-list"];
  if (listed !== undefined && typeof listed !== "boolean") {
    throw new CompileError(display(bookFile), "theorem-list chỉ nhận true hoặc false.");
  }
  const sources = chapters.map((chapter) => chapter.source);
  let statementPage: LessonSource | undefined;
  if (listed && hasStatements(sources)) {
    statementPage = emptyStatementPage(display(bookFile));
    // Đứng đầu phần cuối sách.
    back.unshift(statementPage);
  } else if (listed) {
    warnings.push(`${display(bookFile)}: sách chưa có định lý, bổ đề, hệ quả nào, nên không lập danh sách.`);
  }

  numberBook(sources, front, back);
  if (statementPage) fillStatementPage(statementPage, chapters, warnings);

  const preview = meta.preview === undefined ? [] : stringList(bookFile, meta, "preview");
  if (meta.preview !== undefined) {
    const allowed = new Set([
      ...chapters.flatMap((c) => [c.source.id, ...c.source.lessons.map((l) => l.parsed.id)]),
      ...[...front, ...back].map((page) => page.parsed.id),
    ]);
    for (const id of preview) {
      if (!allowed.has(id)) {
        throw new CompileError(display(bookFile), `preview có "${id}" không phải id chương, bài hay trang phụ.`);
      }
    }
  }

  const links = (pages: LessonSource[]): PageLink[] =>
    pages.map(({ parsed }) => ({ id: parsed.id, title: parsed.title }));
  const pageDocuments = (part: PagePart, pages: LessonSource[]): LessonDocument[] =>
    pages.map(({ parsed }, index) => ({
      formatVersion: FORMAT_VERSION,
      bookId,
      part,
      chapterId: "",
      chapterNumber: 0,
      chapterTitle: "",
      lessonIndex: index + 1,
      id: parsed.id,
      title: parsed.title,
      blocks: parsed.blocks,
    }));

  return {
    warnings,
    preview,
    assets: [...assets.values()],
    book: {
      formatVersion: FORMAT_VERSION,
      id: bookId,
      title: bookTitle,
      ...(theme !== "editorial" ? { theme } : {}),
      ...details,
      ...(cover ? { cover } : {}),
      ...(front.length ? { front: links(front) } : {}),
      ...(back.length ? { back: links(back) } : {}),
      chapters: chapters.map(({ source, title }, index) => ({
        id: source.id,
        title,
        number: index + 1,
        lessons: source.lessons.map(({ parsed }) => ({ id: parsed.id, title: parsed.title })),
      })),
    },
    // Theo thứ tự đọc, gồm cả trang phụ.
    lessons: [
      ...pageDocuments("front", front),
      ...chapters.flatMap(({ source, title: chapterTitle }, index) =>
        source.lessons.map(({ parsed }, lessonPosition): LessonDocument => ({
          formatVersion: FORMAT_VERSION,
          bookId,
          chapterId: source.id,
          chapterNumber: index + 1,
          chapterTitle,
          lessonIndex: lessonPosition + 1,
          id: parsed.id,
          title: parsed.title,
          blocks: parsed.blocks,
        })),
      ),
      ...pageDocuments("back", back),
    ],
  };
}
