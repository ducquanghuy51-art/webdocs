// F3-B của docs/reviews/2026-12-02-reading-speed.md: tô màu mã ở LẦN ĐẦU của một ngôn ngữ phải giống các lần sau.
// Lỗi có sẵn của bộ tô màu: lần tô đầu tiên của C++ bỏ sót mẩu (số `1` trong `x - 1` không được đánh dấu là số).
// Mỗi file test có mô-đun riêng nên ở đây `highlightCode` chưa từng chạy: đúng điều kiện "lần đầu".
// Đáp án lấy từ chữ trong mã, không từ kết quả của bộ tô màu: số `1` phải thành một mẩu riêng loại `number`.
import { describe, expect, it } from "vitest";

import { highlightCode } from "../src/lib/book/compiler/assets/highlight-code";

const CPP = "double g(double x) { return x * x * x + x - 1; }";

describe("tô màu mã lần đầu giống lần sau", () => {
  it("C++: số 1 ở lần tô đầu tiên được đánh dấu là số", () => {
    const first = highlightCode(CPP, "cpp");
    const second = highlightCode(CPP, "cpp");
    expect(first).toEqual(second);
    expect(first[0]).toContainEqual({ text: "1", kind: "number" });
  });

  it("ngôn ngữ khác cũng đúng ngay lần đầu", () => {
    const cases: [Parameters<typeof highlightCode>[1], string, string][] = [
      ["python", "def f(x):\n    return x - 1\n", "1"],
      ["javascript", "const f = (x) => x - 1;", "1"],
      ["typescript", "const f = (x: number) => x - 1;", "1"],
      ["c", "int f(int x) { return x - 1; }", "1"],
      ["java", "class A { int f(int x) { return x - 1; } }", "1"],
    ];
    for (const [language, code, number] of cases) {
      const first = highlightCode(code, language);
      expect(highlightCode(code, language)).toEqual(first);
      expect(first.flat()).toContainEqual({ text: number, kind: "number" });
    }
  });
});
