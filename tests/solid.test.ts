// M5 nhóm 4: hình lập phương 3D dựng bằng fastgeo. Đáp án là sự thật hình học của khối lập phương,
// không lấy từ kết quả của chính mã đang kiểm.
import { describe, expect, it } from "vitest";

import { compileBook } from "../src/compiler/read-book";
import { checkSelfContained } from "../src/compiler/read-simulation";
import { CUBE_POINTS, CUBE_SIDE, renderCube } from "../books/block-samples/chapter-01/08-3d-molecules/cube-figure";

const minus = (a: readonly number[], b: readonly number[]) => a.map((c, i) => c - b[i]!);
const cross = (u: number[], v: number[]) => [u[1]! * v[2]! - u[2]! * v[1]!, u[2]! * v[0]! - u[0]! * v[2]!, u[0]! * v[1]! - u[1]! * v[0]!];

describe("hình lập phương ABCD.EFGH", () => {
  it("mặt cắt chéo ACGE là hình chữ nhật diện tích a²√2", () => {
    const P = CUBE_POINTS;
    const ac = minus(P.C!, P.A!);
    const ae = minus(P.E!, P.A!);
    expect(ac[0]! * ae[0]! + ac[1]! * ae[1]! + ac[2]! * ae[2]!).toBe(0); // AC vuông góc AE
    expect(minus(P.G!, P.E!)).toEqual(ac); // EG song song và bằng AC: hình bình hành
    const area = Math.hypot(...cross(ac, ae));
    expect(area).toBeCloseTo(CUBE_SIDE ** 2 * Math.SQRT2, 10);
  });

  it("nhìn từ mọi hướng thường, có đúng 3 cạnh khuất (nét đứt) gặp nhau ở một đỉnh, và 8 nhãn đỉnh", () => {
    for (const [azimuth, elevation] of [[40, 25], [220, 25], [40, -25], [130, 50]] as const) {
      const svg = renderCube(azimuth, elevation);
      const hidden = [...svg.matchAll(/<path d="M ([\d.-]+) ([\d.-]+) L ([\d.-]+) ([\d.-]+)"[^>]*stroke-dasharray/g)].map((m) => [`${m[1]},${m[2]}`, `${m[3]},${m[4]}`]);
      expect(hidden).toHaveLength(3);
      const shared = hidden[0]!.filter((p) => hidden.every((edge) => edge.includes(p)));
      expect(shared).toHaveLength(1);
      expect(svg.match(/<text/g)).toHaveLength(8);
    }
  });
});

describe("mô phỏng 3D trong sách mẫu", () => {
  it("gom được cùng fastgeo, tự đủ và dưới 2 MB", () => {
    const result = compileBook("books/block-samples");
    const lesson = result.lessons.find((l) => l.id === "sample-3d-molecules")!;
    expect(JSON.stringify(lesson)).toContain("sim-cube");
    const sims = [...result.assets.values()].filter((a) => a.lessonId === "sample-3d-molecules");
    expect(sims).toHaveLength(2);
    for (const sim of sims) {
      expect(sim.bytes.length).toBeLessThan(2 * 1024 * 1024);
      expect(checkSelfContained(sim.bytes.toString("utf8"))).toBeUndefined();
    }
  }, 60_000);
});
