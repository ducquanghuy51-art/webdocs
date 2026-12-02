// Đăng sách ra thư mục trên máy (M3 nhóm 1). Cách bố trí: docs/technical/publish-format.md.
// Chỉ phụ thuộc `core` và các module có sẵn của Node. Không biết gì về compiler: nhận sách đã biên dịch.

import { createHash, randomBytes } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import {
  buildCatalog,
  checkLabel,
  collectIds,
  compareIds,
  countStats,
  CURRENT_FILE,
  formatJson,
  FORMAT_VERSION,
  MANIFEST_FILE,
  PROVENANCE_FILE,
  PUBLISH_FORMAT,
  REVISION_PATTERN,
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
} from "../core/index.ts";

/** Lỗi có thể nói thẳng với người soạn; thông báo đã là tiếng Việt. */
export class PublishError extends Error {}

export interface PublishInput {
  book: BookDocument;
  lessons: LessonDocument[];
  /** `path` tính từ thư mục bản đăng, ví dụ `assets/<id bài>/<mã>.png`. */
  assets: { path: string; bytes: Uint8Array }[];
  /** id chương, bài hoặc trang phụ cho đọc thử. */
  preview: readonly string[];
  label?: string;
  /** Sách gốc nằm ở đâu trong git; không đưa thì ghi git: false. */
  source?: SourceInfo;
  /** Thư viện đã dựng sách, ghi vào provenance.json. */
  library?: { name: string; version: string };
  /** Mã được phép bỏ so với bản hiện hành, từng mã một. */
  allowRemove?: string[];
}

export interface PublishOptions {
  /** Cho test: đổi giờ đăng. */
  now?: () => Date;
  /** Cho test: gọi trước mỗi bước ("files", "manifest", "rename", "pointer"); ném lỗi để giả lập sự cố. */
  beforeStep?: (step: "files" | "manifest" | "rename" | "pointer") => void;
}

export interface PublishResult {
  revision: string;
  folder: string;
  manifest: PublishedManifest;
}

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;
const LESSON_ID = /^[a-z][a-z0-9-]*$/;
const ASSET_PATH = /^assets\/(_book|[a-z][a-z0-9-]*)\/[0-9a-f]{32}\.(png|jpg|webp)$/;

function bookFolder(store: string, bookId: string): string {
  if (!BOOK_ID.test(bookId)) throw new PublishError(`Mã sách "${bookId}" không dùng được làm tên thư mục.`);
  return path.join(store, bookId);
}

function writeFileAtomic(file: string, text: string): void {
  const temp = `${file}.tmp-${randomBytes(4).toString("hex")}`;
  try {
    writeFileSync(temp, text, "utf8");
    renameSync(temp, file);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}

function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

/** Mọi file trong thư mục, đường dẫn dùng dấu `/`, sắp theo tên. */
function listFiles(root: string, relative = ""): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(path.join(root, relative), { withFileTypes: true })) {
    const next = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory()) found.push(...listFiles(root, next));
    else found.push(next);
  }
  return found.sort();
}

/** Các mã `rN` đang có trong `versions/`, theo thứ tự số. */
function existingRevisions(book: string): string[] {
  const folder = path.join(book, VERSIONS_FOLDER);
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && REVISION_PATTERN.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => revisionNumber(a)! - revisionNumber(b)!);
}

export function readCurrent(book: string): CurrentPointer {
  const file = path.join(book, CURRENT_FILE);
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    throw new PublishError(`Không đọc được ${CURRENT_FILE} trong ${book}.`);
  }
  const pointer = data as Partial<CurrentPointer> | null;
  if (
    !pointer ||
    pointer.publishFormat !== PUBLISH_FORMAT ||
    typeof pointer.revision !== "string" ||
    !REVISION_PATTERN.test(pointer.revision)
  ) {
    throw new PublishError(`${CURRENT_FILE} trong ${book} sai dạng.`);
  }
  return { publishFormat: pointer.publishFormat, revision: pointer.revision };
}

export function readManifest(book: string, revision: string): PublishedManifest {
  if (!REVISION_PATTERN.test(revision)) throw new PublishError(`Mã bản "${revision}" sai dạng.`);
  const file = path.join(book, VERSIONS_FOLDER, revision, MANIFEST_FILE);
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    throw new PublishError(`Không đọc được ${MANIFEST_FILE} của bản ${revision}.`);
  }
  const manifest = data as Partial<PublishedManifest> | null;
  if (
    !manifest ||
    manifest.publishFormat !== PUBLISH_FORMAT ||
    manifest.revision !== revision ||
    !Array.isArray(manifest.files)
  ) {
    throw new PublishError(`${MANIFEST_FILE} của bản ${revision} sai dạng.`);
  }
  return manifest as PublishedManifest;
}

/** Danh sách vấn đề của một bản: file thiếu, file bị đổi. Rỗng nghĩa là toàn vẹn. */
export function verifyVersion(book: string, revision: string): string[] {
  let manifest: PublishedManifest;
  try {
    manifest = readManifest(book, revision);
  } catch (error) {
    return [(error as Error).message];
  }
  const root = path.join(book, VERSIONS_FOLDER, revision);
  const problems: string[] = [];
  for (const entry of manifest.files) {
    const file = path.join(root, ...entry.path.split("/"));
    if (!existsSync(file) || !statSync(file).isFile()) {
      problems.push(`thiếu file ${entry.path}`);
      continue;
    }
    const bytes = readFileSync(file);
    if (bytes.length !== entry.bytes || sha256(bytes) !== entry.sha256) {
      problems.push(`file ${entry.path} đã bị đổi`);
    }
  }
  return problems;
}

export interface VersionInfo {
  revision: string;
  current: boolean;
  publishedAt?: string;
  label?: string;
  lessonCount?: number;
  /** undefined: bản không có provenance.json (đăng từ nhóm 1). */
  source?: SourceInfo;
  /** Rỗng: toàn vẹn. */
  problems: string[];
}

export interface VersionList {
  /** `null`: chưa có `current.json` hợp lệ. */
  current: string | null;
  versions: VersionInfo[];
}

export function listVersions(book: string): VersionList {
  if (!existsSync(path.join(book, VERSIONS_FOLDER))) {
    throw new PublishError(`${book} không phải thư mục sách đã đăng (không có "${VERSIONS_FOLDER}").`);
  }
  let current: string | null = null;
  try {
    current = readCurrent(book).revision;
  } catch {
    current = null;
  }
  const versions = existingRevisions(book).map((revision): VersionInfo => {
    const problems = verifyVersion(book, revision);
    let manifest: PublishedManifest | undefined;
    try {
      manifest = readManifest(book, revision);
    } catch {
      manifest = undefined;
    }
    return {
      revision,
      current: revision === current,
      ...(manifest ? { publishedAt: manifest.publishedAt } : {}),
      ...(manifest?.label !== undefined ? { label: manifest.label } : {}),
      ...(manifest ? { lessonCount: manifest.stats.lessonCount } : {}),
      ...(readProvenance(book, revision) ? { source: readProvenance(book, revision)!.source } : {}),
      problems,
    };
  });
  return { current, versions };
}

export interface RollbackResult {
  from: string | null;
  to: string;
  /** `true` nếu bản được chọn vốn đã là bản hiện hành. */
  unchanged: boolean;
}

/** Đổi `current.json` về `revision`. Không xóa, không sửa file nào của các bản. */
export function rollback(book: string, revision: string): RollbackResult {
  if (!REVISION_PATTERN.test(revision)) {
    throw new PublishError(`"${revision}" không phải mã bản (dạng r1, r2, ...).`);
  }
  if (!existsSync(path.join(book, VERSIONS_FOLDER, revision))) {
    throw new PublishError(`Không có bản ${revision} trong ${book}.`);
  }
  const problems = verifyVersion(book, revision);
  if (problems.length) {
    throw new PublishError(`Bản ${revision} bị hỏng, không quay lại được: ${problems.join("; ")}.`);
  }
  let from: string | null = null;
  try {
    from = readCurrent(book).revision;
  } catch {
    from = null;
  }
  if (from === revision) return { from, to: revision, unchanged: true };
  const pointer: CurrentPointer = { publishFormat: PUBLISH_FORMAT, revision };
  writeFileAtomic(path.join(book, CURRENT_FILE), formatJson(pointer));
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

/** Đọc `provenance.json` của một bản; `undefined` nếu bản đó không có hoặc không đọc được (bản của nhóm 1). */
export function readProvenance(book: string, revision: string): Provenance | undefined {
  try {
    const data = JSON.parse(readFileSync(path.join(book, VERSIONS_FOLDER, revision, PROVENANCE_FILE), "utf8")) as Partial<Provenance>;
    if (!data || !Array.isArray(data.ids) || !Array.isArray(data.retired)) return undefined;
    return data as Provenance;
  } catch {
    return undefined;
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

function readBaseline(book: string, revision: string): Baseline {
  const problems = verifyVersion(book, revision);
  if (problems.length) {
    throw new PublishError(
      `Bản hiện hành ${revision} bị hỏng (${problems.join("; ")}), không có chỗ dựa để so mã. Quay lại một bản lành (rollback) rồi thử lại.`,
    );
  }
  const manifest = readManifest(book, revision);
  const root = path.join(book, VERSIONS_FOLDER, revision);
  const read = (relative: string) => JSON.parse(readFileSync(path.join(root, ...relative.split("/")), "utf8"));
  const lessonFiles = manifest.files.filter((file) => /^lessons\/[^/]+\.json$/.test(file.path));
  const ids = collectIds(
    read("book.json"),
    lessonFiles.map((file) => read(file.path)),
  );
  return {
    revision,
    ids,
    retired: readProvenance(book, revision)?.retired ?? [],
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
export function planPublish(store: string, input: PublishInput): PublishPlan {
  checkInput(input);
  const book = bookFolder(store, input.book.id);

  let baseline: Baseline | null = null;
  if (existsSync(book)) {
    if (!statSync(book).isDirectory()) throw new PublishError(`${book} không phải thư mục.`);
    const hasPointer = existsSync(path.join(book, CURRENT_FILE));
    const entries = readdirSync(book);
    // Thư mục của lần đăng đầu bị dở dang chỉ có `versions/`; cho đăng tiếp.
    const interrupted = !hasPointer && entries.length === 1 && entries[0] === VERSIONS_FOLDER;
    if (!interrupted) {
      if (!hasPointer || !existsSync(path.join(book, VERSIONS_FOLDER))) {
        throw new PublishError(
          `${book} đã có nhưng không phải thư mục sách đã đăng (thiếu ${CURRENT_FILE} hoặc ${VERSIONS_FOLDER}). Không ghi gì.`,
        );
      }
      baseline = readBaseline(book, readCurrent(book).revision);
    }
  }

  const existing = existingRevisions(book);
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
    input.lessons.map((lesson) => [lesson.id, createHash("sha256").update(formatJson(lesson)).digest("hex")] as const),
  );
  const before = baseline?.lessonHashes ?? new Map<string, string>();
  return {
    revision: `r${next}`,
    baseline: baseline?.revision ?? null,
    addedPages: baseline ? [...lessonHashes.keys()].filter((id) => !before.has(id)) : [],
    changedPages: baseline ? [...lessonHashes].filter(([id, hash]) => before.has(id) && before.get(id) !== hash).map(([id]) => id) : [],
    removedPages: baseline ? [...before.keys()].filter((id) => !lessonHashes.has(id)) : [],
    bookChanged: baseline
      ? baseline.bookHash !== createHash("sha256").update(formatJson(input.book)).digest("hex")
      : false,
    comparison,
    problems,
  };
}

/** Đăng thành bản mới: ghi thư mục phiên bản trước, `current.json` sau cùng. */
export function publishBook(store: string, input: PublishInput, options: PublishOptions = {}): PublishResult {
  const plan = planPublish(store, input);
  if (plan.problems.length) throw new PublishError(plan.problems.join("\n"));
  const book = bookFolder(store, input.book.id);
  const step = options.beforeStep ?? (() => {});
  const createdBook = !existsSync(book);

  const versions = path.join(book, VERSIONS_FOLDER);
  const revision = plan.revision;
  const target = path.join(versions, revision);
  const temp = path.join(versions, `.tmp-${randomBytes(4).toString("hex")}`);

  try {
    mkdirSync(temp, { recursive: true });
    step("files");
    const put = (relative: string, data: string | Uint8Array) => {
      const file = path.join(temp, ...relative.split("/"));
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, data);
    };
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

    step("manifest");
    const files: ManifestFile[] = listFiles(temp).map((relative) => {
      const bytes = readFileSync(path.join(temp, ...relative.split("/")));
      return { path: relative, bytes: bytes.length, sha256: sha256(bytes) };
    });
    const { book: doc } = input;
    const manifest: PublishedManifest = {
      publishFormat: PUBLISH_FORMAT,
      formatVersion: FORMAT_VERSION,
      bookId: doc.id,
      revision,
      ...(input.label !== undefined ? { label: input.label } : {}),
      publishedAt: (options.now?.() ?? new Date()).toISOString(),
      title: doc.title,
      ...(doc.subtitle !== undefined ? { subtitle: doc.subtitle } : {}),
      ...(doc.authors !== undefined ? { authors: doc.authors } : {}),
      ...(doc.description !== undefined ? { description: doc.description } : {}),
      ...(doc.cover !== undefined ? { cover: doc.cover } : {}),
      ...buildCatalog(doc, input.preview),
      stats: countStats(doc, input.lessons),
      files,
    };
    put(MANIFEST_FILE, formatJson(manifest));

    step("rename");
    if (existsSync(target)) throw new PublishError(`Bản ${revision} đã có, không ghi đè.`);
    renameSync(temp, target);

    step("pointer");
    const pointer: CurrentPointer = { publishFormat: PUBLISH_FORMAT, revision };
    writeFileAtomic(path.join(book, CURRENT_FILE), formatJson(pointer));
    return { revision, folder: target, manifest };
  } catch (error) {
    rmSync(temp, { recursive: true, force: true });
    if (createdBook) rmSync(book, { recursive: true, force: true });
    throw error;
  }
}