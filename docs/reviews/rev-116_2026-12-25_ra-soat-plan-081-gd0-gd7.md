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

## Chưa đạt lúc rà, đã sửa cùng ngày

1. CI chưa từng chạy vì workflow chưa có trên `master` và kích hoạt `push` ghi `main`. Đã sửa nhánh kích hoạt; job `gates` đạt trên [PR #1](https://github.com/ducquanghuy51-art/webdocs/pull/1). Kích hoạt khi push vào `master` chỉ được thấy sau khi merge.
2. `remotion-studio`: `build:libs` thất bại với 321 lỗi TS do thư viện import vòng nhau. Nay sinh tệp kiểu trong một lần chạy, đầu ra ở `dist-libs/`.
3. `npm ci` ở `remotion-studio` và `slidekit-studio` lỗi ERESOLVE. Đã nâng `esbuild` lên `^0.28.0`.

Sau khi sửa: `build:libs`, lint, test, build của `remotion-studio`; lint, test, build, `verify:lib`, `verify:geometry` của `slidekit-studio`; `verify:interface-symmetry` đều đạt.

## Không áp dụng vì không phát hành

- Migration notes, nâng `3.0.0`, publish, `releaseAcknowledgement`. `npm run release:check` vẫn trượt do bốn dự án còn `pending`; không cổng nào khác phụ thuộc lệnh này.
- Lỗi đóng gói, ghi lại để không quên nếu sau này phát hành: cả 12 gói không khai `files`, nên tệp đóng gói thiếu `dist/` và cài về không dùng được. Trong kho không ảnh hưởng vì dùng đường dẫn `file:`.

## Ngoài phạm vi rà soát

- plan-080 đã dừng và được thay bằng plan-082/083/084; các ô chưa tích của nó giữ nguyên.
- plan-085 (Claude Cloud) không thuộc các giai đoạn của plan-081.
- GĐ8 chưa bắt đầu.
