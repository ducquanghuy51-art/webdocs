// Đáp án mong đợi lấy từ plan.md (M3 nhóm 2). Mã `id` được đếm lại bằng cách quét file nguồn .mdx;
// mã commit lấy từ chính lệnh git trong kho thử.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import { collectIds, compareIds, type Provenance } from "../src/schema/published";
import { listVersions, planPublish, publishBook, PublishError, readSourceInfo, rollback } from "../src/server/index";
import type { PublishInput } from "../src/server/index";

const SAMPLE = "examples/books/calculus-intro";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-ids-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

const store = () => path.join(work, "store");
const bookDir = () => path.join(store(), "calculus-intro");
const provenance = (rev: string) =>
  JSON.parse(readFileSync(path.join(bookDir(), "versions", rev, "provenance.json"), "utf8")) as Provenance;

function inputOf(compiled: CompiledBook, extra: Partial<PublishInput> = {}): PublishInput {
  return { book: compiled.book, lessons: compiled.lessons, assets: compiled.assets, preview: compiled.preview, ...extra };
}

/** Sách mẫu với mã bài `limit-idea` đổi thành `limit-idea-2` (cả trong danh mục lẫn các khối của bài đó). */
function renamed(): CompiledBook {
  const compiled = compileBook(SAMPLE);
  const book = structuredClone(compiled.book);
  for (const chapter of book.chapters) for (const l of chapter.lessons) if (l.id === "limit-idea") l.id = "limit-idea-2";
  const lessons = structuredClone(compiled.lessons).map((l) => (l.id === "limit-idea" ? { ...l, id: "limit-idea-2" } : l));
  return { ...compiled, book, lessons };
}

describe("so sánh mã (hàm thuần)", () => {
  it("mất, thêm, chặn, cho phép, dùng lại", () => {
    const r = compareIds(["a", "b", "c"], ["a", "d"], ["old"], ["b", "zzz"]);
    expect(r.lost).toEqual(["b", "c"]);
    expect(r.added).toEqual(["d"]);
    expect(r.blocked).toEqual(["c"]);
    expect(r.unknownAllowed).toEqual(["zzz"]);
    expect(r.retired).toEqual(["b", "old"]);
    expect(compareIds(["a"], ["a", "old"], ["old"], []).reused).toEqual(["old"]);
  });

  it("collectIds khớp các id viết trong file nguồn", async () => {
    const compiled = compileBook(SAMPLE);
    const ids = collectIds(compiled.book, compiled.lessons);
    const source = readFileSync(path.join(SAMPLE, "chapter-01/01-limit-idea/lesson.mdx"), "utf8");
    const written = [...source.matchAll(/<[A-Z][A-Za-z]*\s[^>]*?\bid="([^"]+)"/g)].map((m) => m[1]!);
    expect(written.length).toBeGreaterThan(3);
    for (const id of written) expect(ids).toContain(`block:limit-idea#${id}`);
    expect(ids).toContain("chapter:limits-chapter");
    expect(ids).toContain("page:preface");
    expect(ids).toEqual([...ids].sort());
  });
});

describe("chặn mất mã khi đăng", () => {
  beforeEach(async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
  });

  it("đổi mã bài: bị chặn, liệt kê mã mất và mã mới, không có bản mới", async () => {
    const before = readdirSync(path.join(bookDir(), "versions"));
    const plan = await planPublish(store(), inputOf(renamed()));
    expect(plan.problems.some((p) => p.includes("page:limit-idea") && p.includes("--allow-remove page:limit-idea"))).toBe(true);
    expect(plan.comparison!.added).toContain("page:limit-idea-2");
    await expect(publishBook(store(), inputOf(renamed()))).rejects.toThrow(PublishError);
    expect(readdirSync(path.join(bookDir(), "versions"))).toEqual(before);
  });

  it("cho phép đúng từng mã: đăng được, mã vào retired và bản sau kế thừa", async () => {
    const lost = (await planPublish(store(), inputOf(renamed()))).comparison!.lost;
    expect(lost.length).toBeGreaterThan(1);
    const result = await publishBook(store(), inputOf(renamed(), { allowRemove: lost }));
    expect(result.revision).toBe("r2");
    expect(provenance("r2").retired).toEqual([...lost].sort());
    // Bản r3 (cùng nội dung) vẫn mang danh sách đã bỏ.
    await publishBook(store(), inputOf(renamed()));
    expect(provenance("r3").retired).toEqual([...lost].sort());
  });

  it("cho phép thiếu một mã thì vẫn bị chặn mã còn lại", async () => {
    const lost = (await planPublish(store(), inputOf(renamed()))).comparison!.lost;
    await expect(publishBook(store(), inputOf(renamed(), { allowRemove: lost.slice(1) }))).rejects.toThrow(PublishError);
  });

  it("cờ với mã không bị mất: báo lỗi", async () => {
    await expect(publishBook(store(), inputOf(compileBook(SAMPLE), { allowRemove: ["page:preface"] }))).rejects.toThrow(/không bị mất/);
  });

  it("dùng lại mã đã bỏ: bị chặn dù có cờ", async () => {
    const lost = (await planPublish(store(), inputOf(renamed()))).comparison!.lost;
    await publishBook(store(), inputOf(renamed(), { allowRemove: lost }));
    await expect(publishBook(store(), inputOf(compileBook(SAMPLE), { allowRemove: ["page:limit-idea-2"] }))).rejects.toThrow(
      /đã bỏ.*không dùng lại/,
    );
    expect(existsSync(path.join(bookDir(), "versions", "r3"))).toBe(false);
  });

  it("bản hiện hành hỏng: dừng, không so", async () => {
    rmSync(path.join(bookDir(), "versions", "r1", "book.json"));
    await expect(planPublish(store(), inputOf(compileBook(SAMPLE)))).rejects.toThrow(/hỏng/);
  });

  it("bản của nhóm 1 (không có provenance.json) vẫn so được", async () => {
    // Giả lập: bỏ provenance khỏi bản r1 và cập nhật manifest như bản cũ chưa từng có nó.
    const root = path.join(bookDir(), "versions", "r1");
    rmSync(path.join(root, "provenance.json"));
    const manifestFile = path.join(root, "manifest.json");
    const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as { files: { path: string }[] };
    manifest.files = manifest.files.filter((f) => f.path !== "provenance.json");
    writeFileSync(manifestFile, JSON.stringify(manifest));
    expect((await planPublish(store(), inputOf(compileBook(SAMPLE)))).problems).toEqual([]);
    expect((await planPublish(store(), inputOf(renamed()))).problems.length).toBeGreaterThan(0);
  });
});

describe("chạy thử và danh sách thay đổi", () => {
  it("không đổi gì: không thêm, sửa, bỏ", async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
    const plan = await planPublish(store(), inputOf(compileBook(SAMPLE)));
    expect(plan).toMatchObject({ revision: "r2", baseline: "r1", addedPages: [], changedPages: [], removedPages: [], bookChanged: false });
  });

  it("sửa chữ một bài thì đúng một trang 'sửa'; plan không ghi gì", async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
    const snapshot = JSON.stringify(readdirSync(path.join(bookDir(), "versions")));
    const edited = compileBook(SAMPLE);
    edited.lessons = edited.lessons.map((l) => (l.id === "preface" ? { ...l, title: `${l.title}!` } : l));
    const plan = await planPublish(store(), inputOf(edited));
    expect(plan.changedPages).toEqual(["preface"]);
    expect(JSON.stringify(readdirSync(path.join(bookDir(), "versions")))).toBe(snapshot);
  });

  it("lần đầu không có bản để so", async () => {
    expect((await planPublish(store(), inputOf(compileBook(SAMPLE))))).toMatchObject({ baseline: null, comparison: null, problems: [] });
    expect(existsSync(store())).toBe(false);
  });
});

describe("nguồn gốc", () => {
  it("provenance.json nằm trong manifest.files, ghi mã, thư viện và nguồn", async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE), { source: { git: true, commit: "a".repeat(40), dirty: true }, library: { name: "mdx-books", version: "9.9.9" } }));
    const p = provenance("r1");
    expect(p).toMatchObject({ publishFormat: 1, retired: [], source: { git: true, commit: "a".repeat(40), dirty: true }, library: { version: "9.9.9" } });
    const compiled = compileBook(SAMPLE);
    expect(p.ids).toEqual(collectIds(compiled.book, compiled.lessons));
    const manifest = JSON.parse(readFileSync(path.join(bookDir(), "versions", "r1", "manifest.json"), "utf8")) as { files: { path: string }[] };
    expect(manifest.files.map((f) => f.path)).toContain("provenance.json");
  });

  it("readSourceInfo: ngoài git, trong git sạch, rồi chưa commit", () => {
    const book = path.join(work, "src-book");
    cpSync(SAMPLE, book, { recursive: true });
    expect(readSourceInfo(book)).toEqual({ git: false });
    const git = (...args: string[]) =>
      execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], { cwd: work, encoding: "utf8" }).trim();
    git("init", "-q");
    git("add", "-A");
    git("commit", "-q", "-m", "x");
    const head = git("rev-parse", "HEAD");
    expect(readSourceInfo(book)).toEqual({ git: true, commit: head, dirty: false });
    writeFileSync(path.join(book, "front-matter", "preface", "page.mdx"), `${readFileSync(path.join(book, "front-matter", "preface", "page.mdx"), "utf8")}\nthêm\n`);
    expect(readSourceInfo(book)).toEqual({ git: true, commit: head, dirty: true });
  });

  it("versions cho biết nguồn từng bản; bản không có provenance là 'không rõ nguồn'", async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE), { source: { git: true, commit: "b".repeat(40), dirty: false } }));
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
    const list = (await listVersions(store(), "calculus-intro")).versions;
    expect(list[0]!.source).toEqual({ git: true, commit: "b".repeat(40), dirty: false });
    expect(list[1]!.source).toEqual({ git: false });
  });

  it("rollback rồi đăng tiếp vẫn so với bản hiện hành (r1) và đánh số r3", async () => {
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
    await publishBook(store(), inputOf(compileBook(SAMPLE)));
    await rollback(store(), "calculus-intro", "r1");
    expect((await planPublish(store(), inputOf(compileBook(SAMPLE))))).toMatchObject({ revision: "r3", baseline: "r1" });
  });
});

describe("lệnh qua CLI", () => {
  const cli = (...args: string[]) => {
    try {
      const out = execFileSync(process.execPath, ["--import", "tsx", "src/lib/book/compiler/cli/cli.ts", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      return { code: 0, out, err: "" };
    } catch (error) {
      const e = error as { status: number; stdout: string; stderr: string };
      return { code: e.status, out: e.stdout, err: e.stderr };
    }
  };
  const copy = () => {
    const book = path.join(work, "copy");
    cpSync(SAMPLE, book, { recursive: true });
    return book;
  };
  const renameLesson = (book: string) => {
    // Đổi mã bài ở mọi nơi nó được viết (id của bài và các dẫn chiếu), như người soạn đổi tên thật.
    const walk = (folder: string): string[] =>
      readdirSync(folder, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(path.join(folder, e.name)) : e.name.endsWith(".mdx") ? [path.join(folder, e.name)] : [],
      );
    for (const file of walk(book)) {
      writeFileSync(file, readFileSync(file, "utf8").replace(/(?<![\w-])limit-idea(?![\w-])/g, "limit-idea-2"));
    }
  };

  it("check và đăng: chặn khi đổi mã, cho qua khi có cờ, không dùng lại mã đã bỏ", () => {
    const book = copy();
    expect(cli("check", book, store()).out).toContain("lần đăng đầu");
    expect(cli("publish", book, store(), "1.0.0").code).toBe(0);
    expect(cli("check", book, store()).out).toContain("không mất mã nào");
    renameLesson(book);
    const blocked = cli("check", book, store());
    expect(blocked.code).toBe(1);
    expect(blocked.err).toContain("page:limit-idea");
    expect(blocked.err).toContain("page:limit-idea-2");
    expect(cli("publish", book, store()).code).toBe(1);
    expect(readdirSync(path.join(bookDir(), "versions"))).toEqual(["r1"]);
    const lost = (blocked.err.match(/--allow-remove (\S+)/g) ?? []).flatMap((m) => ["--allow-remove", m.split(" ")[1]!]);
    const ok = cli("publish", book, store(), ...lost);
    expect(ok.code, ok.err).toBe(0);
    expect(provenance("r2").retired).toContain("page:limit-idea");
    expect(cli("versions", bookDir()).out).toMatch(/r2 .*HIỆN HÀNH.*không có git/);
  });

  it("--dry-run in kế hoạch và không ghi gì", () => {
    const book = copy();
    cli("publish", book, store());
    const before = JSON.stringify(readdirSync(path.join(bookDir(), "versions")));
    const file = path.join(book, "front-matter", "preface", "page.mdx");
    writeFileSync(file, `${readFileSync(file, "utf8")}\nMột câu mới.\n`);
    const result = cli("publish", book, store(), "--dry-run");
    expect(result.code).toBe(0);
    expect(result.out).toContain("bản r2");
    expect(result.out).toMatch(/trang sửa:\s+1 \(preface\)/);
    expect(JSON.stringify(readdirSync(path.join(bookDir(), "versions")))).toBe(before);
  });
});