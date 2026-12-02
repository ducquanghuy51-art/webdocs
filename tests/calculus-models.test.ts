// Sách kiểm thử đầy đủ `books/calculus-models`. Đáp án toán được tính lại ở đây bằng cách KHÁC với cách sách trình bày
// (ví dụ tích phân kiểm bằng nhiều điểm hơn, đạo hàm kiểm bằng sai phân đối xứng, hình thang bằng trung bình tổng trái và phải),
// rồi so với số ghi trong sách. Phủ khối so với `BLOCKS` của thư viện: thêm thẻ mới mà sách chưa dùng thì test hỏng.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { compileBook, type CompiledBook } from "../src/compiler/read-book";
import { BLOCKS } from "../src/core/blocks";
import { collectIds } from "../src/core/published";
import { createReaderGate, publishBook, type CanRead } from "../src/server/index";

const FOLDER = "books/calculus-models";
const BOOK = "calculus-models";
const FREE = ["preface", "how-to-test", "notation", "limit-idea", "sequence-limits", "continuity", "feature-checklist"];

let compiled: CompiledBook;
beforeAll(() => {
  compiled = compileBook(FOLDER);
}, 120_000);

/** Mọi chuỗi chữ và công thức trong một bài, nối lại; `{,}` (dấu phẩy thập phân trong công thức) viết lại thành `,`. */
function plain(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((item) => plain(item, out));
  else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["value", "tex"]) if (typeof record[key] === "string") out.push(record[key] as string);
    if (record["type"] === "code" && Array.isArray(record["lines"])) {
      for (const line of record["lines"] as { text: string }[][]) out.push(line.map((t) => t.text).join(""));
    }
    for (const child of Object.values(record)) plain(child, out);
  }
  return out;
}
const textOf = (lessonId: string): string => {
  const lesson = compiled.lessons.find((l) => l.id === lessonId);
  if (!lesson) throw new Error(`Không có bài ${lessonId}`);
  return plain(lesson.blocks).join(" ").replaceAll("{,}", ",");
};
/** Số thực viết theo kiểu sách: dấu phẩy thập phân, bỏ số 0 thừa ở cuối. */
const vn = (x: number, digits: number): string => x.toFixed(digits).replace(/\.?0+$/, "").replace(".", ",");

function tags(value: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => tags(item, found));
  else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (record["type"] === "block" && typeof record["tag"] === "string") found.add(record["tag"]);
    if (record["type"] === "ref") found.add("Ref");
    Object.values(record).forEach((child) => tags(child, found));
  }
  return found;
}

describe("sách kiểm thử đầy đủ: cấu trúc", () => {
  it("biên dịch không cảnh báo: 5 chương, 13 bài, 3 trang đầu, 3 trang cuối và danh sách định lý", () => {
    expect(compiled.warnings).toEqual([]);
    expect(compiled.book.id).toBe(BOOK);
    expect(compiled.book.chapters.map((c) => c.lessons.length)).toEqual([3, 3, 3, 3, 1]);
    expect(compiled.book.front?.map((p) => p.id)).toEqual(["preface", "how-to-test", "notation"]);
    expect(compiled.book.back?.map((p) => p.id)).toEqual(expect.arrayContaining(["glossary", "references", "feature-checklist", "theorem-list"]));
    expect(compiled.lessons).toHaveLength(20);
    expect(compiled.preview).toEqual(["limits", "preface", "how-to-test", "notation", "feature-checklist"]);
  });

  it("dùng mọi loại khối trong danh sách của thư viện, và thẻ dẫn chiếu Ref", () => {
    const used = tags(compiled.lessons);
    const missing = [...Object.keys(BLOCKS), "Ref"].filter((tag) => !used.has(tag));
    expect(missing, `thẻ chưa được dùng: ${missing.join(", ")}`).toEqual([]);
  });

  it("mã (id) không trùng và mọi bài có đủ mô tả", () => {
    const ids = collectIds(compiled.book, compiled.lessons);
    expect(new Set(ids).size).toBe(ids.length);
    const book = compiled.book as unknown as { subtitle?: string; authors?: string[]; description?: string[] | string; cover?: unknown };
    expect(book.subtitle).toBeTruthy();
    expect(book.authors?.length).toBeGreaterThan(0);
    expect(Array.isArray(book.description) ? book.description.length : String(book.description).split(/\n\s*\n/).length).toBe(2);
    expect(book.cover).toBeTruthy();
  });

  it("dùng đủ các loại tài sản: ảnh bìa, ảnh trong bài, ba mô phỏng HTML hoặc TypeScript, âm thanh", () => {
    const files = compiled.assets.map((a) => `${a.lessonId ?? "-"}:${path.extname(a.file)}`);
    expect(files).toContain("-:.png");
    expect(files).toContain("area:.png");
    const sims = compiled.assets.filter((a) => a.path.startsWith("simulations/"));
    expect(sims.map((a) => a.lessonId).sort()).toEqual(["molecules-solids", "molecules-solids", "pendulum", "pendulum", "tangent-line"]);
    expect(compiled.assets.some((a) => a.lessonId === "sound-waves" && a.file.endsWith(".wav"))).toBe(true);
  });

  it("có cả khối mã của các ngôn ngữ python, cpp, javascript, typescript và text", () => {
    const languages = new Set<string>();
    const walk = (v: unknown): void => {
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") {
        const r = v as Record<string, unknown>;
        if (r["type"] === "code" && typeof r["language"] === "string") languages.add(r["language"]);
        Object.values(r).forEach(walk);
      }
    };
    walk(compiled.lessons);
    for (const language of ["python", "cpp", "javascript", "typescript", "text"]) expect(languages.has(language), language).toBe(true);
  });
});

describe("sách kiểm thử đầy đủ: số liệu toán khớp tính toán độc lập", () => {
  const square = (x: number) => x * x;
  const sum = (n: number, k: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += square((i + k) / n);
    return s / n;
  };

  it("giới hạn: bảng giá trị gần 1, dãy $(2n+1)/n$ và $(3n^2+n)/(n^2+5)$", () => {
    const f = (x: number) => (x * x - 1) / (x - 1);
    const text = textOf("limit-idea");
    for (const x of [0.9, 0.99, 0.999, 1.001, 1.01, 1.1]) expect(text, `f(${x})`).toContain(vn(f(x), 3));
    expect(f(1 + 1e-7)).toBeCloseTo(2, 5);
    const seq = textOf("sequence-limits");
    for (const n of [1, 10, 100, 1000]) expect(seq).toContain(vn((2 * n + 1) / n, 3));
    expect((3 * 1e12 + 1e6) / (1e12 + 5)).toBeCloseTo(3, 5);
    expect(seq).toContain("3,00098"); // n = 1000
    expect((3 * 1e6 + 1000) / (1e6 + 5)).toBeCloseTo(3.00098, 5);
  });

  it("chia đôi nghiệm của $x^3+x-1$: bảng bốn bước và nghiệm gần đúng 0,6823", () => {
    const g = (x: number) => x ** 3 + x - 1;
    const text = textOf("continuity");
    let a = 0;
    let b = 1;
    for (let step = 0; step < 4; step++) {
      const m = (a + b) / 2;
      expect(text, `g(${m})`).toContain(vn(g(m), 6));
      if (g(a) * g(m) <= 0) b = m;
      else a = m;
    }
    expect([a, b]).toEqual([0.625, 0.6875]);
    for (let step = 0; step < 60; step++) {
      const m = (a + b) / 2;
      if (g(a) * g(m) <= 0) b = m;
      else a = m;
    }
    expect((a + b) / 2).toBeCloseTo(0.6823, 4);
    expect(text).toContain("0,6823");
    expect(g(0) < 0 && g(1) > 0).toBe(true);
  });

  it("đạo hàm: thương sai phân $2+h$, $x^3$ tại 2 là 12, quy tắc tích 4 và 79 (kiểm bằng sai phân đối xứng)", () => {
    const central = (f: (x: number) => number, x: number) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
    const tangent = textOf("tangent-line");
    for (const h of [0.1, 0.01, 0.001]) {
      expect((square(1 + h) - 1) / h).toBeCloseTo(2 + h, 6);
      expect(tangent).toContain(vn(2 + h, 3));
    }
    expect(central((x) => x ** 3, 2)).toBeCloseTo(12, 4);
    expect(tangent).toContain("f'(2) = 12");
    const F = (x: number) => (x * x + 1) * (x ** 3 - x);
    expect(central(F, 1)).toBeCloseTo(4, 4);
    expect(central(F, 2)).toBeCloseTo(79, 3);
    expect(textOf("derivative-rules")).toContain("79");
    // tiếp tuyến y = 2x - 1 tại x = 1 đi qua (1,1) và chạm parabol: hiệu x^2 - (2x - 1) = (x-1)^2 >= 0
    for (const x of [-2, 0, 0.5, 1, 3]) expect(square(x) - (2 * x - 1)).toBeCloseTo((x - 1) ** 2, 12);
  });

  it("tối ưu: hình chữ nhật chu vi 20 lớn nhất 25; rào ba cạnh 100 m lớn nhất 1250 tại x = 25 (dò lưới)", () => {
    let best = 0;
    let bestX = 0;
    for (let x = 0; x <= 10; x += 0.001) if (x * (10 - x) > best) [best, bestX] = [x * (10 - x), x];
    expect(best).toBeCloseTo(25, 4);
    expect(bestX).toBeCloseTo(5, 2);
    const text = textOf("optimization");
    let s = 0;
    let sx = 0;
    for (let x = 0; x <= 50; x += 0.01) if (x * (100 - 2 * x) > s) [s, sx] = [x * (100 - 2 * x), x];
    expect(s).toBeCloseTo(1250, 2);
    expect(sx).toBeCloseTo(25, 1);
    expect(text).toContain("1250");
    for (const x of [10, 20, 25, 30, 40]) expect(text).toContain(String(x * (100 - 2 * x)));
  });

  it("tích phân: tổng Riemann, hình thang, Simpson và nguyên hàm", () => {
    const area = textOf("area");
    for (const n of [4, 10, 100, 1000]) expect(area, `R_${n}`).toContain(vn(sum(n, 1), 7));
    expect(sum(4, 0)).toBeCloseTo(0.21875, 12);
    expect(area).toContain("0,21875");
    // 1/3 bằng điểm giữa với 100000 đoạn
    expect(sum(100000, 0.5)).toBeCloseTo(1 / 3, 9);
    const numerical = textOf("numerical-integration");
    const trapezoid = (sum(4, 0) + sum(4, 1)) / 2; // trung bình tổng trái và phải
    expect(trapezoid).toBeCloseTo(0.34375, 12);
    expect(numerical).toContain("0,34375");
    const simpson = (2 * sum(4, 0.5) + trapezoid) / 3; // Simpson = (2 điểm giữa + hình thang) / 3
    expect(simpson).toBeCloseTo(1 / 3, 12);
    expect(trapezoid - 1 / 3).toBeCloseTo(0.0104, 4);
    expect(sum(4, 1) - 1 / 3).toBeCloseTo(0.1354, 4);
    const ftc = textOf("fundamental-theorem");
    let total = 0;
    const N = 200000;
    for (let i = 0; i < N; i++) {
      const x = 1 + (i + 0.5) / N;
      total += (3 * x * x + 1) / N;
    }
    expect(total).toBeCloseTo(8, 6);
    expect(ftc).toContain("= 8");
    let sine = 0;
    for (let i = 0; i < N; i++) sine += (Math.sin(((i + 0.5) * Math.PI) / N) * Math.PI) / N;
    expect(sine).toBeCloseTo(2, 6);
    expect(ftc).toContain("= 2");
  });

  it("mô hình: con lắc, sóng âm, phân tử nước và hình lập phương", () => {
    const g = 9.81;
    const pendulum = textOf("pendulum");
    expect(2 * Math.PI * Math.sqrt(1 / g)).toBeCloseTo(2.006, 3);
    expect(2 * Math.PI * Math.sqrt(2 / g)).toBeCloseTo(2.837, 3);
    expect(pendulum).toContain("2,006");
    expect(pendulum).toContain("2,837");
    expect(Math.sqrt(2)).toBeCloseTo(1.414, 3);
    const sound = textOf("sound-waves");
    expect(1000 / 440).toBeCloseTo(2.27, 2);
    expect(343 / 440).toBeCloseTo(0.78, 2);
    expect(343 / 880).toBeCloseTo(0.39, 2);
    expect(sound).toContain("2,27");
    expect(sound).toContain("880");
    const solids = textOf("molecules-solids");
    expect(4 * Math.sqrt(2)).toBeCloseTo(5.657, 3);
    expect(2 * Math.sqrt(3)).toBeCloseTo(3.464, 3);
    expect(solids).toContain("5,657");
    expect(solids).toContain("3,464");
    expect(solids).toContain("0,9572");
    expect(solids).toContain("104,52");
  });

  it("bài tập tổng hợp: đáp án trong lời giải khớp tính độc lập", () => {
    const text = textOf("practice");
    const central = (f: (x: number) => number, x: number) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
    expect((square(2 + 1e-7) - 4) / 1e-7).toBeCloseTo(4, 4); // lim (x^2-4)/(x-2) = 4
    expect(central((x) => 3 * x * x - 5 * x + 1, 2)).toBeCloseTo(7, 4);
    expect(central((x) => x ** 3, 1)).toBeCloseTo(3, 4); // tiếp tuyến y = 3x - 2
    expect(3 * 1 - 2).toBe(1 ** 3);
    let top = -Infinity;
    for (let x = -5; x <= 5; x += 0.001) top = Math.max(top, -x * x + 4 * x + 1);
    expect(top).toBeCloseTo(5, 5);
    expect((5 - 2 / 1e8) / (2 + 7 / 1e16)).toBeCloseTo(2.5, 6);
    expect(sum(100000, 0.5) * 3).toBeCloseTo(1, 8); // a = 3
    const g = (x: number) => x ** 3 + x - 1;
    expect(g(0.65625)).toBeCloseTo(-0.0611, 4);
    const spaced = plain(compiled.lessons.find((l) => l.id === "practice")!.blocks).join(" ").replace(/\s+/g, " ");
    for (const piece of ["bằng 4", "f'(2) = 12 - 5 = 7", "3x - 2", "g(2) = -4 + 8 + 1 = 5", "\\dfrac{5}{2}", "a = 3", "[0{,}65625"]) expect(spaced).toContain(piece);
    expect(text.length).toBeGreaterThan(500);
  });
});

describe("sách kiểm thử đầy đủ: đăng, cổng đọc và tìm kiếm", () => {
  type User = "guest" | "buyer";
  const canRead: CanRead<User> = ({ user }) => user === "buyer";
  let work = "";
  let gate: ReturnType<typeof createReaderGate<User>>;
  beforeAll(async () => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-calculus-models-"));
    await publishBook(work, {
      book: compiled.book,
      lessons: compiled.lessons,
      assets: compiled.assets,
      preview: compiled.preview,
    });
    gate = createReaderGate<User>({ store: work, canRead });
  }, 60_000);
  afterAll(() => rmSync(work, { recursive: true, force: true }));

  it("đăng và đọc lại đúng: chương 1 và trang đầu sách miễn phí, bài còn lại khóa", async () => {
    const catalog = await gate.catalog(BOOK, "guest");
    expect(catalog.status).toBe("ok");
    if (catalog.status !== "ok") return;
    for (const id of FREE) expect(catalog.access[id], id).toBe("free");
    for (const id of ["tangent-line", "area", "pendulum", "practice", "glossary"]) expect(catalog.access[id], id).toBe("paid");
    const buyer = await gate.catalog(BOOK, "buyer");
    expect(buyer.status === "ok" && buyer.locked).toEqual([]);
    expect(await gate.lesson(BOOK, "limit-idea", "guest")).toMatchObject({ status: "ok" });
    expect(await gate.lesson(BOOK, "tangent-line", "guest")).toMatchObject({ status: "locked" });
    expect(await gate.lesson(BOOK, "tangent-line", "buyer")).toMatchObject({ status: "ok" });
  });

  it("khách không lấy được mô phỏng và âm thanh của bài khóa; người mua lấy được kèm tiêu đề bảo mật", async () => {
    const sims = compiled.assets.filter((a) => a.path.startsWith("simulations/"));
    expect(sims.length).toBe(5);
    for (const sim of sims) {
      expect(await gate.simulation(BOOK, sim.lessonId!, sim.file, "guest"), sim.path).toEqual({ status: "locked" });
      const ok = await gate.simulation(BOOK, sim.lessonId!, sim.file, "buyer");
      expect(ok.status, sim.path).toBe("ok");
      if (ok.status === "ok") expect(ok.headers["Content-Security-Policy"]).toContain("sandbox allow-scripts");
    }
    const audio = compiled.assets.find((a) => a.file.endsWith(".wav"))!;
    expect(await gate.media(BOOK, audio.lessonId!, audio.file, "guest")).toEqual({ status: "locked" });
    expect((await gate.media(BOOK, audio.lessonId!, audio.file, "buyer")).status).toBe("ok");
    const riemann = compiled.assets.find((a) => a.lessonId === "area" && a.file.endsWith(".png"))!;
    expect(await gate.asset(BOOK, "area", riemann.file, "guest")).toEqual({ status: "locked" });
    expect((await gate.asset(BOOK, "area", riemann.file, "buyer")).status).toBe("ok");
    expect((await gate.asset(BOOK, null, compiled.book.cover!.file, "guest")).status).toBe("ok");
  });

  it("khách không thấy chữ nào của bài khóa qua cổng (bài, xem nhanh, tìm kiếm)", async () => {
    const paidLessons = compiled.lessons.filter((l) => !FREE.includes(l.id));
    const secrets = new Set<string>();
    // Tên bài, tên chương nằm trong mục lục công khai nên không tính là bí mật.
    const open = JSON.stringify([compiled.book, ...compiled.lessons.filter((l) => FREE.includes(l.id))]);
    for (const lesson of paidLessons) {
      for (const text of plain(lesson.blocks)) if (text.length >= 18 && !open.includes(JSON.stringify(text).slice(1, -1))) secrets.add(text);
    }
    expect(secrets.size).toBeGreaterThan(50);
    const outputs: string[] = [];
    for (const lesson of paidLessons) outputs.push(JSON.stringify(await gate.lesson(BOOK, lesson.id, "guest")));
    for (const query of ["tiếp tuyến", "tích phân", "chu kỳ con lắc", "Simpson", "nước", "cực trị"]) outputs.push(JSON.stringify(await gate.search(BOOK, query, "guest")));
    outputs.push(JSON.stringify(await gate.preview(BOOK, "tangent-line", "def-derivative", "guest")));
    const joined = outputs.join("\n");
    for (const text of secrets) expect(joined, text).not.toContain(JSON.stringify(text).slice(1, -1));
  });

  it("tìm kiếm có dấu và không dấu ra cùng bài", async () => {
    const lessonsOf = async (query: string, user: User) => {
      const result = await gate.search(BOOK, query, user);
      if (result.status !== "ok") throw new Error(`${query}: ${result.status}`);
      return new Set(result.results.map((r) => r.lessonId));
    };
    for (const [withMarks, without, expected] of [
      ["đạo hàm", "dao ham", "tangent-line"],
      ["tích phân", "tich phan", "area"],
      ["giới hạn", "gioi han", "limit-idea"],
    ] as const) {
      const a = await lessonsOf(withMarks, "buyer");
      const b = await lessonsOf(without, "buyer");
      expect(a.has(expected), withMarks).toBe(true);
      expect(b.has(expected), without).toBe(true);
      expect([...a].sort()).toEqual([...b].sort());
    }
    // Khách: "giới hạn" vẫn tìm ra bài đọc thử; "đạo hàm" chỉ khớp tên bài và tên chương của bài khóa.
    expect((await lessonsOf("giới hạn", "guest")).has("limit-idea")).toBe(true);
    const guestRows = await gate.search(BOOK, "đạo hàm", "guest");
    expect(guestRows.status === "ok" && guestRows.results.every((r) => r.kind === "title" || r.kind === "chapter" || FREE.includes(r.lessonId))).toBe(true);
  });
});
