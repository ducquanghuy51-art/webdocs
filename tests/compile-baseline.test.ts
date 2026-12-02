// Test chặn lùi cho việc tối ưu tốc độ (kế hoạch docs/reviews/2026-12-02-reading-speed.md, mã S0).
// Mọi bước tối ưu (nhớ kết quả, nhớ hình trên đĩa, nạp ngôn ngữ theo nhu cầu...) được phép đổi THỜI GIAN, không được đổi
// KẾT QUẢ. Hai kiểm tra:
//   1. biên dịch hai lần cho kết quả giống hệt (không có thứ gì phụ thuộc giờ, thứ tự chạy hay lần chạy);
//   2. kết quả của mỗi cuốn khớp bản ghi trong tests/support/compile-baseline.json.
// LƯU Ý (lỗi có sẵn, phát hiện khi làm S0, CHƯA sửa vì ngoài kế hoạch): lần tô màu mã C++ đầu tiên trong một tiến trình
// bỏ sót một số (ví dụ `x - 1` ở bài "Hàm liên tục" của calculus-models: số `1` không được tô), từ lần thứ hai trở đi
// thì đúng. Vì vậy bản ghi và hai lần so sánh dưới đây đều lấy ở trạng thái "ấm": một lần biên dịch bỏ đi, rồi hai lần so.
// Bản ghi là ảnh chụp (không phải đáp án độc lập): nó chỉ chứng minh "không đổi so với trước khi tối ưu", không chứng minh
// nội dung đúng (việc đó do các test của từng cuốn). Khi NỘI DUNG sách đổi có chủ ý, chạy `npm run perf -- --write-baseline`
// và đưa file bản ghi vào cùng commit. Khi chỉ làm tối ưu mà test này lệch thì đó là lỗi của bước tối ưu.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { compileBook } from "../src/compiler/read-book";
import { fingerprint } from "./support/fingerprint";

const baseline = JSON.parse(readFileSync("tests/support/compile-baseline.json", "utf8")) as Record<string, string>;

describe("kết quả biên dịch không đổi khi tối ưu tốc độ", () => {
  it("bản ghi có đủ 5 cuốn mẫu", () => {
    expect(Object.keys(baseline).sort()).toEqual([
      "block-samples",
      "calculus-intro",
      "calculus-models",
      "derivative",
      "derivative-showcase",
    ]);
  });

  for (const folder of Object.keys(baseline)) {
    it(`${folder}: biên dịch (đã ấm) hai lần giống hệt và khớp bản ghi`, () => {
      compileBook(`books/${folder}`); // lần "nguội", bỏ đi (xem lưu ý ở đầu file)
      const first = fingerprint(compileBook(`books/${folder}`));
      const second = fingerprint(compileBook(`books/${folder}`));
      // So từng phần để thông báo lỗi chỉ ra bài hay ảnh nào lệch.
      expect(second.parts).toEqual(first.parts);
      expect(first.all).toBe(baseline[folder]);
    }, 120_000);
  }
});
