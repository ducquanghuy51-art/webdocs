// API thư viện sách của web xem trước: file đi kèm bài phải tới được trình duyệt, và nội dung bài khóa không rời máy chủ
// khi người gửi yêu cầu chưa có quyền. Chạy trên máy chủ HTTP thật với 7 sách mẫu.
import { createServer, request, type IncomingHttpHeaders, type Server } from "node:http";
import { readFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { attachPreviewApi, createLibraryApi, isLocalRequest } from "../scripts/dev-api.mjs";
import type { BlockNode, BookDocument, LessonDocument } from "../src/schema/document";

interface Reply {
  status: number;
  headers: IncomingHttpHeaders;
  body: Buffer;
}
type Handler = ReturnType<typeof createLibraryApi>;

const servers: Server[] = [];

async function serve(handler: Handler): Promise<string> {
  const server = createServer((req, res) => {
    void handler(req, res, () => {
      res.statusCode = 418;
      res.end();
    });
  });
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

/** Gửi nguyên văn đường dẫn: `fetch` tự rút gọn `..` nên không thử được đường dẫn xấu. */
function get(base: string, target: string, options: { method?: string; headers?: Record<string, string> } = {}): Promise<Reply> {
  const { hostname, port } = new URL(base);
  return new Promise((resolve, reject) => {
    const req = request({ hostname, port, path: target, ...options }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (chunk: Buffer) => chunks.push(chunk));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on("error", reject);
    req.end();
  });
}

const json = (reply: Reply) => JSON.parse(reply.body.toString("utf8"));
const query = (params: Record<string, string>) => new URLSearchParams(params).toString();
const loadModule = (id: string) => import(pathToFileURL(path.resolve(`.${id}`)).href);

/** Mọi `{ file, lessonId }` mà nội dung bài nhắc tới, xếp theo đường API mà trình đọc sẽ gọi. */
function filesIn(value: unknown, found: { kind: string; lesson: string; file: string }[] = []) {
  if (Array.isArray(value)) for (const item of value) filesIn(item, found);
  else if (value && typeof value === "object") {
    const { file, lessonId } = value as { file?: unknown; lessonId?: unknown };
    if (typeof file === "string" && typeof lessonId === "string") {
      const kind = file.endsWith(".html") ? "simulation" : /\.(mp3|m4a|ogg|wav)$/.test(file) ? "media" : "asset";
      found.push({ kind, lesson: lessonId, file });
    }
    for (const item of Object.values(value)) filesIn(item, found);
  }
  return found;
}

const pagesOf = (book: BookDocument) => [
  ...(book.front ?? []),
  ...book.chapters.flatMap((chapter) => chapter.lessons),
  ...(book.back ?? []),
];

let author: string;
let guest: string;

beforeAll(async () => {
  author = await serve(createLibraryApi({ loadModule, canReadLocked: () => true }));
  guest = await serve(createLibraryApi({ loadModule, canReadLocked: () => false }));
});
afterAll(() => {
  for (const server of servers) server.close();
});

describe("người soạn", () => {
  it("mở được mọi bài của 7 sách mẫu và mọi ảnh, âm thanh, mô phỏng trong đó", async () => {
    const { entries } = json(await get(author, "/api/library")) as { entries: { folder: string; book: BookDocument }[] };
    expect(entries).toHaveLength(7);
    const count = { asset: 0, media: 0, simulation: 0 } as Record<string, number>;
    for (const { folder, book } of entries) {
      if (book.cover) {
        const cover = await get(author, `/api/asset?${query({ book: folder, lesson: "", file: book.cover.file })}`);
        expect(cover.status, `${folder}: ảnh bìa`).toBe(200);
        expect(cover.headers["content-type"]).toBe("image/png");
      }
      for (const { id } of pagesOf(book)) {
        const reply = await get(author, `/api/lesson?${query({ book: folder, lesson: id })}`);
        expect(reply.status, `${folder}/${id}`).toBe(200);
        for (const { kind, lesson, file } of filesIn(json(reply).lesson)) {
          const got = await get(author, `/api/${kind}?${query({ book: folder, lesson, file })}`);
          expect(got.status, `${folder}/${id}: ${file}`).toBe(200);
          count[kind] += 1;
        }
      }
    }
    // Đếm từ thư mục sách: 3 ảnh trong bài, 2 âm thanh, 6 mô phỏng.
    expect(count).toEqual({ asset: 3, media: 2, simulation: 6 });
  });

  it("trả đúng byte và kiểu nội dung của file gốc", async () => {
    const lesson = json(await get(author, `/api/lesson?${query({ book: "block-samples", lesson: "sample-images" })}`)).lesson;
    const files = filesIn(lesson);
    const originals = { png: ["squares.png", "image/png"], jpg: ["shapes.jpg", "image/jpeg"] } as const;
    expect(files).toHaveLength(2);
    for (const { file } of files) {
      const [name, type] = originals[file.split(".")[1] as keyof typeof originals];
      const reply = await get(author, `/api/asset?${query({ book: "block-samples", lesson: "sample-images", file })}`);
      expect(reply.headers["content-type"]).toBe(type);
      expect(reply.body.equals(readFileSync(`examples/books/block-samples/chapter-01/05-images/images/${name}`))).toBe(true);
    }
  });

  it("mô phỏng luôn kèm chính sách cách ly", async () => {
    const lesson = json(await get(author, `/api/lesson?${query({ book: "block-samples", lesson: "sample-simulations" })}`)).lesson;
    const [{ file }] = filesIn(lesson);
    const reply = await get(author, `/api/simulation?${query({ book: "block-samples", lesson: "sample-simulations", file })}`);
    expect(reply.headers["content-type"]).toBe("text/html; charset=utf-8");
    expect(reply.headers["content-security-policy"]).toContain("sandbox allow-scripts;");
  });

  it("âm thanh trả được từng đoạn để tua", async () => {
    const lesson = json(await get(author, `/api/lesson?${query({ book: "block-samples", lesson: "sample-media" })}`)).lesson;
    const [{ file }] = filesIn(lesson);
    const target = `/api/media?${query({ book: "block-samples", lesson: "sample-media", file })}`;
    const original = readFileSync("examples/books/block-samples/chapter-01/07-media/tone.wav");

    const full = await get(author, target);
    expect(full.headers["content-type"]).toBe("audio/wav");
    expect(full.headers["accept-ranges"]).toBe("bytes");
    expect(full.body.equals(original)).toBe(true);

    const part = await get(author, target, { headers: { Range: "bytes=10-19" } });
    expect(part.status).toBe(206);
    expect(part.headers["content-range"]).toBe(`bytes 10-19/${original.length}`);
    expect(part.body.equals(original.subarray(10, 20))).toBe(true);

    const beyond = await get(author, target, { headers: { Range: `bytes=${original.length}-` } });
    expect(beyond.status).toBe(416);
  });

  it("xem nhanh trả đúng dạng mà ô xem nhanh cần", async () => {
    const reply = await get(author, `/api/preview?${query({ book: "derivative", target: "tangent-line" })}`);
    expect(reply.status).toBe(200);
    expect(json(reply)).toMatchObject({ status: "ok", content: { kind: "lesson" } });
    expect((await get(author, `/api/preview?${query({ book: "derivative", target: "khong-co" })}`)).status).toBe(404);
  });
});

describe("đường dẫn xấu", () => {
  const FILE = "../../../package.json";
  it.each([
    `/api/asset?book=derivative&lesson=&file=${FILE}`,
    `/api/asset?book=derivative&lesson=..%2F..&file=..%2F..%2Fpackage.json`,
    `/api/media?book=..%2F..&lesson=x&file=${FILE}`,
    `/api/simulation?book=block-samples&lesson=sample-simulations&file=%2Fetc%2Fpasswd`,
    `/api/asset?book=block-samples&lesson=sample-images&file=%252e%252e%252fbook.yaml`,
    `/api/lesson?book=..%2Fbooks%2Fderivative&lesson=tangent-line`,
    // `%` đứng lẻ từng làm máy chủ trả lỗi 500.
    `/api/asset?book=derivative&lesson=%25&file=%25`,
  ])("%s trả 404", async (target) => {
    expect((await get(author, target)).status).toBe(404);
  });

  it("không trả file qua sai loại đường: mô phỏng gọi bằng /api/asset sẽ mất chính sách cách ly", async () => {
    const lesson = json(await get(author, `/api/lesson?${query({ book: "block-samples", lesson: "sample-simulations" })}`)).lesson;
    const [{ file }] = filesIn(lesson);
    expect((await get(author, `/api/asset?${query({ book: "block-samples", lesson: "sample-simulations", file })}`)).status).toBe(404);
  });

  it.each(["POST", "PUT", "DELETE", "PATCH"])("chỉ đọc: %s bị từ chối", async (method) => {
    expect((await get(author, "/api/library", { method })).status).toBe(405);
  });
});

describe("người chưa có quyền", () => {
  // Chép tay từ khóa `preview` của calculus-models/book.yaml: chương `limits` và bốn trang phụ.
  const FREE_EXTRAS = ["preface", "how-to-test", "notation", "feature-checklist"];

  it("đọc được phần đọc thử, còn bài khóa chỉ thấy tên", async () => {
    const book = json(await get(guest, "/api/library")).entries.find((e: { folder: string }) => e.folder === "calculus-models").book as BookDocument;
    const free = new Set([...FREE_EXTRAS, ...book.chapters.find((c) => c.id === "limits")!.lessons.map((l) => l.id)]);
    for (const { id } of pagesOf(book)) {
      const reply = await get(guest, `/api/lesson?${query({ book: "calculus-models", lesson: id })}`);
      expect(reply.status, id).toBe(free.has(id) ? 200 : 403);
      if (!free.has(id)) expect(Object.keys(json(reply)).sort()).toEqual(["book", "page", "status"]);
    }
  });

  it("dò mọi lối ra của mọi sách: không đoạn văn nào của bài khóa lọt ra", async () => {
    const entries = json(await get(author, "/api/library")).entries as { folder: string; book: BookDocument }[];
    let locked = 0;
    let probes = 0;
    for (const { folder, book } of entries) {
      const lessons: LessonDocument[] = [];
      for (const { id } of pagesOf(book)) {
        lessons.push(json(await get(author, `/api/lesson?${query({ book: folder, lesson: id })}`)).lesson);
      }
      for (const lesson of lessons) {
        const reply = await get(guest, `/api/lesson?${query({ book: folder, lesson: lesson.id })}`);
        if (reply.status === 200) continue;
        locked += 1;
        expect(reply.body.toString("utf8")).not.toContain('"blocks"');

        for (const { kind, lesson: lessonId, file } of filesIn(lesson)) {
          const got = await get(guest, `/api/${kind}?${query({ book: folder, lesson: lessonId, file })}`);
          expect(got.status, `${folder}/${lesson.id}: ${file}`).toBe(403);
          expect(json(got)).toEqual({ status: "locked" });
        }
        for (const target of [lesson.id, ...idsIn(lesson.blocks)]) {
          const got = await get(guest, `/api/preview?${query({ book: folder, lesson: lesson.id, target })}`);
          expect(json(got), `${folder}/${lesson.id}#${target}`).toEqual({ status: "locked" });
          probes += 1;
        }
      }
    }
    expect(locked).toBeGreaterThan(20);
    expect(probes).toBeGreaterThan(locked);
  });

  it("ảnh bìa vẫn công khai; cảnh báo biên dịch không gửi ra", async () => {
    const { entries } = json(await get(guest, "/api/library")) as { entries: { folder: string; book: BookDocument; warnings: string[] }[] };
    expect(entries.every((entry) => entry.warnings.length === 0)).toBe(true);
    const { cover } = entries.find((entry) => entry.folder === "calculus-models")!.book;
    expect((await get(guest, `/api/asset?${query({ book: "calculus-models", lesson: "", file: cover!.file })}`)).status).toBe(200);
  });
});

describe("bản build (preview:lan)", () => {
  it("chỉ chính máy đang chạy lệnh được coi là người soạn", () => {
    const from = (remoteAddress: string, headers = {}) => isLocalRequest({ headers, socket: { remoteAddress } } as never);
    expect(from("127.0.0.1")).toBe(true);
    expect(from("::1")).toBe(true);
    expect(from("::ffff:127.0.0.1")).toBe(true);
    expect(from("192.168.1.20")).toBe(false);
    expect(from("::ffff:192.168.1.20")).toBe(false);
    expect(from("127.0.0.1", { "x-forwarded-for": "192.168.1.20" })).toBe(false);
  });

  it("đọc được sách mà không cần ssrLoadModule của máy chủ dev", async () => {
    let handler!: Handler;
    attachPreviewApi({ middlewares: { use: (fn: Handler) => (handler = fn) } });
    const base = await serve(handler);
    expect(json(await get(base, "/api/library")).entries).toHaveLength(7);
    const target = `/api/lesson?${query({ book: "derivative", lesson: "tangent-line" })}`;
    expect((await get(base, target)).status).toBe(200);
    expect((await get(base, target, { headers: { "X-Forwarded-For": "192.168.1.20" } })).status).toBe(403);
  });
});

/** Mọi `id` khối trong một bài, để dò ô xem nhanh. */
function idsIn(nodes: BlockNode[]): string[] {
  return nodes.flatMap((node) => {
    if (node.type === "list") return node.items.flatMap(idsIn);
    if (node.type !== "block") return [];
    return [...(node.id ? [node.id] : []), ...idsIn(node.children)];
  });
}
