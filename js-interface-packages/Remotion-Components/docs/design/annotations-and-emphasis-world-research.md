# Nghiên cứu Chuyên sâu Toàn cầu: Chú thích & Nhấn mạnh (`Annotations & Emphasis`) & Kiến trúc Nâng cấp Đột phá cho `@lib/general`

**Phân loại:** World-Class Editorial Annotation, Broadcast HUD, Pedagogical Signaling & Academic Emphasis Specification (`@lib/general — Chú thích & Nhấn mạnh v2`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Nhóm *Chú thích & Nhấn mạnh* (`general-annotations`) thuộc `@lib/general` (`CalloutBox`, `LowerThird`, `StepBadge`, và hệ sinh thái mở rộng `annotationMath.ts`, `StepTrack`, `TheoremBlock`, `VerdictBanner`, `RegionBracket`, `MarginSidenote`) phối hợp phân tầng rõ ràng với `@lib/core` (`SpotlightMask`, `HighlighterSweep`, `PulseWave`, `LeaderCallout`, `EquationSweep`, `EmphasisImpulse`, `GlassSurface`, `StageContext`) và các chú thích chuyên miền (`TermGrouping` của `@lib/math`, `CodeAnnotation` của `@lib/code`).  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/layout-frames-world-research.md`, `docs/design/core-primitives/attention-and-depth-effects-world-research.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/02-lib-primitives.md`, `docs/design/components/04-lib-general.md`.

---

## Mục lục

1. [Tổng quan & Khoa học Nhận thức về Chú thích & Nhấn mạnh trong Video STEM](#1-tổng-quan--khoa-học-nhận-thức-về-chú-thích--nhấn-mạnh-trong-video-stem)
2. [Bức tranh Thế giới: 6 Chuẩn mực Chú thích & Nhấn mạnh Đỉnh cao Toàn cầu](#2-bức-tranh-thế-giới-6-chuẩn-mực-chú-thích--nhấn-mạnh-đỉnh-cao-toàn-cầu)
3. [Phân tầng Ranh giới Hệ sinh thái & Kiểm toán Hiện trạng (`@lib/core` vs `@lib/general` vs Domain)](#3-phân-tầng-ranh-giới-hệ-sinh-thái--kiểm-toán-hiện-trạng-libcore-vs-libgeneral-vs-domain)
4. [Nhân Toán học & Ngữ nghĩa Chú thích (`annotationMath.ts`)](#4-nhân-toán-học--ngữ-nghĩa-chú-thích-annotationmathtsx)
5. [Đặc tả Thiết kế Chi tiết: 3 Nâng cấp `v2` & 5 Component Mới Đột phá](#5-đặc-tả-thiết-kế-chi-tiết-3-nâng-cấp-v2--5-component-mới-đột-phá)
6. [Thích ứng Đa Tỷ lệ (`16:9` / `9:16` / `1:1`), 4 Chủ đề & Khả năng Tiếp cận (`Reduced Motion` / WCAG)](#6-thích-ứng-đa-tỷ-lệ-169--916--11-4-chủ-đề--khả-năng-tiếp-cận-reduced-motion--wcag)
7. [Cẩm nang Phối hợp theo Kịch bản Giảng dạy & Lộ trình Triển khai (`A1 → A2 → A3`)](#7-cẩm-nang-phối-hợp-theo-kịch-bản-giảng-dạy--lộ-trình-triển-khai-a1--a2--a3)

---

## 1. Tổng quan & Khoa học Nhận thức về Chú thích & Nhấn mạnh trong Video STEM

Trong một bài giảng khoa học, thuyết trình kỹ thuật hay video giải thích nhanh (*explainer video*), **Khung Bố cục (`general-layouts`)** đóng vai trò bộ xương tổ chức không gian, còn **Chú thích & Nhấn mạnh (`general-annotations`)** đóng vai trò **giọng dẫn thị giác (*visual narration*)** — quyết định người xem sẽ *nhìn vào đâu trước*, *hiểu ý nghĩa gì*, và *ghi nhớ kết luận nào*.

Nghiên cứu tâm lý học nhận thức đa phương tiện chỉ ra 4 quy luật sống còn cho tầng Chú thích & Nhấn mạnh:

1. **Nguyên lý Dẫn hướng Chú ý (*Signaling / Cueing Principle — Richard Mayer*):** Người học hiểu sâu hơn và giảm tới **25%–40% thời gian tìm kiếm thị giác** khi thông tin trọng yếu được gắn tín hiệu phân cấp rõ ràng (nhãn ngữ nghĩa, số bước, dấu ngoặc gom cụm, biểu ngữ chốt kết luận) mà không thêm nội dung thừa.
2. **Nguyên lý Cận kề Không gian & Thời gian (*Spatial & Temporal Contiguity*):** Chú thích càng đặt gần đối tượng nó giải thích (như `MarginSidenote` có chỉ số neo `[1]` hoặc `RegionBracket` ôm sát khối đồ thị/công thức) và xuất hiện *đồng bộ đúng nhịp giảng* (`delayFrames` / `outFrames`), bộ nhớ làm việc (*working memory*) càng ít bị phân mảnh (*split-attention effect*).
3. **Thứ bậc Tiền chú ý Không gây Nhiễu (*Disciplined Pre-attentive Hierarchy — Colin Ware & Anne Treisman*):** Mắt người phản ứng tức thời với **3 kênh tách biệt**:
   - *Hình thể & Biểu tượng Ngữ nghĩa (Semantic Glyph + Accent Rail):* Giúp phân biệt ngay giữa **Định lý**, **Cảnh báo sai lầm hay gặp**, **Mẹo giải nhanh**, và **Kết luận cuối**.
   - *Độ tương phản Bề mặt & Đóng khung (Figure-Ground Enclosure):* Hộp kính mờ (`GlassSurface`), khung ngoặc nhọn (`RegionBracket`), hay dải băng phán quyết (`VerdictBanner`) tách lớp thông điệp ra khỏi nền đồ thị phức tạp.
   - *Nhịp Chuyển động Bất đối xứng (Asymmetric Choreography):* Vào có chủ đích (thanh nhấn mọc trước $\to$ khung mở $\to$ chữ nổi rõ), giữ ổn định tuyệt đối khi người xem đang đọc, và rút ra nhanh gọn (`exitSpeedMultiplier ≈ 0.7`) nhường sân cho cảnh mới.
4. **Tính Thuần khiết Kép (Dual-Coding Text + LaTeX):** Trong giáo dục STEM, mọi chú thích hiện đại không thể chỉ là chuỗi `string` đơn thuần — tiêu đề, thân thẻ, chú giải lề hay dải kết luận đều phải chấp nhận tự nhiên `React.ReactNode` kết hợp `<Latex />` (`katex` với `trust: false`) để ký hiệu toán học hiển thị đồng bộ ở đẳng cấp xuất bản khoa học.

> **Đánh giá hiện trạng chiến lược:** Trong khi phân hệ *Khung Bố cục* (`general-layouts`) đã được nâng cấp lên 6 khung chuẩn studio (`TitleCard v2`, `SplitFrame v2`, `SlideFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`), phân hệ *Chú thích & Nhấn mạnh* (`general-annotations`) hiện mới có **3 component thế hệ v1** (`CalloutBox`, `LowerThird`, `StepBadge`) với tổng cộng chỉ ~311 dòng mã, còn thiếu các biến thể ngữ nghĩa, thiếu Exit Choreography, chưa dùng `computeLayoutScale()` trên `9:16`, chưa khai thác `GlassSurface` / `MaskedRise` / `useRenderCapabilities()` mới của `@lib/core`, và thiếu hoàn toàn các dạng nhấn mạnh kinh điển như **Khối Định lý–Chứng minh (`TheoremBlock`)**, **Lộ trình Nhiều bước (`StepTrack`)**, **Biểu ngữ Chốt kết luận (`VerdictBanner`)**, **Ngoặc Gom vùng (`RegionBracket`)**, và **Chú thích Lề Tufte (`MarginSidenote`)**.

---

## 2. Bức tranh Thế giới: 6 Chuẩn mực Chú thích & Nhấn mạnh Đỉnh cao Toàn cầu

Để kiến tạo bộ component vừa giàu bản sắc thẩm mỹ vừa thực chiến cho mọi bài giảng, nghiên cứu tổng hợp tinh hoa từ **6 trường phái dẫn đầu thế giới**:

### 2.1. Broadcast News & Documentary HUD (*BBC News, Bloomberg Television, Vox*)
- **Ngôn ngữ *Lower Third* Đẳng cấp:** Không bao giờ là một hình chữ nhật đơn điệu trượt ngang toàn khối. Một `LowerThird` chuẩn đài truyền hình gồm **3 lớp phân nhịp (*staggered beats*)**:
  1. Thanh trục dọc hoặc viên *kicker/tag* bật trước (`0–6 frames`) để xác lập mốc neo.
  2. Nền thẻ mở ra theo phương ngang (`ClipWipe` hoặc mở rộng độ rộng) hoặc bề mặt kính mờ (`GlassSurface` + viền sáng $45^\circ$).
  3. Tiêu đề chính và phụ đề trượt nhẹ từ trong mặt nạ (`MaskedRise`) lệch nhau `3–4 frames`, tạo cảm giác tinh xảo ngay cả khi không dùng motion blur nặng.
- **Nhãn Ngữ cảnh Tối giản (*Kicker Pill & Ticker Bar*):** Trên góc trên hoặc đáy màn hình video, nhãn chỉ dẫn chuyên mục (`"TRỰC TIẾP"`, `"PHẦN 2 · THỰC NGHIỆM"`, `"VÍ DỤ MINH HỌA"`) sử dụng chữ nhỏ in hoa `letterSpacing: 0.1em`, nền bán trong suốt độ tương phản cao, tự kẹp `maxWidth` theo `safeInsets` để không bao giờ tràn trên màn hình điện thoại `9:16`.

### 2.2. Apple HIG, Keynote & Linear — Semantic Callouts & Liquid Glass Surfaces
- **Phân loại Ngữ nghĩa Tức thời (*Semantic Tone Encoding*):** Mọi hệ thống tài liệu kỹ thuật và UI hàng đầu (Apple Developer Docs, Stripe Docs, GitHub Callouts, Notion/Linear) đều quy ước bộ ngôn ngữ trực quan gồm **biểu tượng vector sắc nét + màu nhấn có chủ đích + nền dịu đồng điệu**:
  - `info / note`: xanh lam/trung tính — giải thích khái niệm nền.
  - `tip / insight`: ngọc lục bảo/vàng hổ phách — trực giác, mẹo giải nhanh.
  - `warning / caution`: hổ phách — điều kiện biên, bẫy thường gặp ($x \neq 0$, phương trình hệ quả).
  - `danger / misconception`: đỏ san hô — lỗi sai kinh điển cần tránh.
  - `theorem / formula`: màu nhấn chủ đạo + ký hiệu $\Sigma$ / $\blacksquare$ — định lý, công thức cốt lõi.
- **Bề mặt Đa chất liệu:** Tùy bối cảnh nền tối hay giấy học thuật (`ACADEMIC_PAPER_THEME`), một `CalloutBox` có thể khoác lớp **Kính lỏng (`glass`)**, **Thẻ đặc nhấn viền trái (`solid`)**, **Nền nhuộm sắc thái (`accent-tint`)**, hoặc **Khung viền mảnh kiểu tạp chí (`outline`)**.

### 2.3. AMS LaTeX (`amsthm`), *Distill.pub* & *Brilliant.org* — Academic Theorem & Proof Blocks
- **Cấu trúc Chuẩn mực Xuất bản Toán–Lý–Hóa:** Trong sách giáo khoa hiện đại, *Distill.pub* và *Brilliant.org*, một định lý hay định nghĩa không viết chung chung trong hộp ghi chú thông thường mà có **cấu trúc danh pháp khoa học rõ ràng**:
  - **Tiêu đề định danh trang trọng:** `ĐỊNH LÝ 2.1` *(Định lý Cơ bản của Giải tích)* hoặc `ĐỊNH NGHĨA` *(Không gian xác suất)*.
  - **Thân mệnh đề phân tách Giả thiết / Kết luận** với `<Latex />` rõ nét.
  - **Vùng Chứng minh (`Proof`) khép lại bằng ký hiệu Q.E.D. ($\square$ / $\blacksquare$)** ở góc phải dưới — chi tiết biểu tượng mang lại thẩm mỹ học thuật vô song mà gần như chưa có thư viện video React nào chuẩn hóa!

### 2.4. Edward Tufte Marginalia, *Gwern.net* & *The Economist* — Sidenotes & Pull-Quote Verdicts
- **Chú thích Lề Tufte (*Marginalia & Sidenotes*):** Thay vì nhồi chú thích vào chân trang (nơi mắt phải rời khỏi đồ thị), Edward Tufte đặt **số mũ neo `[1]`** ngay trong văn bản/công thức và đặt thẻ giải thích gọn ở lề bên cạnh với cùng mã màu hoặc dây dẫn mảnh. Khi đặt trong `FocusInsetFrame(mode="marginalia")` hoặc `SplitFrame`, người xem liên kết tức thời giữa ký hiệu và lời bình.
- **Biểu ngữ Chốt Kết luận (*Editorial Pull-Quote & Answer Verdict*):** Trong *Vox*, *The Economist* và video ôn thi/chữa đề, khoảnh khắc quan trọng nhất của một cảnh là **chốt đáp án hoặc câu luận điểm vàng**. Nó cần một dải nhấn mạnh (*VerdictBanner*) có độ uy quyền thị giác vượt trội: số/chữ cái đáp án nổi bật (`✓ Đáp án B`), cặp đường kẻ mở rộng đối xứng, hoặc dấu ngoặc kép lớn kiểu tạp chí.

### 2.5. Coursera, MIT OCW & Duolingo — Multi-Step Rail & Progress Steppers
- **Lộ trình Bước nối liền (*Connected Step Track*):** Một `StepBadge` đứng đơn lẻ chỉ đánh dấu được tiêu đề hiện tại; nhưng khi giảng chuỗi 3–5 bước giải bài toán (*Bước 1: Đặt ẩn phụ $\to$ Bước 2: Đổi cận $\to$ Bước 3: Tính tích phân*) hoặc dàn bài 4 phần, người xem cần thấy **bức tranh toàn cục gồm các trạng thái**: `completed` (đã xong, có dấu tick $\checkmark$ chuyển mượt), `active` (đang thực hiện, nổi bật/tỏa sáng nhẹ), và `upcoming` (sắp tới, dịu xuống để giảm tải nhận thức), nối bằng **đường ray tiến độ chạy mượt**.

### 2.6. *3Blue1Brown* (Manim `Brace`), SketchNotes & Viewfinder Graphics — Region Braces & Reticles
- **Ngoặc Nhọn & Khung Ngắm Định khu (*Region Braces & Viewfinder Reticles*):** Trong Manim (`Brace`, `SurroundingRectangle`), động tác vẽ một **ngoặc nhọn `{` ôm lấy cả một cụm thẻ hoặc nửa biểu đồ** kèm nhãn giải thích ngắn là ngôn ngữ trực quan mạnh mẽ nhất để *nhóm khái niệm* (*chunking*). Kết hợp với **4 góc ngắm (*corner reticle `┌ ┐ └ ┘`*)** kiểu kỹ thuật/cinema, thành phần này bao quát được mọi vùng DOM/React mà không bị giới hạn chỉ trong một biểu thức LaTeX như `TermGrouping` (`@lib/math`).

### 2.7. Ma trận Đối chiếu Toàn cầu (`Global Annotation & Emphasis Benchmark`)

| Nhóm Năng lực | Chuẩn mực Thế giới | Hệ thống Hiện tại (`@lib/general` & `@lib/core`) | Khoảng trống & Cơ hội Nâng tầm |
| :--- | :--- | :--- | :--- |
| **Hộp Chú thích Ngữ nghĩa (`CalloutBox`)** | Apple/Stripe/GitHub Semantic Callouts (6–8 tone màu, icon glyph, glass/tint/outline, enter+exit) | `CalloutBox v1` (81 dòng: 1 kiểu hộp `borderLeft`, `label: string`, không icon, không variant, không exit, chưa scale theo `9:16`) | **Nâng cấp `CalloutBox v2`:** 8 tone ngữ nghĩa, 4 bề mặt (`glass`, `solid`, `outline`, `accent-tint`), SVG icon tinh gọn, `ReactNode`/`Latex`, exit choreography |
| **Nhãn Truyền hình (`LowerThird`)** | Bloomberg/BBC/Vox (`kicker + heading + subheading`, 3-beat bar→surface→text, top/bottom anchors, safe-area clamp) | `LowerThird v1` (128 dòng: chỉ `bottom-left/right`, `heading: string`, không `maxWidth`, không `eyebrow`/tag, không scale `9:16`, vào cùng lúc 1 nhịp) | **Nâng cấp `LowerThird v2`:** 5 phong cách (`broadcast-split`, `glass-ribbon`, `minimal-rule`, `kicker-pill`, `academic-bar`), 5 vị trí neo, 3 nhịp vào/ra, kẹp tràn cho `9:16` |
| **Huy hiệu & Lộ trình Bước (`StepBadge` + `StepTrack`)** | Linear/Brilliant/Coursera Stepper (`completed/active/upcoming`, tick animation, connector rail, horizontal/vertical) | `StepBadge v1` (102 dòng: chỉ 1 vòng tròn đơn lẻ `row`, `label: string`, không status, không connector, không compact mode) | **Nâng cấp `StepBadge v2` + Bổ sung `StepTrack`:** Đa trạng thái & đa hình dáng + thanh lộ trình nhiều bước nối liền |
| **Khối Định lý & Chứng minh (`TheoremBlock`)** | AMS `amsthm` / Distill.pub / Brilliant (Header định danh + số thứ tự + thân công thức + chân `Q.E.D. □`) | **Chưa có** (Phải dùng `CalloutBox` thường trông thiếu trang trọng học thuật) | **Bổ sung `TheoremBlock`:** Chuẩn mực toán–lý–hóa với 8 loại mệnh đề & ô vuông $\square$ Q.E.D. |
| **Biểu ngữ Chốt Ý / Đáp án (`VerdictBanner`)** | Vox/Economist Pull-Quote & Exam Answer Verdict Card (huy hiệu đáp án/luận điểm nổi bật, animation chốt hạ) | **Chưa có** (Trong `ProbabilityStatisticsPresentation` phải ghi `"Kết luận"` vào hộp `CalloutBox` thường) | **Bổ sung `VerdictBanner`:** 3 chế độ `'verdict' | 'takeaway' | 'quote'` tạo điểm rơi cảm xúc |
| **Ngoặc Nhọn & Khung Ngắm Vùng (`RegionBracket`)** | Manim `Brace` + Viewfinder Corner Reticle (`┌ ┐ └ ┘`) bọc khối React bất kỳ | **Chưa có ở tầng chung** (`TermGrouping` chỉ cho công thức toán ngang; `CodeAnnotation` chỉ cho dòng code) | **Bổ sung `RegionBracket`:** `brace | bracket | reticle | frame` theo 5 hướng cho mọi khối UI/SVG |
| **Chú thích Lề Tufte (`MarginSidenote`)** | Edward Tufte / Distill.pub Sidenote (`[1]` superscript anchor + thẻ giải thích đồng bộ màu) | **Chưa có** (`FocusInsetFrame` có vùng lề, nhưng chưa có component đánh dấu neo `[1]` + thẻ sidenote chuyên dụng) | **Bổ sung `MarginSidenote`:** Cặp chỉ số neo + thẻ bình luận lề gọn đẹp |

---

## 3. Phân tầng Ranh giới Hệ sinh thái & Kiểm toán Hiện trạng (`@lib/core` vs `@lib/general` vs Domain)

Một nguyên tắc tối quan trọng của `AGENTS.md` là **không trùng lặp chức năng giữa `@lib/core`, `@lib/general` và các thư viện domain**. Bảng dưới đây phân định rạch ròi vai trò của từng tầng:

### 3.1. Kiến trúc 3 Tầng Chú thích & Nhấn mạnh

1. **Tầng I — Primitive Quang học & Tín hiệu Cấp thấp (`@lib/core` — ĐÃ CÓ, TÁI SỬ DỤNG TRỰC TIẾP):**
   - `SpotlightMask` (`effects/attention/`): Làm tối cả canvas trừ các vùng khoét sáng mục tiêu (`targets`, so sánh nhóm `group`).
   - `HighlighterSweep` (`effects/attention/`): Vẽ nét bút dạ quang, gạch chân, khoanh tròn, gạch chéo triệt tiêu (`marker`, `underline`, `circle`, `cross`, `strikethrough`, `box`, `underline-wave`) **bám trực tiếp lên một đoạn inline text/LaTeX**.
   - `PulseWave` / `SvgPulseWave` (`effects/attention/`): Sóng radar đồng tâm tại một tọa độ `(cx, cy)` hoặc quanh một nút nhỏ.
   - `LeaderCallout` / `SvgLeaderCallout` / `LeaderCalloutGroup` (`effects/attention/`): Đường dẫn gập góc $45^\circ/90^\circ$ có hào quang tách nền, nối từ **tọa độ tuyệt đối `(anchorX, anchorY)`** trên đồ thị/canvas ra hộp nhãn, tự động chống đè nhãn theo trục Y (`relaxVerticalCalloutPositions`).
   - `EquationSweep` (`typography/`): Tia sáng quét mở khóa công thức `<Latex />`.
   - `EmphasisImpulse` (`motion/`): Vi-chuyển động tại chỗ (`pop`, `shake-x`, `nod-y`, `wiggle`, `jello-squash`, `heartbeat`, `float-ambient`).
   - `GlassSurface`, `ShimmerSheen` (`surfaces/`): Vật liệu kính mờ 45° Rim Light và lướt sáng.

2. **Tầng II — Thành phần Chú thích & Nhấn mạnh Ngữ nghĩa Thuyết trình (`@lib/general` / `general-annotations` — PHẠM VI THIẾT KẾ CỦA TÀI LIỆU NÀY):**
   - Không vẽ mũi tên tọa độ tự do trên đồ thị (việc của `LeaderCallout`), không quét nét bút lên 1 chữ (việc của `HighlighterSweep`), không làm tối toàn sân khấu (việc của `SpotlightMask`).
   - Thay vào đó, `@lib/general` cung cấp **các khối thông điệp biên tập, HUD truyền hình, mệnh đề học thuật, lộ trình bước, biểu ngữ phán quyết, khung ngoặc vùng flow-layout và chú thích lề Tufte** — tiêu thụ `GlassSurface`, `MaskedRise`, `ScalePop`, `Fade`, `Latex`, `useMotionProgress`, `useRenderCapabilities`, `StageContext` từ `@lib/core` và hệ số co giãn từ `layoutMath.ts`.

3. **Tầng III — Chú thích Gắn Ngữ cảnh Chuyên ngành (`@lib/math`, `@lib/code`, `@lib/charts`):**
   - `TermGrouping` (`@lib/math`): Phân rã các số hạng toán học theo hàng ngang kèm toán tử (`+`, `=`) và ngoặc nhỏ cho từng biểu thức LaTeX.
   - `CodeAnnotation` (`@lib/code`): Gắn chặt vào `CodeContext` (`lineHeight`, `paddingTop`, `targetLine`, `targetRange`) của cửa sổ mã nguồn.
   - Do đó `RegionBracket` của `@lib/general` **không** ôm `CodeContext` hay tách số hạng đại số, mà là component **layout-agnostic** bọc bất kỳ khối giao diện/sơ đồ/cụm thẻ nào trong trình bày tổng quát!

### 3.2. Kiểm toán Chi tiết 3 Component Hiện tại trong `src/libs/general/`

Qua đọc trực tiếp mã nguồn:

1. **`CalloutBox.tsx` (81 dòng):**
   - *Điểm mạnh:* Đọc `theme.colors.accent`, `theme.colors.surfaceOverlay`, `theme.layout.strokeBold`, `theme.layout.panelPadding`, `theme.layout.radiusMd`, kết hợp `Fade` + `ClipWipe`.
   - *Hạn chế thực tế:*
     - Không có `variant` ngữ nghĩa (`info`, `tip`, `warning`, `danger`, `theorem`, `formula`, `summary`, `note`) và không có icon vector đại diện $\to$ trong `ProbabilityStatisticsPresentation.tsx`, mọi callout (dù là công thức có điều kiện dòng 312, trực giác cảnh báo dòng 391, hay kết luận dòng 679) đều trông giống hệt nhau chỉ khác màu viền trái!
     - `label?: string` giới hạn kiểu chuỗi (nếu muốn gắn ký hiệu toán trong tiêu đề hộp phải nhồi xuống body), không có ô `badge` phụ (`"Mẹo #1"`, `"Thận trọng"`).
     - Không có props kết thúc (`outFrames`, `outSec`, `totalFrames`, `totalSec`, `exit`) nên nếu cảnh dùng lâu và muốn thu callout đi để nhường chỗ cho nội dung sau, tác giả phải tự bọc thêm `<Fade>` ngoài.
     - Không dùng `computeLayoutScale()` từ `layoutMath.ts` hay `useRenderCapabilities().reducedMotion` (chữ `bodySize * 1.071` ~ `30px` và `panelPadding = 28px` khi lên khung `9:16` hoặc `720p` bị cứng cỡ chữ/đệm).

2. **`LowerThird.tsx` (128 dòng):**
   - *Điểm mạnh:* Đã kết nối `useStageContext()` lấy `stage.safeInsets` và `stage.zLayers.hud`, cho phép `outFrames` + `totalFrames` rút cảnh, lật trục thanh nhấn trái/phải theo `bottom-left` / `bottom-right`.
   - *Hạn chế thực tế:*
     - Font chữ `Math.round(theme.typography.headingSize * 0.607)` (`~34px`) và padding không đi qua `computeLayoutScale()`, lại **thiếu hoàn toàn `maxWidth`** — nếu nội dung dài (như phụ đề slide 1 dòng 258 trong `ProbabilityStatisticsPresentation.tsx`) đưa lên khung dọc `1080×1920`, thẻ có nguy cơ chạm hoặc tràn rìa `safeInsets` đối diện!
     - Chỉ hỗ trợ 2 góc dưới (`bottom-left`, `bottom-right`); thiếu `bottom-center`, `top-left`, `top-right` (rất cần trên TikTok/Shorts khi vùng đáy bị che 28% bởi mô tả video!).
     - Chỉ có 1 tạo hình thẻ viền cứng (`border: 1px solid border`), chưa có kiểu kính (`glass-ribbon`), tối giản kiểu tạp chí (`minimal-rule`), hay dải *kicker pill* (`kicker-pill`).
     - Chưa có slot `eyebrow` / `kicker` / `tag` / `icon` / `badge`, `heading` & `subheading` chỉ nhận `string` (không nhận `<Latex />`).
     - Thanh nhấn dọc và chữ trượt vào **cùng một frame** thay vì phân 3 nhịp broadcast (thanh neo $\to$ mở nền $\to$ trượt chữ từ mặt nạ `MaskedRise`), và chưa có `outSec` / `totalSec` / `exit="auto"` / `reducedMotion`.

3. **`StepBadge.tsx` (102 dòng):**
   - *Điểm mạnh:* Số bước có spring pop (`damping: 14, stiffness: 160`) lệch `4 frames` trước phần chữ trượt vào.
   - *Hạn chế thực tế:*
     - Chỉ có 1 kiểu hình tròn đặc ngang (`flexDirection: 'row'`), `label: string` không nhận `ReactNode`/`Latex`.
     - Không có `status` (`upcoming | active | completed | warning`) nên không thể diễn đạt trạng thái "đã hoàn thành" ($\checkmark$) hay "đang chờ".
     - Kích thước `size = 64` và `subtitleSize = 38px` không co giãn qua `computeLayoutScale()`. Trong `ProbabilityStatisticsPresentation.tsx` (dòng 294–671), `StepBadge` nằm bên trong cột phải của `SplitFrame` (~42% bề rộng màn hình) với chữ tới `38px` khiến các nhãn dài như `"Biến cố & Xác suất có điều kiện"` dễ bị bó hẹp theo chiều ngang! Cần có prop `sizePreset?: 'sm' | 'md' | 'lg'` hoặc `compact` tự động cân đối theo tỷ lệ khung.
     - Thiếu `reducedMotion` check (vẫn chạy `transform: scale(${badgeScale})` ngay cả khi `reducedMotion = true`).

---

## 4. Nhân Toán học & Ngữ nghĩa Chú thích (`annotationMath.ts`)

Để bảo đảm 100% logic hình học, co giãn đa tỷ lệ và ánh xạ màu ngữ nghĩa **thuần khiết, 0 React, 0 DOM, dễ kiểm thử đơn vị (unit-testable)** giống `layoutMath.ts`, bổ sung nhân toán `src/libs/general/annotationMath.ts`:

### 4.1. Thang đo Chú thích & HUD Đa Tỷ lệ (`computeAnnotationMetrics`)

Dựa trên `computeLayoutScale({ width, height, orientation })` từ `layoutMath.ts`:
- Với **`typeScale`** và **`uiScale`**:
  - `headingSize`: $\text{round}(\text{clamp}(20,\, 46,\, \text{headingSize} \cdot 0.60 \cdot \text{typeScale}))$ (trên `1920×1080` $\approx 34\text{px}$; trên `1080×1920` $\approx 26\text{px}$ thay vì `34px` quá khổ hay `19px` quá bé).
  - `bodySize`: $\text{round}(\text{clamp}(17,\, 34,\, \text{bodySize} \cdot \text{typeScale}))$.
  - `labelSize`: $\text{round}(\text{clamp}(14,\, 26,\, \text{labelSize} \cdot \text{typeScale}))$.
  - `captionSize`: $\text{round}(\text{clamp}(13,\, 22,\, \text{captionSize} \cdot \text{typeScale}))$.
  - `badgeSizePx`: kích thước huy hiệu bước chuẩn theo preset (`'sm'`: `40 * uiScale`, `'md'`: `54 * uiScale`, `'lg'`: `68 * uiScale`).
  - `maxLowerThirdWidthPx`: kẹp tự động theo `usableWidth`:
    $$W_{\max}^{\text{LT}} = \begin{cases} W_{\text{usable}} & \text{nếu } \text{orientation} = \text{'portrait'} \\ \min(W_{\text{usable}},\, \text{round}(W \cdot 0.62)) & \text{nếu landscape/square} \end{cases}$$
    Nhờ đó `LowerThird` không bao giờ chạm biên hay đè lên vùng an toàn `safeInsets` đối diện.

### 4.2. Ánh xạ Ngữ nghĩa An toàn Chủ đề (`resolveSemanticToneTokens`)

Hàm thuần nhận `(tone: AnnotationTone, theme: VideoTheme, accentOverride?: string)` trả về bộ màu chuẩn hóa tương thích cả **4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`)**:

| `tone` | Màu nhấn mặc định | Màu nền dịu (`tintBg`) | Nhãn mặc định gợi ý (khi bật `showDefaultLabel`) | Biểu tượng Vector (`glyph`) |
| :--- | :--- | :--- | :--- | :--- |
| `'note'` | `theme.colors.accent` | `toRgba(color, dark ? 0.11 : 0.08)` | `Ghi chú` | `bookmark` |
| `'info'` | `theme.colors.accent` | `toRgba(color, dark ? 0.12 : 0.08)` | `Thông tin` | `info` |
| `'tip'` | `theme.colors.success` | `toRgba(color, dark ? 0.12 : 0.08)` | `Mẹo / Trực giác` | `spark` / `bulb` |
| `'warning'` | `theme.colors.warning` | `toRgba(color, dark ? 0.13 : 0.09)` | `Lưu ý quan trọng` | `warning` |
| `'danger'` | `theme.colors.danger` | `toRgba(color, dark ? 0.13 : 0.09)` | `Tránh nhầm lẫn` | `alert-x` |
| `'formula'` | `theme.colors.accent` | `toRgba(color, dark ? 0.14 : 0.09)` | `Công thức trọng tâm` | `sigma` |
| `'theorem'` | `theme.colors.seriesPalette[1] ?? theme.colors.accent` | `toRgba(color, dark ? 0.12 : 0.07)` | `Định lý` | `theorem-square` |
| `'summary'` | `theme.colors.success` | `toRgba(color, dark ? 0.12 : 0.08)` | `Tổng kết` | `check-circle` |

Mọi chữ đặt trên nền badge đặc đều đi qua `pickReadableTextColor(bg)` để bảo đảm tương phản $\ge 4.5:1$ theo WCAG AA.

### 4.3. Hình học Ngoặc Nhọn & Khung Ngắm (`computeRegionBracketGeometry`)

Với một vùng kích thước $(W, H)$ hoặc kích thước tham chiếu SVG chuẩn hóa `[0..100]`:
- **Ngoặc nhọn (`brace`):** Sinh đường cong Cubic/Quadratic Bézier đối xứng có **đỉnh nhọn giữa hướng ra ngoài về phía nhãn chú thích** và **hai đầu bo tròn ôm sát cạnh đối tượng**, hỗ trợ 4 hướng `'left' | 'right' | 'top' | 'bottom'`.
- **Ngoặc vuông (`bracket`):** Đường gấp khúc mảnh có góc bo `r` nhẹ (`rx = 4`), lý tưởng cho phong cách kỹ thuật/tạp chí.
- **Khung ngắm (`reticle`):** 4 góc ngắm đối xứng $\text{arm} = \min(22, \min(W, H) \cdot 0.22)$ ở 4 góc (`┌ ┐ └ ┘`), xuất hiện bằng hiệu ứng thu nhỏ từ biên ngoài vào khít khung (*lock-on framing*) — tạo cảm giác camera/radar khóa tiêu điểm cực kỳ ấn tượng!

### 4.4. Chuẩn hóa Nhịp Choreography (`computeEntranceExitEnvelope`)

Mọi component mới trong `@lib/general` dùng chung bộ tính tiến độ có **cả pha vào lẫn pha ra** qua `useMotionProgress`:
- `exitDuration = Math.max(4, Math.round(inDuration * theme.motion.exitSpeedMultiplier))` (theo chuẩn Material 3 / Apple trong `VideoTheme.motion.exitSpeedMultiplier`).
- Khi `capabilities.reducedMotion === true`: loại bỏ trượt không gian (`fromX = 0, fromY = 0`), giữ nguyên độ nảy `scale = 1`, chỉ giữ fade rõ ràng hoặc hiện ngay nếu `isStatic`.

---

## 5. Đặc tả Thiết kế Chi tiết: 3 Nâng cấp `v2` & 5 Component Mới Đột phá

### 5.1. Cấu trúc Thư mục Mục tiêu `src/libs/general/`

```text
src/libs/general/
├── layoutMath.ts          # (Đã có L1-L3) Toán học bố cục đa tỷ lệ
├── annotationMath.ts      # [Mới A1] Pure math (0 React): HUD scale, semantic tone, anchor clamp, brace SVG paths
├── TitleCard.tsx          # (Đã có L1 v2)
├── SplitFrame.tsx         # (Đã có L1 v2)
├── SlideFrame.tsx         # (Đã có L2)
├── BentoGridFrame.tsx     # (Đã có L2)
├── ComparisonFrame.tsx    # (Đã có L3)
├── FocusInsetFrame.tsx    # (Đã có L3)
├── CalloutBox.tsx         # [Nâng cấp A1 v2] 8 tones, 4 surfaces, inline SVG icon, badge, ReactNode label, exit
├── LowerThird.tsx         # [Nâng cấp A1 v2] 5 broadcast styles, 5 anchors, eyebrow/badge, 3-beat choreo, 9:16 clamp
├── StepBadge.tsx          # [Nâng cấp A1 v2] 4 statuses, 5 shapes, compact/sm/md/lg, tick glyph, ReactNode/LaTeX
├── StepTrack.tsx          # [Mới A2] Lộ trình nhiều bước nối ray (horizontal/vertical/compact), active step highlight
├── TheoremBlock.tsx       # [Mới A2] Khối Định lý / Định nghĩa / Bổ đề / Chứng minh chuẩn AMS + ký hiệu Q.E.D. □
├── VerdictBanner.tsx      # [Mới A2] Biểu ngữ Chốt kết luận / Đáp án đúng / Pull-Quote đẳng cấp editorial
├── RegionBracket.tsx      # [Mới A3] Ngoặc nhọn `{ }`, ngoặc vuông `[ ]`, khung ngắm `┌ ┐ └ ┘` bọc mọi ReactNode
├── MarginSidenote.tsx     # [Mới A3] Cặp neo tham chiếu [1] + thẻ chú giải lề Tufte cho SplitFrame / FocusInsetFrame
└── index.ts               # Explicit named exports (cấm export *)
```

---

### 5.2. Đặc tả 3 Nâng cấp `v2` (100% Tương thích Ngược)

#### 1. `CalloutBox v2` — Hộp Chú thích Ngữ nghĩa Đa chất liệu (Nâng cấp — A1)

```ts
export type CalloutTone =
  | 'note'
  | 'info'
  | 'tip'
  | 'warning'
  | 'danger'
  | 'formula'
  | 'theorem'
  | 'summary';

export type CalloutSurface = 'solid' | 'glass' | 'accent-tint' | 'outline';

export interface CalloutBoxProps {
  /** Nhãn tiêu đề (hỗ trợ text hoặc <Latex />). Nếu bỏ trống và `showDefaultLabel=true`, tự lấy nhãn theo `tone`. */
  label?: React.ReactNode;
  /** Nhãn phụ nhỏ bên phải header (ví dụ: "Mẹo #1", "Trọng tâm"). */
  badge?: React.ReactNode;
  children: React.ReactNode;
  tone?: CalloutTone;
  surface?: CalloutSurface;
  /** Bật/tắt biểu tượng SVG ngữ nghĩa trước nhãn (mặc định true khi truyền tone hoặc có icon). */
  showIcon?: boolean;
  /** Cho phép truyền icon SVG/ReactNode tùy biến thay thế glyph mặc định. */
  icon?: React.ReactNode;
  showDefaultLabel?: boolean;
  accentColor?: string;
  backgroundColor?: string;
  /** Hiệu ứng xuất hiện: 'wipe' (v1 mặc định), 'rise' (MaskedRise + Fade), 'pop' (ScalePop). */
  motionPreset?: 'wipe' | 'rise' | 'pop';
  delayFrames?: number;
  delaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  /** @deprecated Dùng `durationFrames` thay thế. */
  wipeDurationFrames?: number;
  /** @deprecated Dùng `durationSec` thay thế. */
  wipeDurationSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  width?: number | string;
  style?: React.CSSProperties;
}
```

- **Đột phá Thiết kế:**
  - *Bề mặt `'glass'`:* Bọc bên trong `<GlassSurface elevation="sm" rimLight sheen={false} borderRadius={...}>` kèm vạch nhấn dọc bên trái phát sáng tinh tế — khớp tuyệt đối với `SlideFrame` và `BentoGridFrame`.
  - *Bề mặt `'accent-tint'`:* Nền nhuộm nhẹ `8%–13%` theo `tone` (rất sạch và sang trên `LIGHT_THEME` / `ACADEMIC_PAPER_THEME`!).
  - *Biểu tượng Vector Thuần Inline SVG:* 8 glyph nhỏ sắc nét $20 \times 20$ tự vẽ bằng SVG `<path>`/`<circle>` (không phụ thuộc thư viện icon ngoài, 100% SSR/deterministic).
  - *Tương thích ngược:* `<CalloutBox label="Kết luận" accentColor={...} delayFrames={72}>` chạy y nguyên không thay đổi hành vi cũ khi không truyền `tone`/`surface`, đồng thời tự hỗ trợ co giãn font qua `computeAnnotationMetrics` và `reducedMotion`.

---

#### 2. `LowerThird v2` — Nhãn Truyền hình & HUD Sân khấu Chuẩn Đài (Nâng cấp — A1)

```ts
export type LowerThirdVariant =
  | 'broadcast-split'
  | 'glass-ribbon'
  | 'minimal-rule'
  | 'kicker-pill'
  | 'academic-bar';

export type LowerThirdPosition =
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'top-left'
  | 'top-right';

export interface LowerThirdProps {
  heading: React.ReactNode;
  subheading?: React.ReactNode;
  /** Nhãn mũ nhỏ viết hoa phía trên heading (ví dụ: "CHƯƠNG 02 · PHÂN TÍCH"). */
  eyebrow?: React.ReactNode;
  /** Huy hiệu nhỏ đặt ở đầu thẻ hoặc bên cạnh eyebrow (ví dụ: "LIVE", "03/07", icon nhỏ). */
  badge?: React.ReactNode;
  variant?: LowerThirdVariant;
  position?: LowerThirdPosition;
  accentColor?: string;
  respectSafeArea?: boolean;
  delayFrames?: number;
  delaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}
```

- **Đột phá Choreography 3 Nhịp (Studio Broadcast Craft):**
  - *Nhịp 1 (`0..0.35`):* Thanh trục nhấn (`bar`) mọc dọc từ `scaleY: 0 → 1` (hoặc đường kẻ ngang rút ra ở `minimal-rule`).
  - *Nhịp 2 (`0.15..0.65`):* Bề mặt thẻ mở ra mượt theo hướng neo (`ClipWipe` từ thanh trục ra ngoài).
  - *Nhịp 3 (`0.35..1.0`):* `eyebrow` $\to$ `heading` $\to$ `subheading` trồi lên tinh tế bằng `MaskedRise` lệch `3 frames` mỗi dòng.
- **5 Phong cách Thẩm mỹ Khác biệt:**
  1. `'broadcast-split'`: Thanh đứng màu nhấn đậm + khối nền `surfaceOverlay` + phân cách rành mạch kiểu Bloomberg/BBC.
  2. `'glass-ribbon'`: Vật liệu `GlassSurface` (`elevation="md"`, `rimLight`, tùy chọn `sheen`) nổi nhẹ, góc bo mềm kiểu Apple Keynote.
  3. `'minimal-rule'`: Không khung hộp nặng nề — chỉ một đường kẻ nhấn mảnh sắc nét và typography tương phản cao trên nền mờ cực nhẹ, chuẩn phim tài liệu/Vox.
  4. `'kicker-pill'`: Viên nang bo tròn gọn gàng có dot/badge sáng đầu dòng, tuyệt vời cho các chú dẫn góc trên (`top-left` / `top-right`) trên video dọc `9:16`.
  5. `'academic-bar'`: Nét mực mảnh, đường phân cách kép thanh lịch, tối ưu cho `ACADEMIC_PAPER_THEME`.
- **An toàn `9:16` & `social-vertical`:** Tự động kẹp `maxWidth = maxLowerThirdWidthPx` và tự điều chỉnh neo theo `stage.safeInsets` (nếu `position` đặt ở `top-left`/`top-right` trên TikTok/Shorts sẽ né vùng notch trên và action rail bên phải).

---

#### 3. `StepBadge v2` — Huy hiệu Số Bước Đa Trạng thái (Nâng cấp — A1)

```ts
export type StepBadgeStatus = 'active' | 'completed' | 'upcoming' | 'warning';
export type StepBadgeShape = 'circle' | 'pill' | 'square' | 'outlined' | 'glass';
export type StepBadgeSize = 'sm' | 'md' | 'lg';

export interface StepBadgeProps {
  step: number | string;
  label: React.ReactNode;
  description?: React.ReactNode;
  status?: StepBadgeStatus;
  shape?: StepBadgeShape;
  sizePreset?: StepBadgeSize;
  /** @deprecated Dùng `sizePreset` hoặc vẫn truyền số px trực tiếp để tương thích ngược. */
  size?: number;
  /** Hiển thị gọn trên 1 dòng (rất hợp khi nhúng vào header hoặc Bento card). */
  compact?: boolean;
  /** Hiển thị dấu tick SVG khi `status === 'completed'`. */
  showCheckWhenCompleted?: boolean;
  accentColor?: string;
  delayFrames?: number;
  delaySec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}
```

- **Đột phá Thiết kế:**
  - Khi `status === 'completed'`, huy hiệu chuyển sang màu `theme.colors.success` và vẽ nét dấu tick SVG (`strokeDashoffset` theo tiến độ).
  - Khi `status === 'upcoming'`, nền huy hiệu chuyển viền mảnh trung tính, giảm độ chói của chữ xuống `theme.colors.textMuted` để mắt tập trung vào bước `active`.
  - Tự động co giãn cỡ chữ nhãn và khoảng đệm qua `computeAnnotationMetrics()` — khắc phục triệt để tình trạng nhãn dài `38px` bị chật trong cột phải của `SplitFrame`.

---

### 5.3. Đặc tả 5 Component Mới Đột phá (`@lib/general`)

#### 4. `StepTrack` — Lộ trình Nhiều Bước Nối Ray Tiến độ (MỚI — A2)

Giải quyết khoảng trống lớn nhất của `StepBadge` đơn lẻ: trình bày **quy trình 2–6 bước liên kết nhau** kèm trạng thái hoàn thành theo dòng thời gian.

```ts
export interface StepTrackItem {
  id: string;
  step?: number | string;
  label: React.ReactNode;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  status?: StepBadgeStatus;
  /** Khung hình chuyển bước này thành active/completed (tự suy luận trạng thái theo frame nếu không truyền status tĩnh). */
  atFrame?: number;
  atSec?: number;
}

export interface StepTrackProps {
  steps: StepTrackItem[];
  /** Hướng bố trí: dọc (checklist/chứng minh), ngang (quy trình/agenda), hoặc thanh compact. */
  orientation?: 'vertical' | 'horizontal' | 'compact';
  /** Chỉ số bước đang active (0-based). Có thể dùng tĩnh hoặc kết hợp `atFrame` trên từng bước. */
  activeIndex?: number;
  shape?: StepBadgeShape;
  surface?: 'none' | 'card' | 'glass';
  showConnectors?: boolean;
  animateProgressLine?: boolean;
  staggerFrames?: number;
  delayFrames?: number;
  delaySec?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}
```

- **Giá trị Đột phá:**
  - *Dynamic Timeline Auto-Advance:* Chỉ cần khai báo `atFrame` (ví dụ `[0, 45, 90, 135]`) trên từng bước, khi video phát tới frame `60`, bước 1 tự động bật dấu $\checkmark$ xanh (`completed`), đường ray nối giữa bước 1–2 chạy đầy $100\%$, bước 2 sáng rực (`active`), còn bước 3–4 ở trạng thái chờ (`upcoming`)!
  - *Auto-Reflow `9:16`:* Nếu đặt `orientation="horizontal"`, khi chạy trên màn hình dọc `portrait`, nếu có $> 3$ bước tự động chuyển sang xếp dọc `vertical` thanh thoát để không bị bóp nát nhãn!

---

#### 5. `TheoremBlock` — Khối Định lý, Định nghĩa & Chứng minh Chuẩn Học thuật (MỚI — A2)

Khối trình bày chuẩn mực AMS / *Distill.pub* / *Brilliant.org* dành riêng cho môn Toán, Vật lý lý thuyết, Hóa học đại cương và Thuật toán.

```ts
export type TheoremKind =
  | 'theorem'
  | 'definition'
  | 'lemma'
  | 'corollary'
  | 'proposition'
  | 'axiom'
  | 'proof'
  | 'remark';

export interface TheoremBlockProps {
  kind?: TheoremKind;
  /** Chỉ số định lý/định nghĩa (ví dụ: "2.1", "I", "Cauchy-Schwarz"). */
  index?: string | number;
  /** Tên riêng đặt cạnh danh pháp (ví dụ: "Định lý Giá trị Trung bình"). */
  title?: React.ReactNode;
  /** Phát biểu chính (có thể là chuỗi text + <Latex />). */
  statement: React.ReactNode;
  /** Phần chứng minh hoặc triển khai ngắn đi kèm bên dưới vạch ngăn (tùy chọn). */
  proof?: React.ReactNode;
  /** Hiển thị biểu tượng Q.E.D. (□ / ■) ở cuối khối (mặc định true khi kind='proof' hoặc có `proof`). */
  showQed?: boolean;
  /** Kiểu bề mặt: 'editorial' (viền mảnh + dải header tinh tế), 'glass', 'paper' (nền giấy mực), 'bordered'. */
  surface?: 'editorial' | 'glass' | 'paper' | 'bordered';
  /** Nhãn tùy biến ghi đè danh pháp mặc định (ví dụ tiếng Anh "Theorem" thay cho "Định lý"). */
  kindLabel?: string;
  accentColor?: string;
  delayFrames?: number;
  delaySec?: number;
  proofDelayFrames?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}
```

- **Chi tiết Tạo hình Đẳng cấp Thế giới:**
  - Dải tiêu đề trên cùng chia 2 tầng thị giác: Huy hiệu danh pháp in hoa (`ĐỊNH LÝ 2.1`) theo màu nhấn + Tên định lý in đậm (`— Định lý Giá trị Trung bình`).
  - Vùng thân đặt `lineHeight: 1.55`, canh lề tối ưu đọc kết hợp `<Latex displayMode />`.
  - Nếu có `proof`, một đường phân cách mảnh `borderSubtle` mờ dần 2 đầu tách rõ **Giả thiết/Mệnh đề** ở trên và **Chứng minh** ở dưới (`proofDelayFrames`), kết thúc bằng ô vuông SVG $\blacksquare$ / $\square$ (*Tombstone / Halmos QED symbol*) nổi bật bằng `ScalePop` đúng khoảnh khắc chốt chứng minh!

---

#### 6. `VerdictBanner` — Biểu ngữ Chốt Kết luận, Đáp án & Luận điểm Vàng (MỚI — A2)

Thành phần chuyên trị **khoảnh khắc điểm rơi (*punchline moment*)** ở cuối mỗi cảnh bài giảng, chữa đề trắc nghiệm hoặc tổng kết thí nghiệm.

```ts
export type VerdictVariant = 'verdict' | 'takeaway' | 'quote';
export type VerdictTone = 'accent' | 'success' | 'warning' | 'danger' | 'neutral';

export interface VerdictBannerProps {
  /** Nội dung chính / câu chốt kết luận / trích dẫn. */
  statement: React.ReactNode;
  /** Nhãn mũ phía trên (ví dụ: "KẾT LUẬN CỐT LÕI", "ĐÁP ÁN CHÍNH XÁC"). */
  kicker?: React.ReactNode;
  /** Huy hiệu ngắn nổi bật (ví dụ: "B", "✓ Đúng", "99.7%", "Q.E.D."). */
  verdictBadge?: React.ReactNode;
  /** Công thức hoặc dòng ghi chú tác giả bên dưới (tùy chọn). */
  subtext?: React.ReactNode;
  variant?: VerdictVariant;
  tone?: VerdictTone;
  surface?: 'glass' | 'solid' | 'editorial-band';
  align?: 'center' | 'left';
  /** Hiệu ứng vệt sáng ShimmerSheen lướt qua biểu ngữ sau khi đáp xuống. */
  sheen?: boolean;
  accentColor?: string;
  delayFrames?: number;
  delaySec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}
```

- **3 Tạo hình Khác biệt:**
  1. `'verdict'`: Bên trái là **Huy hiệu Phán quyết** hình vuông bo/tròn cỡ vừa (`B`, `✓`, `A = 8/3`) bật vào bằng `ScalePop` + tia sáng nhẹ; bên phải là `kicker`, `statement`, và `subtext` (công thức kết quả). Trên `9:16`, tự xếp gọn đảm bảo đọc trong 1.5 giây.
  2. `'takeaway'`: Dải băng đối xứng với **2 đường kẻ nhấn mọc từ tâm ra (`0% → 100%`)** ở mép trên/dưới kèm `ShimmerSheen` lướt qua đúng 1 lần (*impulse sheen*) — biến câu kết bài giảng thành khung hình đáng chụp màn hình (*screenshot-worthy frame*).
  3. `'quote'`: Dấu ngoặc kép vector lớn thanh thoát bên góc trái, font chữ biểu cảm cao kèm vạch ngang dẫn tên tác giả / định luật (`— Albert Einstein, 1905` hoặc `— Nguyên lý Bất định Heisenberg`).

---

#### 7. `RegionBracket` — Ngoặc Nhọn, Ngoặc Vuông & Khung Ngắm Định khu Vùng (MỚI — A3)

Tạo ra ngôn ngữ **"gom nhóm thị giác" (*visual chunking*)** kiểu Manim `Brace` & kỹ thuật studio cho bất kỳ nhóm component React nào (`SplitFrame`, `BentoGridFrame` item, nhóm KPI cards, khối công thức, đồ thị con) mà không đòi hỏi tính toán tọa độ tuyệt đối.

```ts
export type RegionBracketKind = 'brace' | 'bracket' | 'reticle' | 'frame';
export type RegionBracketPlacement = 'top' | 'bottom' | 'left' | 'right' | 'around';

export interface RegionBracketProps {
  children: React.ReactNode;
  /** Nhãn chú giải gắn vào đỉnh ngoặc hoặc góc khung ngắm. */
  label?: React.ReactNode;
  /** Biểu thức LaTeX bổ sung trong nhãn chú giải. */
  latex?: string;
  kind?: RegionBracketKind;
  /** Vị trí đặt ngoặc: 'top'|'bottom'|'left'|'right' cho brace/bracket; 'around' cho reticle/frame. */
  placement?: RegionBracketPlacement;
  /** Màu nhấn của đường nét và nhãn. */
  color?: string;
  strokeWidth?: number;
  padding?: number;
  /** Hiện bề mặt nền rất dịu bên trong vùng được đóng khung (khi kind='reticle'|'frame'). */
  tintFill?: boolean;
  labelBadgeSurface?: 'none' | 'pill' | 'glass';
  delayFrames?: number;
  delaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}
```

- **Vì sao `RegionBracket` không trùng với `LeaderCallout` hay `TermGrouping`?**
  - `LeaderCallout` (`@lib/core`): nối **1 điểm tọa độ $(x, y)$** tới nhãn tự do trên canvas tuyệt đối.
  - `TermGrouping` (`@lib/math`): chuỗi số hạng đại số có toán tử `+`/`-`/`=`.
  - `RegionBracket` (`@lib/general`): bọc trực tiếp `children` trong **dòng chảy layout bình thường (flow layout)**! Khi bọc 2 thẻ `KpiStatCard` hoặc một khối `StepDerivation`, `RegionBracket(kind="brace", placement="bottom", label="Tổng biến thiên năng lượng")` tự co giãn `100%` theo kích thước thật của `children` nhờ SVG `viewBox` + `vectorEffect="non-scaling-stroke"` và vẽ đường ngoặc từ tâm hoặc hai đầu bằng `strokeDashoffset`!

---

#### 8. `MarginSidenote` — Chỉ số Neo & Chú thích Lề Trường phái Edward Tufte (MỚI — A3)

Chuyên dụng cho thuyết trình học thuật, đặc biệt khi kết hợp với `FocusInsetFrame(mode="marginalia")` hoặc `SplitFrame`: giúp giảng viên gắn **nhiều điểm giải thích có đánh số `[1]`, `[2]`, `[*]`** ngay bên cạnh nội dung chính mà không làm rối hộp chứng minh trung tâm.

```ts
export interface MarginSidenoteProps {
  /** Ký hiệu neo ngắn: 1, 2, "a", "*", "†". */
  marker: string | number;
  /** Tiêu đề ngắn của chú giải (tùy chọn). */
  title?: React.ReactNode;
  /** Nội dung chú thích (hỗ trợ <Latex />). */
  children: React.ReactNode;
  surface?: 'minimal' | 'card' | 'glass' | 'paper';
  /** Nối một vạch dẫn mảnh ở cạnh trái/trên thẻ về phía nội dung chính. */
  showLeadRule?: boolean;
  accentColor?: string;
  /** Đánh dấu đang được giảng ở thời điểm hiện tại (sáng rõ) hay ở trạng thái tham chiếu (dịu). */
  active?: boolean;
  delayFrames?: number;
  delaySec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  style?: React.CSSProperties;
}

export interface MarginAnchorTagProps {
  /** Ký hiệu khớp với MarginSidenote.marker để người xem đối chiếu tức thời. */
  marker: string | number;
  accentColor?: string;
  active?: boolean;
  delayFrames?: number;
  delaySec?: number;
  style?: React.CSSProperties;
}
```

- **Bộ đôi `MarginAnchorTag` + `MarginSidenote`:**
  - Đặt `<MarginAnchorTag marker={1} />` ngay sau công thức/từ khóa trong phần `primary` của `FocusInsetFrame` (hình vuông/pill nhỏ chỉ số mũ siêu gọn `[1]` với màu nhấn đồng bộ, tự `ScalePop` đúng lúc giảng).
  - Đặt `<MarginSidenote marker={1} title="Điều kiện chuẩn hóa">...</MarginSidenote>` trong dải lề `inset` (`30%`). Khi `active={false}`, thẻ tự hạ nhẹ tương phản (`opacity: 0.65`) nhường sân cho ghi chú số `[2]` đang `active={true}`!

---

## 6. Thích ứng Đa Tỷ lệ (`16:9` / `9:16` / `1:1`), 4 Chủ đề & Khả năng Tiếp cận (`Reduced Motion` / WCAG)

### 6.1. Ma trận Thích ứng theo `StageContext`

| Component | `landscape` (`1920×1080`, `4K`) | `square` (`1080×1080`) | `portrait` (`1080×1920`, `9:16`) |
| :--- | :--- | :--- | :--- |
| **`CalloutBox v2`** | `typeScale ≈ 1.0–1.3x`; icon + header 1 hàng | Co nhẹ đệm và cỡ chữ `~0.75x` | `computeAnnotationMetrics` giữ body `~22–24px`, icon co gọn tránh mất chiều rộng chữ |
| **`LowerThird v2`** | `maxWidth = 62%`; vị trí chuẩn `bottom-left/right/center` hoặc `top-*` | `maxWidth = 78%`; thu gọn badge/subheading | `maxWidth = usableWidth`; tự né `safeInsets.bottom` (28% ở `social-vertical`), khuyến nghị `top-left`/`kicker-pill` |
| **`StepBadge v2`** | `sizePreset` đầy đủ (`40/54/68px`) | Tự giảm `gap` | Giảm font label không tràn cột; hỗ trợ `compact` |
| **`StepTrack`** | Hỗ trợ đầy đủ `horizontal` & `vertical` | Tối đa `3` bước ngang; nhiều hơn tự xếp dọc | Tự động fallback sang `vertical` nếu `steps.length > 3` |
| **`TheoremBlock`** | Header ngang + statement + proof Q.E.D. rộng rãi | Thu gọn padding; giữ nguyên Q.E.D. neo phải | Nếu header dài (`Định lý 2.1 — Tên dài`), `index badge` nằm dòng trên, `title` xuống dòng dưới gọn gàng |
| **`VerdictBanner`** | Dải ngang rộng rãi, `verdictBadge` trái + text phải | Cân đối lề giữa | Tự thu `verdictBadge` lên đầu hoặc gọn bên trái, giữ `statement` tối đa 2–3 dòng |
| **`RegionBracket`** | Ngoặc ngang/dọc mượt, nhãn đặt ngoài cạnh | Giữ nguyên theo kích thước `children` | Tự giảm `strokeWidth` & `padding` nhẹ để không lấn biên |
| **`MarginSidenote`** | Đặt trong dải `marginalia` 30% bên phải/trái | Cỡ chữ vừa phải `caption/label` | Khi `FocusInsetFrame` trượt lề xuống đáy, các `MarginSidenote` xếp thành hàng ngang hoặc danh sách 1 cột gọn |

### 6.2. Hỗ trợ 4 Chủ đề (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`)

1. **Nguyên tắc Không Hardcode Màu:** Toàn bộ viền, màu chữ, màu nền dịu (`tintBg`), và bóng kính đều tính động từ `useVideoTheme()` + `toRgba()` + `pickReadableTextColor()`.
2. **Tối ưu Từng Chủ đề:**
   - **`ACADEMIC_PAPER_THEME` (`#faf8f5`):** `TheoremBlock` và `MarginSidenote` tỏa sáng nhất với đường kẻ mực mảnh (`1px solid theme.colors.border`), nền thẻ `#ffffff`, và ký hiệu Q.E.D. tinh tế kiểu sách in Oxford/Springer.
   - **`HIGH_CONTRAST_THEME` (`#05080f`):** Mọi nhãn badge trong `CalloutBox v2`, `VerdictBanner`, `StepTrack` ưu tiên viền đậm rõ `strokeBase`/`1.5px` và tương phản chữ tối thiểu WCAG AAA khi có thể, tắt `tintBg` mờ nhạt gây khó đọc.
   - **`LIGHT_THEME` (`#f8fafc`):** `GlassSurface` dùng `theme.effects.glassFallbackBg` khi `quality === 'fast'` và viền tối dịu (`borderSubtle`) để thẻ không bị "chìm trắng".

### 6.3. An toàn Tiền đình (`reducedMotion`) & Nhúng Tĩnh (`isStatic`)

- **`reducedMotion === true`:** Mọi `ClipWipe`, `SpringSlide`, `ScalePop`, `MaskedRise`, `ShimmerSheen` và animation vẽ `strokeDashoffset` của `RegionBracket`/`StepTrack` tự động dừng ở trạng thái settled (`progress = 1` hoặc chỉ fade cực nhẹ không trượt/nảy).
- **`isStatic === true` (nhúng MDX/React ngoài Remotion):** Toàn bộ component dựa vào `useMotionProgress` / `useSafeFrame` để hiển thị trạng thái hoàn chỉnh (với `staticBehavior='final'`) ngay lần render đầu mà không bị biến mất ở frame 0.

---

## 7. Cẩm nang Phối hợp theo Kịch bản Giảng dạy & Lộ trình Triển khai (`A1 → A2 → A3`)

### 7.1. Cẩm nang Phối hợp Giữa `@lib/general` và `@lib/core`

| Tình huống Giảng dạy | Bộ Component Khuyên dùng | Vai trò Cụ thể |
| :--- | :--- | :--- |
| **Giới thiệu diễn giả / chuyên mục đầu cảnh** | `LowerThird v2` (`variant="glass-ribbon"` hoặc `"minimal-rule"`) | Chạy ở `zLayers.hud` (3-beat enter + auto exit sau 3–4s), né thanh đáy TikTok/Shorts nếu bật `social-vertical` |
| **Trình bày Định lý + Chứng minh Toán/Lý** | `SlideFrame` + `TheoremBlock` (`kind="theorem"`, `showQed`) + `MarginAnchorTag`/`MarginSidenote` | `TheoremBlock` đặt định lý & chứng minh trang trọng; `MarginSidenote` giải thích điều kiện phụ bên lề `FocusInsetFrame` |
| **Giải bài tập nhiều bước (3–5 bước)** | `StepTrack` (`orientation="vertical"`, truyền `atFrame` từng bước) + `StepDerivation` (`@lib/math`) | `StepTrack` dẫn tiến trình tổng quan bên trái/trên; từng bước xong bật $\checkmark$ xanh; `StepDerivation` triển khai đại số |
| **Cảnh báo bẫy sai / Mẹo giải nhanh** | `CalloutBox v2` (`tone="warning"` hoặc `"tip"`, `surface="glass"`) + `HighlighterSweep` (`@lib/core`) | `CalloutBox v2` giữ nguyên tắc chung; `HighlighterSweep` gạch chân/khoanh tròn chính chỗ dễ nhầm |
| **Gom nhóm 2 thẻ KPI hoặc 1 vùng đồ thị** | `RegionBracket` (`kind="brace"` hoặc `"reticle"`, `label=...`) | Bọc ngoài `children` theo flow layout; kết hợp `LeaderCallout` (`@lib/core`) nếu cần chỉ thêm vào 1 điểm cụ thể bên trong |
| **Chốt đáp án / Thông điệp cuối bài** | `VerdictBanner` (`variant="verdict"` hoặc `"takeaway"`, `sheen`) | Tạo khung hình điểm rơi rõ ràng, tương phản cao, kết hợp `EmphasisImpulse` (`pop`) nhẹ khi muốn tạo cú nhấn cuối |

---

### 7.2. Lộ trình Triển khai 3 Giai đoạn (`A1 → A2 → A3`) & Tiêu chí Nghiệm thu

Mỗi giai đoạn tuân thủ quy trình chuẩn của `AGENTS.md`: **Code `@lib/general` $\to$ Docs (`04-lib-general.md`) $\to$ Showcase (`src/showcase/registry.tsx` + `subgroups.ts` + `subgroups.test.ts`) $\to$ Contract Tests (`src/libs/__tests__/contracts.test.tsx`) $\to$ `npm test && npm run build:libs && npm run lint && npm run build`**.

#### Giai đoạn A1 — Nhân `annotationMath.ts` & Nâng cấp 3 Component Hiện có (`CalloutBox v2`, `LowerThird v2`, `StepBadge v2`)
1. **Xây dựng `src/libs/general/annotationMath.ts` (0 React, 0 DOM):** `computeAnnotationMetrics()`, `resolveSemanticToneTokens()`, `computeLowerThirdLayout()`, `computeRegionBracketGeometry()`, `resolveStepTrackStates()`.
2. **Nâng cấp `CalloutBox.tsx` (`v2`, 100% tương thích ngược):** Hỗ trợ 8 `tone`, 4 `surface` (`solid`, `glass`, `accent-tint`, `outline`), 8 inline SVG vector icon glyphs, `badge`, `ReactNode` `label`, `motionPreset`, `outFrames`/`outSec`/`exit`, `computeAnnotationMetrics` & `reducedMotion`.
3. **Nâng cấp `LowerThird.tsx` (`v2`, 100% tương thích ngược):** Hỗ trợ 5 `variant`, 5 `position` (gồm `bottom-center`, `top-left`, `top-right`), `eyebrow`, `badge`, `ReactNode` heading/subheading, choreography 3 nhịp (thanh trục $\to$ mặt nền $\to$ chữ), `maxWidth` kẹp tràn & co giãn trên `9:16`, `outSec`/`totalSec`/`exit="auto"`.
4. **Nâng cấp `StepBadge.tsx` (`v2`, 100% tương thích ngược):** Hỗ trợ `status` (`active`, `completed`, `upcoming`, `warning`), `shape` (`circle`, `pill`, `square`, `outlined`, `glass`), `sizePreset`, `compact`, SVG checkmark động khi `completed`, `ReactNode` `label`/`description`, co giãn tỷ lệ & `reducedMotion`.
5. **Cập nhật Showcase & Unit/Contract Tests A1:** Làm mới demo tương tác của cả 3 component trong `src/showcase/registry.tsx`, bổ sung unit test cho `annotationMath.ts`, kiểm chứng tương thích ngược toàn bộ lời gọi trong `ProbabilityStatisticsPresentation.tsx`.

**Tiêu chí Nghiệm thu A1:**
- `LowerThird v2` trên `1080×1920` (`9:16`) với chuỗi `heading` dài không bao giờ tràn quá `usableWidth` và tôn trọng đầy đủ `safeInsets` (kể cả `social-vertical`).
- `CalloutBox v2` hiển thị chuẩn xác trên cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`) và hỗ trợ ẩn mượt với `exit="auto"` + `totalFrames`.
- `StepBadge v2` với `status="completed"` render dấu tick SVG mượt không dùng emoji thô, và toàn bộ 120+ tests cũ giữ nguyên màu xanh.

---

#### Giai đoạn A2 — `StepTrack`, `TheoremBlock` & `VerdictBanner`
1. **Xây dựng `src/libs/general/StepTrack.tsx`:** Lộ trình đa bước `vertical` / `horizontal` / `compact`, đường ray nối tiến độ chạy mượt, hỗ trợ cả `activeIndex` tĩnh lẫn tự động chuyển trạng thái theo `atFrame` / `atSec`, tự gập dọc trên `9:16` khi $> 3$ bước.
2. **Xây dựng `src/libs/general/TheoremBlock.tsx`:** Khối học thuật với 8 `kind` (`theorem`, `definition`, `lemma`, `corollary`, `proposition`, `axiom`, `proof`, `remark`), số thứ tự, tên định lý, phần `proof` tách bạch và ký hiệu **Q.E.D. ($\square$)** ở cuối.
3. **Xây dựng `src/libs/general/VerdictBanner.tsx`:** Biểu ngữ chốt đáp án / kết luận / trích dẫn với 3 chế độ `'verdict' | 'takeaway' | 'quote'`, tích hợp `ShimmerSheen` tùy chọn và `pickReadableTextColor` chuẩn WCAG.
4. **Cập nhật Showcase (`general-step-track`, `general-theorem-block`, `general-verdict-banner`), `04-lib-general.md` & Tests A2.**

**Tiêu chí Nghiệm thu A2:**
- `StepTrack` cập nhật trạng thái (`completed` $\to$ `active` $\to$ `upcoming`) hoàn toàn deterministic tại mọi `frame` khi tua tiến/lùi trên `@remotion/player`.
- `TheoremBlock` render chính xác LaTeX ở cả `statement` và `proof`, đặt ô vuông Q.E.D. sạch sẽ và nổi bật trên `ACADEMIC_PAPER_THEME` lẫn `DARK_THEME`.
- `VerdictBanner` giữ tương phản văn bản $\ge 4.5:1$ trên mọi `tone` và tôn trọng `reducedMotion`.

---

#### Giai đoạn A3 — `RegionBracket`, `MarginSidenote` & Nâng cấp Ví dụ Thực chiến
1. **Xây dựng `src/libs/general/RegionBracket.tsx`:** Hỗ trợ 4 tạo hình (`brace`, `bracket`, `reticle`, `frame`) và 5 vị trí (`top`, `bottom`, `left`, `right`, `around`) bằng SVG `vectorEffect="non-scaling-stroke"` tự co giãn theo kích thước `children` + nhãn chú giải / `<Latex />`.
2. **Xây dựng `src/libs/general/MarginSidenote.tsx` (export kèm `MarginAnchorTag`):** Bộ đôi neo đánh số `[1]` và thẻ chú giải lề phong cách Edward Tufte, tương thích mượt với `FocusInsetFrame(mode="marginalia")` và trạng thái `active`.
3. **Tích hợp & Kiểm chứng Toàn hệ thống:** Cập nhật Showcase (`general-region-bracket`, `general-margin-sidenote`), làm mới một số cảnh minh họa trong `ProbabilityStatisticsPresentation.tsx` (hoặc giữ 100% tương thích và bổ sung showcase đa tỷ lệ), xác minh `subgroups.test.ts`, `contracts.test.tsx`, `npm test`, `npm run build:libs`, `npm run lint`, và `npm run build`.

**Tiêu chí Nghiệm thu A3:**
- `RegionBracket` vẽ ngoặc nhọn và góc ngắm không méo nét ở mọi kích thước khung (`16:9`, `1:1`, `9:16`), ẩn nét sạch tại `frame = 0` (`progress <= 0.002`).
- `MarginSidenote` + `MarginAnchorTag` ghép khít bên trong `FocusInsetFrame(mode="marginalia")` mà không xung đột CSS hay cắt chữ trên `portrait`.
- Toàn bộ hệ thống `@lib/*` và Web App Showcase đạt trạng thái sạch tuyệt đối (`0` lỗi typecheck, `0` lỗi lint, `100%` test pass).
