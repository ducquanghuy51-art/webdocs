// M4 nhóm 1. Đáp án mong đợi được viết tay từ nội dung của bài thử (không lấy từ kết quả của mã đang kiểm):
// điểm xếp hạng tính bằng tay theo bảng điểm trong docs/technical/search.md.
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import type { BlockNode, BookDocument, ContentBlock, InlineNode, LessonDocument } from "../src/schema/document";
import { FORMAT_VERSION } from "../src/schema/document";
import {
  buildSearchIndex,
  countPassages,
  hasVietnameseMarks,
  makeSnippet,
  parseQuery,
  rankRows,
  rowsFromHits,
  searchHits,
  SEARCH_INDEX_FILE,
  titleRows,
  type PageMeta,
  type Query,
  type SearchIndex,
} from "../src/schema/search";
import { createReaderGate, publishBook, supabaseStore, type CanRead } from "../src/server/index";
import { BUCKET, FakeSupabase, LEGACY_KEY } from "./support/fake-supabase";

const run = promisify(execFile);

// ---------- Bài thử viết tay ----------

const text = (value: string): InlineNode[] => [{ type: "text", value }];
const para = (value: string): BlockNode => ({ type: "paragraph", children: text(value) });
const block = (tag: ContentBlock["tag"], label: string, children: BlockNode[], extra: Partial<ContentBlock> = {}): ContentBlock => ({
  type: "block",
  tag,
  label,
  children,
  ...extra,
});

const lessonOne: LessonDocument = {
  formatVersion: FORMAT_VERSION,
  bookId: "thu-tim-kiem",
  chapterId: "chuong-mot",
  chapterNumber: 1,
  chapterTitle: "Đạo hàm cơ bản",
  lessonIndex: 1,
  id: "bai-mot",
  title: "Khái niệm đạo hàm",
  blocks: [
    { type: "heading", depth: 2, children: text("Ý tưởng trực quan") },
    para("Đạo hàm của hàm số tại một điểm là giới hạn của tỉ số sai phân."),
    para("Đảo hàm không phải là thuật ngữ đúng."),
    { type: "math", tex: "\\lim_{h \\to 0} f", html: "<span>MATH-HTML-KHONG-TIM</span>" },
    { type: "list", ordered: false, start: 1, items: [[para("Mục danh sách về vận tốc tức thời.")]] },
    { type: "table", align: [null], header: [text("Cột tên")], rows: [[text("Ô bảng chứa gia tốc")]] },
    { type: "code", language: "text" as never, lines: [[{ text: "tinh_dao_ham(x)" }]] },
    block("Theorem", "Định lý", [para("Đạo hàm của tổng bằng tổng các đạo hàm.")], { id: "thm-1", number: "1.1", title: text("Quy tắc tổng") }),
    block(
      "Exercise",
      "Bài tập",
      [
        para("Tính đạo hàm của x bình phương."),
        block("Hint", "Gợi ý", [para("GOI-Y-BI-MAT-ALPHA")]),
        block("Solution", "Lời giải", [para("LOI-GIAI-BI-MAT-BETA")]),
      ],
      { id: "ex-1", number: "1.1" },
    ),
  ],
};

const lessonTwo: LessonDocument = {
  formatVersion: FORMAT_VERSION,
  bookId: "thu-tim-kiem",
  chapterId: "chuong-mot",
  chapterNumber: 1,
  chapterTitle: "Đạo hàm cơ bản",
  lessonIndex: 2,
  id: "bai-hai",
  title: "Bài khóa về cực trị",
  blocks: [para("Điểm cực trị của hàm số nằm ở nơi đạo hàm triệt tiêu."), para("Nội dung BI-MAT-TRA-PHI-GAMMA chỉ người mua mới đọc.")],
};

const book: BookDocument = {
  formatVersion: FORMAT_VERSION,
  id: "thu-tim-kiem",
  title: "Sách thử tìm kiếm",
  chapters: [
    {
      id: "chuong-mot",
      title: "Đạo hàm cơ bản",
      number: 1,
      lessons: [
        { id: "bai-mot", title: "Khái niệm đạo hàm" },
        { id: "bai-hai", title: "Bài khóa về cực trị" },
      ],
    },
  ],
};

const index = (): SearchIndex => buildSearchIndex(book, [lessonOne, lessonTwo]);
const parse = (raw: string): Query => {
  const parsed = parseQuery(raw);
  if (!parsed.ok) throw new Error(`truy vấn lỗi: ${raw}`);
  return parsed.query;
};
const metas: PageMeta[] = [
  { id: "bai-mot", title: "Khái niệm đạo hàm", chapterNumber: 1, chapterTitle: "Đạo hàm cơ bản" },
  { id: "bai-hai", title: "Bài khóa về cực trị", chapterNumber: 1, chapterTitle: "Đạo hàm cơ bản" },
];
const metaMap = new Map(metas.map((m) => [m.id, m]));
const readingIndex = new Map(metas.map((m, i) => [m.id, i]));
const search = (raw: string, lessons = index().lessons) => {
  const query = parse(raw);
  return rankRows([...rowsFromHits(searchHits(lessons, query), metaMap, readingIndex), ...titleRows(metas, query)], 50);
};

// ---------- Chuẩn hóa và truy vấn ----------

describe("truy vấn", () => {
  it("chế độ: có dấu hoặc chữ đ thì so đúng dấu; không thì bỏ dấu", () => {
    expect(parseQuery("Đạo hàm")).toEqual({ ok: true, query: { mode: "exact", tokens: ["đạo", "hàm"] } });
    expect(parseQuery("dao ham")).toEqual({ ok: true, query: { mode: "loose", tokens: ["dao", "ham"] } });
    expect(parseQuery("ĐẠO HÀM")).toMatchObject({ ok: true, query: { mode: "exact", tokens: ["đạo", "hàm"] } });
    expect(parseQuery("đao")).toMatchObject({ ok: true, query: { mode: "exact" } }); // chỉ có đ
    expect(parseQuery("KHAI NIEM")).toMatchObject({ ok: true, query: { mode: "loose", tokens: ["khai", "niem"] } });
    expect(hasVietnameseMarks("hoa")).toBe(false);
    expect(hasVietnameseMarks("hóa")).toBe(true);
    expect(hasVietnameseMarks("ơ")).toBe(true);
    expect(hasVietnameseMarks("đ")).toBe(true);
  });

  it("dấu viết rời (NFD) cũng được hiểu như dấu viết liền (NFC)", () => {
    expect(parseQuery("đa\u0323o ha\u0300m")).toEqual(parseQuery("đạo hàm"));
  });

  it("truy vấn sai: rỗng, 1 ký tự, 9 từ, 101 ký tự, chỉ dấu câu", () => {
    const reason = (raw: string) => {
      const parsed = parseQuery(raw);
      return parsed.ok ? "ok" : parsed.reason;
    };
    expect(reason("")).toBe("empty");
    expect(reason("   ")).toBe("empty");
    expect(reason("!!!")).toBe("empty");
    expect(reason("a")).toBe("short");
    expect(reason("ơ")).toBe("short");
    expect(reason("ab")).toBe("ok");
    expect(reason("a b c d e f g h i")).toBe("many");
    expect(reason("a b c d e f g h")).toBe("ok");
    expect(reason("x".repeat(100))).toBe("ok");
    expect(reason("x".repeat(101))).toBe("long");
  });

  it("từ trùng nhau chỉ tính một", () => {
    expect(parseQuery("hàm hàm hàm")).toMatchObject({ ok: true, query: { tokens: ["hàm"] } });
  });
});

// ---------- Phạm vi lập chỉ mục ----------

describe("chỉ mục", () => {
  const all = () => index().lessons.flatMap((l) => l.passages.map((p) => ({ lesson: l.id, ...p })));
  const texts = () => all().map((p) => p.text);

  it("có: tiêu đề mục, đoạn văn, tên khối, mục danh sách, ô bảng, dòng mã, đề bài tập", () => {
    expect(texts()).toEqual(
      expect.arrayContaining([
        "Ý tưởng trực quan",
        "Đạo hàm của hàm số tại một điểm là giới hạn của tỉ số sai phân.",
        "Mục danh sách về vận tốc tức thời.",
        "Cột tên",
        "Ô bảng chứa gia tốc",
        "tinh_dao_ham(x)",
        "Định lý 1.1: Quy tắc tổng",
        "Đạo hàm của tổng bằng tổng các đạo hàm.",
        "Bài tập 1.1",
        "Tính đạo hàm của x bình phương.",
      ]),
    );
    const kind = (t: string) => all().find((p) => p.text === t)!.kind;
    expect(kind("Ý tưởng trực quan")).toBe("heading");
    expect(kind("Mục danh sách về vận tốc tức thời.")).toBe("item");
    expect(kind("Ô bảng chứa gia tốc")).toBe("cell");
    expect(kind("tinh_dao_ham(x)")).toBe("code");
    expect(kind("Định lý 1.1: Quy tắc tổng")).toBe("block-title");
  });

  it("không có: gợi ý, lời giải, công thức riêng dòng", () => {
    const joined = JSON.stringify(index());
    expect(joined).not.toContain("GOI-Y-BI-MAT");
    expect(joined).not.toContain("LOI-GIAI-BI-MAT");
    expect(joined).not.toContain("MATH-HTML");
    expect(joined).not.toContain("lim_");
  });

  it("tên bài và tên chương không nằm trong chỉ mục (chúng công khai, lấy từ danh mục)", () => {
    expect(texts()).not.toContain("Khái niệm đạo hàm");
    expect(texts()).not.toContain("Đạo hàm cơ bản");
  });

  it("đích dẫn: mục ## thứ N, khối có id, hoặc đầu bài", () => {
    const target = (t: string) => all().find((p) => p.text === t)!.target;
    expect(target("Ý tưởng trực quan")).toEqual({ kind: "section", index: 1 });
    expect(target("Đảo hàm không phải là thuật ngữ đúng.")).toEqual({ kind: "section", index: 1 });
    expect(target("Đạo hàm của tổng bằng tổng các đạo hàm.")).toEqual({ kind: "block", id: "thm-1" });
    expect(target("Tính đạo hàm của x bình phương.")).toEqual({ kind: "block", id: "ex-1" });
    expect(target("Điểm cực trị của hàm số nằm ở nơi đạo hàm triệt tiêu.")).toEqual({ kind: "lesson" });
    expect(all().find((p) => p.text === "Tính đạo hàm của x bình phương.")!.label).toBe("Bài tập 1.1");
  });

  it("ghi chú, dẫn chiếu, nhấn mạnh, đoạn công thức trong dòng", () => {
    const rich: LessonDocument = {
      ...lessonTwo,
      id: "bai-hai",
      blocks: [
        {
          type: "paragraph",
          children: [
            { type: "text", value: "Xét " },
            { type: "inlineMath", tex: "x_0", html: "<i>HTML-TOAN</i>" },
            { type: "text", value: " và " },
            { type: "emphasis", children: text("giới hạn") },
            { type: "text", value: " theo " },
            { type: "ref", target: "thm-1", targetLesson: "bai-mot", text: "Định lý 1.1" },
            { type: "note", number: 1, paragraphs: [text("Ghi chú về sai số.")] },
          ],
        },
      ],
    };
    const built = buildSearchIndex(book, [lessonOne, rich]);
    const t = built.lessons[1]!.passages.map((p) => `${p.kind}:${p.text}`);
    expect(t).toEqual(["text:Xét và giới hạn theo Định lý 1.1", "note:Ghi chú về sai số."]);
  });

  it("đếm đoạn", () => {
    expect(countPassages(index())).toBe(all().length);
    expect(countPassages(index())).toBeGreaterThan(10);
  });
});

// ---------- Khớp ----------

describe("khớp tiếng Việt", () => {
  const found = (raw: string) => search(raw).map((r) => r.snippet.text);

  it("không dấu khớp cả đạo hàm, đảo hàm", () => {
    const f = found("dao ham");
    expect(f).toContain("Đạo hàm của hàm số tại một điểm là giới hạn của tỉ số sai phân.");
    expect(f).toContain("Đảo hàm không phải là thuật ngữ đúng.");
  });

  it("có dấu thì đúng dấu: 'đạo hàm' không khớp 'đảo hàm'", () => {
    const f = found("đạo hàm");
    expect(f).toContain("Đạo hàm của hàm số tại một điểm là giới hạn của tỉ số sai phân.");
    expect(f).not.toContain("Đảo hàm không phải là thuật ngữ đúng.");
    // 'dạo' có dấu nhưng không phải 'đ': không khớp 'đạo'
    expect(found("dạo hàm")).toEqual([]);
  });

  it("không phân biệt hoa thường; từ cuối khớp theo tiền tố, từ đầu phải trọn từ", () => {
    expect(found("ĐẠO HÀM").length).toBeGreaterThan(0);
    expect(found("dao ha").length).toBeGreaterThan(0);
    expect(found("da ham")).toEqual([]);
    expect(found("khai niem")).toContain("Khái niệm đạo hàm");
  });

  it("các từ phải cùng nằm trong một đoạn", () => {
    expect(found("van toc gia toc")).toEqual([]); // 'vận tốc' ở mục danh sách, 'gia tốc' ở ô bảng
    expect(found("van toc tuc thoi").length).toBeGreaterThan(0);
  });

  it("gợi ý, lời giải, công thức không tìm ra", () => {
    for (const raw of ["goi y bi mat", "alpha", "loi giai bi mat", "beta", "lim", "html toan"]) expect(found(raw), raw).toEqual([]);
  });

  it("tìm trong tên khối và dẫn tới đúng khối", () => {
    const rows = search("quy tac tong");
    const row = rows.find((r) => r.kind === "block-title")!;
    expect(row.snippet.text).toBe("Định lý 1.1: Quy tắc tổng");
    expect(row.target).toEqual({ kind: "block", id: "thm-1" });
    expect(row.label).toBe("Định lý 1.1");
  });
});

describe("xếp hạng", () => {
  it("tên bài > tên chương > đoạn nhiều lần khớp > đoạn khác; hòa thì theo thứ tự đọc; mỗi bài tối đa 3 đoạn", () => {
    // Điểm tính tay (nền + 30 nếu liền kề + 5 mỗi lần khớp, tối đa 5 lần): tên bài 100+30+10=140; tên chương 80+30+10=120;
    // "Đạo hàm của tổng ... các đạo hàm" 20+30+20=70; "Đạo hàm của hàm số..." (đạo ×1, hàm ×2) 20+30+15=65 và
    // "Điểm cực trị ..." (đạo ×1, hàm ×2) cũng 65, hòa thì bài một trước; "Đảo hàm ..." 20+30+10=60;
    // "Tính đạo hàm ..." cũng 60 nhưng là đoạn thứ tư của bài một nên bị loại (mỗi bài chỉ giữ 3 đoạn).
    const rows = search("dao ham");
    expect(rows.map((r) => `${r.kind}|${r.snippet.text}`)).toEqual([
      "title|Khái niệm đạo hàm",
      "chapter|Đạo hàm cơ bản",
      "text|Đạo hàm của tổng bằng tổng các đạo hàm.",
      "text|Đạo hàm của hàm số tại một điểm là giới hạn của tỉ số sai phân.",
      "text|Điểm cực trị của hàm số nằm ở nơi đạo hàm triệt tiêu.",
      "text|Đảo hàm không phải là thuật ngữ đúng.",
    ]);
    expect(rows.some((r) => r.snippet.text === "Tính đạo hàm của x bình phương.")).toBe(false);
  });

  it("giới hạn số kết quả: mặc định chặn ở 50", () => {
    expect(rankRows(search("dao ham").map((row) => ({ row, score: 1, order: [0, 0] as [number, number] })), 2)).toHaveLength(2);
    expect(rankRows(Array.from({ length: 80 }, (_, i) => ({ row: search("dao ham")[0]!, score: 1, order: [i, 0] as [number, number] })), 999)).toHaveLength(50);
  });
});

describe("đoạn trích", () => {
  it("ngắn thì giữ nguyên, các khoảng tô sáng đúng chữ khớp", () => {
    const rows = search("dao ham");
    const row = rows.find((r) => r.snippet.text.startsWith("Đảo hàm"))!;
    expect(row.snippet.truncatedStart || row.snippet.truncatedEnd).toBe(false);
    expect(row.snippet.ranges.map(([s, e]) => row.snippet.text.slice(s, e))).toEqual(["Đảo", "hàm"]);
  });

  it("dài thì cắt tối đa 200 ký tự quanh chỗ khớp, ở ranh giới từ", () => {
    const long = `${"lorem ".repeat(30)}đạo hàm${" ipsum".repeat(30)}`;
    const snippet = makeSnippet(long, [[180, 183], [184, 187]]);
    expect(snippet.text.length).toBeLessThanOrEqual(200);
    expect(snippet.truncatedStart).toBe(true);
    expect(snippet.truncatedEnd).toBe(true);
    expect(snippet.ranges.map(([s, e]) => snippet.text.slice(s, e))).toEqual(["đạo", "hàm"]);
    expect(snippet.text.startsWith(" ")).toBe(false);
    expect(/^\S/.test(snippet.text)).toBe(true);
  });
});

// ---------- Trên sách mẫu thật ----------

describe("sách mẫu calculus-intro", () => {
  it("tìm đúng đoạn từ câu viết tay trong file .mdx", () => {
    const c = compileBook("examples/books/calculus-intro");
    const built = buildSearchIndex(c.book, c.lessons);
    const pages = new Map(c.lessons.map((l) => [l.id, { id: l.id, title: l.title, chapterNumber: l.chapterNumber, chapterTitle: l.chapterTitle } as PageMeta]));
    const order = new Map(c.lessons.map((l, i) => [l.id, i]));
    const rows = (raw: string) => rankRows(rowsFromHits(searchHits(built.lessons, parse(raw)), pages, order), 50);
    // "Đó là câu hỏi trung tâm của giới hạn." (Lead của bài limit-idea)
    const lead = rows("cau hoi trung tam");
    expect(lead[0]).toMatchObject({ lessonId: "limit-idea", kind: "text", target: { kind: "lesson" } });
    // Bài tập có tên "Khử dạng không xác định" và id exr-limit
    expect(rows("khu dang khong xac dinh")[0]).toMatchObject({ lessonId: "limit-idea", kind: "block-title", target: { kind: "block", id: "exr-limit" } });
    // Cạm bẫy ở bài có quyền khác: "liên tục nhưng không khả vi"
    expect(rows("lien tuc nhung khong kha vi")[0]).toMatchObject({ lessonId: "difference-quotient", target: { kind: "block", id: "pitfall-absolute-value" } });
    // Từ không có trong sách
    expect(rows("zzzqxj")).toEqual([]);
  });
});

// ---------- Đăng: chỉ mục nằm trong bản đăng ----------

describe("publish ghi chỉ mục", () => {
  let work = "";
  beforeEach(() => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-search-"));
  });
  afterEach(() => rmSync(work, { recursive: true, force: true }));

  it("search-index.json nằm trong bản đăng và trong manifest.files, đúng số đoạn, không có lời giải", async () => {
    const result = await publishBook(work, { book, lessons: [lessonOne, lessonTwo], assets: [], preview: ["bai-mot"] });
    const file = path.join(work, "thu-tim-kiem", "versions", "r1", SEARCH_INDEX_FILE);
    expect(existsSync(file)).toBe(true);
    const onDisk = JSON.parse(readFileSync(file, "utf8")) as SearchIndex;
    expect(onDisk).toEqual(index());
    expect(result.searchPassages).toBe(countPassages(index()));
    expect(readFileSync(file, "utf8")).not.toContain("LOI-GIAI-BI-MAT");
    expect(result.manifest.files.map((f) => f.path)).toContain(SEARCH_INDEX_FILE);
    expect(readFileSync(file, "utf8").split("\n").length).toBe(2); // viết gọn: một dòng và dấu xuống dòng cuối
  });

  it("lệnh publish in số đoạn đã lập chỉ mục", async () => {
    const script = path.resolve("src/lib/book/compiler/cli/cli.ts");
    const out = await run(process.execPath, ["--import", import.meta.resolve("tsx/esm"), script, "publish", "examples/books/calculus-intro", path.join(work, "cli-store")], { encoding: "utf8" });
    expect(out.stdout).toMatch(/Chỉ mục tìm kiếm: \d+ đoạn\./);
  });
});

// ---------- Cổng đọc: quyền ----------

type User = "guest" | "buyer";

describe("gate.search", () => {
  let work = "";
  const canRead: CanRead<User> = ({ user }) => user === "buyer";
  beforeEach(async () => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-search-gate-"));
    await publishBook(work, { book, lessons: [lessonOne, lessonTwo], assets: [], preview: ["bai-mot"] });
  });
  afterEach(() => rmSync(work, { recursive: true, force: true }));

  const rowsOf = async (gate = createReaderGate<User>({ store: work, canRead }), raw: string, user: User) => {
    const result = await gate.search("thu-tim-kiem", raw, user);
    if (result.status !== "ok") throw new Error(`trạng thái ${result.status}`);
    return result.results;
  };

  it("người đã mua: thấy cả nội dung bài khóa, đúng thứ tự đã tính tay", async () => {
    const rows = await rowsOf(undefined, "dao ham", "buyer");
    expect(rows.map((r) => `${r.kind}|${r.lessonId}`)).toEqual([
      "title|bai-mot",
      "chapter|bai-mot",
      "text|bai-mot",
      "text|bai-mot",
      "text|bai-hai",
      "text|bai-mot",
    ]);
  });

  it("khách: không có đoạn nội dung nào của bài khóa; chỉ tên bài và tên chương", async () => {
    const rows = await rowsOf(undefined, "dao ham", "guest");
    expect(rows.filter((r) => r.lessonId === "bai-hai")).toEqual([]);
    expect(rows.map((r) => `${r.kind}|${r.lessonId}`)).toEqual(["title|bai-mot", "chapter|bai-mot", "text|bai-mot", "text|bai-mot", "text|bai-mot"]);
    // Tên bài khóa vẫn tìm được (công khai ở mục lục)
    const byTitle = await rowsOf(undefined, "bai khoa ve cuc tri", "guest");
    expect(byTitle.map((r) => `${r.kind}|${r.lessonId}`)).toEqual(["title|bai-hai"]);
  });

  it("khách: từ chỉ có trong bài khóa cho danh sách rỗng, giống hệt từ vô nghĩa", async () => {
    const secret = await rowsOf(undefined, "BI-MAT-TRA-PHI-GAMMA", "guest");
    const nonsense = await rowsOf(undefined, "QQQ-ZZZ-XXX-WWW", "guest");
    expect(secret).toEqual([]);
    expect(nonsense).toEqual([]);
    // Người đã mua thì thấy.
    expect((await rowsOf(undefined, "BI-MAT-TRA-PHI-GAMMA", "buyer")).length).toBe(1);
  });

  it("kết quả của khách bằng đúng kết quả tìm trên chỉ mục chỉ có bài đọc thử (nội dung bài khóa không ảnh hưởng)", async () => {
    const freeOnly = index().lessons.filter((l) => l.id === "bai-mot");
    for (const raw of ["dao ham", "đạo hàm", "ham so", "cuc tri", "gia toc", "tong", "diem", "van toc", "ý tưởng", "bi mat"]) {
      expect(await rowsOf(undefined, raw, "guest"), raw).toEqual(search(raw, freeOnly));
    }
  });

  it("canRead lỗi: bỏ hết kết quả nội dung của bài đó, không báo lỗi ra ngoài, tên bài vẫn có", async () => {
    const errors: unknown[] = [];
    const broken = createReaderGate<User>({
      store: work,
      canRead: () => {
        throw new Error("hỏng");
      },
      onError: (e) => errors.push(e),
    });
    const rows = await rowsOf(broken, "cuc tri", "buyer");
    expect(rows.map((r) => `${r.kind}|${r.lessonId}`)).toEqual(["title|bai-hai"]);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("chỉ hỏi quyền cho bài có kết quả, và bài đọc thử không cần hỏi", async () => {
    const asked: string[] = [];
    const spy = createReaderGate<User>({ store: work, canRead: ({ lessonId }) => (asked.push(lessonId), false) });
    await spy.search("thu-tim-kiem", "van toc tuc thoi", "guest"); // chỉ có ở bài đọc thử
    expect(asked).toEqual([]);
    await spy.search("thu-tim-kiem", "cuc tri", "guest"); // có trong bài khóa
    expect(asked).toEqual(["bai-hai"]);
  });

  it("truy vấn sai trả invalid kèm lý do, sách lạ notfound", async () => {
    const gate = createReaderGate<User>({ store: work, canRead });
    expect(await gate.search("thu-tim-kiem", "", "guest")).toMatchObject({ status: "invalid", reason: "empty" });
    expect(await gate.search("thu-tim-kiem", "a", "guest")).toMatchObject({ status: "invalid", reason: "short" });
    expect(await gate.search("thu-tim-kiem", "x".repeat(101), "guest")).toMatchObject({ status: "invalid", reason: "long" });
    expect(await gate.search("thu-tim-kiem", "a b c d e f g h i", "guest")).toMatchObject({ status: "invalid", reason: "many" });
    expect(await gate.search("khong-co", "dao ham", "guest")).toEqual({ status: "notfound" });
    expect(await gate.search("../x", "dao ham", "guest")).toEqual({ status: "notfound" });
  });

  it("bản đăng cũ không có chỉ mục: noindex", async () => {
    const root = path.join(work, "thu-tim-kiem", "versions", "r1");
    rmSync(path.join(root, SEARCH_INDEX_FILE));
    const manifestFile = path.join(root, "manifest.json");
    const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as { files: { path: string }[] };
    manifest.files = manifest.files.filter((f) => f.path !== SEARCH_INDEX_FILE);
    writeFileSync(manifestFile, JSON.stringify(manifest));
    const gate = createReaderGate<User>({ store: work, canRead });
    expect(await gate.search("thu-tim-kiem", "dao ham", "buyer")).toEqual({ status: "noindex" });
  });

  it("giới hạn số kết quả theo tùy chọn", async () => {
    const gate = createReaderGate<User>({ store: work, canRead });
    const result = await gate.search("thu-tim-kiem", "dao ham", "buyer", { limit: 2 });
    expect(result.status === "ok" && result.results.length).toBe(2);
  });
});

// ---------- Người dò trên sách mẫu thật ----------

describe("người dò: khách không lấy được nội dung bài khóa qua tìm kiếm", () => {
  let work = "";
  const canRead: CanRead<User> = ({ user }) => user === "buyer";
  beforeEach(async () => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-search-probe-"));
    const c = compileBook("examples/books/calculus-intro");
    await publishBook(work, { book: c.book, lessons: c.lessons, assets: c.assets, preview: c.preview });
  });
  afterEach(() => rmSync(work, { recursive: true, force: true }));

  /** Mọi đoạn chữ trong JSON bài (rút độc lập với `buildSearchIndex`, bằng cách duyệt cây). */
  function fragments(value: unknown, out: string[] = []): string[] {
    if (Array.isArray(value)) value.forEach((v) => fragments(v, out));
    else if (value && typeof value === "object") {
      const record = value as Record<string, unknown>;
      if (typeof record["value"] === "string" && (record["value"] as string).length >= 14) out.push(record["value"] as string);
      Object.values(record).forEach((v) => fragments(v, out));
    }
    return out;
  }

  it("với từ khóa lấy từ MỌI đoạn của bài khóa: không đoạn trích nội dung nào của bài khóa; bằng kết quả tìm chỉ trong bài đọc thử", async () => {
    const c = compileBook("examples/books/calculus-intro");
    const gate = createReaderGate<User>({ store: work, canRead });
    const built = buildSearchIndex(c.book, c.lessons);
    const freeIds = new Set(["preface", "limit-idea"]); // theo `preview` của sách mẫu: Lời nói đầu và chương I
    const metas = c.lessons.map((l) => ({ id: l.id, title: l.title, chapterNumber: l.chapterNumber, chapterTitle: l.chapterTitle, ...(l.part ? { part: l.part } : {}) }) as PageMeta);
    const metaById = new Map(metas.map((m) => [m.id, m]));
    const order = new Map(metas.map((m, i) => [m.id, i]));
    const publicTitles = new Set(metas.flatMap((m) => [m.title, m.chapterTitle]));
    const paidFragments = c.lessons.filter((l) => !freeIds.has(l.id)).flatMap((l) => fragments(l.blocks));
    expect(paidFragments.length).toBeGreaterThan(10);

    let probed = 0;
    let leakedAsBuyer = 0;
    for (const fragment of paidFragments) {
      const words = fragment.split(/\s+/).filter((w) => /\p{L}{2,}/u.test(w)).slice(0, 4).join(" ");
      const parsed = parseQuery(words);
      if (!parsed.ok) continue;
      probed++;
      const guest = await gate.search("calculus-intro", words, "guest");
      if (guest.status !== "ok") throw new Error(`trạng thái ${guest.status} với "${words}"`);
      for (const row of guest.results) {
        if (!freeIds.has(row.lessonId)) {
          // Bài khóa: chỉ được là khớp theo tên bài hoặc tên chương, và đoạn trích đúng là cái tên đó.
          expect(["title", "chapter"], words).toContain(row.kind);
          expect(publicTitles.has(row.snippet.text), words).toBe(true);
        }
      }
      // Kết quả của khách bằng kết quả tìm trên chỉ mục chỉ có bài đọc thử.
      const oracle = rankRows(
        [
          ...rowsFromHits(searchHits(built.lessons.filter((l) => freeIds.has(l.id)), parsed.query), metaById, order),
          ...titleRows(metas, parsed.query),
        ],
        20,
      );
      expect(guest.results, words).toEqual(oracle);
      const buyer = await gate.search("calculus-intro", words, "buyer");
      if (buyer.status === "ok" && buyer.results.some((r) => !freeIds.has(r.lessonId) && r.kind !== "title" && r.kind !== "chapter")) leakedAsBuyer++;
    }
    expect(probed).toBeGreaterThan(10);
    // Người dò có tác dụng: người đã mua thấy nội dung bài khóa với đa số các từ khóa đó.
    expect(leakedAsBuyer).toBeGreaterThan(probed / 2);
  });
});

describe("tìm kiếm trên máy chủ Supabase giả", () => {
  it("cùng kết quả như thư mục máy: khách không thấy nội dung bài khóa, người mua thấy", async () => {
    const fake = new FakeSupabase();
    await fake.start();
    try {
      const store = supabaseStore({ url: fake.url, key: LEGACY_KEY, bucket: BUCKET }, { timeoutMs: 5000 });
      await publishBook(store, { book, lessons: [lessonOne, lessonTwo], assets: [], preview: ["bai-mot"] });
      expect(fake.keys().some((k) => k.endsWith(`/${SEARCH_INDEX_FILE}`))).toBe(true);
      const gate = createReaderGate<"guest" | "buyer">({ store, canRead: ({ user }) => user === "buyer" });
      const guest = await gate.search("thu-tim-kiem", "BI-MAT-TRA-PHI-GAMMA", "guest");
      const buyer = await gate.search("thu-tim-kiem", "BI-MAT-TRA-PHI-GAMMA", "buyer");
      expect(guest).toMatchObject({ status: "ok", results: [] });
      expect(buyer.status === "ok" && buyer.results.length).toBe(1);
    } finally {
      await fake.stop();
    }
  });
});