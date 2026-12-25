// M5 nhóm 4: ví dụ phân tử nước 3D. Đáp án lấy từ số liệu thực nghiệm của phân tử nước
// (độ dài O-H 0,9572 Å, góc H-O-H 104,52 độ), không từ kết quả của mã đang kiểm.
import { describe, expect, it } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { checkSelfContained } from "../src/lib/book/compiler/assets/read-simulation";
import { WATER_XYZ } from "../examples/books/block-samples/chapter-01/08-3d-molecules/water-data";

function parseXyz(text: string) {
  const [countLine, , ...rows] = text.trim().split("\n");
  const atoms = rows.map((row) => {
    const [element, x, y, z] = row.trim().split(/\s+/);
    return { element: element!, p: [Number(x), Number(y), Number(z)] as const };
  });
  expect(atoms).toHaveLength(Number(countLine));
  return atoms;
}
const dist = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!);

describe("dữ liệu phân tử nước", () => {
  it("một O và hai H; độ dài O-H và góc H-O-H khớp số liệu thực nghiệm", () => {
    const atoms = parseXyz(WATER_XYZ);
    expect(atoms.map((a) => a.element)).toEqual(["O", "H", "H"]);
    const [o, h1, h2] = atoms as [(typeof atoms)[0], (typeof atoms)[0], (typeof atoms)[0]];
    expect(dist(o.p, h1.p)).toBeCloseTo(0.9572, 2); // sai số dưới 0,005 Å (0,5%)
    expect(dist(o.p, h2.p)).toBeCloseTo(0.9572, 2);
    const v1 = h1.p.map((c, i) => c - o.p[i]!);
    const v2 = h2.p.map((c, i) => c - o.p[i]!);
    const cos = (v1[0]! * v2[0]! + v1[1]! * v2[1]! + v1[2]! * v2[2]!) / (Math.hypot(...v1) * Math.hypot(...v2));
    const angle = (Math.acos(cos) * 180) / Math.PI;
    expect(Math.abs(angle - 104.52)).toBeLessThan(0.5);
  });
});

describe("mô phỏng phân tử trong sách mẫu", () => {
  it("gom được cùng 3Dmol.js, tự đủ và dưới 2 MB", () => {
    const result = compileBook("examples/books/block-samples");
    const lesson = result.lessons.find((l) => l.id === "sample-3d-molecules")!;
    expect(JSON.stringify(lesson)).toContain("sim-water");
    const sims = [...result.assets.values()].filter((a) => a.lessonId === "sample-3d-molecules");
    expect(sims).toHaveLength(1); // phân tử nước
    const water = sims.find((sim) => sim.bytes.toString("utf8").includes("3Dmol"));
    expect(water).toBeDefined();
    expect(water!.bytes.length).toBeLessThan(2 * 1024 * 1024);
    expect(checkSelfContained(water!.bytes.toString("utf8"))).toBeUndefined();
  }, 60_000);
});
