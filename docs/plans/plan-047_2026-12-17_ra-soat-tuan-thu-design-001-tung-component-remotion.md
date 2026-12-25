# Kế hoạch Rà soát Sự Tuân thủ `design-001` cho Từng Thành phần của `remotion-studio` (`plan-047`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ **296 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/` (`core/`, `primitives/`, `layouts/`, `video/`, `compute/`, `domains/`)
- **Tài liệu chuẩn đối chiếu:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md)
- **Tiền nhiệm (Trước đó):** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-046](plan-046_2026-12-17_mo-rong-nhom-ly-thuyet-va-dinh-ly-28-templates.md)
- **Kế nhiệm (Tiếp theo):** [rev-041](rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md) *(Chuỗi báo cáo rà soát `rev-041` → `rev-047` trong `docs/reviews/`)*
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–7 — **296/296 tệp**: 208 Đạt, 85 Refine, 3 Redesign · [rev-041](../reviews/rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md)..[rev-047](../reviews/rev-047_2026-12-17_tong-hop-tuan-thu-design-001-toan-thu-vien-remotion.md))

---

## 1. Phương pháp & Bộ 7 Tiêu chí Chấm điểm `design-001` (T1–T7)

Mỗi giai đoạn kết hợp **2 lớp kiểm tra**:
1. **Quét tĩnh tự động 100% tệp trong phân khu:** Kiểm tra phát hiện màu hardcode (`#hex`, `rgb(...)`, `rgba(...)` ngoài `toRgba`), thiếu `useVideoTheme()`, thiếu `useRenderCapabilities()` / `reducedMotion`, thiếu `fontVariantNumeric: 'tabular-nums'` ở số liệu, `slice()` cắt cứng dữ liệu, chuỗi chưa chuẩn hóa `.normalize('NFC')`, và lỗi import chéo.
2. **Đánh giá từng component theo bộ 4 skill trong `design-001`** (`impeccable` chủ đạo + `frontend-design` + `ui-ux-pro-max` + `design-system`) qua 7 tiêu chí:

| Mã | Tiêu chí đối chiếu theo `design-001` | Mức chấm |
| :---: | :--- | :--- |
| **T1** | **Tokens & Theme (4 `CanonicalThemeId`):** Dùng `useVideoTheme()` (`colors`, `layout`, `effects`), 0 hardcode màu sáng/tối. | `Đạt` / `Lỗi` / `N/A` |
| **T2** | **Typography, Tiếng Việt NFC & KaTeX:** Dùng `theme.typography.*`, `tabular-nums` cho số động, `.normalize('NFC')`, không cắt dấu tiếng Việt, LaTeX qua KaTeX (`trust: false`). | `Đạt` / `Lỗi` / `N/A` |
| **T3** | **Surface Mode & Chống 5 dấu hiệu AI-Template:** Đúng chế độ `Read` / `Experience` / `Operate` / `Persuade`; 1 điểm nhấn chính, không lặp "SaaS-card kit" hay nhãn `01/02/03` vô nghĩa. | `Đạt` / `Cần chỉnh` |
| **T4** | **Đa tỷ lệ 16:9 / 9:16 & Safe-Area:** Không tràn chữ hay vỡ lưới khi co về dọc; tôn trọng `StageContext.safeInsets`. | `Đạt` / `Cần chỉnh` |
| **T5** | **Hiệu năng & Phòng thủ Edge-Case:** Tôn trọng `reducedMotion`, hỗ trợ `quality="fast"` (tắt blur/noise nặng), chịu được mảng rỗng / `NaN`. | `Đạt` / `Lỗi` |
| **T6** | **Phân tầng & Không trùng lặp:** Đúng vai trò ngăn (`core`/`primitives`/`layouts`/`video`/`domains`), không trùng chức năng với ngăn khác (Mục 6.5 `remotion-studio/AGENTS.md`). | `Đạt` / `Trùng` |
| **T7** | **Phân loại Hành động:** `✅ Đạt` · `🔧 Refine` *(tinh chỉnh lỗi cụ thể)* · `🎨 Redesign` *(tái thiết kế)* kèm lệnh `impeccable` đề xuất (`typeset`, `colorize`, `distill`, `layout`, `animate`, `harden`, `adapt`). | Kết luận |

---

## 2. Lộ trình 7 Giai đoạn Rà soát & Báo cáo vào `docs/reviews/`

| Giai đoạn | Phạm vi kiểm tra chi tiết | Số tệp `.tsx` | Tệp báo cáo đầu ra (`docs/reviews/`) | Trạng thái |
| :---: | :--- | :---: | :--- | :---: |
| **GĐ 1** | **`core/` (20) + `layouts/` (5) + `compute/` (2):** Runtime contexts, 10 transitions, 5 orchestration/SVG, 5 `*Frame` layouts, `FastSceneView`, `FastTableView`. | **27** | [rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md](../reviews/rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md) | [x] ✅ Hoàn tất (23 Đạt, 4 Refine) |
| **GĐ 2** | **`primitives/`:** `typography/` (13), `overlays/` (7), `surfaces/` (3), `effects/` (17), `code/` (1), `media/` (1). | **42** | [rev-042_2026-12-17_ra-soat-design-001-primitives.md](../reviews/rev-042_2026-12-17_ra-soat-design-001-primitives.md) | [x] ✅ Hoàn tất (36 Đạt, 6 Refine) |
| **GĐ 3** | **`video/`:** `stage/` (6), `navigation/` (7), `themes/` (1), `templates/shared/` (1), `opening/` (4), `theory/` (6), `analysis/` (6), `practice/` (6), `stem/` (6). | **45** | [rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md](../reviews/rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md) | [x] ✅ Hoàn tất (12 Đạt, 30 Refine, 3 Redesign) |
| **GĐ 4** | **`domains/math/`:** `fastgeo/` (15), `fastcalc/` (25), `fastgraph/` (9), `space3d/` (9), `standalone/` (7), `shared/` (2), `contexts/` (3), 6 `Video*`. | **76** | [rev-044_2026-12-17_ra-soat-design-001-domains-math.md](../reviews/rev-044_2026-12-17_ra-soat-design-001-domains-math.md) | [x] ✅ Hoàn tất (68 Đạt, 8 Refine) |
| **GĐ 5** | **`domains/physics/` (33) + `domains/chemistry/` (24):** Toàn bộ các gói `fast*`, `standalone/`, `contexts/`, và 12 `Video*`. | **57** | [rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md](../reviews/rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md) | [x] ✅ Hoàn tất (43 Đạt, 14 Refine) |
| **GĐ 6** | **`domains/charts/` (33) + `domains/code/` (16):** `general/` (12), `faststats/` (16), 5 `Video*`; `code/standalone/` (12), `contexts/` (1), 3 `Video*`. | **49** | [rev-046_2026-12-17_ra-soat-design-001-domains-charts-code.md](../reviews/rev-046_2026-12-17_ra-soat-design-001-domains-charts-code.md) | [x] ✅ Hoàn tất (26 Đạt, 23 Refine) |
| **GĐ 7** | **Tổng hợp Toàn thư viện (296/296 tệp):** Thống kê tỷ lệ đạt chuẩn T1–T7 theo từng nhóm, xếp hạng ưu tiên `P0 / P1 / P2` để lập kế hoạch tái thiết kế tiếp theo. | **296** | [rev-047_2026-12-17_tong-hop-tuan-thu-design-001-toan-thu-vien-remotion.md](../reviews/rev-047_2026-12-17_tong-hop-tuan-thu-design-001-toan-thu-vien-remotion.md) | [x] ✅ Hoàn tất (208 Đạt, 85 Refine, 3 Redesign) |

---

## 3. Quy ước Chuẩn cho mỗi Tệp Báo cáo `rev-041` .. `rev-047`

Mỗi báo cáo trong `docs/reviews/` bắt buộc đảm bảo 4 phần:
1. **Header chuỗi tài liệu:** Ghi rõ `Tiền nhiệm` (`design-001`, `plan-047`, và `rev-*` giai đoạn trước) và `Kế nhiệm` (`rev-*` giai đoạn sau).
2. **Kết quả quét tĩnh tự động:** Liệt kê chính xác số lỗi hardcode màu, thiếu `useVideoTheme`, thiếu `reducedMotion` / `quality="fast"`, thiếu `tabular-nums`, hoặc cắt chuỗi cứng.
3. **Bảng đánh giá từng tệp `.tsx` (100% không bỏ sót):** Mỗi hàng là **1 component/tệp cụ thể** kèm điểm `T1–T7` và ghi chú ngắn gọn bằng chứng dòng code thực tế.
4. **Danh sách khuyến nghị hành động:** Gom theo 2 nhóm `🔧 Refine` và `🎨 Redesign` kèm lệnh `impeccable` / `ui-ux-pro-max` tương ứng.
