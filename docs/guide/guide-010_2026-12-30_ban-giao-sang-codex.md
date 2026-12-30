# guide-010: Bàn giao công việc sang Codex (30/12/2026)

## 1. Đang ở đâu

- **Nhánh làm việc:** `claude/trusting-volta-enuo1k`. Nhánh mặc định `master` chưa có công việc này (kém hơn 500 commit). Chưa có pull request.
- **Kế hoạch đang chạy:** [plan-087](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md), chuẩn hóa hệ Interface ba studio. **Chưa đóng.**
- **Chuẩn phải đạt:** [guide-008](guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md). Cách thêm hình và template: [guide-009](guide-009_2026-12-26_them-hinh-va-template-moi.md).
- **Biên bản mới nhất:** [rev-122](../reviews/rev-122_2026-12-26_nghiem-thu-plan-087-vong-2.md), nghiệm thu vòng 2, kết luận không đạt.

Sau rev-122, đợt sửa 7 đã sửa các lỗi nặng và cao. Build và test của `domain-visuals`, `studio-shell`, `scene-renderer` và ba studio đạt, `interface:check` xanh. **Các cổng trình duyệt chưa chạy lại và chưa nghiệm thu lại.** `fastdocs`, `js-compute-packages` không được chạy lại trong đợt này.

## 2. Việc còn lại, theo thứ tự

1. Chạy lại 7 cổng trình duyệt trên trạng thái hiện tại: `source`, `open` (thêm một lượt `--mode build`), `shell`, `a11y`, `theme`, `geometry`, `mutations`. Lệnh: `npm run interface-gates -- <cổng>`.
2. Đối chiếu rev-122, phụ lục N1–N4, với mã hiện tại: lỗi trung bình và thấp nào còn, rồi sửa.
3. Dọn hai sổ lỗi: `scripts/interface-gates/known-issues.json` và sổ của `interface:check`. Sổ chỉ được ngắn đi.
4. Chạy `node scripts/verify-lists-shrink.mjs --base b94112c` (`b94112c` là mốc so của rev-121).
5. Thẻ JSX của Remotion còn dùng alias `@lib/...` trong mã cho sao chép.
6. Nghiệm thu lại độc lập, ghi `docs/reviews/rev-123_...`. Điều kiện đóng ghi trong plan-087.

## 3. Quyết định chủ dự án đã chốt

- Chữ ngoài tiêu điểm của `SlideFocusSpotlightLens` và `VideoSpotlightMask` là làm tối trang trí, được miễn tương phản.
- Màn Ví dụ lệch khung 0,89–0,90% (trên ngưỡng 0,5%) là ngoại lệ, vì mỗi studio phân nhóm một kiểu.
- Tứ phân vị tính theo cách của sách giáo khoa.

## 4. Đang chờ chủ dự án quyết (đừng tự quyết)

- Số rút gọn còn hiện kiểu Anh (`14.5k`, `2.4M`, `94.6%`). Đổi sang dấu phẩy phải sửa test có sẵn.
- Thẻ Primitives của Remotion đã bỏ tên nhóm để khớp chiều cao; muốn giữ thì phải sửa test.
- Thẩm mỹ: rev-122 chấm 87 / 89 / 86, ngưỡng 90. “Đạt” chỉ ghi khi chủ dự án xác nhận.

## 5. Nợ ngoài phạm vi plan-087

- `CLAUDE.md` ở gốc còn trỏ plan-081/083.
- Tám video khoa học `Fast*` và fast-compute-showcase chưa được phân công.
- `faststats` còn ném `TypeError` thô; `adaptDatasetToBoxGroup` định nghĩa tứ phân vị riêng.
- `fastdocs`: chủ dự án chưa xác nhận “Đạt” cho phông; hỏi trước khi sửa `MdxReaderShell.tsx`.

## 6. Quy tắc làm việc

- Đọc [AGENTS.md](../../AGENTS.md) ở gốc và `AGENTS.md` của dự án đang sửa.
- Sửa lan sang dự án khác thì hỏi trước: sửa gì, file nào, vì sao.
- Không nới ngưỡng, không thêm vùng che, không sửa test có sẵn để cho đạt; cần sửa test thì hỏi.
- Không giữ lớp tương thích (alias cũ, fallback).
- Không sửa `AGENTS.md`, `CLAUDE.md` khi chưa được đồng ý. Không merge vào `master` và không đăng sách khi chưa được yêu cầu.
- Trả lời chủ dự án bằng tiếng Việt, mỗi báo cáo kết thúc bằng một đề xuất bước tiếp theo, chờ “Ok” rồi mới làm.
- Sau mỗi đợt, ghi bàn giao vào cuối plan-087 và giữ bảng `docs/plans/README.md` khớp.

## 7. Môi trường

Node từ 22.18. Cài: `npm run cloud:setup` (cài theo lockfile và xây thư viện dùng chung; đã chạy thử đạt trên bản clone mới ngày 30/12/2026). Cổng trình duyệt cần Playwright cài chung, không nằm trong lockfile:

```bash
npm i -g playwright@1.63.0
playwright install --with-deps chromium
```

Kiểm toàn bộ: `npm run cloud:check` (lâu; chạy riêng từng gói khi đang phát triển). CI chỉ chạy khi có pull request hoặc push vào `master`.
