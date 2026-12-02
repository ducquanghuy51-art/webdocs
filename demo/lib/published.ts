// Cách web ĐỌC thư mục sách đã đăng (M3 nhóm 1). Đây là bản mẫu cho web bán sách:
// đọc `current.json`, rồi chỉ đọc những file có trong `manifest.json` của bản đó.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { BOOK_ASSETS } from "../../src/core/assets";
import type { BookDocument, LessonDocument } from "../../src/core/document";
import type { PublishedManifest } from "../../src/core/published";
import { localStore, PublishError, readCurrent, readManifest } from "../../src/server/index";

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;

export function publishedRoot(): string {
  return path.resolve(/*turbopackIgnore: true*/ process.env["MDX_PUBLISHED_DIR"] ?? ".published");
}

export interface PublishedBook {
  id: string;
  revision: string;
  manifest: PublishedManifest;
  /** Thư mục của bản hiện hành. */
  folder: string;
}

export type PublishedEntry = { id: string; ok: true; book: PublishedBook } | { id: string; ok: false; problem: string };

/** Mở một cuốn đã đăng. `id` phải đúng dạng mã sách, không ghép tham số thành đường dẫn. */
export async function openPublished(id: string): Promise<PublishedEntry> {
  if (!BOOK_ID.test(id)) return { id, ok: false, problem: "Mã sách sai dạng." };
  const store = localStore(publishedRoot());
  try {
    const { revision } = await readCurrent(store, id);
    const manifest = await readManifest(store, id, revision);
    return { id, ok: true, book: { id, revision, manifest, folder: path.join(publishedRoot(), id, "versions", revision) } };
  } catch (error) {
    if (error instanceof PublishError) return { id, ok: false, problem: error.message };
    throw error;
  }
}

export async function listPublished(): Promise<PublishedEntry[]> {
  const root = publishedRoot();
  if (!existsSync(root)) return [];
  return Promise.all(readdirSync(root).filter((name) => BOOK_ID.test(name)).sort().map(openPublished));
}

/** Chỉ trả file có trong danh sách của manifest. */
function readListed(book: PublishedBook, relative: string): Buffer | undefined {
  if (!book.manifest.files.some((file) => file.path === relative)) return undefined;
  return readFileSync(path.join(book.folder, ...relative.split("/")));
}

export function readBookDocument(book: PublishedBook): BookDocument {
  return JSON.parse(readListed(book, "book.json")!.toString("utf8")) as BookDocument;
}

export function readLessonDocument(book: PublishedBook, lessonId: string): LessonDocument | undefined {
  const bytes = readListed(book, `lessons/${lessonId}.json`);
  return bytes ? (JSON.parse(bytes.toString("utf8")) as LessonDocument) : undefined;
}

export function readAsset(book: PublishedBook, lessonId: string | null, file: string): Buffer | undefined {
  return readListed(book, `assets/${lessonId ?? BOOK_ASSETS}/${file}`);
}