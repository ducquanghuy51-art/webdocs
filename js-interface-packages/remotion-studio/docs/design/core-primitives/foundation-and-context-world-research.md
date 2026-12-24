# Nghiên cứu Toàn diện: Nền tảng & Ngữ cảnh (`Foundation & Context`) trong Bối cảnh Thế giới và Lộ trình Phát triển cho `@lib/core`

**Phân loại:** Architecture & World-Landscape Research (`Core Primitives — Nền tảng & Ngữ cảnh`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Tầng hạt nhân Level 0 của `@lib/core` (`tokens`, `ThemeContext`, `TimelineContext`, `StageLayout`, `Latex`/`SvgLatex`, `useMotionProgress`, `useSvgId`, `colorUtils`, `geometry`) và tác động xuyên suốt lên 6 thư viện domain (`general`, `math`, `physics`, `chemistry`, `charts`, `code`), `src/examples/` và Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/core-primitives-and-effects.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/02-lib-primitives.md`.

---

## Mục lục

1. [Tổng quan & Vai trò Chiến lược của "Nền tảng & Ngữ cảnh"](#1-tổng-quan--vai-trò-chiến-lược-của-nền-tảng--ngữ-cảnh)
2. [Bức tranh Thế giới: So sánh Đa Hệ sinh thái & Tiêu chuẩn Quốc tế](#2-bức-tranh-thế-giới-so-sánh-đa-hệ-sinh-thái--tiêu-chuẩn-quốc-tế)
3. [Phân tích Chuyên sâu 6 Trụ cột của Nền tảng & Ngữ cảnh](#3-phân-tích-chuyên-sâu-6-trụ-cột-của-nền-tảng--ngữ-cảnh)
4. [Kiểm toán Hiện trạng Phân hệ Nền tảng & Ngữ cảnh của Dự án](#4-kiểm-toán-hiện-trạng-phân-hệ-nền-tảng--ngữ-cảnh-của-dự-án)
5. [Kiến trúc Mục tiêu (Target L0 Architecture)](#5-kiến-trúc-mục-tiêu-target-l0-architecture)
6. [Lộ trình Phát triển Đề xuất & Tiêu chí Nghiệm thu](#6-lộ-trình-phát-triển-đề-xuất--tiêu-chí-nghiệm-thu)

---

## 1. Tổng quan & Vai trò Chiến lược của "Nền tảng & Ngữ cảnh"

Trong bất kỳ hệ thống đồ họa lập trình (programmatic graphics), video-as-code, hay design system quy mô lớn nào, **Nền tảng & Ngữ cảnh (Foundation & Context)** chính là tầng **Level 0 (L0 Kernel)** nằm dưới toàn bộ các component trực quan. Nó không trực tiếp vẽ đồ thị hay mô phỏng vật lý, mà quy định **6 bất biến (invariants)** cho toàn bộ cây component phía trên:

1. **Ngữ cảnh Thời gian (Temporal Context):** Thời gian hiện tại là bao nhiêu, tốc độ khung hình (`fps`), tỷ lệ thời gian cục bộ (`playbackRate` / `Sequence`), và cách ứng xử khi render phi-thời-gian-thực (túa ngẫu nhiên, render song song đa tiến trình, hay hiển thị tĩnh trong trang web/SSR).
2. **Ngữ cảnh Chủ đề & Token (Design Token & Theme Context):** Bảng màu ngữ nghĩa, hệ chữ (UI, mono, công thức), hằng số vật lý chuyển động, không gian kích thước/viền/bo góc, và cơ chế đảm bảo độ tương phản.
3. **Ngữ cảnh Sân khấu & Không gian (Stage, Aspect & Safe-Zone Context):** Kích thước logic của khung hình (`1920×1080`, `1080×1920`, `1:1`...), vùng an toàn khỏi mép cắt truyền hình hoặc giao diện đè của mạng xã hội, và phân tầng lớp (`z-index` / layering stack).
4. **Ngữ cảnh Ký hiệu Khoa học (Scientific Typography Context):** Cơ chế dựng công thức Toán/Lý/Hóa nhất quán giữa HTML và `<svg>`, an toàn bảo mật (`trust: false`), đồng bộ kích thước/baseline với văn bản tự nhiên, và khả năng tiếp cận (accessibility).
5. **Ngữ cảnh Định danh & Toán học Xác định (Identity, SVG Isolation & Deterministic Kernel):** Cô lập ID cho SVG `<defs>` khi nhiều bản sao chạy song song, hạt giống ngẫu nhiên phân cấp (`seed`), và bộ hàm hình học/giải tích thuần túy không phụ thuộc DOM.
6. **Ngữ cảnh Môi trường Thực thi & Hiệu năng (Execution Capabilities & Accessibility Context):** Phân biệt runtime đích (`remotion-render` vs `remotion-player` vs `static-react` vs `ssr`), ngân sách rasterize (`qualityTier`), và tôn trọng giảm chuyển động (`reducedMotion`).

> **Nhận định cốt lõi:** Ở quy mô hiện tại của repository (**7 thư viện, 127 UI components, 2 bài thuyết trình hoàn chỉnh**), mọi khiếm khuyết ở tầng L0 đều bị **nhân bản theo cấp số nhân** lên toàn bộ hệ sinh thái; ngược lại, mỗi nâng cấp chuẩn mực ở tầng L0 lập tức mở khóa năng lực mới (ví dụ: tự động xuất bản 16:9 lẫn 9:16, đổi chủ đề theo thương hiệu, chuyển 30fps $\to$ 60fps không sai tốc độ) cho hàng trăm component mà không phải viết lại logic từng domain.

---

## 2. Bức tranh Thế giới: So sánh Đa Hệ sinh thái & Tiêu chuẩn Quốc tế

Để xác định chuẩn mực phát triển tiếp theo, cần đặt phân hệ **Nền tảng & Ngữ cảnh** của chúng ta lên bản đồ tham chiếu gồm **5 miền công nghệ & tiêu chuẩn quốc tế**:

### 2.1. Miền Video-as-Code & Programmatic Animation Engines

| Hệ thống | Mô hình Thời gian & Ngữ cảnh | Hệ thống Tọa độ & Sân khấu | Công thức Khoa học | Điểm mạnh nhất / Bài học rút ra |
| :--- | :--- | :--- | :--- | :--- |
| **Remotion** *(Web/Chromium)* | Frame rời rạc `useCurrentFrame()`, `useVideoConfig()`, `Sequence`, `Freeze`, `random(seed)` | CSS pixels theo `width×height`, `AbsoluteFill`, không có khái niệm safe-area mặc định | Tự tích hợp (KaTeX / MathJax) | **Seek-invariance & Distributed Render:** Render song song hàng trăm worker theo `frame` độc lập. **Bài học:** Tuyệt đối không dùng `Internals` nội bộ khi có thể trừu tượng hóa qua adapter ổn định; nên tách đơn vị *giây* khỏi *frame*. |
| **Motion Canvas** *(Canvas 2D)* | Generator/Coroutine (`yield* waitFor(1)`, `all(...)`, `sequence(...)`), Signal Graph (`createSignal`) | Scene 2D có Camera tích hợp (`Camera`), tọa độ gốc tâm `(0, 0)`, tự quản lý z-order theo thứ tự node | `<Latex />` tích hợp MathJax (SVG paths) | **Signal & Camera-First + Đơn vị giây:** Toàn bộ timing dùng **giây (`seconds`)** làm chuẩn mực độc lập với FPS; `MathJax -> SVG paths` giúp phóng to vô cực không cần `foreignObject`. |
| **Manim Community / ManimGL** *(3Blue1Brown)* | `Scene.play(anim, run_time=...)`, `ValueTracker`, `always_redraw`, `rate_functions` (smooth, there_and_back) | Hệ quy chiếu chuẩn hóa cố định (`frame_width = 14.22`, `frame_height = 8.0`, tâm `(0,0)`) độc lập độ phân giải export (480p $\leftrightarrow$ 4K) | LaTeX biên dịch ra SVG vector thật (`Tex`, `MathTex`) + chỉ mục từng phần tử (`tex_to_color_map`) | **Resolution-Independent Logic + Sub-expression Coloring:** Dù render 720p hay 4K, bố cục luôn đồng nhất; có thể tô màu/highlight trực tiếp từng hạng tử bên trong một công thức LaTeX thống nhất. |
| **Theatre.js & Rive** | Sheet/Object keyframe timeline tách khỏi code UI; Rive dùng State Machine + Blend States | Vector Artboard responsive với Constraints/Layouts | Không chuyên | **Decoupled Choreography & State:** Tách "dữ liệu nhịp điệu" (timing/easing config) khỏi hình học vẽ; hỗ trợ `timeScale` và chuyển pha mượt. |

### 2.2. Miền Hệ thống Thiết kế & Tiêu chuẩn Token (Design Systems & W3C DTCG)

1. **W3C Design Tokens Community Group (DTCG) Architecture (3 tầng):**
   - **Tier 1 — Reference / Primitive Tokens:** Giá trị nguyên thủy (`blue-400: #38bdf8`, `space-4: 16px`, `ease-out-expo`).
   - **Tier 2 — Semantic / System Tokens:** Ý nghĩa trong bối cảnh (`color.accent.primary`, `surface.elevated`, `motion.entrance.durationSec`). Đây là tầng mà **VideoTheme** hiện tại đang phục vụ tốt nhất.
   - **Tier 3 — Domain / Component Tokens:** Đặc thù cho biểu đồ, công thức, code (`chart.seriesPalette`, `code.surfaceHeader`, `effects.spotlightBackdrop`).
2. **Khoa học Màu sắc Hiện đại (Material 3 HCT, Tailwind v4 OKLCH, APCA Contrast):**
   - **OKLCH & HCT (Hue-Chroma-Tone):** Khác với RGB/HSL vốn lệch độ sáng cảm nhận giữa vàng và xanh dương, OKLCH đảm bảo hai màu khác sắc độ nhưng cùng `L` (Lightness) có độ chói cảm nhận ngang nhau — cực kỳ hữu ích khi sinh **bảng màu biểu đồ (`seriesPalette`)** hoặc tự động sinh màu chữ `textOnAccent` chuẩn xác thay vì heuristic `0.299R + 0.587G + 0.114B`.
   - **WCAG 2.1 vs APCA (Accessible Perceptual Contrast Algorithm):** APCA đánh giá tương phản dựa trên cả cỡ chữ, độ đậm và phân cực nền sáng/nền tối (Dark Mode cần tương phản biên khác Light Mode), phù hợp với video trình chiếu trên máy chiếu lớp học hoặc màn hình điện thoại ngoài trời.
3. **Multi-Surface Token Consumption:**
   - Radix Themes, Shadcn/UI, Tailwind v4 `@theme` đều kết hợp **Context/Provider + CSS Variables** hoặc token object bất biến để hỗ trợ lồng theme cục bộ (nested dark card trong light slide) mà không rò rỉ style toàn cục.

### 2.3. Miền Tiêu chuẩn Phát sóng, Điện ảnh & Đa Tỷ lệ Mạng xã hội (Broadcast & Multi-Aspect)

1. **EBU R95 & SMPTE ST 2046-1 (Safe Areas cho 16:9):**
   - **Action Safe (90%–93% khung hình):** Cách mép ít nhất `3.5%–5%` mỗi phía ($\approx 67\text{–}96\text{px}$ trên $1920\times1080$).
   - **Title Safe (80%–90% khung hình):** Chữ, trục đồ thị và công thức quan trọng nên nằm cách mép tối thiểu `5%–10%` ($\approx 96\text{–}160\text{px}$ ngang, `54\text{–}108\text{px}$ dọc trên 1080p) để không bị cắt bởi TV overscan hoặc khung trình phát nhúng.
2. **Social Vertical Safe Zones (YouTube Shorts / TikTok / Instagram Reels — 9:16 `1080×1920`):**
   - Các nền tảng video dọc phủ nút Like/Comment/Share ở **~15% cạnh phải**, thanh tiêu đề/mô tả ở **~25%–32% cạnh dưới**, và thanh tìm kiếm/tài khoản ở **~12%–15% cạnh trên**.
   - Vì vậy, một hệ thống **Stage Context** hiện đại không thể giả định toàn bộ `width × height` đều an toàn để đặt công thức; nó phải cung cấp `safeInsets: { top, right, bottom, left }` theo từng preset tỷ lệ!
3. **Broadcast Color Range & Video Codec Friendliness (ITU-R BT.709 / H.264 YUV 4:2:0):**
   - Khi nén video MP4 (YUV 4:2:0 chroma subsampling), nét mảnh `1px` màu đỏ/xanh bão hòa cao trên nền tối rất dễ bị nhòe sắc độ (chroma bleeding). Chuẩn video đồ họa khuyên dùng stroke tối thiểu `1.5–2px` ở tọa độ logical `1080p`, tránh trắng tinh `#ffffff` 100% hoặc đen kịt `#000000` quá gắt gây halo nén, và giữ `FilmGrainOverlay` ở opacity thấp/tĩnh (`0.02–0.04`).

### 2.4. Miền Ký hiệu Khoa học & Xuất bản Vector (Scientific Typography)

1. **KaTeX vs MathJax v4 vs Typst (WebAssembly):**
   - **KaTeX:** Siêu nhanh (~0.5–2ms đồng bộ, lý tưởng cho từng frame), CSS thuần nhẹ, bảo mật tốt với `trust: false`, nhưng đầu ra là **HTML + Font glyphs**, nên khi đặt trong `<svg>` buộc phải dùng `<foreignObject>`.
   - **MathJax (SVG output mode):** Có thể xuất **SVG `<path>` thuần 100%**, không phụ thuộc `<foreignObject>` hay stylesheet ngoài khi export poster/slide sang Figma/Illustrator/PDF; nhược điểm là kích thước bundle/font tables lớn hơn hoặc cần cache đồng bộ.
   - **Typst (WASM):** Hệ sắp chữ thế hệ mới nhanh gấp bội LaTeX truyền thống, cú pháp hiện đại và xuất trực tiếp SVG/PDF, đang nổi lên mạnh mẽ trong các công cụ khoa học 2024–2026.
2. **Dual-Layer Accessibility cho Toán học:**
   - Theo **WAI-ARIA & MathML Core**, công thức hiển thị trên web tĩnh cần có MathML ngữ nghĩa hoặc `aria-label` mô tả tự nhiên để học sinh sử dụng trình đọc màn hình (NVDA/VoiceOver) hiểu được biểu thức thay vì nghe đọc chuỗi SVG vô nghĩa.

### 2.5. Miền Dual-Runtime, SSR & Tính Xác định (Determinism)

Một component video-educational thế hệ mới không chỉ sống trong file `.mp4` mà còn nhúng trực tiếp vào **tài liệu tương tác (MDX/Next.js)**, **LMS (Canvas/Moodle)**, **slide trình chiếu**, và **unit test server-side (`renderToStaticMarkup`)**:
- **Isomorphic Frame Contract:** Không được truy cập `window`, `document`, `localStorage` trong đường dẫn render chính mà không có guard (rất dễ gãy trong Next.js RSC/SSR hoặc Node Vitest).
- **Closed-Form Temporal Purity:** Mọi trạng thái tại thời điểm $t$ phải là hàm thuần $f(t, \theta)$, cho phép nhảy tức thì tới bất kỳ frame nào (random-access seek) với độ phức tạp $O(1)$ hoặc $O(N_{\text{samples}})$ cố định.

### 2.6. Bảng Ma trận Đối chiếu Toàn cầu (Global Benchmark Matrix)

| Tiêu chí Nền tảng & Ngữ cảnh | Remotion | Motion Canvas | Manim CE | W3C DTCG / M3 | EBU R95 / Social | `@lib/core` Hiện tại |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Dual Runtime (Video + Web tĩnh + SSR)** | Một phần (`Player`) | Thấp (Canvas player) | Không (Video offline) | Cao (Web-first) | N/A | **Xuất sắc** (`StaticFrameProvider` + `useSafeFrame`) |
| **Đơn vị thời gian độc lập FPS (Seconds + Frames)** | `fps` thủ công | **Chuẩn hóa giây** | **Chuẩn hóa giây** | `duration` (ms/s) | Timecode SMPTE | **Mới có Frame** (`MotionTimingProps` mới chỉ có `*Frames`) |
| **Logical Coordinate Space + Multi-Aspect** | Độ phân giải cố định | Camera space độc lập | Normalized units (`14.22×8`) | Responsive tokens | Safe Zones 16:9 & 9:16 | **Chưa có `StageContext`** (`StageLayout` chỉ wrap flex/AbsoluteFill) |
| **Semantic Design Tokens & Effects Tokens** | Không có sẵn | Hạn chế | Hạn chế | **3-tier DTCG + OKLCH** | Rec.709 / Broadcast safe | **Tốt ở Màu/Effects**, thiếu Spacing, Radii, Strokes, Elevation |
| **Scientific LaTeX (HTML + SVG + An toàn XSS)** | Tự làm | MathJax SVG thuần | LaTeX $\to$ SVG path | Không | Không | **Rất tốt** (`KaTeX trust: false` + `SvgLatex`), hạn chế bởi `foreignObject` |
| **Global Quality Tier & Reduced Motion Context** | Tự làm | Tự làm | Quality presets (`-ql/-qh`) | `prefers-reduced-motion` | Bitrate tiers | **Mới ở cấp prop từng Effect** (`BaseEffectProps`), chưa có Global Context |
| **SVG Defs Isolation & Deterministic Seed** | `random(seed)` | Canvas-based | Cairo/Manim IDs | N/A | N/A | **Xuất sắc cho ID** (`useSvgId`), chưa có `SeedContext` phân cấp |

---

## 3. Phân tích Chuyên sâu 6 Trụ cột của Nền tảng & Ngữ cảnh

### 3.1. Trụ cột 1: Ngữ cảnh Thời gian, Tách rời FPS & Chuyển động Xác định

#### a. Bài toán "Bẫy FPS" (The FPS Coupling Trap)
Hiện tại, `MotionTimingProps` trong `src/libs/core/tokens.ts` chỉ định nghĩa:
```ts
export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
}
```
Khi phần lớn component mặc định `durationFrames = 24..36` giả định ngầm `30fps` (~0.8s–1.2s):
- Nếu nâng cấp composition lên **60fps** (tiêu chuẩn video mượt trên YouTube/Apple) hoặc **120fps**, toàn bộ hiệu ứng bỗng chạy nhanh gấp 2–4 lần!
- Ngược lại, trong các bài giảng Vật lý (`TrajectoryMotion`, `ThermoCycleDiagram`, `WaveVisualizer`), việc đồng bộ theo giây lại đang dùng lẻ tẻ (`maxTimeSec`, `cyclePeriodSec`).

**Chuẩn thế giới đề xuất:** Hỗ trợ **Dual-Unit Timing Resolution** ở tầng Foundation:
- Giữ `delayFrames` / `durationFrames` (ưu tiên cao nhất khi truyền tường minh để đảm bảo kiểm soát chính xác từng frame), đồng thời bổ sung `delaySec` / `durationSec` trong `MotionTimingProps` (hoặc helper `resolveDurationFrames({durationFrames, durationSec, fps, defaultSec})`).
- Bổ sung hook `useSafeTime()` trả về `{ frame, seconds, fps, progress, durationFrames, durationSec, isStatic, hasExplicitFrame }`.

#### b. Cô lập khỏi `Internals` riêng tư của Remotion
Trong `src/libs/core/TimelineContext.tsx` (dòng 94–137), `useSafeFrame` và `useSafeVideoConfig` hiện đang đọc trực tiếp `Internals.CanUseRemotionHooks`, `Internals.TimelineContext`, `Internals.SequenceContext`, `Internals.Timeline`, `Internals.useVideo`, `Internals.useUnsafeVideoConfig`.
- **Rủi ro:** API `Internals` của Remotion không nằm trong cam kết SemVer công khai — khi nâng cấp Remotion `4.x` $\to$ `5.x`, tên trường trong `Internals` có thể thay đổi.
- **Giải pháp chuẩn:** Tạo một module cô lập duy nhất `remotionBridge.ts` bọc try/catch an toàn hoặc ưu tiên hook/context chính thức của Remotion khi có sẵn (`Internals.useUnsafeVideoConfig` là API bán-công-khai, kết hợp kiểm tra capability rõ ràng) kèm **bộ contract test kiểm thử tương thích** với cả `<Sequence>`, `<Freeze>`, `<Player>` và ngoài Remotion.

#### c. Ngữ cảnh Thời gian Lồng nhau (`SubTimelineProvider` / `TimeWarp`)
Trong Web tĩnh (khi không có `<Sequence>` của Remotion) hoặc khi muốn tái sử dụng một cảnh mô phỏng chạy ở tốc độ `0.5x`, chạy lặp vòng `loopFrames={90}`, hoặc đóng băng tại `freezeAtFrame={45}`:
- Hiện `StaticFrameProvider` chỉ hỗ trợ pin một `frame` tuyệt đối hoặc fallback `defaultFrame`.
- Mở rộng thành khả năng dịch chuyển tương đối (`offsetFrames`, `playbackRate`, `loopFrames`) ngay trong `StaticFrameProvider` / `SubTimelineProvider` sẽ cho phép ghép nhiều ví dụ trên cùng một trang web tương tác mà không cần Remotion runtime.

---

### 3.2. Trụ cột 2: Hệ thống Design Tokens, Chủ đề & Khoa học Màu sắc

Kiểm toán `src/libs/core/tokens.ts` và `ThemeContext.tsx` cho thấy hệ thống token hiện tại đã có cấu trúc `colors`, `typography`, `motion`, `effects` và hỗ trợ `PartialVideoTheme` kế thừa lồng nhau qua `VideoThemeProvider`. Tuy nhiên, so với chuẩn **W3C DTCG** và các hệ thống biểu diễn khoa học, còn **4 lỗ hổng nền tảng**:

1. **Thiếu Token Hình học & Bố cục (`spacing`, `radii`, `strokes`, `shadows`):**
   - Trong 127 component hiện tại, `borderRadius` (`8`, `10`, `12`, `14`), `strokeWidth` (`1.5`, `2`, `2.5`, `3.5`), và `padding` (`16`, `24`, `32`) đang được định nghĩa lặp đi lặp lại bằng số cứng ở từng file.
   - Bổ sung `theme.layout`: `{ unit: 8, panelPadding, cardRadius, badgeRadius, borderWidth, chartStrokeWidth, curveStrokeWidth }` giúp chuyển đổi dễ dàng giữa phong cách **Academic Blueprint** (viền vuông `radius: 4`, nét mảnh `1.5px`) và **Modern Keynote** (bo mềm `radius: 16`, nét đậm `3px`).
2. **Thiếu Thang đo Typography Đầy đủ & Font Readiness (`typography.scale`):**
   - Hiện `theme.typography` mới có `titleSize` (`96`), `headingSize` (`56`), `bodySize` (`28`), `mathScale` (`1`). Thiếu `subtitleSize`, `labelSize`, `captionSize`, `codeSize`, `lineHeightRatio`.
   - Quan trọng hơn cho tiếng Việt & Render Headless Linux: khi render video trong container Linux tối giản, nếu máy không cài `"Plus Jakarta Sans"` hoặc `"JetBrains Mono"`, Chromium sẽ fallback sang font hệ thống có dấu tiếng Việt lệch metric. Tầng Foundation cần cung cấp **Font Stack Policy + Optional WebFont Loader Guard** (`ensureFontsLoaded` / `@fontsource` hoặc `remotion/google-fonts` adapter tùy chọn ở app tiêu thụ).
3. **Khoa học Màu sắc & Guardrail Độ tương phản (`colorUtils` nâng cấp):**
   - `colorUtils.ts` hiện có `parseHexRgb`, `toRgba`, `lerpRgbColor`, `isBrightColor` (dùng công thức Rec.601 cũ `0.299R + 0.587G + 0.114B`).
   - Theo chuẩn **WCAG 2.1 / sRGB Linearization / OKLCH**, nên bổ sung:
     - `getRelativeLuminance(color)` (chuẩn sRGB gamma decode) và `getContrastRatio(fg, bg)`.
     - `pickReadableTextColor(bg, lightText, darkText)` đảm bảo bất kỳ badge/label nào đặt trên màu tùy chỉnh của người dùng luôn đạt tỷ lệ tương phản $\ge 4.5:1$.
     - **Mở rộng Bộ Preset Theme Ngoài Dark/Light:** Ví dụ `HIGH_CONTRAST_THEME` (cho máy chiếu lớp học nhiều ánh sáng), `PAPER_ACADEMIC_THEME` (nền giấy kem `#faf8f5` giảm chói, lấy cảm hứng *Stripe Press* / sách giáo khoa cao cấp), `CHALKBOARD_THEME` (bảng phấn xanh đen `#0f241d` lấy cảm hứng 3B1B/giảng đường).
4. **Hỗ trợ Semantic Color Tokens cho Chú thích Khoa học:**
   - Thêm các token chuyên biệt hơn cho STEM (như `positive` / `negative` / `neutral`, `vectorPrimary`, `vectorSecondary`, `heatHot`, `heatCold`, hoặc quy chuẩn hóa `seriesPalette` thành ít nhất 6–8 màu phân biệt tốt cả với người khiếm khuyết sắc giác — *Colorblind-Safe Okabe-Ito / Viridis-inspired palette*).

---

### 3.3. Trụ cột 3: Ngữ cảnh Sân khấu, Đa Tỷ lệ & Vùng An toàn (`Stage Context`)

Kiểm toán `src/libs/core/StageLayout.tsx`: hiện tại `StageLayout` chỉ đọc `isStatic` từ `useSafeVideoConfig()` để chọn `<AbsoluteFill>` hay `<div style={{width: '100%', height: '100%'}}>`, hoàn toàn **chưa tạo ra một `StageContext`**.

Điều này dẫn đến 3 giới hạn lớn khi phát triển tiếp:
1. **Không nhận biết được Hình học Khung hình (`AspectRatio` & `Orientation`):**
   - Các component bố cục (`SplitFrame`, `TitleCard`, `LowerThird`, `SpotlightMask`) không biết hiện tại sân khấu là ngang `16:9` (`1920×1080`), dọc `9:16` (`1080×1920`), vuông `1:1` (`1080×1080`) hay slide `4:3`. Nếu người dùng render composition dọc `9:16`, `SplitFrame` vẫn chia 2 cột trái-phải chật hẹp thay vì tự động xếp dọc trên-dưới!
2. **Thiếu Chuẩn Vùng An toàn (Safe Areas - EBU R95 & Social UI Overlays):**
   - Chưa có lớp/provider cung cấp `safeInsets: { top, right, bottom, left }` hoặc component `<SafeAreaBox>` hỗ trợ preset `'none' | 'broadcast-action' | 'broadcast-title' | 'shorts-tiktok-reels'` (cả chế độ *preview overlay* để tác giả video nhìn thấy khung giới hạn khi dựng bài!).
3. **Thiếu Quy ước Phân tầng Lớp (`ZLayer` / `LayerStack`):**
   - Khi kết hợp `AuroraMeshBackdrop`, nội dung chính `CoordinatePlane`, `SpotlightMask`, `LowerThird` và `FilmGrainOverlay`, mỗi component tự gán `zIndex` cảm tính hoặc phụ thuộc thứ tự JSX. Cần chuẩn hóa hằng số lớp ngữ nghĩa:
     ```ts
     export const STAGE_Z_LAYERS = {
       backdrop: 0,
       content: 10,
       annotations: 20,
       spotlight: 30,
       hud: 40,
       atmosphere: 50, // FilmGrainOverlay, Vignette
     } as const;
     ```

---

### 3.4. Trụ cột 4: Ngữ cảnh Ký hiệu Khoa học, Toán học & Xuất SVG (`Scientific Typography`)

`Latex.tsx` và `katex.css` đang hoạt động rất ổn định, an toàn (`trust: false`, tách CSS khỏi side-effect, `SvgLatex` bọc `<foreignObject>` + `textShadow` halo + `useSvgId`). Tuy nhiên, đối chiếu với chuẩn thế giới (**Manim**, **Motion Canvas**, **MathJax SVG**, **WAI-ARIA**), có 4 hướng phát triển đột phá:

1. **Giải quyết giới hạn `<foreignObject>` khi Export Vector / Print:**
   - Khi người dùng nhúng `<CoordinatePlane />` vào web app và muốn bấm **"Export SVG"** để đưa vào tài liệu Word/LaTeX/Figma/Illustrator, các trình biên dịch SVG ngoài trình duyệt thường bỏ qua hoặc rasterize sai `<foreignObject>`.
   - **Hướng mở rộng tương lai:** Thiết kế interface `MathRendererAdapter` cho `@lib/core` (mặc định là `katex-dom`), cho phép app tiêu thụ tùy chọn plugin `mathjax-svg` (hoặc pre-compiled glyph cache) cho trường hợp export SVG vector thuần mà không thay đổi API `<Latex>` / `<SvgLatex>`.
2. **Đo lường & Tự động Co giãn Khung chứa (`boxWidth` / `boxHeight` Overflow Protection):**
   - Hiện tại `<SvgLatex>` mặc định `boxWidth = 260, boxHeight = 64` với `overflow: 'visible'`. Tuy có `overflow: 'visible'`, căn lề `anchor="center" | "start" | "end"` dựa trên `boxWidth` cố định; nếu công thức dài hơn 260px khi `anchor="start"`, việc tính va chạm nhãn (label collision avoidance) của đồ thị vẫn phải đoán mò kích thước. Cần cung cấp hàm ước lượng kích thước công thức hoặc chế độ `maxWidth` tự co (`fit-to-box`).
3. **Làm nổi bật Hạng tử bên trong Công thức (`Term Highlighting` đồng bộ Theme):**
   - Phong cách 3Blue1Brown nổi tiếng nhờ tô màu nhất quán cùng một biến số across biểu thức và đồ thị (ví dụ $x^2$ cùng màu xanh `seriesPalette[0]` trên cả công thức $\int x^2\,dx$ và đường cong `AnimatedCurve`).
   - Hỗ trợ prop `colorMap?: Record<string, string>` hoặc helper `colorizeLatex(expr, map, theme)` sinh cú pháp an toàn `\textcolor{#hex}{...}` (hoạt động hoàn hảo với `katex({ trust: false })`!) giúp đồng bộ màu công thức theo `useVideoTheme()` mà không hardcode hex trong string LaTeX.
4. **Ngữ nghĩa & Khả năng Tiếp cận (`aria-label` / Screen Reader Math):**
   - Bổ sung prop `spokenLabel?: string` (hoặc tự động đọc `.katex-mathml` / gắn `aria-label={spokenLabel ?? latex}` trên `<SvgLatex>` wrapper) để đảm bảo các slide giáo dục trực tuyến đạt chuẩn WCAG AA cho người khiếm thị.

---

### 3.5. Trụ cột 5: Ngữ cảnh Định danh, Cô lập SVG & Hạt giống Xác định (`Identity & Determinism`)

1. **`useSvgId()` (`src/libs/core/useSvgId.ts`) — Điểm sáng đã hoàn thiện:**
   - Xử lý triệt để ký tự `:` của React 18/19 `useId()` (vốn làm hỏng `url(#...)` trong nhiều trình duyệt và CSS selector), và đã được khóa bằng contract test tự động ở `contracts.test.tsx`.
2. **Khoảng trống về `SeedContext` (Phân cấp Hạt giống Ngẫu nhiên):**
   - Hiện các hiệu ứng như `ParticleField`, `FilmGrainOverlay`, `HighlighterSweep` có prop `seed?: string` mặc định là chuỗi tĩnh (ví dụ `'particles'`). Nếu tác giả đặt 2 `ParticleField` trên cùng một slide mà quên truyền `seed` khác nhau, hai lớp hạt sẽ chuyển động trùng khít lên nhau!
   - **Giải pháp:** Cung cấp `useDeterministicSeed(explicitSeed?, scopePrefix?)` nội bộ kết hợp `SeedContext` (theo từng slide/ngữ cảnh) + `useSvgId()` làm entropy ổn định theo vị trí cây React (tree-order deterministic across SSR & client renders!), đảm bảo mỗi instance có quỹ đạo riêng biệt mà vẫn tái lập 100% ở mọi worker render!

---

### 3.6. Trụ cột 6: Ngữ cảnh Môi trường Thực thi, Hiệu năng & Khả năng Tiếp cận (`Render Capabilities Context`)

Trong hệ sinh thái thực tế, cùng một component `@lib/charts` hay `@lib/core/effects` có thể chạy trong 4 hoàn cảnh khác hẳn nhau:
1. **Batch Cloud / Lambda Render (`remotion-render`):** Cần chất lượng cao nhất (`quality: 'high'`), cho phép multi-pass SVG filters, `MotionBlurTrail` 5–8 bóng mờ, ưu tiên độ sắc nét tuyệt đối.
2. **Interactive Player (`remotion-player` trong trình duyệt laptop/mobile):** Cần 30/60fps real-time mượt khi kéo thanh tua (`scrubbing`), nên hạ cấp các bộ lọc nặng nếu cần (`quality: 'balanced'`).
3. **Static Web / MDX / LMS (`static-react`):** Có người dùng nhạy cảm với tiền đình (`prefers-reduced-motion: reduce`), cần tắt rung lắc camera, sóng nhấp nháy hay grain chuyển động.
4. **Server-Side Render / Preview Thumbnail (`ssr-snapshot`):** Cần render HTML nhanh, không dựa vào `window`/`ResizeObserver`.

Hiện tại:
- `EffectQuality` (`'fast' | 'balanced' | 'high'`) và `StaticBehavior` (`'final' | 'rest' | 'disabled'`) đã được thiết kế rất tốt trong `BaseEffectProps` (`useMotionProgress.ts`), **nhưng mới chỉ tồn tại ở cấp prop cục bộ của từng Effect**. Nếu một bài thuyết trình có 15 component và muốn chuyển sang chế độ xem nhanh `'fast'` hoặc chế độ `'reducedMotion'`, tác giả chưa có một `<RenderCapabilitiesProvider>` ở gốc để điều phối đồng bộ.

---

## 4. Kiểm toán Hiện trạng Phân hệ Nền tảng & Ngữ cảnh của Dự án

Đối chiếu trực tiếp các tệp thuộc nhóm **"Nền tảng & Ngữ cảnh"** trong `src/libs/core/` với 6 trụ cột thế giới vừa phân tích:

| Thành phần Hiện có | Vai trò Hiện tại | Điểm đạt chuẩn Quốc tế | Điểm thiếu hụt / Cần nâng cấp (Gaps) |
| :--- | :--- | :--- | :--- |
| **`tokens.ts` & `ThemeContext.tsx` (`VideoThemeProvider`, `useVideoTheme`)** | Quản lý `VideoTheme` (`DARK_THEME`, `LIGHT_THEME`), merge `PartialVideoTheme` lồng nhau | Tách rõ `colors`, `typography`, `motion`, `effects`; hỗ trợ nested partial overrides; không side-effect CSS | Thiếu `layout/spacing/radii/strokes` tokens; `isBrightColor` dùng Rec.601 thay vì sRGB WCAG luminance / OKLCH; chưa có theme Academic Paper / High Contrast; chưa có `reducedMotion` token |
| **`TimelineContext.tsx` (`StaticFrameProvider`, `useSafeFrame`, `useSafeVideoConfig`)** | Adapter thời gian kép Remotion & Web tĩnh | Fallback thông minh về frame `120` (settled state) ngoài Remotion; phân biệt rõ `isStatic` & `hasExplicitFrame` | Phụ thuộc sâu vào `remotion.Internals` chưa có lớp bridge cô lập; chưa hỗ trợ `useSafeTime()` (giây độc lập FPS); chưa hỗ trợ `playbackRate` / `loopFrames` ở chế độ tĩnh |
| **`timeline/useMotionProgress.ts`** | Hook tính tiến độ, easing presets, `BaseEffectProps` | Chuẩn hóa `EasingPreset`, `EffectQuality`, `StaticBehavior`, `isActive`/`isSettled`; đọc fallback spring từ `useVideoTheme()` | Chưa nhận `delaySec` / `durationSec` tự quy đổi theo `fps`; chưa kết nối Global `RenderCapabilitiesContext` (`quality` mặc định, `reducedMotion`) |
| **`StageLayout.tsx`** | Khung bọc sân khấu `AbsoluteFill` (Remotion) hoặc flex `div` (`isStatic`) | Tự chuyển đổi container mượt mà giữa Remotion và Web App thường | Chưa cung cấp `StageContext` (tỷ lệ khung hình, `isPortrait`, `scaleFactor`, `safeInsets`); chưa có `SafeAreaBox` hay `STAGE_Z_LAYERS` |
| **`Latex.tsx` & `katex.css` (`Latex`, `SvgLatex`)** | Render công thức Toán/Lý/Hóa bằng KaTeX HTML & `<foreignObject>` SVG | `trust: false` an toàn XSS; `inlineScale` bù phóng đại KaTeX; `halo` dễ đọc trên đồ thị; tách `katex.css` sạch | Thiếu helper `colorizeLatex` theo theme; phụ thuộc `<foreignObject>` (hạn chế export SVG thuần); chưa hỗ trợ prop `spokenLabel` / WCAG aria cho Math; chưa có font-readiness helper |
| **`useSvgId.ts`, `colorUtils.ts`, `geometry.ts`** | ID SVG an toàn, tiện ích màu, ~20 hàm toán/vật lý/thống kê thuần | `useSvgId` loại bỏ `:`; `geometry.ts` 0 phụ thuộc React/DOM; 100% có contract test khóa chặt | Thiếu `useDeterministicSeed` theo `SeedContext`; `colorUtils` cần nâng cấp lên WCAG contrast ratio (`getContrastRatio`, `pickReadableTextColor`) |

---

## 5. Kiến trúc Mục tiêu (`Target L0 Architecture`)

Kiến trúc L0 đề xuất giữ nguyên **100% tương thích ngược** với toàn bộ 127 component hiện có, đồng thời tổ chức tầng **Nền tảng & Ngữ cảnh** thành 6 hợp đồng rõ ràng:

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                   Ứng dụng tiêu thụ (Remotion / Player / Next.js / MDX)    │
├────────────────────────────────────────────────────────────────────────────┤
│  <RenderCapabilitiesProvider quality="balanced" reducedMotion={false}>      │
│    <VideoThemeProvider theme={DARK_THEME | PAPER_THEME | ...}>             │
│      <StaticFrameProvider frame={...} fps={30} width={1920} height={1080}> │
│        <StageLayout aspect="16:9" safeArea="broadcast-title">              │
│          ├── StageContext (dims, isPortrait, safeInsets, scale, zLayers)   │
│          ├── TimeContext  (useSafeFrame, useSafeTime, useMotionProgress)   │
│          ├── ThemeContext (DTCG colors, layout tokens, WCAG contrast)      │
│          ├── IdentityCtx  (useSvgId, useDeterministicSeed)                 │
│          └── MathContext  (Latex, SvgLatex, colorizeLatex, spokenLabel)    │
│        </StageLayout>                                                      │
│      </StaticFrameProvider>                                                │
│    </VideoThemeProvider>                                                   │
│  </RenderCapabilitiesProvider>                                             │
└────────────────────────────────────────────────────────────────────────────┘
```

### Nguyên tắc Thiết kế Bất biến cho L0 Mở rộng
1. **Zero Breaking Change:** Mọi hook và props mới đều là bổ sung tùy chọn (`delaySec?`, `durationSec?`, `safeArea?`, `colorMap?`). Nếu người dùng không bọc `<RenderCapabilitiesProvider>`, hook tự fallback về giá trị mặc định an toàn (`quality = 'balanced'`, `reducedMotion = false`).
2. **FPS-Independence ưu tiên tương lai:** Hàm quy đổi thời gian chung `resolveFrameDuration({ frames, seconds, fps, fallbackFrames })` cho phép dần chuyển toàn bộ animation sang **giây (`*Sec`)** mà vẫn giữ `delayFrames`/`durationFrames` chính xác đến từng khung hình khi cần đồng bộ beat/nhạc.
3. **Zero Side-Effect & SSR-Safe:** Không gọi API browser ở top-level; mọi kiểm tra `window.matchMedia('(prefers-reduced-motion: reduce)')` phải nằm an toàn sau guard hoặc trong môi trường client opt-in (không gây hydration mismatch giữa server và client).
4. **Hợp đồng Export Vector Tương lai:** Các hàm tính màu tương phản và layout token đều thuần TypeScript để dễ kiểm thử bằng Vitest ở Node mà không cần browser.

---

## 6. Lộ trình Phát triển Đề xuất & Tiêu chí Nghiệm thu

### Giai đoạn F1 — Chuẩn hóa Thời gian Độc lập FPS, Ngữ cảnh Năng lực Kết xuất & An toàn Màu
**Mục tiêu:** Giải quyết triệt để vấn đề ghép cứng theo 30fps, chuẩn hóa chế độ hiệu năng/tiếp cận toàn cục và củng cố lớp màu WCAG.

1. **Mở rộng `MotionTimingProps` & `TimelineContext`:**
   - Thêm `delaySec?: number` và `durationSec?: number` vào `MotionTimingProps` và `UseMotionProgressOptions`.
   - Thêm helper `resolveTimingFrames(...)` và hook `useSafeTime()` trả về `{ frame, seconds, fps, durationFrames, durationSec, isStatic, hasExplicitFrame }`.
   - Tách truy cập `remotion.Internals` sang adapter riêng (`remotionBridge.ts`) có tài liệu phiên bản và fallback an toàn.
2. **Thêm `RenderCapabilitiesContext` (`RenderCapabilitiesProvider` + `useRenderCapabilities()`):**
   - Quản lý `quality: EffectQuality`, `reducedMotion: boolean`, `staticBehavior: StaticBehavior`, `environment: 'remotion' | 'player' | 'static'`.
   - Kết nối `useMotionProgress` với `useRenderCapabilities()`: khi `reducedMotion === true`, các chuyển động entrance/impulse tự động rút gọn về trạng thái rõ ràng (`progress = 1` không rung lắc/quay quá độ).
3. **Nâng cấp `colorUtils.ts` theo chuẩn WCAG 2.1:**
   - Bổ sung `getRelativeLuminance(color)`, `getContrastRatio(fg, bg)`, `pickReadableTextColor(bg, light, dark)`.

**Tiêu chí Nghiệm thu F1:**
- `useMotionProgress({ durationSec: 1 })` cho cùng thời gian thực `1.0s` trên cả `30fps` (30 frames) và `60fps` (60 frames).
- Contract tests chứng minh `reducedMotion` và `quality` truyền từ Provider có hiệu lực xuống các effect con mà không cần truyền lặp lại từng thẻ.

---

### Giai đoạn F2 — Ngữ cảnh Sân khấu Đa Tỷ lệ (`StageContext`), Vùng An toàn & Mở rộng Design Tokens
**Mục tiêu:** Cho phép cùng một thư viện component hiển thị chuẩn trên cả **16:9 ngang**, **9:16 dọc (Shorts/TikTok/Reels)** và **khung nhúng Web nhỏ**, đồng thời loại bỏ dần số cứng layout.

1. **Xây dựng `StageContext` & `<SafeAreaBox>` trong `StageLayout.tsx`:**
   - `useStageContext()` cung cấp `{ width, height, aspectRatio, orientation: 'landscape' | 'portrait' | 'square', scaleFrom1080p, safeInsets }`.
   - `StageLayout` nhận `safeArea?: 'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'` và tùy chọn `showSafeGuides?: boolean` (chỉ vẽ khung nét đứt hướng dẫn khi tác giả căn chỉnh bài giảng).
   - Chuẩn hóa hằng số `STAGE_Z_LAYERS`.
2. **Mở rộng `VideoTheme` (`tokens.ts`) với `layout` & Presets mới:**
   - Bổ sung `theme.layout`: `{ radiusSm, radiusMd, radiusLg, strokeThin, strokeBase, strokeBold, panelPadding }`.
   - Bổ sung `theme.typography`: `subtitleSize`, `labelSize`, `captionSize`, `codeSize`, `lineHeightRatio`.
   - Bổ sung các theme preset giáo dục/xuất bản: `ACADEMIC_PAPER_THEME` và `HIGH_CONTRAST_THEME` (đều vượt kiểm thử tương phản WCAG AA trên mọi token văn bản).
3. **Thêm `useDeterministicSeed()` (`SeedContext`):**
   - Đảm bảo hai `ParticleField` hoặc hai `HighlighterSweep` cùng trang luôn sinh biến thể khác nhau khi không truyền `seed` thủ công, nhưng giống hệt nhau 100% giữa các lần render.

**Tiêu chí Nghiệm thu F2:**
- `SplitFrame` và các component bố cục có thể đọc `useStageContext().orientation` để tự động chuyển sang xếp dọc khi đặt trong sân khấu `9:16` (`1080×1920`).
- Các theme mới xuất ra từ `@lib/core` được hiển thị trực tiếp trong nút chuyển theme của Showcase Web App.

---

### Giai đoạn F3 — Ký hiệu Khoa học Nâng cao, Tương thích Font Headless & Kiến trúc Đa Backend Math
**Mục tiêu:** Nâng chất lượng render Toán/Lý/Hóa lên tiệm cận Manim/3Blue1Brown và sẵn sàng cho kịch bản export đa định dạng.

1. **Nâng cấp `Latex.tsx`:**
   - Thêm helper `colorizeLatex(latex, tokenColors, theme)` an toàn với `trust: false` (dùng `\textcolor`).
   - Thêm prop `spokenLabel?: string` và chuẩn hóa `aria-label` trên cả `Latex` lẫn `SvgLatex`.
   - Thiết kế interface trừu tượng `MathRenderBackend` để chuẩn bị cho khả năng tích hợp backend SVG thuần (MathJax SVG / Typst WASM) cho các ứng dụng cần xuất file `.svg`/PDF không chứa `<foreignObject>`.
2. **Chuẩn hóa Tiện ích Tải Font & Headless Guard:**
   - Cung cấp tài liệu và helper tùy chọn xác nhận font KaTeX + tiếng Việt (`Plus Jakarta Sans` / `JetBrains Mono`) đã sẵn sàng trước khi chụp frame trong Remotion CLI/Lambda (`waitForCoreFonts()`), tránh hiện tượng FOUT (Flash of Unstyled Text) ở những frame đầu tiên khi render trên server Linux.
3. **Hỗ trợ Sub-Timeline (`offsetFrames`, `playbackRate`, `loopFrames`) trên `StaticFrameProvider`:**
   - Cho phép nhúng cảnh con chạy tuần hoàn hoặc tua chậm trực tiếp trong ứng dụng React tĩnh mà không phụ thuộc `<Sequence>` của Remotion.

**Tiêu chí Nghiệm thu F3:**
- Video render trên môi trường headless không có FOUT, các công thức có thể tô màu đồng bộ với `theme.colors.seriesPalette`, và tài liệu Showcase cập nhật đầy đủ hướng dẫn sử dụng các primitive L0 mới.
