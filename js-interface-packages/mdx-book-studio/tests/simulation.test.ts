// M5 nhóm 1: mô phỏng trong khung cách ly. Đáp án mong đợi viết tay từ yêu cầu trong plan.md; mã băm tính lại bằng node:crypto.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { checkSelfContained } from "../src/lib/book/compiler/assets/read-simulation";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { createBook } from "../src/lib/book/compiler/cli/scaffold";
import { BLOCKS } from "../src/schema/blocks";
import { SIMULATION_CSP, SIMULATION_HEADERS, isSimulationFile, simulationPath } from "../src/schema/assets";
import { FORMAT_VERSION, type ContentBlock } from "../src/schema/document";
import { collectIds } from "../src/schema/published";
import { buildSearchIndex } from "../src/schema/search";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";
import { SIMULATION_SANDBOX, BookSimulationView } from "../src/lib/primitives/media/simulation-view";
import { createReaderGate, localStore, publishBook, PublishError } from "../src/server/index";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-sim-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

const GOOD = '<!doctype html><html><body><canvas id="c"></canvas><script>var x = 1;</script></body></html>';
const lessonFile = () => path.join(work, "sim-book", "chapter-01", "01-introduction", "lesson.mdx");
const lessonDir = () => path.dirname(lessonFile());

/** Dựng sách thử có một bài `introduction` với phần nội dung và các file đi kèm. */
function book(body: string, files: Record<string, string | Buffer> = { "pendulum.html": GOOD }) {
  createBook(path.join(work, "sim-book"), "Sách thử mô phỏng");
  writeFileSync(lessonFile(), `---\nid: introduction\ntitle: Mở đầu\n---\n\n${body}\n`);
  for (const [name, data] of Object.entries(files)) writeFileSync(path.join(lessonDir(), name), data);
  return path.join(work, "sim-book");
}
const TAG = '<Simulation id="sim-1" src="./pendulum.html" title="Con lắc" description="Mô tả con lắc." />';
const failure = (dir: string) => {
  try {
    compileBook(dir);
  } catch (error) {
    if (error instanceof CompileError) return error.format();
    throw error;
  }
  throw new Error("đáng lẽ phải báo lỗi");
};

// ---------- Kiểm file tự đủ ----------

describe("checkSelfContained", () => {
  it("file tự đủ thì ổn, kể cả data:, blob:, #", () => {
    expect(checkSelfContained(GOOD)).toBeUndefined();
    expect(checkSelfContained('<img src="data:image/png;base64,AAAA"><a href="#top">x</a><video src="blob:abc"></video>')).toBeUndefined();
    expect(checkSelfContained("<style>.a { background: url(data:image/png;base64,AAAA); } .b { color: red }</style>")).toBeUndefined();
  });

  it("báo thuộc tính trỏ ra ngoài, kèm số dòng trong file mô phỏng", () => {
    const html = (tag: string) => `<html>\n<body>\n${tag}\n</body></html>`;
    for (const tag of [
      '<script src="https://cdn.example.com/lib.js"></script>',
      '<link rel="stylesheet" href="./style.css">',
      '<img src="hinh.png">',
      '<iframe src="https://example.com"></iframe>',
      '<form action="https://example.com/nhan"></form>',
      '<img srcset="a.png 1x, data:image/png;base64,AA 2x">',
      "<img src='//example.com/x.png'>",
      "<video poster=x.png></video>",
    ]) {
      const message = checkSelfContained(html(tag));
      expect(message, tag).toMatch(/^dòng 3: /);
      expect(message, tag).toContain("Mô phỏng phải tự đủ");
    }
  });

  it("báo CSS tải từ nơi khác: url(), @import, style=...", () => {
    expect(checkSelfContained("<style>\n.a { background: url(x.png); }\n</style>")).toMatch(/^dòng 2: url\(x\.png\)/);
    expect(checkSelfContained('<style>@import url("https://example.com/a.css");</style>')).toMatch(/url\(https:\/\/example\.com\/a\.css\)|@import/);
    expect(checkSelfContained('<style>@import "b.css";</style>')).toMatch(/@import/);
    expect(checkSelfContained('<div style="background:url(http://example.com/a.png)"></div>')).toMatch(/url\(http/);
  });

  it("không cho thẻ <base>", () => {
    expect(checkSelfContained('<base href="/">')).toMatch(/<base>/);
  });

  it("chữ trong mã JavaScript không bị coi là thuộc tính (chốt chặn thật là CSP)", () => {
    expect(checkSelfContained('<script>var img = new Image(); img.src = "https://example.com/x.png"; var s = \'<a href="y">\';</script>')).toBeUndefined();
  });
});

// ---------- Biên dịch ----------

describe("biên dịch thẻ Simulation", () => {
  it("đọc file, đặt tên theo mã băm, ghi vào tài sản simulations/<id bài>/", () => {
    const dir = book(`${TAG}\n`);
    const compiled = compileBook(dir);
    const block = compiled.lessons[0]!.blocks.find((n): n is ContentBlock => n.type === "block" && n.tag === "Simulation")!;
    const expected = `${createHash("sha256").update(GOOD).digest("hex").slice(0, 32)}.html`;
    expect(block.simulation).toEqual({ file: expected, lessonId: "introduction", description: "Mô tả con lắc.", height: 400 });
    expect(block.id).toBe("sim-1");
    expect(block.label).toBe("Mô phỏng");
    expect(block.number).toBeUndefined();
    expect(isSimulationFile(expected)).toBe(true);
    const asset = compiled.assets.find((a) => a.path === simulationPath("introduction", expected))!;
    expect(asset.bytes.toString("utf8")).toBe(GOOD);
    expect(asset.lessonId).toBe("introduction");
  });

  it("chú thích bên trong thẻ được giữ; height hợp lệ được nhận", () => {
    const dir = book('<Simulation src="./pendulum.html" title="Con lắc" description="Mô tả." height="250">\n\nChú thích của mô phỏng.\n\n</Simulation>');
    const block = compileBook(dir).lessons[0]!.blocks.find((n): n is ContentBlock => n.type === "block" && n.tag === "Simulation")!;
    expect(block.simulation!.height).toBe(250);
    expect(JSON.stringify(block.children)).toContain("Chú thích của mô phỏng.");
  });

  it("FORMAT_VERSION mới và thẻ Simulation đã khai", () => {
    expect(FORMAT_VERSION).toBeGreaterThanOrEqual(10);
    expect(BLOCKS.Simulation.requiredAttributes).toEqual(["src", "title", "description"]);
    expect(compileBook(book(`${TAG}\n`)).book.formatVersion).toBe(FORMAT_VERSION);
  });

  const lineOfTag = (message: string) => /lesson\.mdx:(\d+):(\d+)/.exec(message);

  it("lỗi báo tệp:dòng:cột của thẻ trong bài, bằng tiếng Việt", () => {
    const cases: [string, Record<string, string | Buffer>, RegExp][] = [
      ['<Simulation src="./khong-co.html" title="A" description="B" />', {}, /Mô phỏng \.\/khong-co\.html: không có file này/],
      ['<Simulation src="./a.txt" title="A" description="B" />', { "a.txt": GOOD }, /phải bắt đầu bằng \.\/ và trỏ tới file \.html/],
      ['<Simulation src="pendulum.html" title="A" description="B" />', { "pendulum.html": GOOD }, /phải bắt đầu bằng \.\//],
      ['<Simulation src="./../x.html" title="A" description="B" />', {}, /ngoài thư mục bài/],
      ['<Simulation src="./pendulum.html" title="A" description="B" height="100" />', { "pendulum.html": GOOD }, /height phải là số nguyên từ 200 đến 900/],
      ['<Simulation src="./pendulum.html" title="A" description="B" height="1000" />', { "pendulum.html": GOOD }, /height phải là số nguyên từ 200 đến 900/],
      ['<Simulation src="./pendulum.html" title="A" description="B" height="cao" />', { "pendulum.html": GOOD }, /height phải là số nguyên/],
      ['<Simulation src="./pendulum.html" title="A" description="   " />', { "pendulum.html": GOOD }, /description không được để trống/],
      ['<Simulation src="./pendulum.html" title="A" />', { "pendulum.html": GOOD }, /description/],
      ['<Simulation src="./pendulum.html" description="B" />', { "pendulum.html": GOOD }, /title/],
      ['<Simulation src="./big.html" title="A" description="B" />', { "big.html": Buffer.alloc(2 * 1024 * 1024 + 1, 97) }, /lớn hơn giới hạn 2 MB/],
      ['<Simulation src="./ext.html" title="A" description="B" />', { "ext.html": '<html>\n<script src="https://cdn.example.com/x.js"></script></html>' }, /dòng 2: thuộc tính src="https:\/\/cdn\.example\.com\/x\.js" trỏ ra ngoài file/],
    ];
    for (const [body, files, expected] of cases) {
      rmSync(path.join(work, "sim-book"), { recursive: true, force: true });
      const message = failure(book(`Dòng đầu.\n\n${body}`, files));
      expect(message, body).toMatch(expected);
      expect(lineOfTag(message), body).not.toBeNull();
    }
  });

  it("trang phụ chưa nhận mô phỏng", () => {
    const dir = book(`${TAG}\n`);
    mkdirSync(path.join(dir, "front-matter", "loi-noi-dau"), { recursive: true });
    writeFileSync(path.join(dir, "front-matter", "loi-noi-dau", "page.mdx"), `---\nid: preface\ntitle: Lời nói đầu\n---\n\n${TAG}\n`);
    writeFileSync(path.join(dir, "book.yaml"), `${readFileSync(path.join(dir, "book.yaml"), "utf8")}front:\n  - loi-noi-dau\n`);
    expect(failure(dir)).toMatch(/Trang phụ chưa nhận mô phỏng/);
  });

  it("sách mẫu 'Sách thử khối' có hai mô phỏng HTML hợp lệ", () => {
    const lesson = compileBook("examples/books/block-samples").lessons.find((l) => l.id === "sample-simulations")!;
    const sims = lesson.blocks.filter((n): n is ContentBlock => n.type === "block" && n.tag === "Simulation");
    expect(sims.map((s) => s.id)).toEqual(["sim-pendulum", "sim-attack"]);
    expect(sims.map((s) => s.simulation!.height)).toEqual([420, 520]);
  });
});

// ---------- Hiển thị ----------

describe("khung cách ly", () => {
  const lesson = () => compileBook(book(`${TAG}\n`)).lessons[0]!;
  const url = ({ lessonId, file }: { lessonId: string; file: string }) => `/sim/${lessonId}/${file}`;

  it("iframe sandbox ĐÚNG 'allow-scripts', không allow-same-origin, đủ các thuộc tính hạn chế", () => {
    expect(SIMULATION_SANDBOX).toBe("allow-scripts");
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson(), simulationUrl: url }));
    const iframe = /<iframe [^>]*>/.exec(html)![0];
    expect(iframe).toContain('sandbox="allow-scripts"');
    expect(html).not.toContain("allow-same-origin");
    expect(html).not.toMatch(/sandbox="[^"]*(allow-popups|allow-top-navigation|allow-forms|allow-modals|allow-downloads)/);
    expect(iframe).toContain('loading="lazy"');
    expect(iframe).toContain('referrerPolicy="no-referrer"');
    expect(iframe).toContain('allow=""');
    expect(iframe).toContain('title="Mô phỏng: Con lắc"');
    expect(iframe).toContain('height="400"');
    expect(iframe).toMatch(/src="\/sim\/introduction\/[0-9a-f]{32}\.html"/);
  });

  it("mô tả bằng chữ luôn hiện; chú thích hiện dưới", () => {
    const withCaption = compileBook(book('<Simulation src="./pendulum.html" title="Con lắc" description="Mô tả con lắc.">\n\nChú thích X.\n\n</Simulation>')).lessons[0]!;
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: withCaption, simulationUrl: url }));
    expect(html).toContain('<p data-part="description">Mô tả con lắc.</p>');
    expect(html).toContain("Chú thích X.");
  });

  it("web chưa đưa simulationUrl: không có iframe, có câu báo và mô tả", () => {
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson() }));
    expect(html).not.toContain("<iframe");
    expect(html).toContain("Mô phỏng chưa khả dụng");
    expect(html).toContain("Mô tả con lắc.");
  });

  it("chỉ simulation-view.tsx được khai sandbox; không nơi nào khác trong src/lib", () => {
    const hits = readdirSync("src/lib", { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile() && /\.tsx?$/.test(e.name))
      .map((e) => path.join(e.parentPath, e.name))
      .filter((f) => /sandbox\s*=/.test(readFileSync(f, "utf8")));
    // Mô phỏng (cách ly chặt) và video nhúng (sandbox riêng, xem video-player.tsx); không nơi nào khác được khai sandbox.
    expect(hits.map((f) => path.basename(f)).sort()).toEqual(["simulation-view.tsx", "video-player.tsx"]);
  });

  it("BookSimulationView độc lập: mô tả chứa ký tự đặc biệt được thoát", () => {
    const block: ContentBlock = {
      type: "block", tag: "Simulation", label: "Mô phỏng", children: [],
      simulation: { file: "a".repeat(32) + ".html", lessonId: "x", description: '<script>alert(1)</script>', height: 300 },
    };
    const html = renderToStaticMarkup(createElement(BookSimulationView, { block, title: null, simulationUrl: url, children: null }));
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
});

// ---------- Đăng và cổng đọc ----------

describe("đăng và cổng đọc", () => {
  const publish = async (preview: string[]) => {
    const compiled = compileBook(book(`${TAG}\n`));
    const store = path.join(work, "store");
    await publishBook(store, { book: compiled.book, lessons: compiled.lessons, assets: compiled.assets, preview });
    return { compiled, store, file: compiled.lessons[0]!.blocks.filter((n): n is ContentBlock => n.type === "block").find((b) => b.simulation)!.simulation!.file };
  };
  type User = "guest" | "buyer";
  const canRead = ({ user }: { user: User }) => user === "buyer";

  it("file mô phỏng nằm trong bản đăng và trong manifest.files, đúng mã băm", async () => {
    const { store, file } = await publish([]);
    const manifest = JSON.parse(readFileSync(path.join(store, "sim-book", "versions", "r1", "manifest.json"), "utf8")) as { files: { path: string; sha256: string }[] };
    const entry = manifest.files.find((f) => f.path === simulationPath("introduction", file))!;
    expect(entry.sha256).toBe(createHash("sha256").update(GOOD).digest("hex"));
  });

  it("bài đọc thử: ai cũng lấy được, kèm đủ tiêu đề bảo mật; bài khóa: khách bị từ chối, người mua lấy được", async () => {
    const free = await publish(["introduction"]);
    const gate = createReaderGate<User>({ store: free.store, canRead });
    const ok = await gate.simulation("sim-book", "introduction", free.file, "guest");
    expect(ok.status).toBe("ok");
    if (ok.status === "ok") {
      expect(Buffer.from(ok.bytes).toString("utf8")).toBe(GOOD);
      expect(ok.headers).toEqual({ ...SIMULATION_HEADERS, "Cache-Control": "public, max-age=60" });
    }
    rmSync(path.join(work, "store"), { recursive: true, force: true });
    rmSync(path.join(work, "sim-book"), { recursive: true, force: true });
    const paid = await publish([]);
    const paidGate = createReaderGate<User>({ store: paid.store, canRead });
    expect(await paidGate.simulation("sim-book", "introduction", paid.file, "guest")).toEqual({ status: "locked" });
    const buyer = await paidGate.simulation("sim-book", "introduction", paid.file, "buyer");
    expect(buyer).toMatchObject({ status: "ok", cache: "private", headers: { "Cache-Control": "private, no-store" } });
  });

  it("tên lạ đều 'không có'; canRead lỗi thì từ chối", async () => {
    const { store, file } = await publish([]);
    const gate = createReaderGate<User>({ store, canRead });
    for (const [lesson, name] of [
      ["introduction", "../manifest.json"],
      ["introduction", "pendulum.html"],
      ["introduction", `${"b".repeat(32)}.html`],
      ["../x", file],
      ["khong-co", file],
      ["", file],
    ] as const) {
      expect(await gate.simulation("sim-book", lesson, name, "buyer"), `${lesson}/${name}`).toEqual({ status: "notfound" });
    }
    expect(await gate.simulation("khong-co", "introduction", file, "buyer")).toEqual({ status: "notfound" });
    const broken = createReaderGate<User>({ store, canRead: () => { throw new Error("hỏng"); } });
    expect(await broken.simulation("sim-book", "introduction", file, "buyer")).toEqual({ status: "error" });
  });

  it("bộ tiêu đề bắt buộc: sandbox giữ cách ly khi mở thẳng, chặn mạng, không eval, không đổi kiểu nội dung", () => {
    expect(SIMULATION_CSP.startsWith("sandbox allow-scripts;")).toBe(true);
    for (const directive of ["default-src 'none'", "script-src 'unsafe-inline'", "connect-src 'none'", "base-uri 'none'", "form-action 'none'", "img-src data: blob:"]) {
      expect(SIMULATION_CSP, directive).toContain(directive);
    }
    expect(SIMULATION_CSP).not.toContain("unsafe-eval");
    expect(SIMULATION_CSP).not.toContain("allow-same-origin");
    expect(SIMULATION_HEADERS["Content-Type"]).toBe("text/html; charset=utf-8");
    expect(SIMULATION_HEADERS["X-Content-Type-Options"]).toBe("nosniff");
    expect(SIMULATION_HEADERS["Referrer-Policy"]).toBe("no-referrer");
  });

  it("đường dẫn tài sản mô phỏng sai dạng bị từ chối khi đăng", async () => {
    const compiled = compileBook(book(`${TAG}\n`));
    const base = { book: compiled.book, lessons: compiled.lessons, preview: [] as string[] };
    for (const bad of ["simulations/introduction/ngan.html", "simulations/../x.html", "simulations/introduction/" + "a".repeat(32) + ".js", "simulations/Introduction/" + "a".repeat(32) + ".html"]) {
      await expect(publishBook(path.join(work, "bad"), { ...base, assets: [{ path: bad, bytes: new Uint8Array(1) }] })).rejects.toThrow(PublishError);
    }
    expect(existsSync(path.join(work, "bad"))).toBe(false);
  });

  it("mã khối nằm trong danh sách giữ ổn định; mô tả và tên được lập chỉ mục tìm kiếm", () => {
    const compiled = compileBook(book(`${TAG}\n`));
    expect(collectIds(compiled.book, compiled.lessons)).toContain("block:introduction#sim-1");
    const passages = buildSearchIndex(compiled.book, compiled.lessons).lessons[0]!.passages;
    expect(passages.find((p) => p.kind === "alt")!.text).toBe("Mô tả con lắc.");
    expect(passages.find((p) => p.kind === "block-title")!.text).toBe("Mô phỏng: Con lắc");
  });
});