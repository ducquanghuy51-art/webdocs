// Tìm kiếm (M4 nhóm 1). Mô tả đầy đủ: docs/technical/search.md.
// File này chỉ có kiểu và hàm thuần (không đụng file hay mạng): dựng chỉ mục lúc đăng, chuẩn hóa tiếng Việt, tìm.
// Quyền đọc KHÔNG nằm ở đây: cổng đọc (server/reader-gate.ts) lọc kết quả theo quyền trước khi xếp hạng.

import { readingOrder, type BlockNode, type BookDocument, type InlineNode, type LessonDocument } from "./document.ts";

export const SEARCH_FORMAT = 1;
export const SEARCH_INDEX_FILE = "search-index.json";

export const MIN_QUERY_LENGTH = 2;
export const MAX_QUERY_LENGTH = 100;
export const MAX_QUERY_WORDS = 8;
export const DEFAULT_RESULT_LIMIT = 20;
export const MAX_RESULT_LIMIT = 50;
export const MAX_PER_LESSON = 3;
export const SNIPPET_LENGTH = 200;

/** Loại đoạn chữ. Lời giải và gợi ý, công thức không được lập chỉ mục. */
export type PassageKind = "heading" | "block-title" | "text" | "item" | "cell" | "note" | "code" | "alt";

/** Chỗ dẫn tới: khối có `id`, mục `##`/`###` thứ N của bài (đếm từ 1, như mã neo của mục lục), hoặc đầu bài. */
export type SearchTarget = { kind: "block"; id: string } | { kind: "section"; index: number } | { kind: "lesson" };

export interface SearchPassage {
  text: string;
  kind: PassageKind;
  target: SearchTarget;
  /** Khối chứa đoạn, ví dụ "Định lý 1.2". */
  label?: string;
}

export interface SearchIndexLesson {
  id: string;
  passages: SearchPassage[];
}

/** Tên bài và tên chương **không** nằm trong chỉ mục: chúng vốn công khai và lấy từ danh mục. */
export interface SearchIndex {
  searchFormat: number;
  lessons: SearchIndexLesson[];
}

// ---------- Lập chỉ mục ----------

const SKIPPED_TAGS = new Set(["Hint", "Solution"]);

function inlineText(nodes: readonly InlineNode[], notes: string[]): string {
  let out = "";
  for (const node of nodes) {
    switch (node.type) {
      case "text":
        out += node.value;
        break;
      case "emphasis":
      case "strong":
      case "link":
        out += inlineText(node.children, notes);
        break;
      case "inlineCode":
        out += node.value;
        break;
      case "ref":
        out += node.text;
        break;
      case "note":
        for (const paragraph of node.paragraphs) notes.push(clean(inlineText(paragraph, [])));
        break;
      default:
        // Công thức trong dòng và xuống dòng: thay bằng một khoảng trắng.
        out += " ";
    }
  }
  return out;
}

const clean = (text: string) => text.replace(/\s+/g, " ").trim().normalize("NFC");

interface Walk {
  passages: SearchPassage[];
  section: number;
}

interface Scope {
  target: SearchTarget | undefined;
  label: string | undefined;
}

function add(walk: Walk, text: string, kind: PassageKind, scope: Scope, target?: SearchTarget): void {
  const value = clean(text);
  if (!value) return;
  const where: SearchTarget =
    target ?? scope.target ?? (walk.section > 0 ? { kind: "section", index: walk.section } : { kind: "lesson" });
  walk.passages.push({ text: value, kind, target: where, ...(scope.label ? { label: scope.label } : {}) });
}

function walkNodes(nodes: readonly BlockNode[], walk: Walk, scope: Scope, topLevel: boolean, item: boolean): void {
  for (const node of nodes) {
    switch (node.type) {
      case "heading": {
        const notes: string[] = [];
        walk.section += 1;
        add(walk, inlineText(node.children, notes), "heading", { target: undefined, label: undefined }, { kind: "section", index: walk.section });
        break;
      }
      case "paragraph": {
        const notes: string[] = [];
        add(walk, inlineText(node.children, notes), item ? "item" : "text", scope);
        for (const note of notes) add(walk, note, "note", scope);
        break;
      }
      case "list":
        for (const entry of node.items) walkNodes(entry, walk, scope, false, true);
        break;
      case "table": {
        for (const cell of node.header) add(walk, inlineText(cell, []), "cell", scope);
        for (const row of node.rows) for (const cell of row) add(walk, inlineText(cell, []), "cell", scope);
        break;
      }
      case "code":
        for (const line of node.lines) add(walk, line.map((token) => token.text).join(""), "code", scope);
        break;
      case "block": {
        if (SKIPPED_TAGS.has(node.tag)) break;
        const label = node.number ? `${node.label} ${node.number}` : node.label;
        const own: SearchTarget | undefined = node.id ? { kind: "block", id: node.id } : undefined;
        const inner: Scope = { target: own ?? scope.target, label };
        const title = node.title ? clean(inlineText(node.title, [])) : "";
        if (title || node.number) add(walk, title ? `${label}: ${title}` : label, "block-title", inner);
        const alt = node.figure?.alt ?? node.image?.alt ?? node.simulation?.description ?? node.audio?.description ?? node.video?.description;
        if (alt) add(walk, alt, "alt", inner);
        walkNodes(node.children, walk, inner, false, false);
        break;
      }
      default:
        // Công thức riêng dòng và danh sách định lý (chỉ có số và tên): không lập chỉ mục.
        break;
    }
  }
  void topLevel;
}

/** Dựng chỉ mục cho cả cuốn, theo thứ tự đọc. */
export function buildSearchIndex(book: BookDocument, lessons: readonly LessonDocument[]): SearchIndex {
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const result: SearchIndexLesson[] = [];
  for (const page of readingOrder(book)) {
    const lesson = byId.get(page.id);
    if (!lesson) continue;
    const walk: Walk = { passages: [], section: 0 };
    walkNodes(lesson.blocks, walk, { target: undefined, label: undefined }, true, false);
    result.push({ id: lesson.id, passages: walk.passages });
  }
  return { searchFormat: SEARCH_FORMAT, lessons: result };
}

export const countPassages = (index: SearchIndex): number => index.lessons.reduce((sum, lesson) => sum + lesson.passages.length, 0);

// ---------- Chuẩn hóa tiếng Việt ----------

const MARKS = /[\u0300-\u036f]/g;

/** `exact`: giữ dấu (chỉ đổi hoa thường). `loose`: bỏ dấu thanh, dấu mũ, và `đ` thành `d`. */
export type MatchMode = "exact" | "loose";

interface Folded {
  text: string;
  /** `map[i]`: vị trí trong chuỗi gốc của ký tự thứ i; phần tử cuối là độ dài chuỗi gốc. */
  map: number[];
}

function fold(original: string, mode: MatchMode): Folded {
  let text = "";
  const map: number[] = [];
  for (let i = 0; i < original.length; ) {
    const char = String.fromCodePoint(original.codePointAt(i)!);
    let out: string;
    if (mode === "loose") out = char.normalize("NFD").replace(MARKS, "").toLowerCase().replace(/đ/g, "d");
    else out = char.toLowerCase();
    for (let k = 0; k < out.length; k++) {
      text += out[k];
      map.push(i);
    }
    i += char.length;
  }
  map.push(original.length);
  return { text, map };
}

interface Token {
  value: string;
  /** Vị trí trong chuỗi gốc, [bắt đầu, kết thúc). */
  start: number;
  end: number;
}

function tokenize(original: string, mode: MatchMode): Token[] {
  const folded = fold(original, mode);
  const tokens: Token[] = [];
  for (const match of folded.text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const start = match.index!;
    tokens.push({ value: match[0], start: folded.map[start]!, end: folded.map[start + match[0].length]! });
  }
  return tokens;
}

/** Có dấu thanh, dấu mũ, dấu móc, dấu trăng hoặc chữ `đ`: người gõ cố ý, nên so đúng dấu. */
export function hasVietnameseMarks(text: string): boolean {
  return /[\u0300-\u036f]/.test(text.normalize("NFD")) || /[đĐ]/.test(text);
}

// ---------- Truy vấn ----------

export type InvalidReason = "empty" | "short" | "long" | "many";

export interface Query {
  mode: MatchMode;
  tokens: string[];
}

export type ParsedQuery = { ok: true; query: Query } | { ok: false; reason: InvalidReason; message: string };

const INVALID_MESSAGES: Record<InvalidReason, string> = {
  empty: "Nhập từ cần tìm.",
  short: `Nhập ít nhất ${MIN_QUERY_LENGTH} ký tự.`,
  long: `Từ khóa dài quá ${MAX_QUERY_LENGTH} ký tự.`,
  many: `Tối đa ${MAX_QUERY_WORDS} từ.`,
};

const invalid = (reason: InvalidReason): ParsedQuery => ({ ok: false, reason, message: INVALID_MESSAGES[reason] });

export function parseQuery(raw: string): ParsedQuery {
  const text = raw.replace(/\s+/g, " ").trim().normalize("NFC");
  const length = [...text].length;
  if (length === 0) return invalid("empty");
  if (length > MAX_QUERY_LENGTH) return invalid("long");
  const mode: MatchMode = hasVietnameseMarks(text) ? "exact" : "loose";
  const tokens = [...new Set(tokenize(text, mode).map((t) => t.value))];
  if (tokens.length === 0) return invalid("empty");
  if (tokens.length > MAX_QUERY_WORDS) return invalid("many");
  if (length < MIN_QUERY_LENGTH) return invalid("short");
  return { ok: true, query: { mode, tokens } };
}

// ---------- Tìm ----------

export interface Snippet {
  text: string;
  /** Các khoảng cần tô sáng, tính trong `text` ([bắt đầu, kết thúc)). Không phải HTML. */
  ranges: [number, number][];
  /** Đoạn trích bị cắt ở đầu hoặc cuối. */
  truncatedStart: boolean;
  truncatedEnd: boolean;
}

export interface PassageHit {
  lessonId: string;
  /** Vị trí đoạn trong bài, để xếp theo thứ tự đọc khi bằng điểm. */
  order: number;
  passage: SearchPassage;
  score: number;
  ranges: [number, number][];
}

const KIND_SCORE: Record<PassageKind | "title" | "chapter", number> = {
  title: 100,
  chapter: 80,
  heading: 60,
  "block-title": 60,
  text: 20,
  item: 20,
  note: 15,
  cell: 10,
  code: 10,
  alt: 10,
};
const PHRASE_BONUS = 30;
const OCCURRENCE_BONUS = 5;
const MAX_OCCURRENCES = 5;

interface Match {
  score: number;
  ranges: [number, number][];
}

/** Mọi từ của truy vấn phải có trong chuỗi; từ cuối được khớp theo tiền tố ("dao ha" khớp "đạo hàm"). */
function matchText(text: string, query: Query, base: number): Match | undefined {
  const tokens = tokenize(text, query.mode);
  const last = query.tokens.length - 1;
  const ranges: [number, number][] = [];
  let occurrences = 0;
  for (let q = 0; q < query.tokens.length; q++) {
    const word = query.tokens[q]!;
    const found = tokens.filter((t) => (q === last ? t.value.startsWith(word) : t.value === word));
    if (found.length === 0) return undefined;
    occurrences += found.length;
    for (const t of found) ranges.push([t.start, t.end]);
  }
  // Cụm liền kề đúng thứ tự.
  let phrase = false;
  for (let i = 0; i + query.tokens.length <= tokens.length && !phrase; i++) {
    phrase = query.tokens.every((word, q) => (q === last ? tokens[i + q]!.value.startsWith(word) : tokens[i + q]!.value === word));
  }
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged: [number, number][] = [];
  for (const r of ranges) {
    const prev = merged[merged.length - 1];
    if (prev && r[0] <= prev[1]) prev[1] = Math.max(prev[1], r[1]);
    else merged.push([r[0], r[1]]);
  }
  return { score: base + (phrase ? PHRASE_BONUS : 0) + OCCURRENCE_BONUS * Math.min(occurrences, MAX_OCCURRENCES), ranges: merged };
}

/**
 * Tìm trong các đoạn của các bài được đưa vào. Chưa lọc theo quyền: người gọi (cổng đọc) tự lọc theo bài
 * rồi mới xếp hạng. Mỗi bài giữ tối đa `MAX_PER_LESSON` đoạn điểm cao nhất.
 */
export function searchHits(lessons: readonly SearchIndexLesson[], query: Query): PassageHit[] {
  const hits: PassageHit[] = [];
  for (const lesson of lessons) {
    const found: PassageHit[] = [];
    lesson.passages.forEach((passage, order) => {
      const match = matchText(passage.text, query, KIND_SCORE[passage.kind]);
      if (match) found.push({ lessonId: lesson.id, order, passage, score: match.score, ranges: match.ranges });
    });
    found.sort((a, b) => b.score - a.score || a.order - b.order);
    hits.push(...found.slice(0, MAX_PER_LESSON));
  }
  return hits;
}

/** Đoạn trích tối đa `SNIPPET_LENGTH` ký tự quanh chỗ khớp đầu tiên, cắt ở ranh giới từ. */
export function makeSnippet(text: string, ranges: readonly [number, number][]): Snippet {
  if (text.length <= SNIPPET_LENGTH) return { text, ranges: ranges.map((r) => [...r] as [number, number]), truncatedStart: false, truncatedEnd: false };
  const first = ranges[0]?.[0] ?? 0;
  let start = Math.max(0, first - 60);
  if (start > 0) {
    const space = text.indexOf(" ", start);
    if (space >= 0 && space < first) start = space + 1;
  }
  let end = Math.min(text.length, start + SNIPPET_LENGTH);
  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space > first) end = space;
  }
  const inside = ranges.filter(([s, e]) => s >= start && e <= end).map(([s, e]) => [s - start, e - start] as [number, number]);
  return { text: text.slice(start, end), ranges: inside, truncatedStart: start > 0, truncatedEnd: end < text.length };
}

/** Câu trả lời của việc tìm kiếm (`gate.search`); thành phần hiển thị ở `reader` chỉ cần kiểu này. */
export type SearchOutcome =
  | { status: "ok"; revision: string; results: SearchResultRow[] }
  | { status: "invalid"; reason: InvalidReason; message: string }
  /** Bản đăng này chưa có chỉ mục tìm kiếm (đăng bằng thư viện cũ). */
  | { status: "noindex" }
  | { status: "notfound" }
  | { status: "error" };

/** Thông tin công khai của một trang (từ danh mục), dùng để tìm theo tên và để điền kết quả. */
export interface PageMeta {
  id: string;
  title: string;
  chapterNumber: number;
  chapterTitle: string;
  part?: "front" | "back";
}

export type ResultKind = PassageKind | "title" | "chapter";

export interface SearchResultRow {
  lessonId: string;
  lessonTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  part?: "front" | "back";
  kind: ResultKind;
  target: SearchTarget;
  label?: string;
  snippet: Snippet;
}

export interface ScoredRow {
  row: SearchResultRow;
  score: number;
  /** Thứ tự đọc của bài rồi của đoạn. */
  order: [number, number];
}

const withMeta = (page: PageMeta) => ({
  lessonId: page.id,
  lessonTitle: page.title,
  chapterNumber: page.chapterNumber,
  chapterTitle: page.chapterTitle,
  ...(page.part ? { part: page.part } : {}),
});

/** Kết quả từ các đoạn nội dung (người gọi đã lọc theo quyền). */
export function rowsFromHits(hits: readonly PassageHit[], pages: ReadonlyMap<string, PageMeta>, readingIndex: ReadonlyMap<string, number>): ScoredRow[] {
  const out: ScoredRow[] = [];
  for (const hit of hits) {
    const page = pages.get(hit.lessonId);
    if (!page) continue;
    out.push({
      score: hit.score,
      order: [readingIndex.get(hit.lessonId) ?? Number.MAX_SAFE_INTEGER, hit.order],
      row: {
        ...withMeta(page),
        kind: hit.passage.kind,
        target: hit.passage.target,
        ...(hit.passage.label ? { label: hit.passage.label } : {}),
        snippet: makeSnippet(hit.passage.text, hit.ranges),
      },
    });
  }
  return out;
}

/** Khớp theo tên bài và tên chương: thông tin vốn công khai, nên áp dụng cho cả bài khóa. */
export function titleRows(pages: readonly PageMeta[], query: Query): ScoredRow[] {
  const out: ScoredRow[] = [];
  const chapterSeen = new Set<number>();
  pages.forEach((page, index) => {
    const own = matchText(page.title, query, KIND_SCORE.title);
    if (own) {
      out.push({ score: own.score, order: [index, -1], row: { ...withMeta(page), kind: "title", target: { kind: "lesson" }, snippet: makeSnippet(page.title, own.ranges) } });
    }
    if (page.chapterNumber > 0 && !chapterSeen.has(page.chapterNumber)) {
      chapterSeen.add(page.chapterNumber);
      const chapter = matchText(page.chapterTitle, query, KIND_SCORE.chapter);
      // Dẫn tới bài đầu của chương.
      if (chapter) {
        out.push({ score: chapter.score, order: [index, -2], row: { ...withMeta(page), kind: "chapter", target: { kind: "lesson" }, snippet: makeSnippet(page.chapterTitle, chapter.ranges) } });
      }
    }
  });
  return out;
}

/** Xếp hạng (điểm cao trước, hòa thì theo thứ tự đọc) và cắt tới `limit`. */
export function rankRows(rows: readonly ScoredRow[], limit: number): SearchResultRow[] {
  const n = Math.min(Math.max(1, Math.floor(limit) || DEFAULT_RESULT_LIMIT), MAX_RESULT_LIMIT);
  return [...rows]
    .sort((a, b) => b.score - a.score || a.order[0] - b.order[0] || a.order[1] - b.order[1])
    .slice(0, n)
    .map((item) => item.row);
}