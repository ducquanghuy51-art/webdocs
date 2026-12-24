// Cổng đọc (M3 nhóm 4): mọi lối ra của sách đã đăng đi qua đây, và quyền đọc được ép buộc ở đây.
// Thư viện không biết ai đã mua gì: web bán sách đưa vào hàm `canRead`. Hợp đồng đầy đủ: docs/technical/reader-gate.md.
//
// Nguyên tắc: từ chối khi nghi ngờ. Không có `canRead`, `canRead` lỗi, hoặc trả giá trị lạ thì không bao giờ trả nội dung.
// Quyền được kiểm mỗi lần gọi; chỉ nội dung bản `rN` (bất biến) được nhớ.

import {
  assetContentType,
  DEFAULT_RESULT_LIMIT,
  isMediaFile,
  isSimulationFile,
  mediaContentType,
  mediaHeaders,
  mediaPath,
  simulationPath,
  SIMULATION_HEADERS,
  findPreview,
  MANIFEST_FILE,
  parseQuery,
  rankRows,
  rowsFromHits,
  SEARCH_FORMAT,
  SEARCH_INDEX_FILE,
  searchHits,
  titleRows,
  type PageMeta,
  type SearchIndex,
  type SearchOutcome,
  type BookDocument,
  type LessonDocument,
  type PageAccess,
  type PreviewResult,
  type PublishedManifest,
} from "../schema/index.ts";
import { readCurrent, readManifest } from "./publish.ts";
import { asStore, type PublishStore, type StoreLike } from "./store.ts";

/** Điều web cho cổng biết để quyết định một bài `paid`. */
export interface CanReadRequest<U> {
  user: U;
  bookId: string;
  lessonId: string;
  title: string;
}

/** `true`: đọc được. `false`: khóa. Ném lỗi hoặc trả giá trị khác: cổng coi là lỗi (không trả nội dung). */
export type CanRead<U> = (request: CanReadRequest<U>) => boolean | Promise<boolean>;

export interface ReaderGateOptions<U> {
  store: StoreLike;
  /** Không đưa thì mọi bài `paid` đều khóa. */
  canRead?: CanRead<U>;
  /** Để web ghi nhật ký lỗi nội bộ; thông báo trả cho người đọc luôn chung chung. */
  onError?: (error: unknown) => void;
}

/** Chỉ gồm thông tin công khai của một bài: đủ để vẽ màn hình khóa, không có nội dung. */
export interface LockedPage {
  id: string;
  title: string;
  chapterNumber: number;
  chapterTitle: string;
  part?: "front" | "back";
  access: PageAccess;
}

/** `public`: được lưu đệm chung. `private`: không được vào cache công khai. */
export type CacheHint = "public" | "private";

export type CatalogResult =
  | {
      status: "ok";
      revision: string;
      book: BookDocument;
      access: Record<string, PageAccess>;
      /** id các trang người này **không** đọc được (để vẽ nhãn "Khóa"). */
      locked: string[];
    }
  | { status: "notfound" }
  | { status: "error" };

export type LessonResult =
  | { status: "ok"; revision: string; lesson: LessonDocument; cache: CacheHint }
  | { status: "locked"; revision: string; page: LockedPage }
  | { status: "notfound" }
  | { status: "error" };

export type AssetResult =
  | { status: "ok"; bytes: Uint8Array; contentType: string; cache: CacheHint }
  | { status: "locked" }
  | { status: "notfound" }
  | { status: "error" };

/** Mô phỏng: `headers` là bộ tiêu đề bắt buộc (SIMULATION_HEADERS) cộng `Cache-Control` theo gợi ý. Web đặt nguyên văn. */
export type SimulationResult =
  | { status: "ok"; bytes: Uint8Array; headers: Record<string, string>; cache: CacheHint }
  | { status: "locked" }
  | { status: "notfound" }
  | { status: "error" };

/** Âm thanh: `headers` gồm kiểu nội dung, `Accept-Ranges`, `nosniff`, `Cache-Control`; web trả từng đoạn bằng `serveRange`. */
export type MediaResult =
  | { status: "ok"; bytes: Uint8Array; contentType: string; headers: Record<string, string>; cache: CacheHint }
  | { status: "locked" }
  | { status: "notfound" }
  | { status: "error" };

export type PreviewGateResult = PreviewResult | { status: "notfound" };

/** Kiểu nằm ở `core` (`SearchOutcome`) để thành phần hiển thị dùng được; tên cũ giữ cho bên dùng cổng đọc. */
export type SearchResult = SearchOutcome;

export interface ReaderGate<U> {
  /**
   * Tìm trong sách. Người chưa có quyền với một bài chỉ có thể khớp **tên bài và tên chương** của bài đó (thông tin công khai);
   * nội dung bài khóa không bao giờ có trong kết quả, và không có con số nào cho phần bị ẩn.
   */
  search(bookId: string, query: string, user: U, options?: { limit?: number }): Promise<SearchResult>;
  catalog(bookId: string, user: U): Promise<CatalogResult>;
  lesson(bookId: string, lessonId: string, user: U): Promise<LessonResult>;
  /** `lessonId` là bài chứa ảnh; `null` cho ảnh bìa (luôn công khai). */
  asset(bookId: string, lessonId: string | null, file: string, user: U): Promise<AssetResult>;
  preview(bookId: string, lessonId: string, targetId: string, user: U): Promise<PreviewGateResult>;
  /** File âm thanh: quyền đi theo bài chứa âm thanh. */
  media(bookId: string, lessonId: string, file: string, user: U): Promise<MediaResult>;
  /** File HTML của một mô phỏng: quyền đi theo bài chứa mô phỏng. */
  simulation(bookId: string, lessonId: string, file: string, user: U): Promise<SimulationResult>;
}

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;
const LESSON_ID = /^[a-z][a-z0-9-]*$/;
const TARGET_ID = /^[a-z][a-z0-9-]*$/;
const CACHE_LIMIT = 256;

type Decision = "allowed" | "locked" | "error";

interface Snapshot {
  revision: string;
  manifest: PublishedManifest;
  pages: Map<string, LockedPage>;
  files: Set<string>;
}

/** Số lần `canRead` được gọi cùng lúc tối đa khi lập danh sách bài khóa của một cuốn. */
const CAN_READ_CONCURRENCY = 8;

/** Chạy `work` cho mọi phần tử, tối đa `limit` việc cùng lúc, kết quả đúng thứ tự đầu vào. */
async function mapLimit<T, R>(items: T[], limit: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const index = next++;
      results[index] = await work(items[index] as T);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

export function createReaderGate<U>(options: ReaderGateOptions<U>): ReaderGate<U> {
  const store: PublishStore = asStore(options.store);
  const decoder = new TextDecoder();
  /** Chỉ nội dung của bản `rN` bất biến: khóa là `<sách>/<rN>/<đường dẫn>`. */
  const cache = new Map<string, unknown>();

  const remember = <T,>(key: string, value: T): T => {
    if (cache.size >= CACHE_LIMIT) cache.delete(cache.keys().next().value as string);
    cache.set(key, value);
    return value;
  };

  async function snapshot(bookId: string): Promise<Snapshot | undefined> {
    if (!BOOK_ID.test(bookId)) return undefined;
    await store.prepare();
    // Con trỏ đọc mỗi lần: người đọc thấy bản mới ở lần mở bài kế tiếp.
    let revision: string;
    try {
      revision = (await readCurrent(store, bookId)).revision;
    } catch {
      return undefined;
    }
    const key = `${bookId}/${revision}/${MANIFEST_FILE}`;
    let cached = cache.get(key) as Snapshot | undefined;
    if (!cached) {
      let manifest: PublishedManifest;
      try {
        manifest = await readManifest(store, bookId, revision);
      } catch {
        return undefined;
      }
      const pages = new Map<string, LockedPage>();
      for (const page of manifest.front ?? []) {
        pages.set(page.id, { id: page.id, title: page.title, chapterNumber: 0, chapterTitle: "", part: "front", access: page.access });
      }
      for (const chapter of manifest.chapters) {
        for (const page of chapter.lessons) {
          pages.set(page.id, { id: page.id, title: page.title, chapterNumber: chapter.number, chapterTitle: chapter.title, access: page.access });
        }
      }
      for (const page of manifest.back ?? []) {
        pages.set(page.id, { id: page.id, title: page.title, chapterNumber: 0, chapterTitle: "", part: "back", access: page.access });
      }
      cached = remember(key, { revision, manifest, pages, files: new Set(manifest.files.map((f) => f.path)) });
    }
    return cached;
  }

  /** Chỉ đọc file có trong manifest của bản. */
  async function readListed(bookId: string, snap: Snapshot, relative: string): Promise<Uint8Array | undefined> {
    if (!snap.files.has(relative)) return undefined;
    return store.read(`${bookId}/versions/${snap.revision}/${relative}`);
  }

  async function readJson<T>(bookId: string, snap: Snapshot, relative: string): Promise<T | undefined> {
    const key = `${bookId}/${snap.revision}/${relative}`;
    if (cache.has(key)) return cache.get(key) as T;
    const bytes = await readListed(bookId, snap, relative);
    if (bytes === undefined) return undefined;
    return remember(key, JSON.parse(decoder.decode(bytes)) as T);
  }

  async function decide(bookId: string, page: LockedPage, user: U): Promise<Decision> {
    if (page.access === "free") return "allowed";
    if (!options.canRead) return "locked";
    try {
      const answer = await options.canRead({ user, bookId, lessonId: page.id, title: page.title });
      return answer === true ? "allowed" : answer === false ? "locked" : "error";
    } catch (error) {
      options.onError?.(error);
      return "error";
    }
  }

  /** Mọi lỗi bất ngờ thành `error` chung chung; không để lộ chi tiết. */
  async function guarded<T>(work: () => Promise<T>, fallback: T): Promise<T> {
    try {
      return await work();
    } catch (error) {
      options.onError?.(error);
      return fallback;
    }
  }

  return {
    catalog: (bookId, user) =>
      guarded<CatalogResult>(async () => {
        const snap = await snapshot(bookId);
        if (!snap) return { status: "notfound" };
        const book = await readJson<BookDocument>(bookId, snap, "book.json");
        if (!book) return { status: "error" };
        const access: Record<string, PageAccess> = {};
        const locked: string[] = [];
        // Hỏi quyền song song (có giới hạn): nối tiếp thì mỗi bài khóa là một lần chờ `canRead` (ở web thật thường là một truy
        // vấn cơ sở dữ liệu). Thứ tự `locked` vẫn theo thứ tự bài.
        const pages = [...snap.pages.values()];
        const decisions = await mapLimit(pages, CAN_READ_CONCURRENCY, (page) => decide(bookId, page, user));
        pages.forEach((page, index) => {
          access[page.id] = page.access;
          if (decisions[index] !== "allowed") locked.push(page.id);
        });
        return { status: "ok", revision: snap.revision, book, access, locked };
      }, { status: "error" }),

    lesson: (bookId, lessonId, user) =>
      guarded<LessonResult>(async () => {
        if (!LESSON_ID.test(lessonId)) return { status: "notfound" };
        const snap = await snapshot(bookId);
        const page = snap?.pages.get(lessonId);
        if (!snap || !page) return { status: "notfound" };
        const decision = await decide(bookId, page, user);
        if (decision === "error") return { status: "error" };
        if (decision === "locked") return { status: "locked", revision: snap.revision, page };
        const lesson = await readJson<LessonDocument>(bookId, snap, `lessons/${lessonId}.json`);
        if (!lesson) return { status: "error" };
        return { status: "ok", revision: snap.revision, lesson, cache: page.access === "free" ? "public" : "private" };
      }, { status: "error" }),

    asset: (bookId, lessonId, file, user) =>
      guarded<AssetResult>(async () => {
        const type = assetContentType(file);
        if (!type || (lessonId !== null && !LESSON_ID.test(lessonId))) return { status: "notfound" };
        const snap = await snapshot(bookId);
        if (!snap) return { status: "notfound" };
        if (lessonId === null) {
          // Ảnh bìa: chỉ đúng ảnh bìa khai trong manifest, và luôn công khai.
          if (snap.manifest.cover?.file !== file) return { status: "notfound" };
          const bytes = await readListed(bookId, snap, `assets/_book/${file}`);
          return bytes ? { status: "ok", bytes, contentType: type, cache: "public" } : { status: "notfound" };
        }
        const page = snap.pages.get(lessonId);
        if (!page) return { status: "notfound" };
        const decision = await decide(bookId, page, user);
        if (decision === "error") return { status: "error" };
        if (decision === "locked") return { status: "locked" };
        const bytes = await readListed(bookId, snap, `assets/${lessonId}/${file}`);
        return bytes ? { status: "ok", bytes, contentType: type, cache: page.access === "free" ? "public" : "private" } : { status: "notfound" };
      }, { status: "error" }),

    media: (bookId, lessonId, file, user) =>
      guarded<MediaResult>(async () => {
        const type = mediaContentType(file);
        if (!LESSON_ID.test(lessonId) || !isMediaFile(file) || !type) return { status: "notfound" };
        const snap = await snapshot(bookId);
        const page = snap?.pages.get(lessonId);
        if (!snap || !page) return { status: "notfound" };
        const decision = await decide(bookId, page, user);
        if (decision === "error") return { status: "error" };
        if (decision === "locked") return { status: "locked" };
        const bytes = await readListed(bookId, snap, mediaPath(lessonId, file));
        if (!bytes) return { status: "notfound" };
        const cache: CacheHint = page.access === "free" ? "public" : "private";
        return { status: "ok", bytes, contentType: type, headers: mediaHeaders(type, cache), cache };
      }, { status: "error" }),

    simulation: (bookId, lessonId, file, user) =>
      guarded<SimulationResult>(async () => {
        if (!LESSON_ID.test(lessonId) || !isSimulationFile(file)) return { status: "notfound" };
        const snap = await snapshot(bookId);
        const page = snap?.pages.get(lessonId);
        if (!snap || !page) return { status: "notfound" };
        const decision = await decide(bookId, page, user);
        if (decision === "error") return { status: "error" };
        if (decision === "locked") return { status: "locked" };
        const bytes = await readListed(bookId, snap, simulationPath(lessonId, file));
        if (!bytes) return { status: "notfound" };
        const cache: CacheHint = page.access === "free" ? "public" : "private";
        return {
          status: "ok",
          bytes,
          cache,
          headers: { ...SIMULATION_HEADERS, "Cache-Control": cache === "public" ? "public, max-age=60" : "private, no-store" },
        };
      }, { status: "error" }),

    search: (bookId, query, user, options) =>
      guarded<SearchResult>(async () => {
        const parsed = parseQuery(query);
        if (!parsed.ok) return { status: "invalid", reason: parsed.reason, message: parsed.message };
        const snap = await snapshot(bookId);
        if (!snap) return { status: "notfound" };
        if (!snap.files.has(SEARCH_INDEX_FILE)) return { status: "noindex" };
        const index = await readJson<SearchIndex>(bookId, snap, SEARCH_INDEX_FILE);
        if (!index || index.searchFormat !== SEARCH_FORMAT || !Array.isArray(index.lessons)) return { status: "noindex" };

        const metas: PageMeta[] = [...snap.pages.values()].map((page) => ({
          id: page.id,
          title: page.title,
          chapterNumber: page.chapterNumber,
          chapterTitle: page.chapterTitle,
          ...(page.part ? { part: page.part } : {}),
        }));
        const metaById = new Map(metas.map((meta) => [meta.id, meta]));
        const readingIndex = new Map(metas.map((meta, position) => [meta.id, position]));

        // 1. Tìm trong nội dung của MỌI bài, chưa trả gì ra ngoài.
        const hits = searchHits(index.lessons.filter((lesson) => snap.pages.has(lesson.id)), parsed.query);
        // 2. Hỏi quyền cho từng bài có kết quả; bài không được phép (khóa, lỗi) bị bỏ HẾT kết quả nội dung.
        const allowed = new Map<string, boolean>();
        for (const hit of hits) {
          if (allowed.has(hit.lessonId)) continue;
          allowed.set(hit.lessonId, (await decide(bookId, snap.pages.get(hit.lessonId)!, user)) === "allowed");
        }
        const visible = hits.filter((hit) => allowed.get(hit.lessonId) === true);
        // 3. Khớp theo tên bài, tên chương: công khai nên giữ cho mọi bài. Rồi mới xếp hạng và cắt.
        const rows = [...rowsFromHits(visible, metaById, readingIndex), ...titleRows(metas, parsed.query)];
        return { status: "ok", revision: snap.revision, results: rankRows(rows, options?.limit ?? DEFAULT_RESULT_LIMIT) };
      }, { status: "error" }),

    preview: (bookId, lessonId, targetId, user) =>
      guarded<PreviewGateResult>(async () => {
        if (!LESSON_ID.test(lessonId) || !TARGET_ID.test(targetId)) return { status: "notfound" };
        const snap = await snapshot(bookId);
        const page = snap?.pages.get(lessonId);
        if (!snap || !page) return { status: "notfound" };
        const decision = await decide(bookId, page, user);
        if (decision === "error") return { status: "error" };
        if (decision === "locked") return { status: "locked" };
        const lesson = await readJson<LessonDocument>(bookId, snap, `lessons/${lessonId}.json`);
        if (!lesson) return { status: "error" };
        const content = findPreview(lesson, targetId);
        return content ? { status: "ok", content } : { status: "notfound" };
      }, { status: "error" }),
  };
}