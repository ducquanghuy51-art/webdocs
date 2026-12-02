// Đáp án mong đợi lấy từ plan.md (M3 nhóm 1) và docs/technical/publish-format.md; mã băm được tính lại
// bằng node:crypto từ file thật trên đĩa, số đếm được đếm lại từ file nguồn .mdx.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/compiler/read-book";
import { createBook } from "../src/compiler/scaffold";
import { FORMAT_VERSION, type LessonDocument } from "../src/core/document";
import { formatJson, type PublishedManifest } from "../src/core/published";
import { LessonView } from "../src/reader/lesson-view";
import { listVersions, publishBook, PublishError, readCurrent, rollback, verifyVersion } from "../src/server/index";
import type { PublishInput } from "../src/server/index";

const SAMPLE = "books/calculus-intro";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-publish-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

const store = () => path.join(work, "store");
const bookDir = (id = "calculus-intro") => path.join(store(), id);
const revDir = (rev: string, id = "calculus-intro") => path.join(bookDir(id), "versions", rev);
const text = (...parts: string[]) => readFileSync(path.join(...parts), "utf8");

function sample(): CompiledBook {
  return compileBook(SAMPLE);
}
function inputOf(compiled: CompiledBook, label?: string): PublishInput {
  return {
    book: compiled.book,
    lessons: compiled.lessons,
    assets: compiled.assets,
    preview: compiled.preview,
    ...(label !== undefined ? { label } : {}),
  };
}

/** Mọi file dưới thư mục (đường dẫn `/`) kèm nội dung, để biết có gì bị đổi hay không. */
function snapshot(folder: string, base = folder): Record<string, string> {
  const result: Record<string, string> = {};
  if (!existsSync(folder)) return result;
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    const key = path.relative(base, full).replaceAll("\\", "/");
    if (entry.isDirectory()) Object.assign(result, { [`${key}/`]: "" }, snapshot(full, base));
    else result[key] = readFileSync(full).toString("base64");
  }
  return result;
}

const sha = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");
const manifestOf = (rev: string, id?: string) => JSON.parse(text(revDir(rev, id), "manifest.json")) as PublishedManifest;

describe("đăng một cuốn", () => {
  it("bố trí thư mục, con trỏ và các file giống hệt kết quả build", () => {
    const compiled = sample();
    const result = publishBook(store(), inputOf(compiled));
    expect(result.revision).toBe("r1");

    expect(readdirSync(bookDir()).sort()).toEqual(["current.json", "versions"]);
    expect(JSON.parse(text(bookDir(), "current.json"))).toEqual({ publishFormat: 1, revision: "r1" });
    expect(text(bookDir(), "current.json")).toBe('{\n  "publishFormat": 1,\n  "revision": "r1"\n}\n');
    expect(readdirSync(path.join(bookDir(), "versions"))).toEqual(["r1"]);

    expect(text(revDir("r1"), "book.json")).toBe(formatJson(compiled.book));
    for (const lesson of compiled.lessons) {
      expect(text(revDir("r1"), "lessons", `${lesson.id}.json`)).toBe(formatJson(lesson));
    }
    expect(readdirSync(path.join(revDir("r1"), "lessons")).length).toBe(compiled.lessons.length);
    expect(compiled.assets.length).toBeGreaterThan(0);
    for (const asset of compiled.assets) {
      expect(readFileSync(path.join(revDir("r1"), asset.path)).equals(asset.bytes)).toBe(true);
    }
  });

  it("manifest.files liệt kê đúng mọi file khác, kích thước và sha256 tính lại từ đĩa", () => {
    publishBook(store(), inputOf(sample()));
    const manifest = manifestOf("r1");
    const onDisk = Object.keys(snapshot(revDir("r1")))
      .filter((key) => !key.endsWith("/") && key !== "manifest.json")
      .sort();
    expect(manifest.files.map((file) => file.path)).toEqual(onDisk);
    for (const file of manifest.files) {
      const full = path.join(revDir("r1"), ...file.path.split("/"));
      expect(file.bytes).toBe(statSync(full).size);
      expect(file.sha256).toBe(sha(full));
    }
  });

  it("manifest ghi nhãn, giờ, định dạng và danh mục; không có môn, lớp, đối tượng", () => {
    const compiled = sample();
    const now = new Date("2026-12-02T08:00:00.000Z");
    publishBook(store(), inputOf(compiled, "1.1.0"), { now: () => now });
    const manifest = manifestOf("r1");
    expect(manifest).toMatchObject({
      publishFormat: 1,
      formatVersion: FORMAT_VERSION,
      bookId: "calculus-intro",
      revision: "r1",
      label: "1.1.0",
      publishedAt: "2026-12-02T08:00:00.000Z",
      title: compiled.book.title,
      authors: compiled.book.authors,
      description: compiled.book.description,
      cover: compiled.book.cover,
    });
    expect(manifest.chapters.map((c) => [c.id, c.number])).toEqual([
      ["limits-chapter", 1],
      ["point-derivative-chapter", 2],
    ]);
    expect(manifest.front?.map((p) => p.id)).toEqual(["preface", "notation"]);
    expect(manifest.back?.map((p) => p.id)).toEqual(["theorem-list", "reference-list"]);
    for (const key of ["subject", "grade", "audience", "prerequisites"]) expect(manifest).not.toHaveProperty(key);
  });

  it("không có nhãn thì manifest không có khóa label", () => {
    publishBook(store(), inputOf(sample()));
    expect(manifestOf("r1")).not.toHaveProperty("label");
  });

  it("số liệu khớp số thẻ đếm lại từ file nguồn .mdx", () => {
    const sources = [
      "chapter-01/01-limit-idea/lesson.mdx",
      "chapter-02/01-difference-quotient/lesson.mdx",
      "front-matter/preface/page.mdx",
      "front-matter/notation/page.mdx",
      "back-matter/references/page.mdx",
    ].map((file) => text(SAMPLE, file));
    const count = (tag: string) => sources.reduce((sum, s) => sum + (s.match(new RegExp(`<${tag}[\\s>]`, "g"))?.length ?? 0), 0);
    publishBook(store(), inputOf(sample()));
    expect(manifestOf("r1").stats).toEqual({
      chapterCount: 2,
      lessonCount: 2,
      extraPageCount: 4,
      exerciseCount: count("Exercise"),
      figureCount: count("Figure"),
    });
    expect(count("Exercise")).toBeGreaterThan(0);
  });
});

describe("quyền đọc (access)", () => {
  const accessOf = (manifest: PublishedManifest) => {
    const pages = [...(manifest.front ?? []), ...manifest.chapters.flatMap((c) => c.lessons), ...(manifest.back ?? [])];
    return Object.fromEntries(pages.map((p) => [p.id, p.access]));
  };

  it("id chương và id trang trong preview thành free, còn lại paid", () => {
    const compiled = sample();
    expect(compiled.preview).toEqual(["limits-chapter", "preface"]);
    publishBook(store(), inputOf(compiled));
    expect(accessOf(manifestOf("r1"))).toEqual({
      preface: "free",
      notation: "paid",
      "limit-idea": "free",
      "difference-quotient": "paid",
      "theorem-list": "paid",
      "reference-list": "paid",
    });
  });

  it("không có preview thì mọi trang đều paid", () => {
    publishBook(store(), { ...inputOf(sample()), preview: [] });
    expect(Object.values(accessOf(manifestOf("r1"))).every((a) => a === "paid")).toBe(true);
  });

  it("preview chỉ ghi id một bài thì chỉ bài đó free, bài cùng chương vẫn paid", () => {
    publishBook(store(), { ...inputOf(sample()), preview: ["difference-quotient"] });
    expect(accessOf(manifestOf("r1"))).toMatchObject({ "difference-quotient": "free", "limit-idea": "paid", preface: "paid" });
  });
});

describe("nhiều lần đăng", () => {
  it("lần hai thành r2, r1 không đổi một byte, con trỏ chuyển sang r2", () => {
    const first = sample();
    publishBook(store(), inputOf(first));
    const before = snapshot(revDir("r1"));
    const edited = sample();
    edited.book = { ...edited.book, title: `${edited.book.title} (sửa)` };
    const result = publishBook(store(), inputOf(edited, "sửa lỗi"));
    expect(result.revision).toBe("r2");
    expect(snapshot(revDir("r1"))).toEqual(before);
    expect(readCurrent(bookDir()).revision).toBe("r2");
    expect(manifestOf("r2").title).toBe(`${first.book.title} (sửa)`);
    expect(manifestOf("r1").title).toBe(first.book.title);
  });

  it("hai cuốn dùng chung một nơi lưu", () => {
    const compiled = sample();
    publishBook(store(), inputOf(compiled));
    const other = { ...compiled, book: { ...compiled.book, id: "other-book" } };
    publishBook(store(), inputOf(other));
    expect(readdirSync(store()).sort()).toEqual(["calculus-intro", "other-book"]);
    expect(readCurrent(bookDir("other-book")).revision).toBe("r1");
  });

  it("nhãn sai bị từ chối và không ghi gì", () => {
    for (const label of ["", " x", "x ", "a\nb", "x".repeat(61)]) {
      expect(() => publishBook(store(), inputOf(sample(), label))).toThrow(PublishError);
    }
    expect(existsSync(store())).toBe(false);
  });
});

describe("sự cố giữa chừng", () => {
  for (const step of ["files", "manifest", "rename"] as const) {
    it(`lỗi ở bước ${step} khi đăng lần đầu: không còn gì`, () => {
      expect(() =>
        publishBook(store(), inputOf(sample()), {
          beforeStep: (s) => {
            if (s === step) throw new Error("mất điện");
          },
        }),
      ).toThrow("mất điện");
      expect(snapshot(store())).toEqual({});
    });

    it(`lỗi ở bước ${step} khi đăng lần hai: không có r2, không file tạm, con trỏ giữ r1`, () => {
      publishBook(store(), inputOf(sample()));
      const before = snapshot(bookDir());
      expect(() =>
        publishBook(store(), inputOf(sample()), {
          beforeStep: (s) => {
            if (s === step) throw new Error("mất điện");
          },
        }),
      ).toThrow("mất điện");
      expect(snapshot(bookDir())).toEqual(before);
    });
  }

  it("lỗi đúng lúc ghi con trỏ: con trỏ vẫn là bản cũ nguyên vẹn", () => {
    publishBook(store(), inputOf(sample()));
    expect(() =>
      publishBook(store(), inputOf(sample()), {
        beforeStep: (s) => {
          if (s === "pointer") throw new Error("mất điện");
        },
      }),
    ).toThrow("mất điện");
    expect(readCurrent(bookDir()).revision).toBe("r1");
    expect(readdirSync(bookDir()).sort()).toEqual(["current.json", "versions"]);
    expect(readdirSync(path.join(bookDir(), "versions")).every((name) => !name.startsWith(".tmp-"))).toBe(true);
  });
});

describe("thư mục không phải của lệnh đăng", () => {
  it("thư mục lạ trùng id: dừng, không ghi gì", () => {
    mkdirSync(bookDir(), { recursive: true });
    writeFileSync(path.join(bookDir(), "ghi-chu.txt"), "của người khác");
    const before = snapshot(store());
    expect(() => publishBook(store(), inputOf(sample()))).toThrow(PublishError);
    expect(snapshot(store())).toEqual(before);
  });

  it("thư mục rỗng trùng id cũng dừng", () => {
    mkdirSync(bookDir(), { recursive: true });
    expect(() => publishBook(store(), inputOf(sample()))).toThrow(PublishError);
    expect(readdirSync(bookDir())).toEqual([]);
  });

  it("mã sách có dấu gạch chéo hoặc .. bị từ chối", () => {
    const compiled = sample();
    for (const id of ["../x", "a/b", ".", ""]) {
      expect(() => publishBook(store(), inputOf({ ...compiled, book: { ...compiled.book, id } }))).toThrow(PublishError);
    }
  });

  it("đường dẫn ảnh hoặc id bài sai dạng bị từ chối", () => {
    const compiled = sample();
    expect(() =>
      publishBook(store(), { ...inputOf(compiled), assets: [{ path: "../ngoai.png", bytes: new Uint8Array(1) }] }),
    ).toThrow(PublishError);
    const bad: LessonDocument = { ...compiled.lessons[0]!, id: "../x" };
    expect(() => publishBook(store(), { ...inputOf(compiled), lessons: [bad] })).toThrow(PublishError);
    expect(existsSync(store())).toBe(false);
  });
});

describe("versions và rollback", () => {
  beforeEach(() => {
    publishBook(store(), inputOf(sample(), "một"));
    publishBook(store(), inputOf(sample(), "hai"));
  });

  it("liệt kê các bản, đánh dấu hiện hành, báo toàn vẹn", () => {
    const list = listVersions(bookDir());
    expect(list.current).toBe("r2");
    expect(list.versions.map((v) => [v.revision, v.current, v.label, v.lessonCount, v.problems])).toEqual([
      ["r1", false, "một", 2, []],
      ["r2", true, "hai", 2, []],
    ]);
  });

  it("file bị xóa hoặc bị sửa thì bản đó hỏng và nói rõ file nào", () => {
    rmSync(path.join(revDir("r1"), "lessons", "limit-idea.json"));
    writeFileSync(path.join(revDir("r2"), "book.json"), "{}\n");
    expect(verifyVersion(bookDir(), "r1")).toEqual(["thiếu file lessons/limit-idea.json"]);
    expect(verifyVersion(bookDir(), "r2")).toEqual(["file book.json đã bị đổi"]);
    expect(listVersions(bookDir()).versions.map((v) => v.problems.length)).toEqual([1, 1]);
  });

  it("quay lại r1 chỉ đổi con trỏ; sau đó đăng tiếp ra r3", () => {
    const before = snapshot(path.join(bookDir(), "versions"));
    expect(rollback(bookDir(), "r1")).toEqual({ from: "r2", to: "r1", unchanged: false });
    expect(readCurrent(bookDir()).revision).toBe("r1");
    expect(snapshot(path.join(bookDir(), "versions"))).toEqual(before);
    expect(publishBook(store(), inputOf(sample())).revision).toBe("r3");
    expect(readCurrent(bookDir()).revision).toBe("r3");
  });

  it("quay lại đúng bản đang hiện hành thì không đổi gì", () => {
    expect(rollback(bookDir(), "r2")).toMatchObject({ unchanged: true });
  });

  it("từ chối mã lạ, sai dạng hoặc chui thư mục", () => {
    for (const revision of ["r9", "r0", "r01", "../x", "r1/..", "R1", ""]) {
      expect(() => rollback(bookDir(), revision), revision).toThrow(PublishError);
    }
    expect(readCurrent(bookDir()).revision).toBe("r2");
  });

  it("từ chối quay về bản hỏng", () => {
    rmSync(path.join(revDir("r1"), "book.json"));
    expect(() => rollback(bookDir(), "r1")).toThrow(/hỏng/);
    expect(readCurrent(bookDir()).revision).toBe("r2");
  });

  it("thư mục không phải sách đã đăng thì báo lỗi", () => {
    expect(() => listVersions(work)).toThrow(PublishError);
  });
});

describe("đọc lại cho kết quả như nhau", () => {
  it("JSON đã đăng bằng JSON build, và trình đọc vẽ ra cùng một trang", () => {
    const compiled = sample();
    publishBook(store(), inputOf(compiled));
    for (const lesson of compiled.lessons) {
      const published = JSON.parse(text(revDir("r1"), "lessons", `${lesson.id}.json`)) as LessonDocument;
      expect(published).toEqual(lesson);
      const render = (doc: LessonDocument) =>
        renderToStaticMarkup(
          createElement(LessonView, { lesson: doc, lessonHref: (id: string) => `/${id}`, assetUrl: ({ file }) => `/a/${file}` }),
        );
      expect(render(published)).toBe(render(lesson));
    }
  });
});

describe("lệnh mdx-books", () => {
  const cli = (...args: string[]) => {
    try {
      const stdout = execFileSync(process.execPath, ["--import", "tsx", "src/compiler/cli.ts", ...args], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      return { code: 0, out: stdout, err: "" };
    } catch (error) {
      const e = error as { status: number; stdout: string; stderr: string };
      return { code: e.status, out: e.stdout, err: e.stderr };
    }
  };

  it("đăng, liệt kê, quay lại bằng lệnh", () => {
    const published = cli("publish", SAMPLE, store(), "1.0.0");
    expect(published.code).toBe(0);
    expect(published.out).toContain("bản r1");
    expect(cli("publish", SAMPLE, store()).out).toContain("bản r2");
    const listed = cli("versions", bookDir());
    expect(listed.code).toBe(0);
    expect(listed.out).toMatch(/r1 .*nhãn 1\.0\.0.*toàn vẹn/);
    expect(listed.out).toMatch(/r2\s+HIỆN HÀNH/);
    expect(cli("rollback", bookDir(), "r1").out).toContain("Đã quay lại r1");
    expect(readCurrent(bookDir()).revision).toBe("r1");
    const refused = cli("rollback", bookDir(), "r7");
    expect(refused.code).toBe(1);
    expect(refused.err).toContain("Không có bản r7");
  });

  it("sách lỗi: báo tệp:dòng:cột và không ghi gì vào nơi lưu", () => {
    const book = path.join(work, "broken-book");
    createBook(book, "Sách lỗi");
    const lesson = path.join(book, "chapter-01", "01-introduction", "lesson.mdx");
    writeFileSync(lesson, `${readFileSync(lesson, "utf8")}\n<KhongCoThe>x</KhongCoThe>\n`);
    const result = cli("publish", book, store());
    expect(result.code).toBe(1);
    expect(result.err).toMatch(/lesson\.mdx:\d+:\d+/);
    expect(existsSync(store())).toBe(false);
  });

  it("đối số dạng cờ hoặc thiếu đối số: in cách dùng, không ghi gì", () => {
    for (const args of [["publish", SAMPLE, store(), "--bogus"], ["publish", SAMPLE, store(), "--allow-remove"], ["check", SAMPLE, store(), "--dry-run"], ["publish", SAMPLE], ["versions"], ["rollback", bookDir()], ["build", "--x"]]) {
      const result = cli(...args);
      expect(result.code, args.join(" ")).toBe(1);
      expect(result.err).toContain("Cách dùng");
    }
    expect(existsSync(store())).toBe(false);
  });
});