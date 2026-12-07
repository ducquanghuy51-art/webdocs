# Nghiên cứu Chuyên sâu Toàn cầu: Khung Bố cục (`Layout Frames`) & Kiến trúc Nâng cấp Đột phá cho `@lib/general`

**Phân loại:** World-Class Spatial Framing, Editorial Typography & Multi-Aspect Presentation Architecture Specification (`@lib/general — Khung Bố cục v2`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Nhóm *Khung Bố cục* (`general-layouts`) thuộc `@lib/general` (`TitleCard`, `SplitFrame`, và hệ sinh thái mở rộng `layoutMath.ts`, `SlideFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`) kết hợp chặt chẽ với tầng nền tảng `@lib/core` (`StageContext`, `SafeAreaBox`, `BackdropStage`, `GlassSurface`, `KineticText`, `MaskedRise`) phục vụ `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`, `src/examples/` và Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/04-lib-general.md`, `docs/design/core-primitives/foundation-and-context-world-research.md`, `docs/design/core-primitives/basic-motion-world-research.md`, `docs/design/core-primitives/generative-backdrops-world-research.md`.

---

## Mục lục

1. [Tổng quan & Khoa học Thị giác của "Khung Bố cục Video STEM"](#1-tổng-quan--khoa-học-thị-giác-của-khung-bố-cục-video-stem)
2. [Bức tranh Thế giới: 6 Trường phái Bố cục Đỉnh cao Toàn cầu](#2-bức-tranh-thế-giới-6-trường-phái-bố-cục-đỉnh-cao-toàn-cầu)
3. [Nền tảng Toán học Bố cục Đa Tỷ lệ (`layoutMath.ts`)](#3-nền-tảng-toán-học-bố-cục-đa-tỷ-lệ-layoutmathtsx)
4. [Kiểm toán Chuyên sâu Hiện trạng Khung Bố cục (`TitleCard`, `SplitFrame`, `Examples`)](#4-kiểm-toán-chuyên-sâu-hiện-trạng-khung-bố-cục-titlecard-splitframe-examples)
5. [Kiến trúc Mục tiêu & Thiết kế 6 Khung Bố cục Đột phá (`@lib/general v2`)](#5-kiến-trúc-mục-tiêu--thiết-kế-6-khung-bố-cục-đột-phá-libgeneral-v2)
6. [Thích ứng Đa Tỷ lệ (`16:9` / `9:16` / `1:1`), 4 Chủ đề & `Reduced Motion`](#6-thích-ứng-đa-tỷ-lệ-169--916--11-4-chủ-đề--reduced-motion)
7. [Cẩm nang Chọn Khung Bố cục theo Domain STEM & Lộ trình Triển khai (`L1 → L2 → L3`)](#7-cẩm-nang-chọn-khung-bố-cục-theo-domain-stem--lộ-trình-triển-khai-l1--l2--l3)

---

## 1. Tổng quan & Khoa học Thị giác của "Khung Bố cục Video STEM"

Trong thiết kế web truyền thống, bố cục (*layout*) có lợi thế **cuộn vô tận (*infinite vertical scroll*)** và người dùng chủ động kiểm soát tốc độ đọc. Ngược lại, một **khung bố cục video & thuyết trình khoa học (*Motion Presentation Layout Frame*)** chịu 4 ràng buộc khắt khe hơn gấp nhiều lần:

1. **Khung Cứng Không Cuộn (*Fixed Bounded Viewport*):** Toàn bộ ý tưởng phải nằm gọn trong một khung hình `1920×1080` (`16:9`), `1080×1920` (`9:16`) hoặc `1080×1080` (`1:1`), không có thanh cuộn và phải chừa vùng an toàn cho viền TV/giao diện mạng xã hội (`safeInsets`).
2. **Nhịp Nhận thức Bị động (*Temporal Pacing Constraints*):** Khán giả chỉ có **3 đến 10 giây** để nắm bắt cấu trúc một slide trước khi chuyển cảnh. Theo nguyên lý phân chia tải nhận thức (*Cognitive Load Theory — John Sweller*), một khung bố cục xuất sắc không được phép chứa quá **3 vùng chú ý cạnh tranh**, và phải tách rõ hai kênh xử lý trong não bộ:
   - **Kênh Không gian / Trực giác (*Spatial Channel*):** Đồ thị SVG, mô phỏng vật lý, sơ đồ mạch, cấu trúc phân tử, mã nguồn.
   - **Kênh Ký hiệu / Ngôn từ (*Symbolic / Verbal Channel*):** Tiêu đề, phát biểu định lý, công thức `<Latex />`, chú thích từng bước.
3. **Tâm Quang học & Độ rộng Dòng Chuẩn (*Optical Center & Typographic Measure*):** Mắt người cảm nhận một khối đặt chính xác tại `50%` chiều cao trông như hơi "chìm xuống dưới". Các màn hình tiêu đề (*Title Card*) đẳng cấp Apple Keynote hay điện ảnh luôn đặt **tâm quang học ở `46%–48%` chiều cao** và khóa độ rộng dòng chữ trong khoảng `44–66ch` (tối đa `72%–78%` chiều rộng khung) để tránh quét mắt quá dài.
4. **Khoảng Thở & Thứ bậc Tỷ lệ (*Negative Space & Modular Ratio*):** Sự sang trọng của một khung bố cục không đến từ việc nhồi nhét đường viền, mà đến từ **tỷ lệ khoảng trống ($\ge 32\%$ diện tích khung)**, hệ thống căn lề nhất quán theo lưới mô-đun (*Swiss Grid*), và ranh giới rõ ràng giữa tầng nền (`BackdropStage`), tầng nội dung (`content`) và tầng HUD (`LowerThird` / tiến độ chương).

> **Đánh giá hiện trạng chiến lược:** Hiện tại `@lib/general` mới có đúng **2 khung bố cục** ở nhóm `general-layouts` (`TitleCard` và `SplitFrame`), mới đáp ứng được **25% nhu cầu dàn trang** của một bài giảng khoa học hoặc thuyết trình kỹ thuật hiện đại. Mọi bài thuyết trình hoàn chỉnh (như `ProbabilityStatisticsPresentation.tsx`) đều phải tự viết tay `SceneWrapper`, tự ghép `StepBadge`, `LowerThird`, lưới thẻ và thanh tiến độ lặp lại ở từng cảnh. Việc nâng cấp toàn diện phân hệ **Khung Bố cục** sẽ biến `@lib/general` thành một hệ thống dàn trang chuẩn studio chỉ với vài dòng khai báo.

---

## 2. Bức tranh Thế giới: 6 Trường phái Bố cục Đỉnh cao Toàn cầu

Phân tích và chắt lọc tinh hoa bố cục từ 6 chuẩn mực thiết kế hàng đầu thế giới trong giáo dục STEM, sản phẩm công nghệ và truyền thông thị giác:

### 2.1. Apple Keynote & WWDC Editorial Framing
- **Ngôn ngữ không gian:** Khối tiêu đề cỡ siêu lớn (*Hero Display*) kèm **kicker / eyebrow** chữ viết hoa giãn cách (`letterSpacing: 0.14em`) phía trên, một đường kẻ nhấn mảnh (`accentRule`) mở ra từ tâm hoặc mép trái, và dòng phụ đề ngắn có độ tương phản dịu hơn (`textSecondary`).
- **Sức mạnh sư phạm:** Dùng cho cảnh mở đầu (*TitleCard*) hoặc chuyển chương lớn (*Chapter Divider*). Luôn giữ tỷ lệ khoảng trống quanh tiêu đề tối thiểu `45%` diện tích khung hình để thiết lập "nhịp thở tâm trí" trước khi bước vào phần chứng minh phức tạp.

### 2.2. Stripe, Linear & Vercel — Bento Grids & Translucent Panels
- **Ngôn ngữ không gian:** Bố cục lưới mô-đun bất đối xứng (**Bento Grid**) nơi các ô có kích thước chênh lệch có chủ ý (`colSpan = 2` cho sơ đồ chính, `colSpan = 1` cho các thẻ chỉ số/thuộc tính phụ), kết hợp vật liệu kính mờ (`GlassSurface` + viền sáng cạnh $45^\circ$) và vách ngăn ánh sáng mờ dần ở hai đầu (*hairline fade divider*).
- **Ứng dụng hoàn hảo:** Bảng tổng hợp tính chất hóa học/vật lý, tổng kết 4 công thức giải tích trọng tâm, kiến trúc hệ thống phần mềm, hoặc màn hình tổng kết KPI.

### 2.3. Edward Tufte, MIT OpenCourseWare & Academic Monographs — Marginalia Grids
- **Ngôn ngữ không gian:** Thay vì chia đôi 50–50 cứng nhắc, trường phái học thuật kinh điển chia khung thành **Vùng Dẫn chứng Chính (`66%–72%`)** cho đồ thị/chứng minh/mô phỏng chi tiết và **Vùng Chú giải Lề (*Marginalia / Sidenote Rail*, `28%–34%`)** đặt các bước chứng minh ngắn, ghi chú điều kiện biên, hoặc hằng số tham chiếu chạy song song.
- **Ưu thế:** Đồ thị SVG không bị bóp nghẹt diện tích ngang như khi chia đôi `1.1 : 1`, đồng thời lời giải thích nằm sát ngay cạnh chi tiết đang chỉ tới.

### 2.4. 3Blue1Brown (Manim) & Kurzgesagt — Pedagogical Split & Picture-in-Picture (PiP)
- **Ngôn ngữ không gian:**
  - *Split có Tiêu đề Ngữ cảnh:* Phần đầu khung giữ dải tiêu đề/bước nhỏ gọn (`StepBadge` + câu hỏi dẫn dắt), phần thân chia 2 ngăn Trực quan (trái) – Đại số (phải), phần đáy chừa hành lang an toàn cho chú thích ngắn.
  - *Picture-in-Picture (PiP) Inset:* Toàn bộ màn hình dành cho mô phỏng vật lý / bản đồ trường vector / cửa sổ code lớn; một khung phụ nhỏ nổi gọn ở một góc an toàn chứa công thức tổng quát, biểu đồ thu nhỏ hoặc chân dung giảng viên/thẻ bước.

### 2.5. Side-by-Side Comparison & Contrast Decks (Method A vs B, Before vs After)
- **Ngôn ngữ không gian:** Hai (hoặc ba) cột có cấu trúc đối xứng chặt chẽ qua một đường phân cách kèm **nhãn cầu nối ở giữa (`"VS"`, `"→"`, `"≠"`)** và **header badge ngữ nghĩa** trên đầu mỗi cột (ví dụ: *Cách giải Cổ điển* vs *Phương pháp Tọa độ*, *Mã cũ* vs *Mã tối ưu*, *Điều kiện Chuẩn* vs *Trạng thái Cân bằng mới*).

### 2.6. Social-First & Multi-Aspect Responsive Reflow (`16:9` ↔ `9:16` ↔ `1:1`)
- **Ngôn ngữ không gian:** Khung bố cục thông minh tự động tái cấu trúc cấu trúc hình học theo `StageContext`:
  - Tránh tình trạng **vỡ tỷ lệ chữ** (font chữ nhỏ xíu trên `9:16` do lấy `min(W/1920, H/1080)`).
  - Tránh tình trạng **xẹp ngăn hoặc giãn khoảng trống vô lý** khi `flex` đổi hướng từ `row` sang `column`.
  - Tự động chừa hành lang đáy `28%` và hành lang phải `15%` khi `safeArea === 'social-vertical'` cho TikTok/Reels/Shorts.

### 2.7. Ma trận Đối chiếu Hiện trạng Toàn cầu (`Global Layout Benchmark`)

| Nhóm Khung Bố cục | Chuẩn mực Thế giới | Hệ thống Hiện tại (`@lib/general` & `@lib/core`) | Khoảng trống & Cơ hội Đột phá |
| :--- | :--- | :--- | :--- |
| **Màn hình Tiêu đề & Chương** | Apple Keynote / Cinema Title Systems (`eyebrow`, `chapter`, `accentRule`, `split-hero`, optical center, width-aware font clamp) | `TitleCard` (chỉ có `title: string`, `subtitle?: string`, `align: 'center' \| 'left'`, không badge/rule/backdrop, lỗi font nhỏ ở `9:16`) | **Nâng cấp `TitleCard v2`:** 5 biến thể, hỗ trợ `ReactNode`/`<Latex />`, `KineticText`/`MaskedRise`, `BackdropStage`, font scaling chuẩn mọi tỷ lệ |
| **Khung Chia Ngăn Đa Năng** | Studio Split (`header`/`footer`, `divider` mờ 2 đầu, bề mặt card/glass, giữ tỷ lệ thông minh khi xếp dọc `9:16`) | `SplitFrame` (chỉ 2 slot `left`/`right`, giữ cứng `flex: ratio` khi đổi sang cột dọc gây lệch chiều cao, thiếu header/divider/surface) | **Nâng cấp `SplitFrame v2`:** Thêm `header`/`footer`, `divider`, `paneSurface`, `portraitRatio`, `swapOnPortrait`, `animatePanes`, sửa lỗi `flex` dọc |
| **Khung Slide Bài giảng Đầy đủ** | Academic / Keynote Master Slide (Header + Step/Breadcrumb + Progress + Safe Body + Footer + Backdrop) | **Chưa có** (Mỗi ví dụ phải tự code `SceneWrapper` + `LowerThird` thủ công lặp đi lặp lại) | **Bổ sung `SlideFrame`:** Master layout 1 dòng cho mọi cảnh thuyết trình STEM |
| **Lưới Mô-đun Bento** | Apple / Linear Bento Grid (`colSpan`, `rowSpan`, auto-reflow `3→2→1` cột theo orientation, stagger từng thẻ) | **Chưa có** | **Bổ sung `BentoGridFrame`:** Dựng tổng hợp công thức, tính chất, KPI cực nhanh |
| **Khung Đối chiếu / So sánh** | Contrast & Method Comparison Deck (`Before/After`, `VS`, `→`, badge ngữ nghĩa, căn hàng ngang đều nhau) | **Chưa có** (Phải giả lập bằng `SplitFrame` thiếu tiêu đề cột và đường phân cách `VS`) | **Bổ sung `ComparisonFrame`:** Đối chiếu 2–3 phương pháp, công thức, mã nguồn |
| **Khung Tiêu điểm & Lề / PiP** | Tufte Marginalia (`70/30` chính-lề) & PiP Overlay góc an toàn | **Chưa có** | **Bổ sung `FocusInsetFrame`:** Chế độ `'marginalia'` và `'pip'` tích hợp `GlassSurface` + `safeInsets` |

---

## 3. Nền tảng Toán học Bố cục Đa Tỷ lệ (`layoutMath.ts`)

Tương tự như `motionMath.ts`, `opticsMath.ts` và `backdropMath.ts` trong `@lib/core`, mọi phép tính quy đổi kích thước chữ, tâm quang học, phân bổ lưới Bento và khoảng đệm theo tỷ lệ khung hình nên được cô lập thành một nhân thuần TypeScript (0 React, 0 DOM) tại `src/libs/general/layoutMath.ts` (hoặc tái sử dụng `computeStageSafeInsets` từ `@lib/core`) để 100% deterministic, dễ viết unit test và nhất quán giữa Remotion lẫn Static React.

### 3.1. Công thức Co giãn Chữ Độc lập Tỷ lệ Khung hình (`Aspect-Aware Typographic Scale`)

Trong `TitleCard.tsx` hiện tại:
`scale = stage.scaleFrom1080p = Math.min(width / 1920, height / 1080)`.
Trên khung dọc `9:16` (`1080 × 1920`), `scale = min(1080/1920, 1920/1080) = 0.5625`. Hệ quả là chữ tiêu đề gốc `84px` bị co xuống chỉ còn **`47px`** dù chiều ngang màn hình `1080px` rất dư dả!

**Giải pháp toán học (`computeLayoutScale`):** Phân tách riêng thang đo **chiều ngang đọc văn bản** và **diện tích tổng thể**:

$$s_{\text{geo}} = \min\!\left(\frac{W}{1920},\, \frac{H}{1080}\right), \qquad s_{\text{width}} = \frac{W}{1920}$$

$$s_{\text{type}}(W, H) = \begin{cases} \text{clamp}\big(0.68,\, 1.35,\, 0.55\, s_{\text{width}} + 0.45\, s_{\text{geo}}\big) & \text{nếu } W < H \text{ (portrait)} \\ \text{clamp}\big(0.62,\, 1.45,\, \sqrt{\frac{W \cdot H}{1920 \cdot 1080}}\big) & \text{ngược lại (landscape/square)} \end{cases}$$

Với `1080 × 1920`: $s_{\text{width}} = 0.5625$, nếu dùng hệ số bù hợp lý $s_{\text{portrait}} = \text{clamp}(0.68, 0.92, \frac{W}{1080} \cdot 0.78) = 0.78$, chữ tiêu đề `84px` đạt **$84 \times 0.78 \approx 65.5\text{px}$** — sắc nét, đầy uy lực trên điện thoại dọc mà vẫn bảo đảm không gãy quá 2–3 dòng!

### 3.2. Tâm Quang học & Giới hạn Độ rộng Dòng (`Optical Vertical Lift & Measure`)

Để tránh cảm giác nội dung trung tâm bị "chìm":
- Độ nâng quang học (*optical center lift*): $\Delta y_{\text{optical}} = -0.025 \cdot H_{\text{usable}}$ (nâng tâm thị giác lên ~`47.5%` trên `TitleCard` căn giữa).
- Độ rộng tối đa vùng văn bản (*typographic measure*):
  $$W_{\text{measure}} = \min\!\left(W_{\text{usable}},\, \text{round}\big(\text{max}(640,\, W_{\text{usable}} \cdot 0.82)\big)\right)$$

### 3.3. Giải Thuật Chia Ngăn `SplitFrame` & Làm Phẳng Lưới `BentoGrid` (`computeSplitPaneSizing` & `resolveBentoColumns`)

- **Chia ngăn theo hướng:**
  - Khi `isHorizontal = true`: Hai ngăn dùng tỷ lệ flex `ratio[0] : ratio[1]` theo phương ngang, tổng bề rộng mỗi ngăn trừ đi `gap` được tính chính xác để truyền gợi ý `maxWidth` cho SVG con.
  - Khi `isHorizontal = false` (chuyển sang xếp dọc trên `9:16`): **Không áp `flex: ratio` mù quáng lên chiều cao** khi dùng chế độ co giãn tự nhiên (`verticalSizing: 'intrinsic' | 'weighted'`). Mặc định `'intrinsic'` cho phép khung đồ thị giữ đúng chiều cao tự nhiên và khung text ôm khít nội dung bên dưới không bị khoảng trắng thừa; chế độ `'weighted'` chỉ dùng `portraitRatio` khi người dùng muốn ép chia tỷ lệ cố định `60% / 40%`.
- **Làm phẳng Bento theo hướng màn hình:**
  - Desktop `16:9` (`landscape`): dùng nguyên số cột khai báo (ví dụ `3` hoặc `4`), giữ nguyên `colSpan` / `rowSpan`.
  - Hình vuông `1:1` (`square`): kẹp số cột tối đa $\min(\text{columns}, 2)$ và kẹp `colSpan` theo số cột mới để không tràn lưới.
  - Màn hình dọc `9:16` (`portrait`): kẹp số cột về `1` (hoặc tối đa `2` nếu bật `compactPortraitColumns`), reset `colSpan = 1` để mọi thẻ xếp mạch lạc không bóp chữ.

---

## 4. Kiểm toán Chuyên sâu Hiện trạng Khung Bố cục (`TitleCard`, `SplitFrame`, `Examples`)

Qua đọc trực tiếp mã nguồn `src/libs/general/TitleCard.tsx`, `SplitFrame.tsx`, `DefiniteIntegral.tsx` và `ProbabilityStatisticsPresentation.tsx`, hệ thống có điểm mạnh rất đáng quý (**tách được nhánh `isStatic` khỏi `<AbsoluteFill>`, đọc `useStageContext().isPortrait` và `safeInsets`, tuân thủ theme typography**), nhưng tồn tại **6 hạn chế cốt lõi**:

1. **Nghẽn Kích thước Chữ trên `9:16` của `TitleCard.tsx` (Dòng 48–50):**
   - Dùng trực tiếp `stage.scaleFrom1080p` khiến tiêu đề ở `1080×1920` bị thu nhỏ còn `47px` dù chiều ngang tới `1080px`, trong khi ở `1920×1080` lại là `84px`.
2. **Đơn điệu Hình thái & Chưa Tận dụng Primitive Mới trong `TitleCard.tsx` (Dòng 12–110):**
   - Mới chỉ nhận `title: string`, `subtitle?: string` và `align: 'center' | 'left'`. Chưa thể hiện được *eyebrow/kicker* (ví dụ `"BÀI 03 · GIẢI TÍCH 12"`), đường kẻ nhấn *accent rule*, chỉ số chương (`chapter`), nền tùy chọn (`BackdropStage`), hay hiệu ứng chữ tiếng Việt chuẩn xác (`KineticText` / `MaskedRise`) và ký hiệu `<Latex />` trực tiếp trong tiêu đề.
   - Chưa hỗ trợ `MotionTimingProps` chuẩn (`durationFrames`, `outFrames` theo `Frames`/`Sec`, `springPreset`) theo `AGENTS.md §4.3`.
3. **Lỗi Flex Dọc trên `9:16` của `SplitFrame.tsx` (Dòng 62–78):**
   - Cả hai ngăn đặt `flex: ratio[0]` và `flex: ratio[1]` ngay cả khi `flexDirection: 'column'` trên `portrait`, lại đặt `alignItems: isHorizontal ? 'flex-start' : 'center'` cứng nhắc — khiến hai cột nội dung có chiều cao khác nhau bị kéo lệch hoặc dồn tâm mất cân đối khi đặt đồ thị phức tạp bên cạnh danh sách ý.
4. **Thiếu Cấu trúc Bao Quát trong `SplitFrame.tsx` (`Header`, `Divider`, `Surface`, `Choreography`):**
   - Không có `header` / `footer` chung phía trên 2 cột, không có vách ngăn `divider` (`hairline` / `gradient`), không có nền thẻ `paneSurface`, và không có `swapOnPortrait` (đảo thứ tự khi xem dọc).
5. **Trùng lặp Code Dàn trang Thủ công ở `src/examples/`:**
   - Trong `ProbabilityStatisticsPresentation.tsx` (dòng 245–680), tác giả phải tự viết `PresentationChrome` + `SceneWrapper` + bọc `SplitFrame` + nhồi `StepBadge` vào cột phải + đặt `LowerThird` thủ công lặp lại qua **6 slide liên tiếp**. Một `SlideFrame` chuẩn hóa sẽ rút gọn tới **40–50% mã lặp** mà vẫn đồng nhất khoảng đệm và vùng an toàn trên mọi slide!
6. **Khoảng trống Component Thiết yếu cho Dữ liệu & Giảng dạy:**
   - Thiếu hoàn toàn **Lưới Bento (`BentoGridFrame`)**, **Khung So sánh (`ComparisonFrame`)**, và **Khung Tiêu điểm Lề / PiP (`FocusInsetFrame`)**.

---

## 5. Kiến trúc Mục tiêu & Thiết kế 6 Khung Bố cục Đột phá (`@lib/general v2`)

### 5.1. Sơ đồ Tệp Chuẩn trong `src/libs/general/`

```text
src/libs/general/
├── layoutMath.ts          # [Mới L1] Pure math (0 React): aspect-aware type scale, optical lift, split/bento reflow
├── TitleCard.tsx          # [Nâng cấp L1] TitleCard v2: 5 variants, eyebrow/chapter/accentRule, ReactNode/LaTeX, kinetic motion
├── SplitFrame.tsx         # [Nâng cấp L1] SplitFrame v2: header/footer, divider, paneSurface, portraitRatio, swapOnPortrait, animatePanes
├── SlideFrame.tsx         # [Mới L2] Master slide frame: kicker/title/step/slideNumber/progress, BackdropStage, SafeAreaBox
├── BentoGridFrame.tsx     # [Mới L2] Asymmetric modular grid: colSpan/rowSpan, glass/card surfaces, auto portrait reflow, stagger
├── ComparisonFrame.tsx    # [Mới L3] 2-3 column contrast frame: semantic headers, VS/arrow center connector, synchronized reveal
├── FocusInsetFrame.tsx    # [Mới L3] Primary + Marginalia rail (70/30) OR Picture-in-Picture (PiP) corner inset with safeInsets
├── CalloutBox.tsx         # (Nhóm Chú thích & Nhấn mạnh)
├── LowerThird.tsx         # (Nhóm Chú thích & Nhấn mạnh)
├── StepBadge.tsx          # (Nhóm Chú thích & Nhấn mạnh)
└── index.ts               # Explicit named exports (cấm export *)
```

Tất cả component mới và nâng cấp **tuân thủ tuyệt đối `AGENTS.md`**:
- Chỉ import từ `@lib/core` và `remotion` (0 import chéo domain, 0 CSS file ngoài, 0 Tailwind bên trong `src/libs/general/`).
- Tương thích 100% cả Remotion (`<AbsoluteFill>`) lẫn Static React / SSR (`isStatic` mode).
- Kế thừa chuẩn đặt tên prop canonical (`delayFrames`, `delaySec`, `durationFrames`, `outFrames`, `staggerFrames`, `accentColor`, `style`).

---

### 5.2. Đặc tả Chi tiết Từng Khung Bố cục

#### A. `TitleCard v2` — Màn hình Tiêu đề & Chuyển chương Đẳng cấp Studio (Nâng cấp — L1)

```ts
export type TitleCardVariant =
  | 'centered'
  | 'editorial'
  | 'chapter'
  | 'split-hero'
  | 'glass-card';

export type TitleCardMotionPreset = 'spring-slide' | 'masked-rise' | 'kinetic';

export interface TitleCardProps {
  /** Tiêu đề chính (hỗ trợ chuỗi text hoặc ReactNode / <Latex />). */
  title: React.ReactNode;
  /** Phụ đề giải thích bên dưới tiêu đề chính. */
  subtitle?: React.ReactNode;
  /** Nhãn mũ nhỏ phía trên tiêu đề (ví dụ: "CHƯƠNG 02 · GIẢI TÍCH"). */
  eyebrow?: React.ReactNode;
  /** Số thứ tự chương/phần (hiển thị trang trọng ở variant='chapter' hoặc 'split-hero'). */
  chapterNumber?: string | number;
  /** Dòng meta phụ ở chân khối tiêu đề (tác giả, thời lượng, học phần). */
  meta?: React.ReactNode;
  variant?: TitleCardVariant;
  align?: 'center' | 'left';
  motionPreset?: TitleCardMotionPreset;
  /** Vẽ đường gạch nhấn mọc ra giữa eyebrow/title/subtitle. */
  showAccentRule?: boolean;
  /** Tùy chọn gắn lớp nền BackdropStage tự động bên dưới tiêu đề. */
  backdropPreset?: BackdropStagePreset;
  fadeInFrames?: number;
  fadeOutEndFrames?: number;
  outFrames?: number;
  totalFrames?: number;
  delayFrames?: number;
  delaySec?: number;
  accentColor?: string;
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}
```

- **5 Biến thể Thẩm mỹ Độc đáo:**
  1. `'centered'`: Tiêu đề cân xứng tại tâm quang học (nâng nhẹ `2.5%` chiều cao), thanh nhấn trung tâm mọc đối xứng từ giữa (`scaleX: 0 → 1`), lý tưởng cho mở đầu bài giảng.
  2. `'editorial'`: Căn lề trái theo đường cắt Swiss `rule-of-thirds`, *eyebrow* viết hoa giãn cách, `MaskedRise` chống cắt dấu tiếng Việt, đường kẻ dọc hoặc ngang tinh tế.
  3. `'chapter'`: Số chương kích thước lớn mờ tinh tế (`01`, `02`, `II`) kèm vạch chia và nhãn chuyên đề — tạo nhịp phân tách chương rành mạch như phim tài liệu khoa học.
  4. `'split-hero'`: Dải badge/số chương bên trái + khối tiêu đề đậm nét bên phải (tự xếp dọc trên `9:16`).
  5. `'glass-card'`: Bọc toàn khối tiêu đề trong `GlassSurface` (`elevation="lg"`, `rimLight`, `sheen`) nổi trên `BackdropStage` — đẳng cấp Apple WWDC / Keynote.
- **Tương thích ngược 100%:** Các lời gọi cũ `<TitleCard title="..." subtitle="..." align="center" fadeInFrames={20} fadeOutEndFrames={11} totalFrames={60} />` hoạt động y nguyên không gãy API, đồng thời tự động hưởng lợi từ `computeLayoutScale` trên `9:16`.

---

#### B. `SplitFrame v2` — Khung Chia Ngăn Sư phạm Thông minh (Nâng cấp — L1)

```ts
export type SplitDividerVariant = 'none' | 'hairline' | 'gradient';
export type SplitPaneSurface = 'none' | 'subtle' | 'card' | 'glass';
export type SplitVerticalAlign = 'center' | 'start' | 'stretch';

export interface SplitFrameProps {
  left: React.ReactNode;
  right: React.ReactNode;
  /** Dải tiêu đề chung phía trên hai ngăn (tùy chọn). */
  header?: React.ReactNode;
  /** Dải chân trang / chú giải chung phía dưới hai ngăn (tùy chọn). */
  footer?: React.ReactNode;
  ratio?: [number, number];
  /** Tỷ lệ chiều cao khi tự chuyển sang xếp dọc ở màn hình portrait (nếu không truyền sẽ co ôm nội dung). */
  portraitRatio?: [number, number];
  gap?: number;
  padding?: number;
  direction?: 'row' | 'column';
  /** Đảo thứ tự ngăn dưới/trên khi chuyển sang màn hình dọc 9:16. */
  swapOnPortrait?: boolean;
  divider?: SplitDividerVariant;
  paneSurface?: SplitPaneSurface;
  verticalAlign?: SplitVerticalAlign;
  leftAlign?: 'center' | 'start' | 'end';
  rightAlign?: 'center' | 'start' | 'end';
  /** Tự động chạy hiệu ứng xuất hiện lệch nhịp giữa hai ngăn (0ms -> staggerFrames). */
  animatePanes?: boolean;
  staggerFrames?: number;
  delayFrames?: number;
  delaySec?: number;
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}
```

- **Khắc phục triệt để 4 điểm yếu của v1:**
  - Khi xếp dọc (`isHorizontal === false`), nếu không truyền `portraitRatio`, hai ngăn đặt `flex: '0 0 auto'` với `maxWidth: '100%'` để SVG không bị bóp méo chiều cao còn text không bị đẩy giãn vô lý.
  - Hỗ trợ `header` và `footer` nằm đồng nhất trong cùng khung padding và `safeInsets`.
  - Hỗ trợ `divider="gradient"` (đường phân cách mảnh 1px mờ dần 2 đầu bằng `linear-gradient`) và `paneSurface="glass"` (bọc từng ngăn trong `GlassSurface` độ cao `md`).
  - Hỗ trợ `animatePanes` dùng `MaskedRise` / `Fade` lệch nhau `staggerFrames` (mặc định `8`) giúp mắt người xem tiếp nhận đồ thị trước, giải thích sau.

---

#### C. `SlideFrame` — Khung Slide Thuyết trình Chuẩn Studio (MỚI — L2)

```ts
export interface SlideFrameProps {
  /** Nhãn chuyên mục / chương (ví dụ: "PHẦN 2 · XÁC SUẤT"). */
  kicker?: React.ReactNode;
  /** Tiêu đề chính của slide (hiển thị thanh lịch ở vùng header). */
  title?: React.ReactNode;
  /** Mô tả ngắn đi kèm tiêu đề slide. */
  subtitle?: React.ReactNode;
  /** Số bước hoặc badge tiến độ đặt ở đầu header (ví dụ "02" hoặc <StepBadge />). */
  step?: string | number;
  /** Chỉ số slide hiện tại / tổng số slide để tự sinh breadcrumb & thanh tiến độ đáy. */
  slideNumber?: number;
  totalSlides?: number;
  showProgressBar?: boolean;
  headerRight?: React.ReactNode;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
  /** Tích hợp sẵn lớp nền BackdropStage chuẩn WCAG bên dưới slide. */
  backdropPreset?: BackdropStagePreset;
  backdropQuietCenter?: BackdropQuietLevel;
  contentAlign?: 'center' | 'start' | 'stretch';
  gap?: number;
  padding?: number;
  accentColor?: string;
  respectSafeArea?: boolean;
  delayFrames?: number;
  delaySec?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}
```

- **Giải phóng hoàn toàn tác giả bài giảng:** Một `<SlideFrame kicker="ĐỊNH LÝ CƠ BẢN" title="Tích phân xác định" slideNumber={2} totalSlides={6} backdropPreset="topographic-zen" showProgressBar>` lo trọn bộ:
  1. Tầng nền `BackdropStage` có `quietCenter` chuẩn tương phản 4 theme.
  2. Khung `SafeAreaBox` tôn trọng `16:9` / `9:16` / `broadcast-action` / `social-vertical`.
  3. Header tinh gọn (`step` badge + `kicker` + `title` + `subtitle` + `headerRight`), tự co giãn chữ trên `9:16` bằng `computeLayoutScale`.
  4. Vùng thân `flex: 1, minHeight: 0` để nhúng thẳng `CoordinatePlane`, `SplitFrame`, `BentoGridFrame` hoặc `ComparisonFrame` mà không bị tràn chiều cao.
  5. Footer & thanh tiến độ (`progressBar`) chạy dọc đáy khớp đúng với `slideNumber / totalSlides`.

---

#### D. `BentoGridFrame` — Lưới Mô-đun Đa Ô Bất đối xứng (MỚI — L2)

```ts
export type BentoCardSurface = 'card' | 'glass' | 'muted' | 'outline';

export interface BentoItem {
  id: string;
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  badge?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  /** Số cột chiếm dụng trên màn hình ngang (mặc định 1). */
  colSpan?: number;
  /** Số hàng chiếm dụng trên màn hình ngang (mặc định 1). */
  rowSpan?: number;
  accentColor?: string;
  surface?: BentoCardSurface;
}

export interface BentoGridFrameProps {
  items: BentoItem[];
  /** Tiêu đề chung phía trên lưới Bento (tùy chọn). */
  header?: React.ReactNode;
  /** Số cột tối đa trên màn hình ngang (2..4, mặc định 3). */
  columns?: number;
  /** Số cột khi ở màn hình dọc 9:16 (1 hoặc 2, mặc định 1). */
  portraitColumns?: 1 | 2;
  gap?: number;
  padding?: number;
  defaultSurface?: BentoCardSurface;
  animateItems?: boolean;
  staggerFrames?: number;
  delayFrames?: number;
  delaySec?: number;
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}
```

- **Đột phá Thẩm mỹ & Tự động Tái cấu trúc:**
  - Dùng `CSS Grid` thuần trong `React.CSSProperties` (`gridTemplateColumns: repeat(${effectiveCols}, minmax(0, 1fr))`, `gridAutoRows: minmax(0, 1fr)`).
  - Từng thẻ Bento tự áp `GlassSurface` (khi `surface === 'glass'`) hoặc bề mặt thẻ có viền nhấn màu `accentColor` tinh tế; hỗ trợ `eyebrow`, `badge`, `title`, `content` (có thể chứa `<Latex />`, `<KpiStatCard />`, biểu đồ mini, hoặc đoạn code) và `footer`.
  - Xuất hiện nối tiếp bằng `MaskedRise` / `ScalePop` lệch nhau `staggerFrames` (tự động giới hạn tổng trễ theo kiểu `lagRatio` để 8 thẻ vẫn vào xong gọn gàng trước `1.0s`).

---

#### E. `ComparisonFrame` — Khung Đối chiếu Phương pháp & Trước–Sau (MỚI — L3)

```ts
export type ComparisonTone = 'neutral' | 'accent' | 'positive' | 'negative' | 'warning';
export type ComparisonConnector = 'vs' | 'arrow' | 'neq' | 'line' | 'none';

export interface ComparisonColumn {
  id: string;
  title: React.ReactNode;
  badge?: React.ReactNode;
  tone?: ComparisonTone;
  accentColor?: string;
  content: React.ReactNode;
  summary?: React.ReactNode;
}

export interface ComparisonFrameProps {
  /** Hỗ trợ so sánh 2 hoặc 3 cột song song (ví dụ: Trước/Sau hoặc 3 trường hợp nghiệm). */
  columns: ComparisonColumn[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  /** Biểu tượng kết nối nằm giữa 2 cột đầu tiên ('vs' | 'arrow' | 'neq' | 'line' | 'none'). */
  connector?: ComparisonConnector;
  surface?: 'card' | 'glass' | 'subtle';
  gap?: number;
  padding?: number;
  staggerFrames?: number;
  delayFrames?: number;
  delaySec?: number;
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}
```

- **Giá trị Sư phạm Vượt trội:**
  - Tự gán bảng màu ngữ nghĩa theo `theme.colors` (`positive` → `theme.colors.success`, `negative` → `theme.colors.danger`, `warning` → `theme.colors.warning`, `accent` → `theme.colors.accent`).
  - Ở `2 cột` trên màn hình ngang, hiển thị huy hiệu tròn trung tâm (`"VS"`, `"→"`, `"≠"`) nằm đè tinh tế trên trục chia giữa hai thẻ; khi tự xếp dọc trên `9:16`, huy hiệu tự xoay hướng dọc (`"↓"`) giữ nguyên dòng đọc tự nhiên!

---

#### F. `FocusInsetFrame` — Khung Tiêu điểm Chính–Phụ & Picture-in-Picture (MỚI — L3)

```ts
export type FocusInsetMode = 'marginalia' | 'pip';
export type FocusPipCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type FocusMarginaliaSide = 'left' | 'right';

export interface FocusInsetFrameProps {
  /** Nội dung sân khấu chính (đồ thị, mô phỏng vật lý, code walkthrough). */
  primary: React.ReactNode;
  /** Nội dung khung phụ (công thức tổng quát, chú giải Tufte, StepBadge, mini-chart). */
  inset: React.ReactNode;
  mode?: FocusInsetMode;
  /** Vị trí thanh chú giải lề ở chế độ 'marginalia' (mặc định 'right'). */
  marginaliaSide?: FocusMarginaliaSide;
  /** Tỷ lệ bề rộng cho thanh lề ở chế độ 'marginalia' (0.22..0.42, mặc định 0.30). */
  marginaliaRatio?: number;
  /** Góc neo của cửa sổ phụ ở chế độ 'pip' (mặc định 'bottom-right'). */
  pipCorner?: FocusPipCorner;
  /** Bề rộng (%) của cửa sổ PiP ở chế độ 'pip' (mặc định 30 ở landscape, 46 ở portrait). */
  pipWidthPct?: number;
  /** Khoảng lề bổ sung quanh cửa sổ PiP tính từ rìa safeInsets (px, mặc định 28). */
  pipMarginPx?: number;
  insetSurface?: 'glass' | 'card' | 'subtle';
  insetTitle?: React.ReactNode;
  header?: React.ReactNode;
  accentColor?: string;
  respectSafeArea?: boolean;
  delayFrames?: number;
  delaySec?: number;
  style?: React.CSSProperties;
}
```

- **2 Kiểu Dàn trang Đỉnh cao trong 1 Component:**
  1. **`mode="marginalia"` (Trường phái Edward Tufte / MIT):** Chia không gian `70%` cho sơ đồ lớn + `30%` cho dải lề chú giải tách biệt bằng đường kẻ mảnh dọc; trên màn hình `9:16`, thanh lề tự trượt xuống dưới vùng đồ thị chính với chiều cao vừa khít.
  2. **`mode="pip"` (Trường phái Video Giảng dạy & Coding Studio):** Nội dung `primary` chiếm **100% khung hình** để tối đa hóa độ rõ của đồ thị hoặc trình soạn thảo mã, còn cửa sổ `inset` nổi trên `GlassSurface` (`elevation="floating"`, `rimLight`) neo thông minh vào 1 trong 4 góc và **cộng thêm `stage.safeInsets`** (ví dụ khi `safeArea="social-vertical"` có thanh mô tả dưới `28%`, PiP tự nhích lên trên vùng an toàn đó!).

---

## 6. Thích ứng Đa Tỷ lệ (`16:9` / `9:16` / `1:1`), 4 Chủ đề & `Reduced Motion`

### 6.1. Ma trận Hành vi theo `StageContext`

| Khung Bố cục | `landscape` (`1920×1080`, `4K`) | `square` (`1080×1080`) | `portrait` (`1080×1920`, `9:16`) |
| :--- | :--- | :--- | :--- |
| **`TitleCard v2`** | Căn tâm quang học `47.5%` hoặc lề trái `8%`; chữ `1.0x`–`1.4x` | Chữ `~0.78x`; giảm gap nhẹ; bo card gọn | `computeLayoutScale` giữ chữ `~0.76x` (`~64px` thay vì `47px`); tự bật `safeInsets` tránh che bottom bar |
| **`SplitFrame v2`** | Xếp ngang `row` theo `ratio`; hỗ trợ `divider` dọc | Xếp ngang hoặc dọc tùy `direction`, tăng `gap` vừa phải | Tự động xếp dọc `column` với sizing ôm nội dung (`intrinsic`), hỗ trợ `swapOnPortrait` & `divider` ngang |
| **`SlideFrame`** | Header 1 dòng gọn + Progress bar đáy | Giảm padding; header cho phép xuống 2 dòng thanh thoát | Header gọn + chừa `safeInsets.bottom` cho phụ đề mạng xã hội |
| **`BentoGridFrame`** | Đầy đủ `columns` (2–4) + `colSpan`/`rowSpan` | Tối đa `2` cột; kẹp `colSpan <= 2` | Mặc định `1` cột (hoặc `2` cột nhỏ); hủy `rowSpan` tránh cuộn mất nội dung |
| **`ComparisonFrame`** | 2–3 cột ngang kèm connector `"VS"` / `"→"` ngang | 2 cột ngang hoặc xếp dọc khi `>= 3` cột | Xếp dọc tuần tự từ trên xuống; connector tự đổi sang mũi tên dọc `"↓"` |
| **`FocusInsetFrame`** | `marginalia` (`70/30` trái-phải) hoặc `pip` ở 4 góc (`width ~30%`) | `marginalia` (`64/36`) hoặc `pip` (`width ~36%`) | `marginalia` chuyển thành trên-dưới; `pip` né vùng UI TikTok/Shorts qua `safeInsets` |

### 6.2. Hỗ trợ 4 Chủ đề (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`) & `Reduced Motion`
- **4 Chủ đề:** Tất cả màu viền (`border`, `borderSubtle`), bề mặt (`surfaceOverlay`, `surfaceElevated`, `glassBg`), bóng đổ (`elevationShadows`), và chữ (`textPrimary`, `textSecondary`, `textMuted`, `pickReadableTextColor`) đều lấy trực tiếp từ `useVideoTheme()` — **tuyệt đối không hardcode hex**. Riêng trên `ACADEMIC_PAPER_THEME`, `BentoGridFrame` và `ComparisonFrame` ưu tiên viền nét mực mảnh (`1px solid theme.colors.border`) thay vì bóng tối nặng nề.
- **`reducedMotion === true`:** Mọi hiệu ứng xuất hiện của `TitleCard v2`, `SplitFrame v2`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame` chuyển sang trạng thái tĩnh hoàn chỉnh (`settled`) ở `frame = 0` hoặc chỉ cross-fade cực nhẹ, không trượt/nảy hay dịch chuyển không gian.

---

## 7. Cẩm nang Chọn Khung Bố cục theo Domain STEM & Lộ trình Triển khai (`L1 → L2 → L3`)

### 7.1. Cẩm nang Phối Khung theo 6 Thư viện Domain

| Thư viện / Kịch bản | Khung Khuyến nghị | Cách Phối hợp Mẫu |
| :--- | :--- | :--- |
| **Mở đầu & Chuyển chương** | `TitleCard v2` (`variant="chapter"` hoặc `"glass-card"`) | Kết hợp `backdropPreset="studio-aurora"` + `eyebrow` + `<Latex />` trong `subtitle` |
| **Giảng lý thuyết & Đồ thị** (`@lib/math`, `@lib/physics`) | `SlideFrame` + `SplitFrame v2` hoặc `FocusInsetFrame` (`marginalia`) | Đồ thị `CoordinatePlane` / `PhysicsStage` ở `primary` (70%), chuỗi suy luận `StepDerivation` ở `marginalia` (30%) |
| **Tổng hợp Kiến thức / Công thức** (`@lib/chemistry`, `@lib/charts`) | `SlideFrame` + `BentoGridFrame` | 1 ô lớn (`colSpan=2`) đặt `SpectrumAnalyzer` hoặc `LineChart`, 2–4 ô phụ đặt `KpiStatCard` & tính chất |
| **So sánh Hai Khái niệm / Trước–Sau** (`@lib/code`, `@lib/math`) | `ComparisonFrame` (`connector="vs"` hoặc `"arrow"`) | Cột 1: cách giải thông thường (`tone="warning"`), Cột 2: thuật toán tối ưu (`tone="positive"`) |
| **Thực hành Code / Mô phỏng Toàn màn hình** (`@lib/code`, `@lib/physics`) | `FocusInsetFrame` (`mode="pip"`, `pipCorner="bottom-right"`) | Sân khấu 100% đặt `CodeStepPlayer` / `WaveInterference2D`, cửa sổ PiP đặt `ExecutionWatch` hoặc `StepBadge` |

---

### 7.2. Lộ trình Triển khai 3 Giai đoạn (`L1 → L2 → L3`) & Tiêu chí Nghiệm thu

Mỗi giai đoạn tuân thủ quy trình chuẩn của `AGENTS.md`: **Code `@lib/general` $\to$ Docs (`04-lib-general.md`) $\to$ Showcase (`src/showcase/registry.tsx` + `subgroups.ts` + `subgroups.test.ts`) $\to$ Contract Tests (`src/libs/__tests__/contracts.test.tsx`) $\to$ `npm test && npm run build:libs && npm run lint && npm run build`**.

#### Giai đoạn L1 — Nhân Toán `layoutMath.ts` & Nâng cấp `TitleCard v2` + `SplitFrame v2`
1. **Xây dựng `src/libs/general/layoutMath.ts` (0 React, 0 DOM):** `computeLayoutScale()`, `computeTitleMeasurePx()`, `computeSplitLayoutMetrics()`, `resolveBentoGridLayout()`.
2. **Nâng cấp `TitleCard v2` (100% tương thích ngược):** Hỗ trợ `variant` (`centered`, `editorial`, `chapter`, `split-hero`, `glass-card`), `eyebrow`, `chapterNumber`, `meta`, `showAccentRule`, `backdropPreset`, `motionPreset` (`spring-slide`, `masked-rise`, `kinetic`), `ReactNode` cho `title`/`subtitle`, optical center lift và aspect-aware font clamp trên `9:16`.
3. **Nâng cấp `SplitFrame v2` (100% tương thích ngược):** Bổ sung `header`, `footer`, `divider` (`none`, `hairline`, `gradient`), `paneSurface` (`none`, `subtle`, `card`, `glass`), `portraitRatio`, `swapOnPortrait`, `verticalAlign`, `animatePanes`, và khắc phục lỗi flex chiều cao khi xếp dọc trên `9:16`.
4. **Cập nhật Showcase & Tests L1:** Làm mới demo `TitleCard` & `SplitFrame` trong Showcase, bổ sung unit + contract tests cho `layoutMath.ts`, `9:16` scaling, `swapOnPortrait`, và 5 biến thể `TitleCard`.

**Tiêu chí Nghiệm thu L1:**
- Ở `1080×1920` (`9:16`), `computeLayoutScale` giúp kích thước chữ `TitleCard v2` lớn hơn `>= 60px` (thay vì `47px` như v1) mà không tràn biên ngang.
- `SplitFrame v2` với `swapOnPortrait` đảo thứ tự DOM/visual chính xác giữa `1920×1080` và `1080×1920`, không sinh khoảng trống flex dọc bất thường.
- Mọi sử dụng cũ của `TitleCard` và `SplitFrame` trong `DefiniteIntegral` & `ProbabilityStatisticsPresentation` chạy y nguyên không lỗi.

#### Giai đoạn L2 — `SlideFrame` & `BentoGridFrame`
1. **Xây dựng `src/libs/general/SlideFrame.tsx`:** Master slide container với `kicker`, `title`, `subtitle`, `step`, `slideNumber`/`totalSlides`, `showProgressBar`, `backdropPreset`, `SafeAreaBox` và header/body/footer tự co giãn đa tỷ lệ.
2. **Xây dựng `src/libs/general/BentoGridFrame.tsx`:** Lưới mô-đun CSS Grid bất đối xứng hỗ trợ `colSpan`/`rowSpan`, `surface: 'card' | 'glass' | 'muted' | 'outline'`, auto-reflow từ 3–4 cột xuống 1–2 cột trên `square`/`portrait`, và staggered reveal.
3. **Cập nhật Showcase, `04-lib-general.md` & Tests L2:** Đăng ký `general-slide-frame` và `general-bento-grid-frame` vào nhóm `general-layouts`, kiểm chứng responsive 16:9 / 9:16 / 4 theme.

**Tiêu chí Nghiệm thu L2:**
- `SlideFrame` tính đúng tiến độ `progressBar` (`slideNumber / totalSlides`), dựng `BackdropStage` ở layer nền không che chữ tiền cảnh, và giữ nội dung trong vùng an toàn `SafeAreaBox`.
- `BentoGridFrame` với `columns={3}` và item `colSpan={2}` tự thu về `1` cột (`grid-template-columns:repeat(1, minmax(0, 1fr))`) khi chạy trong `StageLayout` `1080×1920` (`portrait`).

#### Giai đoạn L3 — `ComparisonFrame`, `FocusInsetFrame` & Đồng bộ Toàn hệ thống
1. **Xây dựng `src/libs/general/ComparisonFrame.tsx`:** Hỗ trợ 2–3 cột so sánh kèm header ngữ nghĩa (`positive`, `negative`, `warning`, `accent`), huy hiệu kết nối trung tâm (`VS` / `→` / `≠`, tự đổi mũi tên dọc trên `9:16`), và animation đồng bộ từng cột.
2. **Xây dựng `src/libs/general/FocusInsetFrame.tsx`:** Hỗ trợ cả 2 chế độ `'marginalia'` (`70/30` tách cột tự trượt xuống dưới ở `9:16`) và `'pip'` (sân khấu 100% + cửa sổ phụ nổi `GlassSurface` ở 4 góc tôn trọng `safeInsets`).
3. **Tích hợp & Kiểm chứng Toàn diện (`npm test && npm run build:libs && npm run lint && npm run build`):** Cập nhật Showcase (`general-comparison-frame`, `general-focus-inset-frame`), kiểm tra `subgroups.test.ts`, và chạy đầy đủ contract tests cho cả 6 Khung bố cục trên 4 theme + `isStatic` + `reducedMotion`.

**Tiêu chí Nghiệm thu L3:**
- `ComparisonFrame` hiển thị đủ cột, badge tông màu theo theme và connector tự chuyển hướng khi đổi từ `16:9` sang `9:16`.
- `FocusInsetFrame` ở chế độ `pip` neo đúng góc có cộng `safeInsets` (không bị đè lên vùng `social-vertical` bottom `28%` trên `9:16`), và ở chế độ `marginalia` chuyển mạch lạc sang xếp tầng dọc trên màn hình dọc.
- Toàn bộ 7 thư viện `@lib/*` biên dịch sạch (`tsc --noEmit`, `build:libs`, `vite build`, `vitest run`).
