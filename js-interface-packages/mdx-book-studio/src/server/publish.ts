// Đăng sách (M3). Cách bố trí: docs/technical/publish-format.md.
// Chỉ phụ thuộc `core` và các module có sẵn của Node. Không biết gì về compiler: nhận sách đã biên dịch.
// Mọi thao tác đi qua `PublishStore`, nên chạy được trên thư mục máy lẫn Supabase.

import { createHash } from "node:crypto";

import {
  buildCatalog,
  buildSearchIndex,
  checkLabel,
  collectIds,
  compareIds,
  countPassages,
  countStats,
  CURRENT_FILE,
  formatJson,
  FORMAT_VERSION,
  MANIFEST_FILE,
  PROVENANCE_FILE,
  PUBLISH_FORMAT,
  REVISION_PATTERN,
  SEARCH_INDEX_FILE,
  revisionNumber,
  VERSIONS_FOLDER,
  type BookDocument,
  type CurrentPointer,
  type IdComparison,
  type LessonDocument,
  type ManifestFile,
  type Provenance,
  type PublishedManifest,
  type SourceInfo,
} from "../schema/index.ts";
import { asStore, PublishError, type StoreLike, type VersionFile, type WriteStep } from "./store.ts";

export interface PublishInput {
  book: BookDocument;
  lessons: LessonDocument[];
  /** `path` tính từ thư mục bản đăng, ví dụ `assets/<id bài>/<mã>.png`. */
  assets: { path: string; bytes: Uint8Array }[];
  /** id chương, bài hoặc trang phụ cho đọc thử. */
  preview: readonly string[];
  label?: string;
  /** Sách gốc nằm ở đâu trong git; không đưa thì ghi `git: false`. */
  source?: SourceInfo;
  /** Thư viện đã dựng sách, ghi vào `provenance.json`. */
  library?: { name: string; version: string };
  /** Mã được phép bỏ so với bản hiện hành, từng mã một. */
  allowRemove?: string[];
}

export interface PublishOptions {
  /** Cho test: đổi giờ đăng. */
  now?: () => Date;
  /** Cho test: gọi trước mỗi bước; ném lỗi để giả lập sự cố. */
  beforeStep?: (step: WriteStep) => void;
}

export interface PublishResult {
  revision: string;
  /** Chỗ của bản trong nơi lưu, ví dụ `calculus-intro/versions/r2`. */
  folder: string;
  manifest: PublishedManifest;
  /** Số đoạn chữ đã lập chỉ mục tìm kiếm. */
  searchPassages: number;
}

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;
const LESSON_ID = /^[a-z][a-z0-9-]*$/;
const ASSET_PATH = /^(assets\/(_book|[a-z][a-z0-9-]*)\/[0-9a-f]{32}\.(png|jpg|webp)|simulations\/[a-z][a-z0-9-]*\/[0-9a-f]{32}\.html|media\/[a-z][a-z0-9-]*\/[0-9a-f]{32}\.(mp3|m4a|ogg|wav))$/;

const decoder = new TextDecoder();
const encoder = new TextEncoder();

function checkBookId(bookId: string): void {
  if (!BOOK_ID.test(bookId)) throw new PublishError(`Mã sách "${bookId}" không dùng được làm tên thư mục.`);
}

function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function where(place: StoreLike, bookId: string): string {
  return `${asStore(place).describe().replaceAll("\\", "/")}/${bookId}`;
}

async function readJson(place: StoreLike, file: string): Promise<unknown | undefined> {
  const bytes = await asStore(place).read(file);
  if (bytes === undefined) return undefined;
  try {
    return JSON.parse(decoder.decode(bytes));
  } catch {
    return undefined;
  }
}

/** Các mã `rN` đang có trong `versions/` (kể cả thư mục dở dang), theo thứ tự số. */
export async function existingRevisions(place: StoreLike, bookId: string): Promise<string[]> {
  const entries = (await asStore(place).list(`${bookId}/${VERSIONS_FOLDER}`)) ?? [];
  return entries
    .filter((entry) => entry.isDir && REVISION_PATTERN.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => revisionNumber(a)! - revisionNumber(b)!);
}

export async function readCurrent(place: StoreLike, bookId: string): Promise<CurrentPointer> {
  checkBookId(bookId);
  const data = (await readJson(place, `${bookId}/${CURRENT_FILE}`)) as Partial<CurrentPointer> | null | undefined;
  if (data === undefined) throw new PublishError(`Không đọc được ${CURRENT_FILE} trong ${where(place, bookId)}.`);
  if (
    !data ||
    data.publishFormat !== PUBLISH_FORMAT ||
    typeof data.revision !== "string" ||
    !REVISION_PATTERN.test(data.revision)
  ) {
    throw new PublishError(`${CURRENT_FILE} trong ${where(place, bookId)} sai dạng.`);
  }
  return { publishFormat: data.publishFormat, revision: data.revision };
}

export async function readManifest(place: StoreLike, bookId: string, revision: string): Promise<PublishedManifest> {
  checkBookId(bookId);
  if (!REVISION_PATTERN.test(revision)) throw new PublishError(`Mã bản "${revision}" sai dạng.`);
  const data = (await readJson(place, `${bookId}/${VERSIONS_FOLDER}/${revision}/${MANIFEST_FILE}`)) as
    | Partial<PublishedManifest>
    | null
    | undefined;
  if (data === undefined) throw new PublishError(`Không đọc được ${MANIFEST_FILE} của bản ${revision}.`);
  if (!data || data.publishFormat !== PUBLISH_FORMAT || data.revision !== revision || !Array.isArray(data.files)) {
    throw new PublishError(`${MANIFEST_FILE} của bản ${revision} sai dạng.`);
  }
  return data as PublishedManifest;
}

/** Danh sách vấn đề của một bản: file thiếu, file bị đổi. Rỗng nghĩa là toàn vẹn. */
export async function verifyVersion(place: StoreLike, bookId: string, revision: string): Promise<string[]> {
  let manifest: PublishedManifest;
  try {
    manifest = await readManifest(place, bookId, revision);
  } catch (error) {
    if (error instanceof PublishError) return [error.message];
    throw error;
  }
  const store = asStore(place);
  const problems: string[] = [];
  for (const entry of manifest.files) {
    const bytes = await store.read(`${bookId}/${VERSIONS_FOLDER}/${revision}/${entry.path}`);
    if (bytes === undefined) problems.push(`thiếu file ${entry.path}`);
    else if (bytes.length !== entry.bytes || sha256(bytes) !== entry.sha256) problems.push(`file ${entry.path} đã bị đổi`);
  }
  return problems;
}

/** Đọc `provenance.json` của một bản; `undefined` nếu bản đó không có hoặc không đọc được (bản của nhóm 1). */
export async function readProvenance(place: StoreLike, bookId: string, revision: string): Promise<Provenance | undefined> {
  const data = (await readJson(place, `${bookId}/${VERSIONS_FOLDER}/${revision}/${PROVENANCE_FILE}`)) as Partial<Provenance> | null | undefined;
  if (!data || !Array.isArray(data.ids) || !Array.isArray(data.retired)) return undefined;
  return data as Provenance;
}

export interface VersionInfo {
  revision: string;
  current: boolean;
  /** Thư mục chưa có `manifest.json`: lần đăng bị dở dang. */
  incomplete?: boolean;
  publishedAt?: string;
  label?: string;
  lessonCount?: number;
  /** `undefined`: bản không có `provenance.json` (đăng từ nhóm 1). */
  source?: SourceInfo;
  /** Rỗng: toàn vẹn. */
  problems: string[];
}

export interface VersionList {
  /** `null`: chưa có `current.json` hợp lệ. */
  current: string | null;
  versions: VersionInfo[];
}

export async function listVersions(place: StoreLike, bookId: string): Promise<VersionList> {
  checkBookId(bookId);
  const store = asStore(place);
  await store.prepare();
  if ((await store.list(`${bookId}/${VERSIONS_FOLDER}`)) === undefined) {
    throw new PublishError(`${where(place, bookId)} không phải thư mục sách đã đăng (không có "${VERSIONS_FOLDER}").`);
  }
  let current: string | null = null;
  try {
    current = (await readCurrent(store, bookId)).revision;
  } catch {
    current = null;
  }
  const versions: VersionInfo[] = [];
  for (const revision of await existingRevisions(store, bookId)) {
    const hasManifest = (await store.read(`${bookId}/${VERSIONS_FOLDER}/${revision}/${MANIFEST_FILE}`)) !== undefined;
    if (!hasManifest) {
      versions.push({ revision, current: revision === current, incomplete: true, problems: ["dở dang: chưa có manifest.json"] });
      continue;
    }
    const problems = await verifyVersion(store, bookId, revision);
    let manifest: PublishedManifest | undefined;
    try {
      manifest = await readManifest(store, bookId, revision);
    } catch {
      manifest = undefined;
    }
    const provenance = await readProvenance(store, bookId, revision);
    versions.push({
      revision,
      current: revision === current,
      ...(manifest ? { publishedAt: manifest.publishedAt } : {}),
      ...(manifest?.label !== undefined ? { label: manifest.label } : {}),
      ...(manifest ? { lessonCount: manifest.stats.lessonCount } : {}),
      ...(provenance ? { source: provenance.source } : {}),
      problems,
    });
  }
  return { current, versions };
}

export interface RollbackResult {
  from: string | null;
  to: string;
  /** `true` nếu bản được chọn vốn đã là bản hiện hành. */
  unchanged: boolean;
}

/** Đổi `current.json` về `revision`. Không xóa, không sửa file nào của các bản. */
export async function rollback(place: StoreLike, bookId: string, revision: string): Promise<RollbackResult> {
  checkBookId(bookId);
  if (!REVISION_PATTERN.test(revision)) {
    throw new PublishError(`"${revision}" không phải mã bản (dạng r1, r2, ...).`);
  }
  const store = asStore(place);
  await store.prepare();
  const known = await existingRevisions(store, bookId);
  if (!known.includes(revision)) throw new PublishError(`Không có bản ${revision} trong ${where(store, bookId)}.`);
  const problems = await verifyVersion(store, bookId, revision);
  if (problems.length) {
    throw new PublishError(`Bản ${revision} bị hỏng, không quay lại được: ${problems.join("; ")}.`);
  }
  let from: string | null = null;
  try {
    from = (await readCurrent(store, bookId)).revision;
  } catch {
    from = null;
  }
  if (from === revision) return { from, to: revision, unchanged: true };
  const pointer: CurrentPointer = { publishFormat: PUBLISH_FORMAT, revision };
  await store.writePointer(bookId, formatJson(pointer));
  return { from, to: revision, unchanged: false };
}

function checkInput(input: PublishInput): void {
  if (input.label !== undefined) {
    const problem = checkLabel(input.label);
    if (problem) throw new PublishError(problem);
  }
  for (const lesson of input.lessons) {
    if (!LESSON_ID.test(lesson.id)) throw new PublishError(`Mã bài "${lesson.id}" không dùng được làm tên file.`);
  }
  for (const asset of input.assets) {
    if (!ASSET_PATH.test(asset.path)) throw new PublishError(`Đường dẫn ảnh "${asset.path}" sai dạng.`);
  }
}

interface Baseline {
  revision: string;
  ids: string[];
  retired: string[];
  /** Mã băm của từng file bài (`lessons/<id>.json`), theo manifest. */
  lessonHashes: Map<string, string>;
  bookHash: string | undefined;
}

async function readBaseline(store: StoreLike, bookId: string, revision: string): Promise<Baseline> {
  const problems = await verifyVersion(store, bookId, revision);
  if (problems.length) {
    throw new PublishError(
      `Bản hiện hành ${revision} bị hỏng (${problems.join("; ")}), không có chỗ dựa để so mã. Quay lại một bản lành (rollback) rồi thử lại.`,
    );
  }
  const manifest = await readManifest(store, bookId, revision);
  const read = async (relative: string) => (await readJson(store, `${bookId}/${VERSIONS_FOLDER}/${revision}/${relative}`)) as never;
  const lessonFiles = manifest.files.filter((file) => /^lessons\/[^/]+\.json$/.test(file.path));
  const lessons: LessonDocument[] = [];
  for (const file of lessonFiles) lessons.push(await read(file.path));
  return {
    revision,
    ids: collectIds(await read("book.json"), lessons),
    retired: (await readProvenance(store, bookId, revision))?.retired ?? [],
    lessonHashes: new Map(lessonFiles.map((file) => [file.path.slice("lessons/".length, -".json".length), file.sha256])),
    bookHash: manifest.files.find((file) => file.path === "book.json")?.sha256,
  };
}

export interface PublishPlan {
  /** Mã bản sẽ được ghi. */
  revision: string;
  /** Bản hiện hành dùng để so; `null` nếu đây là lần đăng đầu. */
  baseline: string | null;
  addedPages: string[];
  changedPages: string[];
  removedPages: string[];
  bookChanged: boolean;
  /** `null` nếu không có bản để so. */
  comparison: IdComparison | null;
  /** Lý do chặn, mỗi mục một câu. Rỗng: đăng được. */
  problems: string[];
}

/** Làm mọi bước kiểm của `publish` nhưng **không ghi gì**. Dùng cho `--dry-run`, `check` và chính `publishBook`. */
export async function planPublish(place: StoreLike, input: PublishInput): Promise<PublishPlan> {
  checkInput(input);
  const bookId = input.book.id;
  checkBookId(bookId);
  const store = asStore(place);
  await store.prepare();

  let baseline: Baseline | null = null;
  const entries = await store.list(bookId);
  if (entries !== undefined) {
    const names = entries.map((entry) => entry.name);
    const hasPointer = names.includes(CURRENT_FILE);
    // Thư mục của lần đăng đầu bị dở dang chỉ có `versions/`; cho đăng tiếp.
    const interrupted = !hasPointer && names.length === 1 && names[0] === VERSIONS_FOLDER;
    if (!interrupted) {
      if (!hasPointer || !names.includes(VERSIONS_FOLDER)) {
        throw new PublishError(
          `${where(store, bookId)} đã có nhưng không phải thư mục sách đã đăng (thiếu ${CURRENT_FILE} hoặc ${VERSIONS_FOLDER}). Không ghi gì.`,
        );
      }
      baseline = await readBaseline(store, bookId, (await readCurrent(store, bookId)).revision);
    }
  }

  const existing = await existingRevisions(store, bookId);
  const next = existing.length ? revisionNumber(existing[existing.length - 1]!)! + 1 : 1;
  const newIds = collectIds(input.book, input.lessons);
  const comparison = baseline ? compareIds(baseline.ids, newIds, baseline.retired, input.allowRemove ?? []) : null;

  const problems: string[] = [];
  if (comparison) {
    for (const id of comparison.blocked) problems.push(`Mất mã ${id}. Nếu cố ý bỏ: thêm --allow-remove ${id}`);
    for (const id of comparison.unknownAllowed) problems.push(`--allow-remove ${id}: mã này không bị mất, không có gì để cho phép.`);
    for (const id of comparison.reused) problems.push(`Mã ${id} đã bỏ ở bản trước, không dùng lại được; hãy đặt mã mới.`);
  }

  const lessonHashes = new Map(
    input.lessons.map((lesson) => [lesson.id, sha256(encoder.encode(formatJson(lesson)))] as const),
  );
  const before = baseline?.lessonHashes ?? new Map<string, string>();
  return {
    revision: `r${next}`,
    baseline: baseline?.revision ?? null,
    addedPages: baseline ? [...lessonHashes.keys()].filter((id) => !before.has(id)) : [],
    changedPages: baseline ? [...lessonHashes].filter(([id, hash]) => before.has(id) && before.get(id) !== hash).map(([id]) => id) : [],
    removedPages: baseline ? [...before.keys()].filter((id) => !lessonHashes.has(id)) : [],
    bookChanged: baseline ? baseline.bookHash !== sha256(encoder.encode(formatJson(input.book))) : false,
    comparison,
    problems,
  };
}

/** Đăng thành bản mới: ghi các file của bản trước, `manifest.json` rồi `current.json` sau cùng. */
export async function publishBook(place: StoreLike, input: PublishInput, options: PublishOptions = {}): Promise<PublishResult> {
  const store = asStore(place);
  const plan = await planPublish(store, input);
  if (plan.problems.length) throw new PublishError(plan.problems.join("\n"));
  const bookId = input.book.id;
  const revision = plan.revision;
  const step = options.beforeStep ?? (() => {});

  const files: VersionFile[] = [];
  const put = (relative: string, data: string | Uint8Array) =>
    files.push({ path: relative, data: typeof data === "string" ? encoder.encode(data) : data });
  put("book.json", formatJson(input.book));
  for (const lesson of input.lessons) put(`lessons/${lesson.id}.json`, formatJson(lesson));
  for (const asset of input.assets) put(asset.path, asset.bytes);
  const provenance: Provenance = {
    publishFormat: PUBLISH_FORMAT,
    ids: collectIds(input.book, input.lessons),
    retired: plan.comparison?.retired ?? [],
    source: input.source ?? { git: false },
    ...(input.library ? { library: input.library } : {}),
  };
  put(PROVENANCE_FILE, formatJson(provenance));
  // Chỉ mục tìm kiếm: viết gọn (không thụt dòng) vì lớn; chỉ máy chủ đọc, không bao giờ gửi xuống trình duyệt.
  const searchIndex = buildSearchIndex(input.book, input.lessons);
  put(SEARCH_INDEX_FILE, `${JSON.stringify(searchIndex)}\n`);

  const listed: ManifestFile[] = files
    .map((file) => ({ path: file.path, bytes: file.data.length, sha256: sha256(file.data) }))
    .sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const doc = input.book;
  const manifest: PublishedManifest = {
    publishFormat: PUBLISH_FORMAT,
    formatVersion: FORMAT_VERSION,
    bookId: doc.id,
    revision,
    ...(input.label !== undefined ? { label: input.label } : {}),
    publishedAt: (options.now?.() ?? new Date()).toISOString(),
    title: doc.title,
    ...(doc.theme !== undefined ? { theme: doc.theme } : {}),
    ...(doc.subtitle !== undefined ? { subtitle: doc.subtitle } : {}),
    ...(doc.authors !== undefined ? { authors: doc.authors } : {}),
    ...(doc.description !== undefined ? { description: doc.description } : {}),
    ...(doc.cover !== undefined ? { cover: doc.cover } : {}),
    ...buildCatalog(doc, input.preview),
    stats: countStats(doc, input.lessons),
    files: listed,
  };
  put(MANIFEST_FILE, formatJson(manifest));

  await store.writeVersion(bookId, revision, files, options);
  step("pointer");
  const pointer: CurrentPointer = { publishFormat: PUBLISH_FORMAT, revision };
  await store.writePointer(bookId, formatJson(pointer));
  return { revision, folder: `${bookId}/${VERSIONS_FOLDER}/${revision}`, manifest, searchPassages: countPassages(searchIndex) };
}