# Đánh giá Các Thiếu sót Nghiêm trọng của `design-001` (`rev-051`)

- **Ngày đánh giá:** 2026-12-17
- **Đối tượng đánh giá:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (phiên bản hiện tại sau cập nhật Mục 7–8)
- **Nguồn tham chiếu đối chiếu:** Toàn bộ bộ skill thiết kế hiện tại (`impeccable`, `frontend-design`, `design-system`, `claude-design`, `slides`, `ui-ux-pro-max`, `brand`, `ui-styling`)
- **Tiền nhiệm (Trước đó):** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [rev-050](rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md)
- **Kế nhiệm (Tiếp theo):** [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-050](../plans/plan-050_2026-12-17_chuan-hoa-toan-bo-thu-vien-remotion-theo-design-001-v2.md)

---

## 1. Nhận định Tổng quan

`design-001` hiện tại (đặc biệt sau khi bổ sung Mục 7 và Mục 8) đã làm rất tốt nhiệm vụ ở **tầng vệ sinh kỹ thuật và chống lỗi hình học**:
- Ép sử dụng semantic tokens của `VideoTheme` (`surface`, `accent`, `textPrimary`, `textMuted`, `border`...) và kiểm tra tương phản WCAG ≥ 4.5:1.
- Cấm lồng hộp nhiều tầng (tối đa 2 lớp bề mặt), cấm leak `groupTag` kỹ thuật, cấm tràn ngược/xuôi qua `VideoSceneScaffold` và kiểm định bounding-box tự động trên Playwright (`rev-050` đạt **168/168 PASS**).

Tuy nhiên, đối chiếu với toàn bộ các skill thiết kế chuyên sâu hiện có (`impeccable`, `frontend-design`, `design-system`, `claude-design`, `slides`, `ui-ux-pro-max`), một sự thật rất rõ ràng là:

> **"Không lỗi kỹ thuật" hoàn toàn KHÔNG đồng nghĩa với "cân đối, thống nhất và có đẳng cấp thị giác".**

`design-001` hiện mới dừng ở mức **luật phòng ngừa lỗi (defensive rules)** và các nguyên tắc **định tính** ("khoảng thở rộng", "tỷ lệ cân đối", "chữ vừa mắt"), nhưng lại **thiếu 9 trụ cột định lượng cốt lõi** về toán học không gian, thang chữ, tỷ lệ màu sắc, căn chỉnh quang học, nhịp điệu bố cục, biên đạo chuyển động, chuẩn SVG và thang chấm thẩm mỹ. Nếu không bổ sung 9 trụ cột này, các component và template dù pass 100% test bounding-box vẫn dễ trông **đồng phục, thiếu điểm neo, lệch trọng lượng thị giác hoặc mang cảm giác "template mặc định"**.

---

## 2. Bảng Tổng hợp 9 Lỗ hổng Nghiêm trọng của `design-001`

| # | Lỗ hổng | Mức độ | Skill đối chiếu | Hệ quả thị giác nếu thiếu |
|---|---|---|---|---|
| 1 | Thiếu Thang đo Khoảng cách & Ngân sách Khoảng trắng (`Spatial Scale & Whitespace Budget`) | **P0 — Nghiêm trọng** | `design-system`, `ui-ux-pro-max`, `impeccable` | Padding/gap cảm tính; chỗ quá chật, chỗ quá thưa; thiếu quy tắc 30–40% khoảng thở bắt buộc |
| 2 | Thiếu Thang đo Typography Toán học & Ngưỡng Sàn Đọc Video (`Modular Type Scale & Scale Floors`) | **P0 — Nghiêm trọng** | `claude-design`, `frontend-design`, `design-system` | Khoảng nhảy cỡ chữ thiếu nhịp; dòng chữ quá dài (`> 75ch`); chữ nhỏ khó đọc trên 1080p; tiếng Việt dễ dính dấu thanh |
| 3 | Thiếu Luật Tỷ lệ Màu 60–30–10, Bậc Độ cao Bề mặt & Hệ màu `oklch()` | **P0 — Nghiêm trọng** | `claude-design`, `design-system`, `ui-ux-pro-max` | Lạm dụng màu accent phủ rộng; các lớp thẻ trên dark theme bị bệt hoặc viền gắt; 4 theme lệch độ sáng |
| 4 | Thiếu Quy chuẩn Căn chỉnh Quang học & Cân bằng Trọng lượng Thị giác | **P0 — Nghiêm trọng** | `impeccable`, `frontend-design` | Trộn căn trái/căn giữa tùy tiện; cột hình đặc đối đầu cột chữ thưa; khung hình không có 1 điểm neo rõ ràng |
| 5 | Thiếu Chuẩn Đồ họa SVG, Data-Ink Ratio & Đồng bộ Cỡ chữ DOM–SVG | **P0 — Nghiêm trọng** | `claude-design`, `ui-ux-pro-max`, `slides` | Chữ nhãn trong `viewBox` bị co tí hon hoặc phình to so với DOM; nét vẽ không phân cấp; khung hộp thừa quanh đồ thị |
| 6 | Thiếu Thư viện Khung Bố cục & Nhịp điệu Phá khuôn (`Layout Archetypes & Pattern-Breaking`) | **P1 — Cao** | `slides`, `design-system`, `claude-design` | 28 templates đều chung một dáng "Header trên – 2 cột giữa – Progress bar đáy", gây nhàm chán khi ghép thành video |
| 7 | Thiếu Biên đạo Chuyển động & Phân cấp Thời gian (`Temporal Choreography`) | **P1 — Cao** | `frontend-design`, `impeccable`, `claude-design` | Nhiều khối cùng trồi lên một lúc gây rối mắt; không có thứ tự đọc theo thời gian và nhịp giữ tĩnh (`hold beat`) |
| 8 | Thiếu Chuẩn Tái cấu trúc Trọng tâm cho Khung Dọc 9:16 (`Cross-Aspect Equivalence`) | **P1 — Cao** | `impeccable`, `claude-design` | Khung 9:16 chỉ là "16:9 ép dọc", nhồi quá nhiều mục và dễ bị UI TikTok/Reels/Shorts che mất nội dung |
| 9 | Thiếu Quy trình Thiết kế 2 Vòng & Thang điểm Thẩm mỹ 100 điểm (`Critique Rubric`) | **P1 — Cao** | `claude-design`, `frontend-design`, `impeccable` | Checklist Mục 8 chỉ chấm Đạt/Chưa đạt kỹ thuật, khiến component "tầm thường nhưng không tràn box" vẫn pass |

---

## 3. Phân tích Chi tiết Từng Lỗ hổng

### 3.1. Thiếu Thang đo Khoảng cách & Ngân sách Khoảng trắng (`Spatial Scale & Whitespace Budget`) — P0
*Đối chiếu: `design-system`, `ui-ux-pro-max`, `impeccable`*

- **Hiện trạng trong `design-001`:** Chỉ ghi định tính ở Mục 1 (*"khoảng thở rộng"*) và Mục 7 (*"tỷ lệ cân đối"*), không có bất kỳ con số hay đơn vị chuẩn nào cho `padding`, `gap`, `margin` hay tỷ lệ chia cột.
- **Thiếu sót nghiêm trọng:**
  1. **Không có thang spacing cơ sở 8px:** Thiếu bộ token chuẩn (`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px` tại chuẩn tham chiếu, nhân hệ số theo độ phân giải), dẫn đến mỗi component tự đặt `gap: 14`, `padding: 22`, `marginBottom: 18` thiếu đồng nhất.
  2. **Không có quy tắc 3 mức mật độ (`--density`):** `ui-ux-pro-max` phân tách rõ `Spacious` (Opening/Quote), `Standard` (Theory/Analysis), `Dense` (Stem/Bảng số liệu), mỗi mức có hệ số spacing riêng.
  3. **Không có tỷ lệ chia vùng lưới chuẩn:** Thiếu quy định rõ khi nào dùng `50/50`, `60/40`, `70/30` hoặc tỷ lệ vàng (`1.618:1`) trên lưới 12 cột.
  4. **Không có Ngân sách Khoảng trắng (`Whitespace Budget`):** Thiếu ngưỡng bắt buộc **tối thiểu 30–40% diện tích khung hình là không gian trống có chủ đích** — đây là yếu tố quyết định cảm giác sang trọng, thoáng mắt thay vì "nhồi cho đầy màn hình".

---

### 3.2. Thiếu Thang đo Typography Toán học & Ngưỡng Sàn Đọc Video (`Modular Type Scale, Measure & Scale Floors`) — P0
*Đối chiếu: `claude-design`, `frontend-design`, `design-system`*

- **Hiện trạng trong `design-001`:** Mục 3 liệt kê tên token (`titleSize`, `headingSize`, `bodySize`, `captionSize`), Mục 7 đặt trần tiêu đề (`≤ 54px` ở 1920×1080), nhưng **chưa khóa tỷ lệ toán học giữa các cấp chữ**.
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Modular Type Scale:** Không quy định tỷ lệ nhân giữa các cấp (ví dụ: **Perfect Fourth `1.333`** cho Opening/Editorial hoặc **Major Third `1.25`** cho STEM/Dense), khiến sự chênh lệch giữa `title`, `heading`, `body`, `caption` nhiều khi quá gần nhau (mờ phân cấp) hoặc quá xa nhau (lệch đầu nặng thân).
  2. **Thiếu Ngưỡng Sàn Đọc Video (`Scale Floors`):** `claude-design` yêu cầu ở màn hình trình chiếu/video 1920×1080, chữ nội dung chính (`body`) **không dưới `24px`** và nhãn phụ (`caption`/`label`) **không dưới `18px`**. Hiện `design-001` mới chặn trần, chưa chặn đáy!
  3. **Thiếu Quy chuẩn Độ dài dòng (`Measure`):** Không giới hạn độ dài dòng văn bản (`45–75ch`, tối ưu `~60ch`), dẫn đến nhiều câu định nghĩa kéo dài ngang hết 1400–1600px, mắt người xem rất khó quét.
  4. **Thiếu Cặp `line-height` + `letter-spacing` cho Tiếng Việt có dấu thanh:** Tiếng Việt có dấu chồng tầng (`ệ`, `ồ`, `ắ`, `ữ`). Thiếu bảng chuẩn: `display` (`lh 1.12–1.18`, `ls -0.02em`), `heading` (`lh 1.22–1.28`, `ls -0.01em`), `body` (`lh 1.48–1.60`, `ls 0`), và thiếu quy định `text-wrap: balance` (tiêu đề), `text-wrap: pretty` (đoạn văn), `font-variant-numeric: tabular-nums` (mọi số liệu nhảy frame).

---

### 3.3. Thiếu Luật Tỷ lệ Màu 60–30–10, Bậc Độ cao Bề mặt & Hệ màu `oklch()` — P0
*Đối chiếu: `claude-design`, `design-system`, `ui-ux-pro-max`*

- **Hiện trạng trong `design-001`:** Mục 3 & Mục 7.4 yêu cầu dùng semantic token và kiểm tra tương phản WCAG ≥ 4.5:1 (`accent` không đặt trên `accentSoft`).
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Luật Tỷ lệ Diện tích Màu 60–30–10:** `design-001` chưa giới hạn diện tích phủ của màu nhấn. Chuẩn thiết kế cao cấp bắt buộc: **60% nền tĩnh (`canvas`) – 30% bề mặt trung tính & chữ chính (`surface`, `textPrimary`) – 10% màu nhấn (`accent`)** cho điểm trọng tâm. Nếu lạm dụng badge/callout/thanh màu nhấn phủ > 15–20% khung hình, mắt sẽ bị phân tán hoàn toàn.
  2. **Thiếu Thang Độ cao Bề mặt 4 bậc (`Surface Elevation Ladder`):** Chưa định chuẩn chênh lệch độ sáng giữa `L0 Canvas → L1 Surface → L2 Elevated → L3 Overlay`. Trên nền tối (`modern`, `chalkboard`), nếu `L1` và `L0` chênh quá ít, thẻ bị chìm; nếu dùng viền sáng trắng quá gắt để bù, giao diện trở nên thô.
  3. **Thiếu Chuẩn hóa Tri giác `oklch()`:** 4 theme (`editorial`, `modern`, `blueprint`, `chalkboard`) hiện chưa có quy chuẩn cân bằng `Lightness (L)` và `Chroma (C)` theo không gian màu tri giác `oklch()`, dẫn đến cùng một semantic token nhưng độ chói/độ rực giữa các theme không đồng đều.

---

### 3.4. Thiếu Quy chuẩn Căn chỉnh Quang học & Cân bằng Trọng lượng Thị giác (`Optical Alignment & Visual Weight`) — P0
*Đối chiếu: `impeccable`, `frontend-design`*

- **Hiện trạng trong `design-001`:** Hoàn toàn chưa có quy định nào về trục căn lề, tâm quang học hay phân bổ trọng lượng thị giác.
- **Thiếu sót nghiêm trọng:**
  1. **Trục Căn lề Nhất quán (`Alignment Discipline`):** Chưa quy định khi nào dùng **căn trái tuyệt đối** (Theory, Analysis, Step-by-step — tạo trục dọc sắc nét) và khi nào được phép **căn giữa** (Opening Hero, Quote, EndCard). Tuyệt đối tránh trong 1 frame có khối trên căn giữa, khối dưới căn trái, footer lại căn phải rời rạc.
  2. **Tâm Quang học (`Optical Center Lift`):** Một khối đặt đúng tâm hình học (`50%` chiều cao) luôn có cảm giác bị "trĩu xuống dưới". `impeccable` và thiết kế biên tập yêu cầu nâng tâm quang học của bìa/biểu đồ trung tâm lên cao hơn tâm hình học khoảng **3–5%**.
  3. **Cân bằng Trọng lượng Thị giác (`Visual Weight Balance`):** Khi chia 2 cột (trái là SVG/biểu đồ đặc, phải là văn bản), hai cột phải có **độ cao và mật độ thị giác tương xứng** (hoặc cố ý lệch hẳn theo tỷ lệ `65/35` có neo rõ). Tránh tình trạng cột trái là đồ thị lớn 600px nhưng cột phải chỉ có 3 dòng chữ ngắn 150px lơ lửng.
  4. **Quy tắc 1 Điểm Neo Số 1 (`Single Visual Anchor`):** Mỗi frame phải xác định rõ **đúng 1 điểm hút mắt đầu tiên** (công thức chính, đỉnh đồ thị, hoặc số liệu KPI nổi bật), mọi thành phần khác phải lùi cấp bậc xuống làm nền hỗ trợ.

---

### 3.5. Thiếu Chuẩn Đẳng cấp cho Đồ họa SVG, Data-Ink Ratio & Đồng bộ Cỡ chữ DOM–SVG — P0
*Đối chiếu: `claude-design`, `ui-ux-pro-max`, `slides`*

- **Hiện trạng trong `design-001`:** Remotion Studio chứa hàng trăm component toán–lý–hóa vẽ bằng SVG, nhưng `design-001` hiện **chưa có một dòng nào** quy chuẩn chất lượng đồ họa SVG và biểu đồ!
- **Thiếu sót nghiêm trọng:**
  1. **Lệch Cỡ chữ DOM–SVG (`SVG Typography Parity`):** Vì SVG scale theo `viewBox`, một nhãn `fontSize={14}` trong `viewBox="0 0 800 500"` khi thu nhỏ vào cột 480px sẽ chỉ còn `~8.4px` trên màn hình (không thể đọc), còn khi phóng to sẽ thô kệch. Thiếu công thức quy đổi bắt buộc để chữ trong SVG có kích thước hiển thị thực tế đồng nhất với thang chữ DOM (`caption`/`body`).
  2. **Thiếu Thang Độ dày Nét vẽ (`Stroke Hierarchy`):** Không quy định phân cấp độ dày nét theo vai trò ở 1080p: lưới phụ `1–1.25px` (`opacity ≤ 0.14`), trục tọa độ `1.5–2px`, đường đồ thị/hình chính `2.5–3.5px`, vector/điểm nhấn `3.5–4.5px`.
  3. **Thiếu Nguyên lý `Data-Ink Ratio` (Tufte):** Nhiều biểu đồ/bảng vẫn giữ khung viền hộp thừa, quá nhiều vạch chia lưới đậm, hoặc nhồi > 8–10 nhãn chữ đè lên đường vẽ.
  4. **Thiếu Hàng rào Chống SVG Nghiệp dư:** `claude-design` nhấn mạnh phải tránh vẽ minh họa phức tạp kiểu clip-art bằng các khối hình học thô ghép lại; SVG trong giáo dục khoa học phải đạt độ chính xác hình học, đầu mũi tên đồng nhất và bo góc thống nhất.

---

### 3.6. Thiếu Thư viện Khung Bố cục & Nhịp điệu Phá khuôn (`Layout Archetypes & Visual Rhythm`) — P1
*Đối chiếu: `slides`, `design-system`, `claude-design`*

- **Hiện trạng trong `design-001`:** Việc đưa tất cả 28 templates vào `VideoSceneScaffold` giúp ổn định kỹ thuật, nhưng cũng tạo ra nguy cơ **đồng phục hóa bố cục** ("Header trên – Thân 2 cột/thẻ giữa – Progress bar đáy").
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Danh mục Layout Archetypes chuẩn:** Chưa chuẩn hóa 5–6 kiểu bố cục đối xứng & bất đối xứng rõ rệt (ví dụ: *Editorial Typographic Hero*, *Asymmetric Split 60/40*, *Full-Bleed Diagram + Marginalia*, *Bento Asymmetric Grid*, *Stage + Bottom Caption Strip*, *Timeline Rail*).
  2. **Thiếu Quy tắc Nhịp điệu (`break_pattern`):** Theo `slides` và `design-system`, không nên để quá **2 scene liên tiếp** dùng cùng một archetype. Cần quy định các biến thể `chrome` tối giản (cho phép ẩn header/progress bar ở scene Quote, Hook hoặc cao trào thị giác để tạo nhịp thở điện ảnh).

---

### 3.7. Thiếu Biên đạo Chuyển động & Phân cấp Thời gian (`Temporal Choreography`) — P1
*Đối chiếu: `frontend-design`, `impeccable`, `claude-design`*

- **Hiện trạng trong `design-001`:** Mục 4 mới quy định mặt kỹ thuật (`useMotionProgress`, `reducedMotion`, trạng thái tĩnh ở frame 0 phải có nội dung/không opacity 0 vô nghĩa).
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Thứ tự Xuất hiện theo Phân cấp Đọc (`Temporal Hierarchy`):** Không quy định trình tự vào cảnh: *(1) Khung & Tiêu đề → (2) Vật thể/Đồ thị trung tâm → (3) Chú thích & Điểm nhấn*.
  2. **Thiếu Nhịp Stagger & Ngân sách Chuyển động Đồng thời:** Chưa quy định khoảng trễ stagger chuẩn (`2–4 frames` ≈ `65–130ms` ở 30fps; tổng thời gian dựng cảnh `≤ 0.8–1.2s`), và **tối đa ≤ 2 vùng chuyển động đồng thời** trên cùng một frame để tránh rối mắt.
  3. **Thiếu Đường cong Easing theo Cảm xúc & Nhịp Giữ Tĩnh (`Hold Beat`):** `Read` cần ease-out mượt không nảy; `Experience` dùng spring kiểm soát; đặc biệt video giáo dục cần tối thiểu **1.5–2.5 giây giữ tĩnh (`hold beat`)** ở trạng thái hoàn chỉnh để mắt người xem kịp đọc công thức và ghi nhớ.

---

### 3.8. Thiếu Chuẩn Tái cấu trúc Trọng tâm cho Khung Dọc 9:16 (`Cross-Aspect Visual Equivalence`) — P1
*Đối chiếu: `impeccable`, `claude-design`*

- **Hiện trạng trong `design-001`:** Mục 5 & Mục 7 mới yêu cầu *"không vỡ lưới khi co về dọc 9:16"*.
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Vùng An toàn Nền tảng Ngắn (`9:16 Social Safe Zone`):** TikTok / Reels / Shorts phủ giao diện nút bấm lên **~12% đỉnh, ~24–28% đáy và ~15% mép phải**. Nếu `design-001` chỉ kiểm tra không tràn viewport của trình duyệt, nội dung sát đáy vẫn sẽ bị UI mạng xã hội che khuất.
  2. **Thiếu Ngân sách Phần tử Khung Dọc:** Khung 9:16 không phải là "16:9 xếp chồng toàn bộ xuống dưới". Cần quy định **tối đa 3–4 khối nội dung dọc** trên một frame 9:16, và tỷ lệ phân bổ chiều cao chuẩn: **Visual/SVG 40–45% · Văn bản 35–40% · Khoảng thở & Safe Zone 15–20%**.

---

### 3.9. Thiếu Quy trình Thiết kế 2 Vòng & Thang điểm Thẩm mỹ 100 điểm (`Quantitative Critique Rubric`) — P1
*Đối chiếu: `claude-design`, `frontend-design`, `impeccable`*

- **Hiện trạng trong `design-001`:** Mục 8 mới là checklist nhị phân `Đạt / Chưa đạt` tập trung vào lỗi kỹ thuật.
- **Thiếu sót nghiêm trọng:**
  1. **Thiếu Quy trình Khai báo Hệ thống Trước Khi Code (`Upfront System Declaration`):** Khi tạo hoặc tái thiết kế template/component, chưa bắt buộc khai báo trước: *Layout Archetype, Tỷ lệ vùng, Điểm neo số 1, Ngân sách khoảng trắng, và đối chiếu ít nhất 2 phương án bố cục* trước khi viết JSX.
  2. **Thiếu Thang điểm Thẩm mỹ 100 điểm (`Visual Craft Rubric`):** Cần thang chấm định lượng gồm **5 trụ cột × 20 điểm** *(1. Tỷ lệ & Khoảng trắng; 2. Typography & Khả năng đọc; 3. Màu sắc & Tầng bề mặt; 4. Cân bằng Quang học & Điểm neo; 5. Chuyển động & Hoàn thiện chi tiết)*, đặt ngưỡng **≥ 80/100** để loại bỏ các thiết kế "đúng kỹ thuật nhưng nhạt nhòa".

---

## 4. Lộ trình Đề xuất Nâng cấp `design-001` lên v2.0

Nếu chủ dự án đồng ý nâng cấp [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) lên **v2.0**, nên triển khai theo 2 đợt:

1. **Đợt 1 — Bổ sung 5 Chuẩn Nền tảng Bắt buộc (`P0`):**
   - Thang spacing 8px, 3 mức `--density` & ngân sách khoảng trắng 30–40% (Mục 3.1).
   - Modular Type Scale, ngưỡng sàn `24px`/`18px` tại 1080p, `measure 45–75ch` & cặp `line-height`/`letter-spacing` tiếng Việt (Mục 3.2).
   - Luật tỷ lệ màu 60–30–10, Surface Elevation Ladder 4 bậc & chuẩn `oklch()` (Mục 3.3).
   - Quy tắc trục căn lề, tâm quang học (+3–5%), cân bằng trọng lượng 2 cột & 1 điểm neo số 1 (Mục 3.4).
   - Chuẩn đồng bộ cỡ chữ DOM–SVG, phân cấp `strokeWidth` & nguyên lý Data-Ink Ratio (Mục 3.5).
2. **Đợt 2 — Bổ sung 4 Chuẩn Hệ thống & Kiểm định Thẩm mỹ (`P1`):**
   - Thư viện Layout Archetypes & quy tắc phá nhịp `break_pattern` (Mục 3.6).
   - Biên đạo thời gian, stagger 2–4 frames, giới hạn ≤ 2 vùng động & `hold beat` (Mục 3.7).
   - Vùng an toàn 9:16 & ngân sách tối đa 3–4 khối dọc (Mục 3.8).
   - Quy trình khai báo 2 vòng & Thang điểm Thẩm mỹ 100 điểm thay thế checklist nhị phân thuần kỹ thuật (Mục 3.9).
