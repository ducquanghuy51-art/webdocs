import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { compileBook, CompileError } from "../src/lib/book/compiler/index.ts";
import { validateBookThemeContrast } from "../src/lib/compute/theme/figure-palette.ts";
import type { ContentBlock } from "../src/schema/document.ts";
import { createReaderGate, localStore, publishBook } from "../src/server/index.ts";

const tempDirs: string[] = [];

function createTempBook(lessonMdx: string, extraFiles: Record<string, string> = {}): string {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-fastfig-"));
  tempDirs.push(root);
  mkdirSync(path.join(root, "ch-01", "lesson-01"), { recursive: true });
  writeFileSync(
    path.join(root, "book.yaml"),
    `id: fast-fig-demo\ntitle: "Sách thử FastFigure"\ntheme: editorial\nchapters:\n  - ch-01\n`,
    "utf8",
  );
  writeFileSync(
    path.join(root, "ch-01", "chapter.yaml"),
    `id: ch-01\ntitle: "Chương 1"\nlessons:\n  - lesson-01\n`,
    "utf8",
  );
  writeFileSync(path.join(root, "ch-01", "lesson-01", "lesson.mdx"), lessonMdx, "utf8");
  for (const [rel, content] of Object.entries(extraFiles)) {
    const full = path.join(root, "ch-01", "lesson-01", rel);
    mkdirSync(path.dirname(full), { recursive: true });
    writeFileSync(full, content, "utf8");
  }
  return root;
}

afterAll(() => {
  for (const dir of tempDirs) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("Giai đoạn 2: Compiler hỗ trợ <FastFigure> với js-compute-packages", () => {
  it("biên dịch được <FastFigure> từ file .fig.ts dùng fastcalc & fastgeo và giữ đúng SceneIR + fallbackSvg", () => {
    const figScript = `
      import { createPoint, createTriangle } from ${JSON.stringify(pathToFileURL(path.resolve("node_modules/fastgeo/dist/index.js")).href)};
      import { createSceneBuilder, shapeLayer } from ${JSON.stringify(pathToFileURL(path.resolve("node_modules/fastgeo/dist/ir/index.js")).href)};
      export default function () {
        const A = createPoint("A", 0, 0);
        const B = createPoint("B", 4, 0);
        const C = createPoint("C", 1, 3);
        const tri = createTriangle("ABC", A, B, C);
        const layer = shapeLayer([A, B, C, tri], "sgk-vietnam");
        const scene = createSceneBuilder({ width: 480, height: 300, theme: "sgk-vietnam", grid: false, showAxes: false })
          .setViewport({ x: [-1, 5], y: [-1, 4] })
          .addLayer(layer)
          .build();
        return { scene, steps: ["Vẽ tam giác", "Đánh dấu đỉnh"] };
      }
    `;
    const root = createTempBook(
      `---\nid: lesson-01\ntitle: "Bài thử"\n---\n\n<FastFigure id="fig-geo" engine="fastgeo" src="./hinh-01.fig.ts" alt="Tam giác ABC" caption="Tam giác dựng từ fastgeo" interactive />\n`,
      { "hinh-01.fig.ts": figScript },
    );

    const compiled = compileBook(root);
    expect(compiled.warnings).toEqual([]);
    const block = compiled.lessons[0]!.blocks[0] as ContentBlock;
    expect(block.tag).toBe("FastFigure");
    expect(block.number).toBe("1.1");
    expect(block.fastScene?.kind).toBe("fast-scene");
    expect(block.fastScene?.engine).toBe("fastgeo");
    expect(block.fastScene?.sceneRef).toBe("hinh-01.fig.ts");
    expect(block.fastScene?.scene?.layers.length).toBeGreaterThan(0);
    expect(block.fastScene?.fallbackSvg).toContain("<svg");
    expect(block.fastScene?.caption).toBe("Tam giác dựng từ fastgeo");
    expect(block.fastScene?.steps).toEqual(["Vẽ tam giác", "Đánh dấu đỉnh"]);
    expect(block.fastScene?.interactive).toBe(true);
  });

  it("biên dịch được preset của cả 4 gói fastcalc, fastgeo, fastgraph, faststats", () => {
    const root = createTempBook(
      [
        `---`,
        `id: lesson-01`,
        `title: "4 preset"`,
        `---`,
        ``,
        `<FastFigure engine="fastcalc" preset="default" alt="Đồ thị parabol" />`,
        ``,
        `<FastFigure engine="fastgeo" preset="default" alt="Tam giác" />`,
        ``,
        `<FastFigure engine="fastgraph" preset="default" alt="Đồ thị đường đi" />`,
        ``,
        `<FastFigure engine="faststats" preset="default" alt="Biểu đồ tần suất" />`,
      ].join("\n"),
    );

    const compiled = compileBook(root);
    const blocks = compiled.lessons[0]!.blocks as ContentBlock[];
    expect(blocks.map((b) => b.fastScene?.engine)).toEqual([
      "fastcalc",
      "fastgeo",
      "fastgraph",
      "faststats",
    ]);
    for (const block of blocks) {
      expect(block.fastScene?.fallbackSvg).toContain("<svg");
      expect(block.fastScene?.scene?.width).toBeGreaterThan(0);
    }
  });

  it("biên dịch được preset của cả 4 gói Vật lý mới (fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum)", () => {
    const root = createTempBook(
      [
        `---`,
        `id: lesson-01`,
        `title: "4 preset Vật lý"`,
        `---`,
        ``,
        `<FastFigure engine="fastmechanicdynamics" preset="default" alt="Quỹ đạo ném xiên" />`,
        ``,
        `<FastFigure engine="fastthermodynamics" preset="default" alt="Chu trình Carnot" />`,
        ``,
        `<FastFigure engine="fastelectromagnetics" preset="default" alt="Sóng điện từ" />`,
        ``,
        `<FastFigure engine="fastnuclearquantum" preset="default" alt="Mức năng lượng Bohr" />`,
      ].join("\n"),
    );

    const compiled = compileBook(root);
    const blocks = compiled.lessons[0]!.blocks as ContentBlock[];
    expect(blocks.map((b) => b.fastScene?.engine)).toEqual([
      "fastmechanicdynamics",
      "fastthermodynamics",
      "fastelectromagnetics",
      "fastnuclearquantum",
    ]);
    for (const block of blocks) {
      expect(block.fastScene?.fallbackSvg).toContain("<svg");
      expect(block.fastScene?.scene?.width).toBeGreaterThan(0);
    }
  });

  it("biên dịch được preset của cả 4 gói Hóa học mới (fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)", () => {
    const root = createTempBook(
      [
        `---`,
        `id: lesson-01`,
        `title: "4 preset Hóa học"`,
        `---`,
        ``,
        `<FastFigure engine="fastgeneralchemistry" preset="default" alt="Nguyên tử Mg" />`,
        ``,
        `<FastFigure engine="fastinorganicchemistry" preset="default" alt="Phức chất bát diện" />`,
        ``,
        `<FastFigure engine="fastorganicchemistry" preset="default" alt="Ethyl acetate" />`,
        ``,
        `<FastFigure engine="fastappliedchemistry" preset="default" alt="Trường tinh thể CFT" />`,
      ].join("\n"),
    );

    const compiled = compileBook(root);
    const blocks = compiled.lessons[0]!.blocks as ContentBlock[];
    expect(blocks.map((b) => b.fastScene?.engine)).toEqual([
      "fastgeneralchemistry",
      "fastinorganicchemistry",
      "fastorganicchemistry",
      "fastappliedchemistry",
    ]);
    for (const block of blocks) {
      expect(block.fastScene?.fallbackSvg).toContain("<svg");
      expect(block.fastScene?.scene?.width).toBeGreaterThan(0);
    }
  });

  it("báo lỗi CompileError kèm dòng:cột khi engine sai hoặc thiếu src/preset", () => {
    const badEngineRoot = createTempBook(
      `---\nid: lesson-01\ntitle: "Lỗi"\n---\n\n<FastFigure engine="unknown" preset="default" alt="Sai" />\n`,
    );
    expect(() => compileBook(badEngineRoot)).toThrowError(CompileError);

    const missingSourceRoot = createTempBook(
      `---\nid: lesson-01\ntitle: "Lỗi"\n---\n\n<FastFigure engine="fastcalc" alt="Thiếu nguồn" />\n`,
    );
    expect(() => compileBook(missingSourceRoot)).toThrowError(CompileError);
  });

  it("kiểm tra tương phản 4 theme sách ở 4 kiểu đọc đạt chuẩn WCAG AA", () => {
    expect(validateBookThemeContrast()).toBe(true);
  });

  it("cổng đọc (reader-gate) & tìm kiếm không làm rò rỉ SceneIR hay nhãn của bài trả phí", async () => {
    const root = mkdtempSync(path.join(tmpdir(), "mdx-books-fastfig-gate-"));
    const storeDir = mkdtempSync(path.join(tmpdir(), "mdx-books-fastfig-store-"));
    tempDirs.push(root, storeDir);

    mkdirSync(path.join(root, "ch-01", "lesson-01"), { recursive: true });
    mkdirSync(path.join(root, "ch-01", "lesson-02"), { recursive: true });
    writeFileSync(
      path.join(root, "book.yaml"),
      `id: fast-fig-gate\ntitle: "Sách cổng đọc FastFigure"\ntheme: editorial\npreview:\n  - lesson-01\nchapters:\n  - ch-01\n`,
      "utf8",
    );
    writeFileSync(
      path.join(root, "ch-01", "chapter.yaml"),
      `id: ch-01\ntitle: "Chương 1"\nlessons:\n  - lesson-01\n  - lesson-02\n`,
      "utf8",
    );
    writeFileSync(
      path.join(root, "ch-01", "lesson-01", "lesson.mdx"),
      `---\nid: lesson-01\ntitle: "Bài miễn phí"\n---\n\nNội dung mở.\n`,
      "utf8",
    );
    writeFileSync(
      path.join(root, "ch-01", "lesson-02", "lesson.mdx"),
      `---\nid: lesson-02\ntitle: "Bài trả phí"\n---\n\n<FastFigure engine="fastcalc" preset="default" alt="BI-MAT-FAST-FIGURE-PAID" caption="CHU-THICH-BI-MAT-PAID" />\n`,
      "utf8",
    );

    const compiled = compileBook(root);
    await publishBook(localStore(storeDir), {
      book: compiled.book,
      lessons: compiled.lessons,
      assets: compiled.assets,
      preview: compiled.preview,
    });

    const gate = createReaderGate<{ userId: string | null }>({
      store: localStore(storeDir),
      canRead: async ({ user, lessonId }) => user.userId === "buyer" || lessonId === "lesson-01",
    });

    const guestLesson = await gate.lesson("fast-fig-gate", "lesson-02", { userId: null });
    expect(guestLesson.status).toBe("locked");
    expect(JSON.stringify(guestLesson)).not.toContain("BI-MAT-FAST-FIGURE-PAID");
    expect(JSON.stringify(guestLesson)).not.toContain("fastcalc");

    const guestSearch = await gate.search("fast-fig-gate", "BI-MAT-FAST-FIGURE-PAID", { userId: null });
    expect(guestSearch.status).toBe("ok");
    if (guestSearch.status === "ok") expect(guestSearch.results).toEqual([]);

    const buyerLesson = await gate.lesson("fast-fig-gate", "lesson-02", { userId: "buyer" });
    expect(buyerLesson.status).toBe("ok");
    if (buyerLesson.status === "ok") {
      const fig = buyerLesson.lesson.blocks[0] as ContentBlock;
      expect(fig.fastScene?.engine).toBe("fastcalc");
      expect(fig.fastScene?.scene?.layers.length).toBeGreaterThan(0);
    }
  });
});
