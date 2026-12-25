# rev-055 — Hậu kiểm Trung hạn `plan-052`: Đối xứng 40/40 Canonical Domain Visuals & 7/7 Sơ đồ Tư duy

- **Ngày lập:** 2026-12-17
- **Tiền nhiệm (Trước đó):** [plan-052](../plans/plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [rev-054](rev-054_2026-12-17_hau-kiem-dong-bo-ngan-han-plan-051-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [plan-053](../plans/plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md)
- **Phạm vi:** `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`, `scripts/verify-interface-symmetry.mjs`

---

## 1. Kết quả theo giai đoạn

| GĐ | Nội dung | Kết quả |
|---|---|---|
| 1 | `mdx-book-studio` +9 `primitives/` (`BookRichMathText`, … `BookBeforeAfterCompare`) | ✅ |
| 2 | 7 sơ đồ `primitives/diagrams/` cho `remotion-studio` & `mdx-book-studio` (khớp `slidekit-studio`) | ✅ |
| 3 | `@webdocs/domain-visuals` 26 → 40 (+5 thống kê, +4 Toán, +3 Lý, +2 Hóa), +5 adapter, schema 40 | ✅ |
| 4 | 14 wrapper `Slide*`/`Video*`/`Book*`, `DomainFigureView`, 5 adapter engine trong `runFastDomainFigure`, Showcase remotion +14 | ✅ |
| 5 | Nâng cổng đối xứng (mục 14), chạy cổng kiểm chứng, báo cáo này | ✅ (kèm tồn đọng §3) |

## 2. Bằng chứng kiểm chứng

| Cổng | Kết quả |
|---|---|
| `domain-visuals`: `tsc`, `build`, `npm test` | PASS · 13/13 |
| `scripts/verify-interface-symmetry.mjs` (14 mục, mục 14 mới) | PASS · 40/40 `Slide*`/`Video*`/`Book*`, 7/7 `diagrams/` ở 3 studio |
| `slidekit-studio`: `tsc`, `build`, `npm test` | PASS · 120/120 |
| `remotion-studio`: `tsc`, `build:libs`, `build` | PASS |
| `remotion-studio`: `vitest run` toàn bộ | PASS · 19/19 file, **193/193** (§3.1 đã xử lý) |
| `mdx-book-studio`: `tsc`, `build`, vitest | PASS · 1186 test + 3 file test Wave 3 (đã bọc `it()` để vitest nhận diện) |
| `fastdocs` (`sync:mdx-books`, `typecheck`, `test`, clean `build`) | PASS · 62/62 test, `next build` PASS (sau khi xóa cache `.next` cũ giữ bản `mdx-books` 0.34.1 trước `plan-051`) |

> Không chạy Playwright Gate: không có script e2e khai báo trong `package.json` của 3 studio.

## 3. Tồn đọng & rủi ro

### 3.1. `remotion-studio` — `tests/lib/compute/jsCompute.test.tsx` (Đã xử lý ✅)
- Test "renders fastgeo & fastgraph SceneIR deterministically via FastSceneView" trước đây kỳ vọng `data-layer="entities"`, trong khi `entitiesToLayer()` tại `js-compute-packages/fastgeo/src/ir/index.ts` phát layer `id: 'geometry'`.
- Đã cập nhật assertion trong `jsCompute.test.tsx` sang `data-layer="geometry"`; chạy lại `vitest run` đạt **19/19 file, 193/193 test PASS**.

### 3.2. Bất đối xứng còn lại (không chặn)
- `Slide*`/`Book*` chưa có Showcase riêng cho component miền; chỉ `remotion-studio` có (368 mục).
- `FastSceneView` không đổi (render SceneIR); engine cho 14 component mới đi qua `runFastDomainFigure` của `mdx-book-studio`. `slidekit-studio`/`remotion-studio` chưa có đường adapter tương đương.
- 9 component thống kê mới trùng chức năng với bản native `Stat*` của remotion (`StatConfidenceIntervalPlot`, `StatDiscretePMFChart`, …). Đã phân biệt bằng nhãn "Canonical đa studio" trong Showcase; cần quy tắc ưu tiên dài hạn (xem plan-053).

### 3.3. Quy ước tên
- Lõi giữ hậu tố `*View` (ví dụ `UnitCircleView`); lớp bọc bỏ `View` (`SlideUnitCircle`, `VideoUnitCircle`, `BookUnitCircle`) — khớp cổng đối xứng.

## 4. Kết luận
Trung hạn **`plan-052` đạt mục tiêu 100%**:
- `mdx-book-studio` nâng cấp `primitives/` từ 8 → 17 component khoa học.
- Phổ cập **7/7 sơ đồ tư duy (`primitives/diagrams/`)** trên cả 3 studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`).
- Mở rộng lõi `@webdocs/domain-visuals` từ **26 → 40 Canonical Domain Visuals** và đồng bộ **40/40 `Slide*` | `Video*` | `Book*`** qua cổng đối xứng `scripts/verify-interface-symmetry.mjs` (14/14 mục PASS).
- `fastdocs` đồng bộ `mdx-books 0.34.1` mới nhất (`typecheck`, `62/62 test`, clean `next build` PASS).
- Không còn lỗi test tồn đọng trên 3 studio và `fastdocs`. Sẵn sàng chuyển sang dài hạn [plan-053](../plans/plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md).
