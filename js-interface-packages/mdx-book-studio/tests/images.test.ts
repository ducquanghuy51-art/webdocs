// Đáp án mong đợi lấy từ plan.md (M2 nhóm 4). File ảnh thử được dựng theo đặc tả định dạng
// PNG, JPEG (JFIF, EXIF) và WebP, không lấy từ kết quả của đoạn mã đang kiểm.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { assetContentType, assetPath } from "../src/schema/assets";
import type { ContentBlock } from "../src/schema/document";
import { findPreview } from "../src/schema/preview";
import { BookCover, BookPage } from "../src/lib/book/stage/shell/book-page";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";
import type { AssetUrl } from "../src/lib/core/links/links";
import { BookPreviewBody } from "../src/lib/book/navigation/overlays/book-preview-content";
import { resumeIndex } from "../src/lib/book/navigation/transitions/book-resume";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

const bytes = (...parts: (number[] | string | Buffer)[]) =>
  Buffer.concat(parts.map((part) => (typeof part === "string" ? Buffer.from(part, "latin1") : Buffer.from(part))));
const be16 = (n: number) => [n >> 8, n & 255];
const be32 = (n: number) => [...be16(n >>> 16), ...be16(n & 0xffff)];
const le = (n: number, size: number) => Array.from({ length: size }, (_, i) => (n >>> (8 * i)) & 255);

const png = (width: number, height: number, padding = 0) =>
  bytes("\x89PNG\r\n\x1a\n", be32(13), "IHDR", be32(width), be32(height), [8, 6, 0, 0, 0], be32(0), Buffer.alloc(padding));

const segment = (marker: number, body: Buffer) => bytes([0xff, marker], be16(body.length + 2), body);
const exif = (orientation: number) =>
  segment(0xe1, bytes("Exif\0\0", "MM", be16(42), be32(8), be16(1), be16(0x0112), be16(3), be32(1), be16(orientation), be16(0), be32(0)));
const jpeg = (width: number, height: number, extra: Buffer[] = []) =>
  bytes(
    [0xff, 0xd8],
    segment(0xe0, bytes("JFIF\0", [1, 1, 0, 0, 1, 0, 1, 0, 0])),
    ...extra,
    segment(0xc0, bytes([8], be16(height), be16(width), [1, 1, 0x11, 0])),
    [0xff, 0xd9],
  );

const webp = (chunk: string, body: Buffer) => {
  const data = bytes("WEBP", chunk, le(body.length, 4), body, Buffer.alloc(8));
  return bytes("RIFF", le(data.length, 4), data);
};
const WEBP = {
  mở_rộng: (w: number, h: number) => webp("VP8X", bytes([0, 0, 0, 0], le(w - 1, 3), le(h - 1, 3))),
  nén_mất: (w: number, h: number) => webp("VP8 ", bytes([0, 0, 0, 0x9d, 0x01, 0x2a], le(w, 2), le(h, 2))),
  không_mất: (w: number, h: number) => webp("VP8L", bytes([0x2f], le(((w - 1) | ((h - 1) << 14)) >>> 0, 4))),
};

const FIGURE = (src: string, id = "fig-a") =>
  `<Figure id="${id}" src="${src}" alt="Mô tả ảnh">\n\nChú thích ảnh.\n\n</Figure>`;

interface Options {
  body?: string;
  /** Đường dẫn tính từ thư mục bài. */
  lessonFiles?: Record<string, Buffer | string>;
  /** Đường dẫn tính từ thư mục sách. */
  bookFiles?: Record<string, Buffer | string>;
  yaml?: string;
}

function compile({ body = "Chữ.", lessonFiles = {}, bookFiles = {}, yaml = "" }: Options) {
  const parent = mkdtempSync(path.join(tmpdir(), "mdx-books-images-"));
  created.push(parent);
  const root = path.join(parent, "book");
  const lesson = path.join(root, "c", "l");
  mkdirSync(lesson, { recursive: true });
  writeFileSync(path.join(root, "book.yaml"), `id: b\ntitle: Tên sách\ntheme: editorial\nchapters:\n  - c\n${yaml}`);
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: Tên chương\nlessons:\n  - l\n");
  writeFileSync(path.join(lesson, "lesson.mdx"), `---\nid: bai\ntitle: Tên bài\n---\n\n${body}\n`);
  for (const [base, files] of [[lesson, lessonFiles], [root, bookFiles]] as const) {
    for (const [name, content] of Object.entries(files)) {
      const file = path.join(base, name);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
  }
  return compileBook(root);
}

function errorOf(options: Options): CompileError {
  try {
    compile(options);
  } catch (error) {
    if (error instanceof CompileError) return error;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

const one = (name: string, content: Buffer) =>
  compile({ body: FIGURE(`./images/${name}`), lessonFiles: { [`images/${name}`]: content } });
const figureOf = (book: ReturnType<typeof compile>) =>
  book.lessons[0]!.blocks.find((n): n is ContentBlock => n.type === "block" && n.tag === "Figure")!;

describe("đọc ảnh", () => {
  it.each([
    ["a.png", png(640, 360), 640, 360],
    ["a.jpg", jpeg(480, 320), 480, 320],
    ["a.jpeg", jpeg(33, 44), 33, 44],
    ["a.webp", WEBP.mở_rộng(5000, 3000), 5000, 3000],
    ["b.webp", WEBP.nén_mất(321, 123), 321, 123],
    ["c.webp", WEBP.không_mất(1000, 777), 1000, 777],
  ])("lấy đúng kích thước của %s", (name, content, width, height) => {
    expect(figureOf(one(name, content)).image).toMatchObject({ width, height, alt: "Mô tả ảnh", lessonId: "bai" });
  });

  // Phần đầu chép từ ảnh 123×45 do Chrome tạo bằng canvas.toDataURL("image/webp"): khung
  // mở rộng (VP8X), và hai kiểu mã hóa bên trong (VP8, VP8L) đặt thẳng sau phần RIFF.
  it.each([
    ["VP8X", "52494646 b6020000 57454250 56503858 0a000000 30000000 7a0000 2c0000 49434350"],
    ["VP8", "52494646 c0000000 57454250 56503820 a2000000 900600 9d012a 7b00 2d00 3eb5"],
    ["VP8L", "52494646 50000000 57454250 5650384c 3a000000 2f 7a000b10 0f30 3393 3922 f31f"],
  ])("đọc đúng ảnh WebP thật của trình duyệt (%s)", (_name, hex) => {
    const content = Buffer.from(hex.replaceAll(" ", ""), "hex");
    expect(figureOf(one("a.webp", content)).image).toMatchObject({ width: 123, height: 45 });
  });

  it.each([
    [1, 400, 300],
    [3, 400, 300],
    [6, 300, 400],
    [8, 300, 400],
  ])("ảnh chụp có hướng xoay %i: ghi kích thước theo chiều trình duyệt hiện", (orientation, width, height) => {
    expect(figureOf(one("a.jpg", jpeg(400, 300, [exif(orientation)]))).image).toMatchObject({ width, height });
  });

  it("ảnh vào danh sách file của bài, tên theo nội dung; JSON không chứa dữ liệu ảnh", () => {
    const content = png(10, 20);
    const book = one("a.png", content);
    const { file } = figureOf(book).image!;
    expect(file).toMatch(/^[0-9a-f]{32}\.png$/);
    expect(book.assets).toEqual([{ path: `assets/bai/${file}`, lessonId: "bai", file, bytes: content }]);
    expect(JSON.stringify(book.lessons)).not.toContain(content.toString("base64"));
    expect(figureOf(one("khac-ten.png", content)).image!.file).toBe(file);
    expect(figureOf(one("a.png", png(11, 20))).image!.file).not.toBe(file);
  });

  it("đánh số và dẫn chiếu như hình vẽ", () => {
    const book = compile({
      body: `${FIGURE("./images/a.png")}\n\nXem <Ref to="fig-a" />.`,
      lessonFiles: { "images/a.png": png(1, 1) },
    });
    expect(figureOf(book).number).toBe("1.1");
    expect(JSON.stringify(book.lessons)).toContain('"text":"Hình 1.1"');
  });

  it.each([
    ["file không có", "./images/khong-co.png", {}, /Không tìm thấy file ảnh/],
    ["file .svg", "./images/a.svg", { "images/a.svg": "<svg/>" }, /\.svg có sẵn chưa được nhận/],
    ["ảnh GIF", "./images/a.gif", { "images/a.gif": "GIF89a" }, /chỉ nhận định dạng PNG, JPG, WebP/],
    ["file chữ đổi đuôi .png", "./images/a.png", { "images/a.png": "chỉ là chữ, đủ dài để đọc phần đầu" }, /không phải ảnh PNG/],
    ["ảnh JPG đổi đuôi .png", "./images/a.png", { "images/a.png": jpeg(2, 2) }, /không phải ảnh PNG/],
    ["ảnh ngoài images/", "./a.png", { "a.png": png(1, 1) }, /nằm trong thư mục images\//],
    ["đường dẫn thoát khỏi images/", "./images/../a.png", { "a.png": png(1, 1) }, /nằm trong thư mục images\//],
    ["đường dẫn ra ngoài bài", "./../a.png", {}, /ngoài thư mục bài/],
    ["ảnh trên 5 MB", "./images/a.png", { "images/a.png": png(1, 1, 5 * 1024 * 1024) }, /quá mức 5 MB/],
  ] as [string, string, Record<string, Buffer | string>, RegExp][])(
    "%s thì dừng, báo tệp:dòng:cột",
    (_name, src, lessonFiles, message) => {
      const error = errorOf({ body: FIGURE(src), lessonFiles });
      expect(error.message).toMatch(message);
      expect(error.file).toContain("lesson.mdx");
      expect(error.line).toBe(6);
      expect(error.column).toBe(1);
    },
  );

  it("ảnh trên 500 KB thì cảnh báo, ảnh nhỏ hơn thì không", () => {
    const heavy = one("a.png", png(1, 1, 501 * 1024));
    expect(heavy.warnings.join()).toMatch(/images\/a\.png: Ảnh nặng 501 KB/);
    expect(one("a.png", png(1, 1, 499 * 1024)).warnings).toEqual([]);
  });
});

describe("thông tin trang sách", () => {
  it("không khai thì JSON không có các trường này", () => {
    const { book, assets } = compile({});
    for (const key of ["subtitle", "authors", "description", "cover"]) expect(book).not.toHaveProperty(key);
    expect(assets).toEqual([]);
  });

  it("phụ đề, tác giả, lời giới thiệu và bìa", () => {
    const { book, assets } = compile({
      yaml: "subtitle: Phụ đề\nauthors:\n  - An\n  - Bình\ndescription: |\n  Đoạn một\n  viết tiếp.\n\n  Đoạn hai $x$ **không** định dạng.\ncover: ./images/bia.png\n",
      bookFiles: { "images/bia.png": png(600, 900) },
    });
    expect(book).toMatchObject({
      subtitle: "Phụ đề",
      authors: ["An", "Bình"],
      description: ["Đoạn một viết tiếp.", "Đoạn hai $x$ **không** định dạng."],
      cover: { width: 600, height: 900 },
    });
    expect(assets.map((a) => [a.lessonId, a.path])).toEqual([[null, `assets/_book/${book.cover!.file}`]]);
  });

  it("lời giới thiệu viết kiểu > vẫn tách đoạn ở dòng trống", () => {
    const { book } = compile({ yaml: "description: >\n  Đoạn một\n  viết tiếp.\n\n  Đoạn hai.\n" });
    expect(book.description).toEqual(["Đoạn một viết tiếp.", "Đoạn hai."]);
  });

  it.each([
    ["bìa không có file", "cover: ./images/x.png\n", {}, /cover trỏ tới file không có/],
    ["bìa là .svg", "cover: ./b.svg\n", { "b.svg": "<svg/>" }, /\.svg có sẵn chưa được nhận/],
    ["bìa là file chữ", "cover: ./b.jpg\n", { "b.jpg": "chữ" }, /không phải ảnh JPG/],
    ["bìa ngoài thư mục sách", "cover: ../ngoai.png\n", { "../ngoai.png": png(1, 1) }, /trong thư mục sách/],
    ["authors không phải danh sách", "authors: An\n", {}, /"authors" phải là danh sách/],
    ["subtitle rỗng", 'subtitle: ""\n', {}, /"subtitle" phải là chữ/],
    ["description không phải chữ", "description:\n  - a\n", {}, /"description" phải là chữ/],
  ] as [string, string, Record<string, Buffer | string>, RegExp][])("%s thì dừng", (_name, yaml, bookFiles, message) => {
    const error = errorOf({ yaml, bookFiles });
    expect(error.message).toMatch(message);
    expect(error.file).toContain("book.yaml");
  });
});

describe("địa chỉ ảnh", () => {
  it("ảnh chia theo bài; ảnh cả cuốn ở thư mục riêng", () => {
    expect(assetPath("bai", "x.png")).toBe("assets/bai/x.png");
    expect(assetPath(null, "x.png")).toBe("assets/_book/x.png");
  });

  it("chỉ nhận tên file do build đặt", () => {
    const name = "0123456789abcdef0123456789abcdef";
    expect(assetContentType(`${name}.png`)).toBe("image/png");
    expect(assetContentType(`${name}.jpg`)).toBe("image/jpeg");
    expect(assetContentType(`${name}.webp`)).toBe("image/webp");
    for (const bad of [`../${name}.png`, `${name}.svg`, "a.png", `${name}.png/..`, ""]) {
      expect(assetContentType(bad)).toBeNull();
    }
  });
});

const assetUrl: AssetUrl = ({ lessonId, file }) => `/kho/${lessonId ?? "ca-cuon"}/${file}`;

describe("hiện ảnh", () => {
  const sample = () => one("a.png", png(640, 360));

  it("ảnh trong bài: địa chỉ do web đặt, ghi sẵn kích thước, có chữ thay thế", () => {
    const book = sample();
    const { file } = figureOf(book).image!;
    const markup = renderToStaticMarkup(createElement(BookLessonView, { lesson: book.lessons[0]!, assetUrl }));
    expect(markup).toContain(
      `<img data-part="image" src="/kho/bai/${file}" alt="Mô tả ảnh" width="640" height="360" loading="lazy" decoding="async"/>`,
    );
    expect(markup).toContain("Hình 1.1");
    expect(markup).toContain("Chú thích ảnh.");
  });

  it("web không khai địa chỉ ảnh: báo tại chỗ kèm chữ thay thế, không có ảnh hỏng", () => {
    const markup = renderToStaticMarkup(createElement(BookLessonView, { lesson: sample().lessons[0]! }));
    expect(markup).toContain('data-part="missing-image"');
    expect(markup).toContain("Mô tả ảnh");
    expect(markup).not.toContain("<img");
  });

  it("xem nhanh một hình có ảnh: vẫn trỏ ảnh theo bài chứa nó", () => {
    const book = sample();
    const content = findPreview(book.lessons[0]!, "fig-a")!;
    const markup = renderToStaticMarkup(createElement(BookPreviewBody, { content, assetUrl }));
    expect(markup).toContain(`src="/kho/bai/${figureOf(book).image!.file}"`);
    expect(markup).not.toMatch(/\sid="/);
  });
});

describe("trang sách", () => {
  const lessonHref = (id: string) => `/doc/${id}`;
  const full = () =>
    compile({
      yaml: "subtitle: Phụ đề\nauthors:\n  - An\n  - Bình\ndescription: Giới thiệu.\ncover: ./b.png\n",
      bookFiles: { "b.png": png(600, 900) },
    }).book;

  it("hiện đủ thông tin đã khai", () => {
    const book = full();
    const markup = renderToStaticMarkup(createElement(BookPage, { book, lessonHref, assetUrl }));
    for (const text of ["Tên sách", "Phụ đề", "An, Bình", "Giới thiệu.", "Mục lục", "Tên chương", "Tên bài"]) {
      expect(markup).toContain(text);
    }
    expect(markup).toContain(`src="/kho/ca-cuon/${book.cover!.file}"`);
    expect(markup).toContain('alt="Bìa sách Tên sách"');
    expect(markup).toMatch(/<a href="\/doc\/bai" data-part="start">Bắt đầu đọc<\/a>/);
    expect(markup).not.toContain("Đọc tiếp");
  });

  it("không có bìa thì dựng bìa chữ từ tên sách và tác giả", () => {
    const { book } = compile({ yaml: "authors:\n  - An\n" });
    const markup = renderToStaticMarkup(createElement(BookCover, { book }));
    expect(markup).toContain('data-variant="text"');
    expect(markup).toContain("Tên sách");
    expect(markup).toContain("An");
    expect(markup).not.toContain("<img");
  });

  const done = (...ids: string[]) => new Set(ids);
  it.each([
    ["chưa đánh dấu gì", done(), null],
    ["đã học bài đầu", done("a"), 1],
    ["học nhảy cóc: tới bài chưa học đầu tiên", done("a", "c"), 1],
    ["mới học bài giữa", done("b"), 0],
    ["đã học hết", done("a", "b", "c"), null],
    ["chỉ còn dấu của bài đã bỏ khỏi sách", done("cu"), null],
  ])("nút đọc khi %s", (_name, marked, expected) => {
    expect(resumeIndex(["a", "b", "c"], marked)).toBe(expected);
  });
});

describe("sách mẫu", () => {
  it("ảnh mẫu có đúng kích thước lúc tạo", () => {
    const samples = compileBook("examples/books/block-samples").lessons.find((l) => l.id === "sample-images")!;
    const sizes = samples.blocks.flatMap((n) => (n.type === "block" && n.image ? [[n.image.width, n.image.height]] : []));
    expect(sizes).toEqual([[640, 360], [360, 240]]);
    expect(compileBook("examples/books/calculus-intro").book.cover).toMatchObject({ width: 600, height: 900 });
  }, 60_000);

  it("có cuốn không khai bìa", () => {
    expect(readFileSync("examples/books/derivative/book.yaml", "utf8")).not.toMatch(/^cover:/m);
  });
});
