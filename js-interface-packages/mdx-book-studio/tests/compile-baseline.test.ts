// Test chặn lùi cho việc tối ưu tốc độ (kế hoạch docs/reviews/2026-12-02-reading-speed.md, mã S0).
// Mọi bước tối ưu (nhớ kết quả, nhớ hình trên đĩa, nạp ngôn ngữ theo nhu cầu...) được phép đổi THỜI GIAN, không được đổi
// KẾT QUẢ. Hai kiểm tra:
//   1. biên dịch hai lần cho kết quả giống hệt (không có thứ gì phụ thuộc giờ, thứ tự chạy hay lần chạy);
//   2. kết quả của mỗi cuốn khớp bản ghi trong tests/support/compile-baseline.json.
// Lần biên dịch ĐẦU của tiến trình phải giống lần sau: bộ tô màu mã từng có lỗi lần tô đầu tiên của C++ bỏ sót số (đã tránh
// ở src/lib/book/compiler/assets/highlight-code.ts, F3-B); nếu lỗi đó quay lại, test này hỏng ở `calculus-models`.
// Bản ghi là ảnh chụp (không phải đáp án độc lập): nó chỉ chứng minh "không đổi so với trước khi tối ưu", không chứng minh
// nội dung đúng (việc đó do các test của từng cuốn). Khi NỘI DUNG sách đổi có chủ ý, chạy `npm run perf -- --write-baseline`
// và đưa file bản ghi vào cùng commit. Khi chỉ làm tối ưu mà test này lệch thì đó là lỗi của bước tối ưu.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { fingerprint } from "./support/fingerprint";

const baseline = JSON.parse(readFileSync("tests/support/compile-baseline.json", "utf8")) as Record<string, string>;

describe("kết quả biên dịch không đổi khi tối ưu tốc độ", () => {
  it("bản ghi có đủ 8 cuốn mẫu", () => {
    expect(Object.keys(baseline).sort()).toEqual([
      "block-samples",
      "calculus-intro",
      "calculus-models",
      "derivative",
      "derivative-showcase",
      "fast-compute-showcase",
      "modern-sample",
      "notebook-sample",
    ]);
  });

  for (const folder of Object.keys(baseline)) {
    it(`${folder}: biên dịch hai lần giống hệt và khớp bản ghi`, () => {
      const bookDir = folder === "fast-compute-showcase" ? "examples/fast-compute-showcase" : `examples/books/${folder}`;
      const first = fingerprint(compileBook(bookDir));
      const second = fingerprint(compileBook(bookDir));
      // So từng phần để thông báo lỗi chỉ ra bài hay ảnh nào lệch.
      expect(second.parts).toEqual(first.parts);
      expect(first.all).toBe(baseline[folder]);
    }, 120_000);
  }
});
