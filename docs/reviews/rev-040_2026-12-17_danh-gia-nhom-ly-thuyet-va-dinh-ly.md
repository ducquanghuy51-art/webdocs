# Đánh giá Chi tiết Nhóm Lý thuyết & Định lý (`templates-theory`) (`rev-040`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/video/templates/theory/` (`VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoKeyTakeawayQuoteScene`, `VideoTheoremProofScene`) — đã đối chiếu chéo toàn bộ `src/lib/` (`core/`, `layouts/`, `primitives/`, `domains/`, `video/templates/`) theo quy tắc Mục 6.5 `AGENTS.md`
- **Tiền nhiệm (Trước đó):** [rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md](rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chủ dự án duyệt lập `plan-*` nâng cấp `templates/theory/`)*

---

## 1. Hiện trạng & Ràng buộc Kiến trúc

Nhóm **`Lý thuyết & Định lý` (`templates-theory`)** hiện có **4 Canonical Scene Templates** nằm trong bộ **26 `Video*Scene`** đối xứng giữa 3 studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`) theo `guide-004`:
1. `VideoConceptDefinitionScene` (94 dòng) — Định nghĩa khái niệm + công thức + ký hiệu.
2. `VideoIntuitionAnalogyScene` (102 dòng) — Cầu nối Trực giác đời thường → Mô hình hình thức.
3. `VideoKeyTakeawayQuoteScene` (67 dòng) — Trích dẫn / Luận điểm trọng tâm.
4. `VideoTheoremProofScene` (85 dòng) — Phát biểu định lý + tóm tắt + các bước chứng minh.

---

## 2. Những Hạn chế & Thiếu sót Nghiêm trọng Hiện tại

### 2.1. Hạn chế trong 4 Template hiện có
1. **Không render LaTeX — Toàn bộ công thức dùng `fontFamily: 'monospace'` thô:**
   - `VideoConceptDefinitionScene` (`formulaText`, `notations[].symbol`), `VideoIntuitionAnalogyScene` (`formalModel`), và `VideoTheoremProofScene` (`statement`, `proofSteps`) đều render text/Unicode thuần (`s₀`, `lim_{Δt→0}`, `∇f(x)ᵀ`). Không hiển thị được phân số, tích phân, giới hạn, ma trận hay công thức Toán/Lý/Hóa chuẩn.
2. **Khóa cứng số lượng phần tử (`slice(0, 3)` / `slice(0, 4)`):**
   - `VideoConceptDefinitionScene` cắt ở `notations.slice(0, 3)` trên lưới `repeat(3, ...)`.
   - `VideoIntuitionAnalogyScene` cắt ở `mappings.slice(0, 3)`.
   - `VideoTheoremProofScene` cắt ở `proofSteps.slice(0, 4)` — không đủ cho các chứng minh 5–6 bước hoặc chứng minh 2 chiều.
3. **Thiếu `activeStepIndex` (spotlight bước đang giảng) & `visual` slot:**
   - Trong video giảng lý thuyết, khi giảng viên nói tới bước $k$ của chứng minh hoặc vừa phát biểu định lý vừa chỉ vào hình vẽ (`GeometryCanvas`, `CalcCoordinatePlane`), 4 template hiện tại **chưa có cơ chế làm nổi bước đang giảng** và **chưa có khe cắm `visual` 2 cột**.
4. **Chưa tận dụng các atomic primitives sẵn có:**
   - Đã có `RichMathText`, `CalloutBox`, `BulletRevealList` trong `@lib/primitives` nhưng 4 template vẫn tự render `<div>` thô.

### 2.2. Thiếu sót về Kịch bản Lý thuyết (Đã đối chiếu toàn bộ `src/lib/` để tránh trùng lặp)
> *Lưu ý rà soát chéo:* Không đề xuất tạo mới các dạng đã có ở ngăn khác như `ComparisonFrame` / `VideoSplitComparisonScene` (so sánh), `VideoStepDerivationScene` / `AlgStepDerivation` (biến đổi đại số), hay `VideoPillarGridScene` (lưới trụ cột).

Các kịch bản Lý thuyết thực sự đang **thiếu** gồm:
1. **Cấu trúc Chứng minh Quy nạp & Phản chứng:** `VideoTheoremProofScene` mới chỉ có list tuyến tính 1..4, chưa hỗ trợ trực quan **Quy nạp** (*Bước cơ sở $n=1$ → Giả thiết quy nạp $n=k$ → Bước quy nạp $n=k+1$*) hay **Phản chứng** (*Giả sử $\neg P$ → Mâu thuẫn $\bot$ → Kết luận $P$*).
2. **Hệ quả, Điều kiện áp dụng & Phản ví dụ (Boundary & Counterexample):** Ngay sau định lý, người học cần thấy rõ **giả thiết bắt buộc**, **hệ quả trực tiếp**, và **1 phản ví dụ** khi vi phạm điều kiện.
3. **Hệ Tiên đề & Bảng Tính chất Toán/Lý:** Trình bày bộ $N$ tính chất/tiên đề đi kèm ký hiệu công thức chuẩn LaTeX và điều kiện áp dụng.

---

## 3. Khuyến nghị Đầy đủ (2 Tầng Triển khai An toàn `guide-004`)

### Tầng 1 — Nâng cấp trực tiếp 4 Template `templates/theory/` (Không phá hợp đồng 26 `Video*Scene`)
1. **Tích hợp `RichMathText` vào cả 4 template:** Tự động render `$inline$` / `$$display$$` LaTeX cho `definition`, `formulaText`, `notations`, `analogy`, `formalModel`, `quote`, `statement`, `proofSteps` (vẫn tương thích 100% với chuỗi text thường cũ).
2. **Mở rộng props cho `VideoConceptDefinitionScene`:**
   - Bỏ giới hạn `slice(0, 3)`, dùng grid linh hoạt theo số lượng `notations`.
   - Thêm `visual?: ReactNode` (tự chuyển bố cục 2 cột khi có hình minh họa), `conditions?: string[]` (điều kiện áp dụng), `example?: string`.
3. **Mở rộng props cho `VideoTheoremProofScene`:**
   - Bỏ giới hạn `slice(0, 4)`, thêm `activeStepIndex?: number` (làm nổi bước đang giảng, làm mờ nhẹ các bước khác).
   - Thêm `proofMethod?: 'direct' | 'induction' | 'contradiction'` (hỗ trợ nhãn bước chuẩn cho Quy nạp & Phản chứng).
   - Thêm `corollaries?: string[]`, `counterexample?: string`, và `visual?: ReactNode` (nhúng hình vẽ định lý bên cạnh chứng minh).
4. **Mở rộng props cho `VideoIntuitionAnalogyScene` & `VideoKeyTakeawayQuoteScene`:**
   - `VideoIntuitionAnalogyScene`: bỏ `slice(0, 3)`, thêm `visual?: ReactNode` và hỗ trợ LaTeX ở cột Hình thức.
   - `VideoKeyTakeawayQuoteScene`: hỗ trợ `RichMathText` cho `quote`, thêm `contextTag?: string` / `takeawayBullets?: string[]`.

### Tầng 2 — Mở rộng Canonical Templates (Chỉ thực hiện nếu bạn muốn cập nhật đồng bộ `@webdocs/domain-visuals` + cả 3 studio)
- Bổ sung 2 purpose mới vào `CANONICAL_TEMPLATE_PURPOSES` (`templates/theory/`):
  1. `theorem-corollary-edge` (`VideoTheoremCorollaryScene`): Chuyên về Hệ quả, Điều kiện biên & Phản ví dụ.
  2. `property-axioms` (`VideoPropertyAxiomsScene`): Chuyên về Hệ tiên đề & Danh sách tính chất kèm công thức LaTeX.
