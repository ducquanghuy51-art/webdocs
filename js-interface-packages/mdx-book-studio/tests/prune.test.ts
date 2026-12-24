// M3 nhóm 5, lệnh prune. Đáp án mong đợi lấy từ plan.md: giữ N bản hoàn chỉnh gần nhất và luôn giữ bản hiện hành;
// dở dang chỉ bị dọn khi cũ hơn bản hoàn chỉnh mới nhất; mặc định chỉ in kế hoạch.
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/lib/book/compiler/parser/read-book";
import {
  executePrune,
  listVersions,
  localStore,
  planPrune,
  planPublish,
  publishBook,
  PublishError,
  readCurrent,
  rollback,
  supabaseStore,
  type PublishInput,
  type PublishStore,
} from "../src/server/index";
import { BUCKET, FakeSupabase, LEGACY_KEY } from "./support/fake-supabase";

const run = promisify(execFile);
const SAMPLE = "examples/books/calculus-intro";
const BOOK = "calculus-intro";

let work = "";
let fake: FakeSupabase | undefined;
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-prune-"));
});
afterEach(async () => {
  await fake?.stop();
  fake = undefined;
  rmSync(work, { recursive: true, force: true });
});

const inputOf = (compiled: CompiledBook = compileBook(SAMPLE), extra: Partial<PublishInput> = {}): PublishInput => ({
  book: compiled.book,
  lessons: compiled.lessons,
  assets: compiled.assets,
  preview: compiled.preview,
  ...extra,
});

interface Backend {
  store: PublishStore;
  /** Tạo một thư mục chỉ có một file (giả lập lần đăng dở dang). */
  plantIncomplete(revision: string): Promise<void>;
  /** Mọi file của một sách, dạng `đường dẫn -> nội dung base64`. */
  files(): Promise<Record<string, string>>;
}

const backends: Record<string, () => Promise<Backend>> = {
  "thư mục máy": async () => {
    const root = path.join(work, "store");
    const walk = (dir: string, base = dir): Record<string, string> =>
      !existsSync(dir)
        ? {}
        : Object.assign(
            {},
            ...readdirSync(dir, { withFileTypes: true }).map((e) =>
              e.isDirectory()
                ? walk(path.join(dir, e.name), base)
                : { [path.relative(base, path.join(dir, e.name)).replaceAll("\\", "/")]: readFileSync(path.join(dir, e.name)).toString("base64") },
            ),
          );
    return {
      store: localStore(root),
      plantIncomplete: async (revision) => {
        const dir = path.join(root, BOOK, "versions", revision);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "book.json"), "{}");
      },
      files: async () => walk(path.join(root, BOOK)),
    };
  },
  "Supabase (máy chủ giả)": async () => {
    fake = new FakeSupabase();
    await fake.start();
    const server = fake;
    return {
      store: supabaseStore({ url: server.url, key: LEGACY_KEY, bucket: BUCKET }, { timeoutMs: 5000 }),
      plantIncomplete: async (revision) => {
        server.objects.set(`${BOOK}/versions/${revision}/book.json`, Buffer.from("{}"));
      },
      files: async () => Object.fromEntries([...server.objects].filter(([k]) => k.startsWith(`${BOOK}/`)).map(([k, v]) => [k.slice(BOOK.length + 1), v.toString("base64")])),
    };
  },
};

const revisionsOf = async (store: PublishStore) => (await listVersions(store, BOOK)).versions.map((v) => v.revision);

describe.each(Object.keys(backends))("prune trên %s", (name) => {
  let b: Backend;
  beforeEach(async () => {
    b = await backends[name]!();
    for (let i = 0; i < 4; i++) await publishBook(b.store, inputOf());
  });

  it("lập kế hoạch: giữ các bản gần nhất, không ghi gì", async () => {
    const before = await b.files();
    const plan = await planPrune(b.store, BOOK, 2);
    expect(plan).toEqual({ current: "r4", keep: ["r3", "r4"], remove: [{ revision: "r1", reason: "old" }, { revision: "r2", reason: "old" }] });
    expect(await b.files()).toEqual(before);
  });

  it("mặc định giữ 10 bản: bốn bản thì không dọn gì", async () => {
    expect((await planPrune(b.store, BOOK)).remove).toEqual([]);
  });

  it("xóa đúng các bản trong kế hoạch, con trỏ không đổi", async () => {
    const before = await b.files();
    const plan = await planPrune(b.store, BOOK, 2);
    expect(await executePrune(b.store, BOOK, plan)).toEqual(["r1", "r2"]);
    const after = await b.files();
    expect(after["current.json"]).toBe(before["current.json"]);
    expect(Object.keys(after).filter((k) => k.startsWith("versions/r1/") || k.startsWith("versions/r2/"))).toEqual([]);
    for (const [file, content] of Object.entries(before)) {
      if (file.startsWith("versions/r3/") || file.startsWith("versions/r4/")) expect(after[file], file).toBe(content);
    }
    expect(await revisionsOf(b.store)).toEqual(["r3", "r4"]);
    expect((await listVersions(b.store, BOOK)).versions.every((v) => v.problems.length === 0)).toBe(true);
  });

  it("bản hiện hành luôn được giữ, kể cả khi cũ hơn cửa sổ giữ", async () => {
    await rollback(b.store, BOOK, "r2");
    const plan = await planPrune(b.store, BOOK, 1);
    expect(plan.keep).toEqual(["r2", "r4"]);
    expect(plan.remove.map((i) => i.revision)).toEqual(["r1", "r3"]);
    await executePrune(b.store, BOOK, plan);
    expect((await readCurrent(b.store, BOOK)).revision).toBe("r2");
    expect(await revisionsOf(b.store)).toEqual(["r2", "r4"]);
  });

  it("dở dang: bị dọn nếu cũ hơn bản hoàn chỉnh mới nhất, giữ nếu số lớn hơn", async () => {
    await b.plantIncomplete("r5");
    // Làm r2 dở dang bằng cách xóa manifest của nó.
    await b.store.deleteVersion(BOOK, "r2");
    await b.plantIncomplete("r2");
    const plan = await planPrune(b.store, BOOK, 10);
    expect(plan.remove).toEqual([{ revision: "r2", reason: "incomplete" }]);
    await executePrune(b.store, BOOK, plan);
    const revs = await revisionsOf(b.store);
    expect(revs).toContain("r5");
    expect(revs).not.toContain("r2");
  });

  it("từ chối khi --keep sai, khi không có bản hiện hành, khi bản hiện hành dở dang", async () => {
    for (const keep of [0, -1, 1.5, Number.NaN]) await expect(planPrune(b.store, BOOK, keep)).rejects.toThrow(/--keep/);
    await expect(planPrune(b.store, "khong-co", 2)).rejects.toThrow(PublishError);
    await expect(planPrune(b.store, "../x", 2)).rejects.toThrow(PublishError);
    await b.store.deleteVersion(BOOK, "r4");
    await expect(planPrune(b.store, BOOK, 2)).rejects.toThrow(/không có thư mục/);
    await b.plantIncomplete("r4");
    await expect(planPrune(b.store, BOOK, 2)).rejects.toThrow(/chưa hoàn chỉnh/);
  });

  it("executePrune không xóa bản hiện hành hay tên sai dạng dù kế hoạch bị sửa", async () => {
    await expect(executePrune(b.store, BOOK, { current: "r4", keep: [], remove: [{ revision: "r4", reason: "old" }] })).rejects.toThrow(PublishError);
    await expect(executePrune(b.store, BOOK, { current: "r4", keep: [], remove: [{ revision: "../x", reason: "old" }] })).rejects.toThrow(PublishError);
    expect(await revisionsOf(b.store)).toEqual(["r1", "r2", "r3", "r4"]);
  });

  it("mã đã bỏ vẫn bị chặn sau khi dọn các bản cũ", async () => {
    const renamed = (): CompiledBook => {
      const c = compileBook(SAMPLE);
      const book = structuredClone(c.book);
      for (const ch of book.chapters) for (const l of ch.lessons) if (l.id === "limit-idea") l.id = "limit-idea-2";
      return { ...c, book, lessons: structuredClone(c.lessons).map((l) => (l.id === "limit-idea" ? { ...l, id: "limit-idea-2" } : l)) };
    };
    const lost = (await planPublish(b.store, inputOf(renamed()))).comparison!.lost;
    await publishBook(b.store, inputOf(renamed(), { allowRemove: lost })); // r5
    await publishBook(b.store, inputOf(renamed())); // r6
    await executePrune(b.store, BOOK, await planPrune(b.store, BOOK, 1));
    expect(await revisionsOf(b.store)).toEqual(["r6"]);
    const back = await planPublish(b.store, inputOf(compileBook(SAMPLE), { allowRemove: ["page:limit-idea-2"] }));
    expect(back.problems.some((p) => p.includes("đã bỏ"))).toBe(true);
  });
});

describe("prune trên Supabase: chỉ đụng thư mục của bản bị xóa", () => {
  it("file của sách khác và của bản khác còn nguyên", async () => {
    const b = await backends["Supabase (máy chủ giả)"]!();
    for (let i = 0; i < 3; i++) await publishBook(b.store, inputOf());
    fake!.objects.set("sach-khac/versions/r1/book.json", Buffer.from("x"));
    fake!.objects.set("sach-khac/current.json", Buffer.from("y"));
    await executePrune(b.store, BOOK, await planPrune(b.store, BOOK, 1));
    expect(fake!.keys("sach-khac/")).toEqual(["sach-khac/current.json", "sach-khac/versions/r1/book.json"]);
    expect(fake!.keys(`${BOOK}/versions/r3/`).length).toBeGreaterThan(5);
    expect(fake!.keys(`${BOOK}/versions/r1/`)).toEqual([]);
  });
});

describe("lệnh mdx-books prune", () => {
  const cli = async (args: string[]) => {
    const script = path.resolve("src/lib/book/compiler/cli/cli.ts");
    try {
      const r = await run(process.execPath, ["--import", import.meta.resolve("tsx/esm"), script, ...args], { encoding: "utf8" });
      return { code: 0, out: r.stdout, err: r.stderr };
    } catch (error) {
      const e = error as { code: number; stdout: string; stderr: string };
      return { code: e.code, out: e.stdout, err: e.stderr };
    }
  };

  it("mặc định chỉ in; --yes mới xóa; tùy chọn sai bị từ chối", async () => {
    const root = path.join(work, "store");
    for (let i = 0; i < 4; i++) await publishBook(root, inputOf());
    const place = path.join(root, BOOK);
    const dry = await cli(["prune", place, "--keep", "2"]);
    expect(dry.code, dry.err).toBe(0);
    expect(dry.out).toMatch(/Giữ: r3, r4/);
    expect(dry.out).toMatch(/r1 .*cũ hơn/);
    expect(dry.out).toContain("chưa xóa gì");
    expect(readdirSync(path.join(root, BOOK, "versions"))).toEqual(["r1", "r2", "r3", "r4"]);
    const real = await cli(["prune", place, "--keep", "2", "--yes"]);
    expect(real.out).toContain("Đã xóa 2 bản: r1, r2");
    expect(readdirSync(path.join(root, BOOK, "versions"))).toEqual(["r3", "r4"]);
    expect((await cli(["prune", place])).out).toContain("Không có gì để dọn");
    for (const args of [["--keep", "0"], ["--keep"], ["--keep", "x"], ["--foo"]]) {
      const bad = await cli(["prune", place, ...args]);
      expect(bad.code, args.join(" ")).toBe(1);
    }
    expect((await cli(["prune"])).err).toContain("Cách dùng");
    expect(readdirSync(path.join(root, BOOK, "versions"))).toEqual(["r3", "r4"]);
  });
});