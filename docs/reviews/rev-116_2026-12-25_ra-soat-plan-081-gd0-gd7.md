# rev-116 — Rà soát plan-081 Giai đoạn 0 đến 7 (2026-12-25)

**Phạm vi:** [plan-081](../plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) và các kế hoạch con plan-082, plan-083, plan-084. Chủ dự án xác định 12 gói **chỉ dùng trong kho này**.

## Đã chạy lại

| Kiểm tra | Kết quả |
|---|---|
| `build:all`, `verify:gates` | 17/17 cổng đạt |
| Test 12 gói | 350 đạt, 0 lỗi, 0 bỏ qua |
| Catalog | 0 `typeName: unknown`; 1261/1261 API chạy được |
| `downstream:verify` | đạt: 4 dự án, 165 file import |
| Tìm đường cũ trong mã nguồn | không còn adapter, `@deprecated` hay `normalizeSceneInput` |

GĐ0 và GĐ1 là bản ghi tại thời điểm làm, không chạy lại được. Các mục trình duyệt của GĐ4 và GĐ6 dựa vào cổng `browser`, không thử tay lại.

## Chưa đạt

1. **CI chưa từng chạy.** `js-compute-gates.yml` chưa có trên `master` (nhánh mặc định), chưa có PR, và kích hoạt `push` ghi `main`. plan-084 ghi có kiểm tra ngân sách trong CI: đã bỏ tích.
2. `remotion-studio`: `npm run build:libs` thất bại, 321 lỗi TS (215 TS6059, 106 TS2307). Lỗi có từ trước đợt cutover. Lệnh còn sinh tệp `.d.ts` và `dist` lẫn vào `src/lib`.
3. `npm ci` ở `remotion-studio` và `slidekit-studio` lỗi ERESOLVE.

Mục 2 và 3 không phải ô nào trong plan-081, nhưng ảnh hưởng tới việc dựng lại hai studio từ đầu.

## Không áp dụng vì không phát hành

- Migration notes, nâng `3.0.0`, publish, `releaseAcknowledgement`. `npm run release:check` vẫn trượt do bốn dự án còn `pending`; không cổng nào khác phụ thuộc lệnh này.
- Lỗi đóng gói, ghi lại để không quên nếu sau này phát hành: cả 12 gói không khai `files`, nên tệp đóng gói thiếu `dist/` và cài về không dùng được. Trong kho không ảnh hưởng vì dùng đường dẫn `file:`.

## Ngoài phạm vi rà soát

- plan-080 đã dừng và được thay bằng plan-082/083/084; các ô chưa tích của nó giữ nguyên.
- plan-085 (Claude Cloud) không thuộc các giai đoạn của plan-081.
- GĐ8 chưa bắt đầu.
