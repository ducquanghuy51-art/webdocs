// Đáp án mong đợi lấy từ syntax.md mục 9 và plan.md (M1 nhóm 6).
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { checkSvg } from "../src/compiler/check-svg";
import { CompileError } from "../src/compiler/errors";
import { FASTCALC_THEME, FIGURE_COLORS } from "../src/compiler/figure-palette";
import { compileBook } from "../src/compiler/read-book";
import type { BlockNode, ContentBlock, InlineNode, LessonDocument } from "../src/core/document";
import { LessonView } from "../src/reader/lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

/** File hình tự viết, không nạp gói nào, vì sách thử nằm ở thư mục tạm. */
const plain = (body: string) => `export default function figure(context) {\n${body}\n}\n`;
const GOOD = plain(
  'return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><line x1="0" y1="0" x2="9" y2="9" stroke="${context.colors.accent}"/><text x="1" y="9" fill="${context.colors.text}">a</text></svg>`;',
);

function one(body: string, files: Record<string, string> = { "a.fig.ts": GOOD }): LessonDocument {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-figures-"));
  created.push(root);
  writeFileSync(path.join(root, "book.yaml"), "id: b\ntitle: S\ntheme: classic\nchapters:\n  - c\n");
  mkdirSync(path.join(root, "c", "l"), { recursive: true });
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: C\nlessons:\n  - l\n");
  writeFileSync(path.join(root, "c", "l", "lesson.mdx"), `---\nid: bai\ntitle: Bài\n---\n\n${body}\n`);
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(path.join(root, "c", "l", name), content);
  }
  return compileBook(root).lessons[0]!;
}

function errorOf(body: string, files?: Record<string, string>): CompileError {
  try {
    one(body, files);
  } catch (error) {
    if (error instanceof CompileError) return error;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

const figure = (attributes = 'src="./a.fig.ts" alt="Mô tả"', caption = "Chú thích.") =>
  `<Figure ${attributes}>\n\n${caption}\n\n</Figure>`;
const bare = 'src="./a.fig.ts" alt="Mô tả"';
const blocksOf = (nodes: BlockNode[]): ContentBlock[] =>
  nodes.flatMap((n) => (n.type === "block" ? [n, ...blocksOf(n.children)] : []));

describe("thẻ Figure", () => {
  it("đánh số riêng; Ref hiện 'Hình 1.1'", () => {
    const lesson = one(
      [
        "<Definition>\n\nA.\n\n</Definition>",
        figure(`id="fig-a" ${bare}`),
        "<Equation>\n\n$$\nx\n$$\n\n</Equation>",
        figure(),
        'Xem <Ref to="fig-a" />.',
      ].join("\n\n"),
    );
    expect(blocksOf(lesson.blocks).map((b) => `${b.tag} ${b.number}`)).toEqual([
      "Definition 1.1",
      "Figure 1.1",
      "Equation 1.1",
      "Figure 1.2",
    ]);
    const last = lesson.blocks.at(-1) as { children: InlineNode[] };
    expect(last.children.find((n) => n.type === "ref")).toMatchObject({ text: "Hình 1.1" });
  });

  it("chú thích được để trống, viết được dạng tự đóng", () => {
    expect(blocksOf(one(`<Figure ${bare} />`).blocks)[0]!.children).toEqual([]);
  });

  it.each([
    ["trong Example", `<Example>\n\n${figure()}\n\n</Example>`],
    ["trong Step", `<Steps>\n\n<Step>\n\n${figure()}\n\n</Step>\n\n</Steps>`],
    ["trong đề bài tập", `<Exercise id="e">\n\n${figure()}\n\n</Exercise>`],
  ])("đặt được %s", (_name, body) => {
    expect(() => one(body)).not.toThrow();
  });

  it.each([
    ["trong Table", `<Table>\n\n${figure()}\n\n</Table>`, /Không được đặt/],
    ["trong chú thích của hình khác", figure(bare, figure()), /Không được đặt/],
    ["thẳng trong Steps", `<Steps>\n\n${figure()}\n\n</Steps>`, /chỉ được đặt các thẻ <Step>/],
    ["thiếu alt", figure('src="./a.fig.ts"'), /thiếu thuộc tính bắt buộc "alt"/],
    ["thiếu src", figure('alt="x"'), /thiếu thuộc tính bắt buộc "src"/],
    ["có title", figure(`${bare} title="x"`), /không có thuộc tính "title"/],
    ["ảnh có sẵn nhưng thiếu file", figure('src="./images/a.png" alt="x"'), /Không tìm thấy file ảnh/],
    ["ảnh SVG có sẵn", figure('src="./images/a.svg" alt="x"'), /\.svg có sẵn chưa được nhận/],
    ["src không bắt đầu bằng ./", figure('src="a.fig.ts" alt="x"'), /bắt đầu bằng \.\//],
    ["src ra ngoài thư mục bài", figure('src="./../a.fig.ts" alt="x"'), /ngoài thư mục bài/],
    ["file không có", figure('src="./khong-co.fig.ts" alt="x"'), /Không tìm thấy file hình/],
  ])("%s thì báo lỗi kèm dòng và tên file", (_name, body, message) => {
    const error = errorOf(body);
    expect(error.message).toMatch(message);
    expect(error.file).toContain("lesson.mdx");
    expect(error.line).toBeGreaterThanOrEqual(6);
  });
});

describe("chạy file hình", () => {
  it("nhận bảng màu, theme cho fastcalc và tiền tố mã riêng cho từng hình", () => {
    const file = plain(
      'return `<svg viewBox="0 0 10 10"><title id="${context.idPrefix}-t">${context.idPrefix} ${context.fastcalcTheme.slots.axis.stroke === context.colors.muted}</title></svg>`;',
    );
    const lesson = one(`${figure()}\n\n${figure()}`, { "a.fig.ts": file });
    const svgs = blocksOf(lesson.blocks).map((b) => b.figure!.svg);
    expect(svgs[0]).toContain(">mdxfig-bai-1 true<");
    expect(svgs[1]).toContain(">mdxfig-bai-2 true<");
  });

  it("console.log trong file hình không làm hỏng kết quả; hàm async dùng được", () => {
    const file =
      'console.log("dòng in thử");\nexport default async () => { console.log("{}"); return `<svg viewBox="0 0 1 1"></svg>`; };\n';
    expect(() => one(figure(), { "a.fig.ts": file })).not.toThrow();
  });

  it.each([
    ["hàm ném lỗi", plain('throw new Error("hỏng rồi");'), /\.\/a\.fig\.ts: hỏng rồi/],
    ["không có export default", "export const a = 1;\n", /export default function/],
    ["không trả về chuỗi", plain("return 1;"), /phải trả về chuỗi SVG/],
    ["trả về chữ thường", plain('return "xin chào";'), /ngoài thẻ <svg>/],
    ["sai cú pháp", "export default function ( {\n", /a\.fig\.ts/],
    ["thoát giữa chừng", plain("process.exit(0);"), /không trả kết quả/],
    ["thiếu gói", 'import x from "goi-khong-co";\nexport default () => x;\n', /dự án đã cài gói/],
  ])("%s thì báo lỗi, chỉ rõ file hình", (_name, file, message) => {
    const error = errorOf(figure(), { "a.fig.ts": file });
    expect(error.message).toMatch(message);
    expect(error.message).toContain("./a.fig.ts");
    expect(error.line).toBe(6);
  });
});

describe("kiểm SVG", () => {
  const wrapSvg = (inner: string, root = 'viewBox="0 0 10 10"') => `<svg ${root}>${inner}</svg>`;

  it.each([
    ["mã chạy", wrapSvg("<script>alert(1)</script>")],
    ["thuộc tính sự kiện", wrapSvg("", 'viewBox="0 0 1 1" onload="alert(1)"')],
    ["foreignObject", wrapSvg("<foreignObject></foreignObject>")],
    ["ảnh ngoài", wrapSvg('<image width="1"/>')],
    ["thẻ style", wrapSvg("<style>body{display:none}</style>")],
    ["thuộc tính style", wrapSvg('<g style="color:red"></g>')],
    ["liên kết", wrapSvg('<a href="https://x"></a>')],
    ["href", wrapSvg('<g href="https://x"></g>')],
    ["ghi chú HTML", wrapSvg("<!-- x -->")],
    ["CDATA", wrapSvg("<![CDATA[x]]>")],
    ["DOCTYPE", `<!DOCTYPE svg>${wrapSvg("")}`],
    ["nháy đơn", wrapSvg("<g onclick='x'></g>")],
    ["thuộc tính không nháy", wrapSvg("<g onclick=x></g>")],
    ["thẻ HTML trong title", wrapSvg("<title><g></g></title>")],
    ["thẻ HTML thoát khỏi SVG", wrapSvg('<img src="x"/>')],
    ["chữ hoa để lách", wrapSvg("<SCRIPT></SCRIPT>")],
    ["url ngoài", wrapSvg('<g clip-path="url(https://x/a#b)"></g>')],
    ["url ngoài tiền tố", wrapSvg('<g clip-path="url(#khac-c)"></g>')],
    ["url viết bằng ký tự thoát", wrapSvg('<g clip-path="u\\72l(https://x)"></g>')],
    ["url viết bằng mã số", wrapSvg('<g clip-path="&#117;rl(https://x)"></g>')],
    ["id không có tiền tố", wrapSvg('<g id="lesson"></g>')],
    ["hai thẻ svg gốc", `${wrapSvg("")}${wrapSvg("")}`],
    ["svg lồng svg", wrapSvg(wrapSvg(""))],
    ["chữ ngoài svg", `${wrapSvg("")}x`],
    ["thẻ không đóng", '<svg viewBox="0 0 1 1"><g></svg>'],
    ["thiếu viewBox", "<svg></svg>"],
    ["dấu & viết sai", wrapSvg("<text>a & b</text>")],
  ])("từ chối: %s", (_name, svg) => {
    expect(() => checkSvg(svg, "p")).toThrow();
  });

  it.each([
    ["mã màu ngoài bảng", wrapSvg('<line stroke="#2563eb"/>')],
    ["tên màu", wrapSvg('<line stroke="red"/>')],
    ["biến CSS tự khai", wrapSvg('<line stroke="var(--x)"/>')],
    ["màu trỏ tới url", wrapSvg('<rect fill="url(#p-a)"/>')],
  ])("từ chối màu: %s", (_name, svg) => {
    expect(() => checkSvg(svg, "p")).toThrow();
  });

  it("đổi màu trong bảng thành biến của theme; giữ none và currentColor", () => {
    const { svg, width } = checkSvg(
      wrapSvg(
        `<line stroke="${FIGURE_COLORS.accent}" fill="none"/><text fill="${FIGURE_COLORS.text}">a &amp; b</text><circle fill="currentColor"/><g id="p-c" clip-path="url(#p-c)"></g>`,
        'viewBox="0 0 302.5 200"',
      ),
      "p",
    );
    expect(svg).toContain('<line style="stroke:var(--accent);fill:none"/>');
    expect(svg).toContain('<text style="fill:var(--text)">a &amp; b</text>');
    expect(svg).toContain('<circle style="fill:currentColor"/>');
    expect(svg).toContain('clip-path="url(#p-c)"');
    expect(svg).not.toContain("#0b0c");
    expect(width).toBe(302.5);
  });

  it("theme cho fastcalc khai đủ 9 vai màu", () => {
    expect(Object.keys(FASTCALC_THEME.slots).sort()).toEqual(
      ["asymptote", "axis", "canvas", "curvePrimary", "curveSecondary", "grid", "label", "point", "region"],
    );
  });
});

describe("hiển thị", () => {
  it("hình có mô tả cho trình đọc màn hình, bị giới hạn độ phóng, chú thích ở dưới", () => {
    const markup = renderToStaticMarkup(createElement(LessonView, { lesson: one(figure()) }));
    // Bề rộng viewBox 200, phóng tối đa 1,5 lần.
    expect(markup).toContain('<div data-part="art" role="img" aria-label="Mô tả" style="max-width:300px"><svg');
    expect(markup).toContain('<figcaption data-part="caption"><span data-part="label">Hình 1.1</span>');
    expect(markup.indexOf('data-part="art"')).toBeLessThan(markup.indexOf("<figcaption"));
  });

  it("không chú thích thì chỉ còn số hình", () => {
    const markup = renderToStaticMarkup(createElement(LessonView, { lesson: one(`<Figure ${bare} />`) }));
    expect(markup).toContain('<figcaption data-part="caption"><span data-part="label">Hình 1.1</span></figcaption>');
  });
});

describe("sách thử dùng fastcalc.js thật", () => {
  it("mọi hình chỉ dùng màu của theme, và mã bên trong không trùng", () => {
    const lesson = compileBook("books/block-samples").lessons.find((l) => l.id === "sample-figures")!;
    const svgs = blocksOf(lesson.blocks).filter((b) => b.tag === "Figure").map((b) => b.figure!.svg);
    expect(svgs).toHaveLength(3);
    const all = svgs.join("");
    expect(all).not.toMatch(/\s(fill|stroke)="/);
    for (const style of all.matchAll(/style="([^"]*)"/g)) {
      expect(style[1]).toMatch(/^((fill|stroke):(none|currentColor|var\(--[a-z0-9-]+\));?)+$/);
    }
    const ids = [...all.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(ids).size).toBe(ids.length);
    // Hình thử nhiều thành phần có đường cong, tiếp tuyến, điểm và chữ.
    for (const tag of ["<polyline", "<line", "<circle", "<text"]) expect(svgs[1]).toContain(tag);
  }, 60_000);
});
