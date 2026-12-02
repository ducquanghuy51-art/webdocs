// M3 nhóm 3. Máy chủ giả dựng theo tài liệu Storage của Supabase (đã đối chiếu tài liệu, chưa thử với dự án thật):
// xác thực khóa, từ chối ghi đè khi thiếu x-upsert, liệt kê theo tiền tố, xóa theo danh sách, báo bucket công khai.
// Đáp án mong đợi lấy từ plan.md (M3 nhóm 3), bản đăng ra thư mục máy làm chuẩn so sánh từng byte.
import { execFile } from "node:child_process";
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook } from "../src/compiler/read-book";
import {
  listVersions,
  loadSupabaseConfig,
  openBook,
  openStore,
  parseEnvFile,
  planPublish,
  publishBook,
  PublishError,
  readCurrent,
  rollback,
  supabaseStore,
  type PublishInput,
} from "../src/server/index";

const run = promisify(execFile);
const SAMPLE = "books/calculus-intro";
const BOOK = "calculus-intro";
const BUCKET = "test-bucket";
const LEGACY_KEY = "eyJ-khoa-giai-cu-0123456789";
const NEW_KEY = "sb_secret_khoa_moi_0123456789";

interface Logged {
  method: string;
  url: string;
  upsert?: string;
  cache?: string;
  hasAuthorization: boolean;
}

class FakeSupabase {
  objects = new Map<string, Buffer>();
  log: Logged[] = [];
  isPublic = false;
  bucketExists = true;
  key = LEGACY_KEY;
  /** Trả lỗi 500 cho lần tải file (POST object) thứ N tính từ 1. */
  failUpload: number | undefined;
  failDelete = false;
  delayMs = 0;
  /** Gọi ngay trước khi xử lý một lần tải; để giả lập người khác chen vào. */
  beforeUpload: ((file: string) => void) | undefined;
  uploads = 0;
  server: Server;
  url = "";

  constructor() {
    this.server = createServer((req, res) => void this.handle(req, res));
  }

  async start(): Promise<void> {
    await new Promise<void>((resolve) => this.server.listen(0, "127.0.0.1", resolve));
    this.url = `http://127.0.0.1:${(this.server.address() as AddressInfo).port}`;
  }
  async stop(): Promise<void> {
    this.server.closeAllConnections();
    await new Promise<void>((resolve) => this.server.close(() => resolve()));
  }

  keys(prefix = ""): string[] {
    return [...this.objects.keys()].filter((k) => k.startsWith(prefix)).sort();
  }
  uploadsLogged = () => this.log.filter((l) => l.method === "POST" && !l.url.includes("/object/list/"));
  writes = () => this.log.filter((l) => l.method === "POST" && !l.url.includes("/object/list/") || l.method === "DELETE");

  private async handle(req: IncomingMessage, res: import("node:http").ServerResponse): Promise<void> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks);
    const send = (status: number, data: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(typeof data === "string" ? data : JSON.stringify(data));
    };
    if (this.delayMs) await new Promise((r) => setTimeout(r, this.delayMs));
    const url = req.url ?? "";
    const method = req.method ?? "";
    this.log.push({
      method,
      url,
      ...(req.headers["x-upsert"] ? { upsert: String(req.headers["x-upsert"]) } : {}),
      ...(req.headers["cache-control"] ? { cache: String(req.headers["cache-control"]) } : {}),
      hasAuthorization: "authorization" in req.headers,
    });
    const legacy = this.key.startsWith("eyJ");
    const okAuth = req.headers["apikey"] === this.key && (!legacy || req.headers["authorization"] === `Bearer ${this.key}`);
    if (!okAuth) return send(401, { statusCode: "401", error: "Unauthorized", message: "Invalid API key" });

    const bucketMatch = /^\/storage\/v1\/bucket\/([^/]+)$/.exec(url);
    if (bucketMatch && method === "GET") {
      if (!this.bucketExists) return send(400, { statusCode: "404", error: "Bucket not found", message: "Bucket not found" });
      return send(200, { id: BUCKET, name: BUCKET, public: this.isPublic });
    }
    if (!this.bucketExists) return send(400, { statusCode: "404", error: "Bucket not found", message: "Bucket not found" });

    const listMatch = /^\/storage\/v1\/object\/list\/([^/]+)$/.exec(url);
    if (listMatch && method === "POST") {
      const { prefix, limit, offset } = JSON.parse(body.toString()) as { prefix: string; limit: number; offset: number };
      const dir = prefix ? `${prefix}/` : "";
      const names = new Map<string, boolean>();
      for (const key of this.objects.keys()) {
        if (!key.startsWith(dir)) continue;
        const rest = key.slice(dir.length);
        const slash = rest.indexOf("/");
        names.set(slash < 0 ? rest : rest.slice(0, slash), slash >= 0);
      }
      const all = [...names].sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, isDir]) => ({ name, id: isDir ? null : "obj" }));
      return send(200, all.slice(offset, offset + limit));
    }
    if (method === "DELETE" && /^\/storage\/v1\/object\/[^/]+$/.test(url)) {
      if (this.failDelete) return send(500, { message: "boom" });
      for (const prefix of (JSON.parse(body.toString()) as { prefixes: string[] }).prefixes) this.objects.delete(prefix);
      return send(200, []);
    }
    const objectMatch = /^\/storage\/v1\/object\/[^/]+\/(.+)$/.exec(url);
    if (objectMatch) {
      const key = decodeURIComponent(objectMatch[1]!).split("/").join("/");
      if (method === "GET") {
        const found = this.objects.get(key);
        if (!found) return send(400, { statusCode: "404", error: "not_found", message: "Object not found" });
        res.writeHead(200);
        res.end(found);
        return;
      }
      if (method === "POST") {
        this.uploads++;
        this.beforeUpload?.(key);
        if (this.failUpload === this.uploads) return send(500, { message: "boom" });
        if (this.objects.has(key) && req.headers["x-upsert"] !== "true") {
          return send(400, { statusCode: "409", error: "Duplicate", message: "The resource already exists" });
        }
        this.objects.set(key, body);
        return send(200, { Key: `${BUCKET}/${key}` });
      }
    }
    return send(404, { message: "no route" });
  }
}

let fake: FakeSupabase;
let work = "";
beforeEach(async () => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-supabase-"));
  fake = new FakeSupabase();
  await fake.start();
});
afterEach(async () => {
  await fake.stop();
  rmSync(work, { recursive: true, force: true });
});

const store = (options: { key?: string; timeoutMs?: number } = {}) =>
  supabaseStore({ url: fake.url, key: options.key ?? fake.key, bucket: BUCKET }, { timeoutMs: options.timeoutMs ?? 5000 });

const inputOf = (extra: Partial<PublishInput> = {}): PublishInput => {
  const c = compileBook(SAMPLE);
  return { book: c.book, lessons: c.lessons, assets: c.assets, preview: c.preview, ...extra };
};
const NOW = { now: () => new Date("2026-12-02T08:00:00.000Z") };

describe("đăng lên Supabase", () => {
  it("bố trí giống thư mục máy: từng byte giống bản đăng ra đĩa", async () => {
    const local = path.join(work, "local");
    await publishBook(local, inputOf(), NOW);
    await publishBook(store(), inputOf(), NOW);
    const onDisk = (folder: string, rel = ""): string[] =>
      readdirSync(path.join(folder, rel), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? onDisk(folder, `${rel}${e.name}/`) : [`${rel}${e.name}`],
      );
    const expected = onDisk(path.join(local, BOOK));
    expect(fake.keys().map((k) => k.slice(BOOK.length + 1))).toEqual(expected.sort());
    for (const file of expected) {
      expect(fake.objects.get(`${BOOK}/${file}`)!.equals(readFileSync(path.join(local, BOOK, file)))).toBe(true);
    }
  });

  it("thứ tự: manifest.json sau mọi file của bản, current.json sau cùng; chỉ con trỏ được ghi đè", async () => {
    await publishBook(store(), inputOf(), NOW);
    const posts = fake.uploadsLogged();
    const names = posts.map((p) => decodeURIComponent(p.url.split(`/object/${BUCKET}/`)[1]!));
    expect(names.at(-1)).toBe(`${BOOK}/current.json`);
    expect(names.at(-2)).toBe(`${BOOK}/versions/r1/manifest.json`);
    for (const post of posts.slice(0, -1)) expect(post.upsert).toBe("false");
    expect(posts.at(-1)).toMatchObject({ upsert: "true", cache: "no-cache" });
    expect(JSON.parse(fake.objects.get(`${BOOK}/current.json`)!.toString())).toEqual({ publishFormat: 1, revision: "r1" });
  });

  it("đăng lần hai ra r2, file r1 không đổi; quay lại r1 chỉ đổi con trỏ", async () => {
    await publishBook(store(), inputOf(), NOW);
    const r1 = new Map([...fake.objects].filter(([k]) => k.includes("/versions/r1/")));
    expect((await publishBook(store(), inputOf(), NOW)).revision).toBe("r2");
    for (const [key, bytes] of r1) expect(fake.objects.get(key)!.equals(bytes)).toBe(true);
    const before = new Set(fake.keys());
    expect(await rollback(store(), BOOK, "r1")).toMatchObject({ from: "r2", to: "r1" });
    expect(new Set(fake.keys())).toEqual(before);
    expect((await readCurrent(store(), BOOK)).revision).toBe("r1");
    const list = await listVersions(store(), BOOK);
    expect(list.versions.map((v) => [v.revision, v.current, v.problems])).toEqual([
      ["r1", true, []],
      ["r2", false, []],
    ]);
  });

  it("so mã và --dry-run hoạt động như ở máy và không ghi gì", async () => {
    await publishBook(store(), inputOf(), NOW);
    fake.log.length = 0;
    const plan = await planPublish(store(), inputOf());
    expect(plan).toMatchObject({ revision: "r2", baseline: "r1", problems: [] });
    expect(fake.writes()).toEqual([]);
  });

  it("versions phát hiện file bị xóa, rollback từ chối bản hỏng", async () => {
    await publishBook(store(), inputOf(), NOW);
    await publishBook(store(), inputOf(), NOW);
    fake.objects.delete(`${BOOK}/versions/r1/lessons/limit-idea.json`);
    const list = await listVersions(store(), BOOK);
    expect(list.versions[0]!.problems).toEqual(["thiếu file lessons/limit-idea.json"]);
    await expect(rollback(store(), BOOK, "r1")).rejects.toThrow(/hỏng/);
    expect((await readCurrent(store(), BOOK)).revision).toBe("r2");
  });
});

describe("đăng dở dang", () => {
  it("lỗi giữa chừng ở lần đầu: file đã tải được dọn, không có con trỏ", async () => {
    fake.failUpload = 4;
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow(PublishError);
    expect(fake.keys()).toEqual([]);
  });

  it("lỗi giữa chừng ở lần hai: r1 và con trỏ nguyên vẹn, không còn file của r2", async () => {
    await publishBook(store(), inputOf(), NOW);
    const before = fake.keys();
    fake.failUpload = fake.uploads + 6;
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow();
    expect(fake.keys()).toEqual(before);
    expect((await readCurrent(store(), BOOK)).revision).toBe("r1");
  });

  it("không dọn được: báo còn dở dang, versions gọi là 'dở dang', lần sau ra r3", async () => {
    await publishBook(store(), inputOf(), NOW);
    fake.failUpload = fake.uploads + 5;
    fake.failDelete = true;
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow(/dở dang/);
    fake.failDelete = false;
    expect(fake.keys(`${BOOK}/versions/r2/`).length).toBeGreaterThan(0);
    expect(fake.objects.has(`${BOOK}/versions/r2/manifest.json`)).toBe(false);
    const list = await listVersions(store(), BOOK);
    expect(list.versions.map((v) => [v.revision, v.current, v.incomplete ?? false])).toEqual([
      ["r1", true, false],
      ["r2", false, true],
    ]);
    await expect(rollback(store(), BOOK, "r2")).rejects.toThrow(PublishError);
    expect((await publishBook(store(), inputOf(), NOW)).revision).toBe("r3");
  });

  it("người khác chen vào cùng tên file: báo lỗi và không xóa file của họ", async () => {
    await publishBook(store(), inputOf(), NOW);
    const foreign = Buffer.from("của người khác");
    fake.beforeUpload = (file) => {
      if (file.endsWith("/versions/r2/lessons/preface.json")) fake.objects.set(file, foreign);
    };
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow(/đã có trên Supabase/);
    expect(fake.objects.get(`${BOOK}/versions/r2/lessons/preface.json`)!.equals(foreign)).toBe(true);
    expect((await readCurrent(store(), BOOK)).revision).toBe("r1");
  });
});

describe("an toàn và thông báo lỗi", () => {
  it("bucket công khai: dừng trước khi ghi bất cứ gì", async () => {
    fake.isPublic = true;
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow(/công khai/);
    expect(fake.writes()).toEqual([]);
    await expect(listVersions(store(), BOOK)).rejects.toThrow(/công khai/);
  });

  it("bucket không tồn tại", async () => {
    fake.bucketExists = false;
    await expect(publishBook(store(), inputOf(), NOW)).rejects.toThrow(/không tồn tại/);
  });

  it("khóa sai: báo bị từ chối, không nhắc khóa, chưa ghi gì", async () => {
    const wrong = "eyJ-khoa-SAI-bi-mat";
    const error = await publishBook(store({ key: wrong }), inputOf(), NOW).catch((e: Error) => e);
    expect(error).toBeInstanceOf(PublishError);
    expect((error as Error).message).toMatch(/Khóa bị từ chối/);
    expect((error as Error).message).not.toContain(wrong);
    expect(fake.objects.size).toBe(0);
  });

  it("khóa kiểu mới chỉ gửi ở apikey; khóa kiểu cũ gửi cả Authorization", async () => {
    fake.key = NEW_KEY;
    await planPublish(store(), inputOf());
    expect(fake.log.every((l) => !l.hasAuthorization)).toBe(true);
    fake.key = LEGACY_KEY;
    fake.log.length = 0;
    await planPublish(store(), inputOf());
    expect(fake.log.every((l) => l.hasAuthorization)).toBe(true);
  });

  it("quá thời hạn chờ và không kết nối được", async () => {
    fake.delayMs = 300;
    await expect(planPublish(store({ timeoutMs: 50 }), inputOf())).rejects.toThrow(/không trả lời/);
    fake.delayMs = 0;
    const s = store();
    await fake.stop();
    await expect(planPublish(s, inputOf())).rejects.toThrow(/Không kết nối được/);
    fake = new FakeSupabase();
    await fake.start();
  });

  it("liệt kê nhiều hơn một trang", async () => {
    for (let i = 0; i < 1200; i++) fake.objects.set(`x/versions/r${i + 1}/manifest.json`, Buffer.from("{}"));
    const entries = await store().list("x/versions");
    expect(entries).toHaveLength(1200);
  });
});

describe("đọc cấu hình và nơi lưu", () => {
  it("parseEnvFile", () => {
    expect(parseEnvFile('# ghi chú\nA=1\nexport B="hai ba"\n\nC=\'x\'\nrác\n')).toEqual({ A: "1", B: "hai ba", C: "x" });
  });

  it("thiếu biến: nêu tên biến, không nêu giá trị; lấy từ .env khi biến chưa đặt", () => {
    expect(() => loadSupabaseConfig(BUCKET, {}, work)).toThrow(/MDX_BOOKS_SUPABASE_URL và MDX_BOOKS_SUPABASE_KEY/);
    expect(() => loadSupabaseConfig(BUCKET, { MDX_BOOKS_SUPABASE_URL: "https://a.supabase.co" }, work)).toThrow(/MDX_BOOKS_SUPABASE_KEY/);
    writeFileSync(path.join(work, ".env"), "MDX_BOOKS_SUPABASE_URL=https://a.supabase.co\nMDX_BOOKS_SUPABASE_KEY=k-bi-mat\n");
    expect(loadSupabaseConfig(BUCKET, {}, work)).toEqual({ url: "https://a.supabase.co", key: "k-bi-mat", bucket: BUCKET });
    // Biến môi trường thắng file.
    expect(loadSupabaseConfig(BUCKET, { MDX_BOOKS_SUPABASE_URL: "https://b.supabase.co", MDX_BOOKS_SUPABASE_KEY: "k2" }, work).url).toBe(
      "https://b.supabase.co",
    );
  });

  it("địa chỉ phải là https (trừ máy cục bộ)", () => {
    expect(() => loadSupabaseConfig(BUCKET, { MDX_BOOKS_SUPABASE_URL: "http://example.com", MDX_BOOKS_SUPABASE_KEY: "k" }, work)).toThrow(/https/);
    expect(() => loadSupabaseConfig(BUCKET, { MDX_BOOKS_SUPABASE_URL: "http://127.0.0.1:9", MDX_BOOKS_SUPABASE_KEY: "k" }, work)).not.toThrow();
  });

  it("openStore và openBook hiểu supabase:// và thư mục máy", () => {
    const env = { MDX_BOOKS_SUPABASE_URL: fake.url, MDX_BOOKS_SUPABASE_KEY: LEGACY_KEY };
    expect(openStore(`supabase://${BUCKET}`, { env, cwd: work }).describe()).toBe(`supabase://${BUCKET}`);
    expect(() => openStore(`supabase://${BUCKET}/sub`, { env, cwd: work })).toThrow(PublishError);
    expect(() => openBook(`supabase://${BUCKET}`, { env, cwd: work })).toThrow(/id sách/);
    expect(openBook(`supabase://${BUCKET}/${BOOK}`, { env, cwd: work }).bookId).toBe(BOOK);
    expect(openBook(path.join("a", "b", "c"), {}).bookId).toBe("c");
    expect(() => openStore("supabase://", { env })).toThrow(PublishError);
  });
});

describe("lệnh mdx-books với Supabase", () => {
  const cli = async (args: string[], env: Record<string, string | undefined>, cwd = process.cwd()) => {
    const script = path.resolve("src/compiler/cli.ts");
    try {
      const r = await run(process.execPath, ["--import", import.meta.resolve("tsx/esm"), script, ...args], {
        cwd,
        env: { ...process.env, MDX_BOOKS_SUPABASE_URL: undefined, MDX_BOOKS_SUPABASE_KEY: undefined, ...env },
        encoding: "utf8",
      });
      return { code: 0, out: r.stdout, err: r.stderr };
    } catch (error) {
      const e = error as { code: number; stdout: string; stderr: string };
      return { code: e.code, out: e.stdout, err: e.stderr };
    }
  };
  const goodEnv = () => ({ MDX_BOOKS_SUPABASE_URL: fake.url, MDX_BOOKS_SUPABASE_KEY: LEGACY_KEY });

  it("đăng, versions, rollback; khóa không xuất hiện trong đầu ra", async () => {
    const book = path.resolve(SAMPLE);
    const place = `supabase://${BUCKET}`;
    const published = await cli(["publish", book, place, "1.0.0"], goodEnv());
    expect(published.code, published.err).toBe(0);
    expect(published.out).toContain("bản r1");
    expect((await cli(["publish", book, place], goodEnv())).out).toContain("bản r2");
    const listed = await cli(["versions", `${place}/${BOOK}`], goodEnv());
    expect(listed.out).toMatch(/r1 .*nhãn 1\.0\.0.*toàn vẹn/);
    expect(listed.out).toMatch(/r2\s+HIỆN HÀNH/);
    expect((await cli(["rollback", `${place}/${BOOK}`, "r1"], goodEnv())).out).toContain("Đã quay lại r1");
    expect((await readCurrent(store(), BOOK)).revision).toBe("r1");
    for (const text of [published.out, published.err, listed.out, listed.err]) expect(text).not.toContain(LEGACY_KEY);
  });

  it("khóa sai và thiếu biến: thông báo rõ, không lộ khóa, chưa ghi gì", async () => {
    const wrong = { MDX_BOOKS_SUPABASE_URL: fake.url, MDX_BOOKS_SUPABASE_KEY: "eyJ-khoa-SAI-bi-mat" };
    const bad = await cli(["publish", path.resolve(SAMPLE), `supabase://${BUCKET}`], wrong);
    expect(bad.code).toBe(1);
    expect(bad.err).toContain("Khóa bị từ chối");
    expect(bad.out + bad.err).not.toContain("khoa-SAI-bi-mat");
    const missing = await cli(["publish", path.resolve(SAMPLE), `supabase://${BUCKET}`], {}, work);
    expect(missing.code).toBe(1);
    expect(missing.err).toContain("MDX_BOOKS_SUPABASE_URL");
    expect(fake.objects.size).toBe(0);
  });

  it("đọc cấu hình từ file .env ở thư mục chạy lệnh", async () => {
    writeFileSync(path.join(work, ".env"), `MDX_BOOKS_SUPABASE_URL=${fake.url}\nMDX_BOOKS_SUPABASE_KEY=${LEGACY_KEY}\n`);
    const result = await cli(["check", path.resolve(SAMPLE), `supabase://${BUCKET}`], {}, work);
    expect(result.code, result.err).toBe(0);
    expect(result.out).toContain("lần đăng đầu");
    expect(fake.writes()).toEqual([]);
  });
});