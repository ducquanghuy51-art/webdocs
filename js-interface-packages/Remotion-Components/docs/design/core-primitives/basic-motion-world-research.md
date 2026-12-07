# Nghiên cứu Chuyên sâu Toàn cầu: Chuyển động Cơ bản (`Core Motion Primitives`) & Kiến trúc Nâng cấp Đột phá cho `@lib/core`

**Phân loại:** World-Class Motion Research & Architecture Specification (`Core Primitives — Chuyển động Cơ bản`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Phân hệ `core-motion` tầng Level 1a của `@lib/core` (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`, `useMotionProgress`, `VideoTheme.motion`) và kiến trúc mở rộng sang hệ sinh thái chuyển động cơ bản thế hệ mới phục vụ 6 thư viện domain (`general`, `math`, `physics`, `chemistry`, `charts`, `code`), `src/examples/` và Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/core-primitives/foundation-and-context-world-research.md`, `docs/design/core-primitives-and-effects.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/02-lib-primitives.md`.

---

## Mục lục

1. [Tổng quan & Bản chất Khoa học của "Chuyển động Cơ bản"](#1-tổng-quan--bản-chất-khoa-học-của-chuyển-động-cơ-bản)
2. [Bức tranh Thế giới: 6 Trường phái Chuyển động Kinh điển & Ma trận Đối chiếu](#2-bức-tranh-thế-giới-6-trường-phái-chuyển-động-kinh-điển--ma-trận-đối-chiếu)
3. [Nền tảng Toán học & Vật lý cho Chuyển động Xác định (`Closed-Form Motion Math`)](#3-nền-tảng-toán-học--vật-lý-cho-chuyển-động-xác-định-closed-form-motion-math)
4. [Kiểm toán Chuyên sâu Hiện trạng Phân hệ Chuyển động Cơ bản](#4-kiểm-toán-chuyên-sâu-hiện-trạng-phân-hệ-chuyển-động-cơ-bản)
5. [Kiến trúc Mục tiêu & Thiết kế 9 Primitive Chuyển động Độc đáo (`@lib/core/motion v2`)](#5-kiến-trúc-mục-tiêu--thiết-kế-9-primitive-chuyển-động-độc-đáo-libcoremotion-v2)
6. [Cẩm nang Biên đạo STEM theo Domain & Chiến lược Tiếp cận (`Reduced Motion`)](#6-cẩm-nang-biên-đạo-stem-theo-domain--chiến-lược-tiếp-cận-reduced-motion)
7. [Lộ trình Triển khai Đề xuất (`M1 → M2 → M3`) & Tiêu chí Nghiệm thu](#7-lộ-trình-triển-khai-đề-xuất-m1--m2--m3--tiêu-chí-nghiệm-thu)

---

## 1. Tổng quan & Bản chất Khoa học của "Chuyển động Cơ bản"

Sau khi tầng hạt nhân **Level 0 (`Nền tảng & Ngữ cảnh`)** đã được chuẩn hóa qua 3 giai đoạn F1–F3 (`useSafeTime`, `resolveTimingFrames`, `RenderCapabilitiesContext`, `StageContext`, `SafeAreaBox`, `SeedContext`, `VideoTheme.layout`, `MathBackendContext`, `StaticFrameProvider` sub-timeline), bước đột phá tiếp theo quyết định trực tiếp **đẳng cấp thẩm mỹ, tính sư phạm và "linh hồn thị giác"** của mọi video bài giảng chính là tầng **Level 1a: Chuyển động Cơ bản (`Core Motion Primitives`)**.

Trong hoạt hình giáo dục STEM, phân tích dữ liệu và thuyết trình kỹ thuật, chuyển động cơ bản **không phải là lớp trang trí phụ thêm** — nó là một **ngôn ngữ truyền thông nhận thức (Cognitive Communication Language)** dựa trên 3 trụ cột khoa học thị giác:

1. **Tính Liên tục Không gian (Spatial Continuity — *Object Permanence*):** Não người xử lý biến đổi liên tục ít tốn tài nguyên hơn nhiều so với các cú cắt giật đột ngột (*hard cuts*). Khi một biểu thức trượt theo cung cong từ phương trình xuống trục tọa độ, hoặc một khối hình mở rộng thành thẻ giải thích (*morph*), người học không phải tái lập lại bản đồ trí nhớ (*mental model*).
2. **Phân cấp Thời gian & Nhịp điệu Nhận thức (Temporal Hierarchy — *Sweller's Cognitive Load Theory*):** Mắt người chỉ tiếp nhận hiệu quả **1 đến 2 tiêu điểm thay đổi mỗi giây**. Nhịp điệu xuất hiện có thứ tự (`stagger` có gia tốc, `lag_ratio`, điểm dừng thở *beat*) giúp dẫn mắt người học đi đúng theo chuỗi suy luận toán học mà không gây quá tải thị giác.
3. **Ngữ nghĩa Vật lý & Trọng lượng (Physical Plausibility & Semantic Weight):** Độ nảy, gia tốc, lực cản và sự bất đối xứng giữa vào/ra truyền đạt ngầm "vai trò" của đối tượng:
   - *Định lý, tiêu đề chương:* Đầm chắc, giảm tốc êm không nảy (*critically damped / exponential out*).
   - *Điểm dữ liệu, nhãn thẻ, nút bước:* Sắc gọn, có sinh khí nhẹ (*snappy spatial spring*).
   - *Cảnh báo lỗi, phản xạ va chạm, nhấn điểm cực trị:* Xung lực dứt khoát, có hồi đáp vật lý (*impulse / anticipation*).

> **Nhận định chiến lược:** Bộ 5 primitive hiện tại của `@lib/core` (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`) đáp ứng tốt mức **nhập cảnh tuyến tính đơn giản (basic linear/single-axis entrances)** — tương đương khoảng **30%** ngôn ngữ chuyển động của các công cụ đỉnh cao thế giới (*Apple Keynote/SwiftUI, Material 3 Expressive, Framer Motion, GSAP, Manim 3Blue1Brown, Motion Canvas*). Việc nâng cấp phân hệ này sẽ nhân gấp nhiều lần sức biểu đạt cho toàn bộ **130+ component** thuộc 6 thư viện domain mà vẫn giữ trọn lời hứa: **100% deterministic, seek-safe, FPS-independent và dual-runtime (Remotion + Static React)**.

---

## 2. Bức tranh Thế giới: 6 Trường phái Chuyển động Kinh điển & Ma trận Đối chiếu

Để thiết kế hệ thống chuyển động cơ bản đạt chuẩn thế giới nhưng phù hợp tuyệt đối với bài giảng khoa học và đồ họa lập trình, cần tổng hợp tinh hoa từ **6 trường phái kinh điển**:

### 2.1. 12 Nguyên lý Hoạt hình Disney (*The Illusion of Life*) dịch sang Đồ họa Lập trình STEM

Năm 1981, Ollie Johnston & Frank Thomas (Walt Disney Studios) hệ thống hóa 12 nguyên lý biến vật thể tĩnh thành thực thể sống động. Khi chuyển dịch sang **đồ họa giáo dục, dữ liệu và kỹ thuật**, không phải nguyên lý nào cũng dùng với cường độ hoạt hình truyền thống — cần ánh xạ có kỷ luật:

| Nguyên lý Disney | Bản chất Động học | Ứng dụng Vàng trong `@lib/core` | Giới hạn Sư phạm (Cần tránh lạm dụng) |
| :--- | :--- | :--- | :--- |
| **1. Slow In & Slow Out** | Gia tốc mượt ở đầu/cuối thay vì vận tốc hằng | Mọi `ClipWipe`, `Fade`, `ArcMotion`, `MorphContainer` dùng `easeOutExpo` / `cubicBezier` / `spring` thay vì `linear` | Không dùng `linear` cho chuyển động không gian (trừ thanh tiến độ thời gian hoặc quay đều vật lý) |
| **2. Arcs (Quỹ đạo Cong)** | Vật thể tự nhiên di chuyển theo cung cong, không đi thẳng kiểu máy móc | **`ArcMotion`** (parabol / Bézier đều cung) và `SpringSlide` có tùy chọn `arcHeight` | Giữ độ cong tinh tế (`curvature: 0.15–0.35`) để không làm rối trục tọa độ |
| **3. Follow-Through & Overlapping Action** | Các bộ phận không bắt đầu và kết thúc cùng một khung hình | **`StaggerGroup` v2** (easing distribution + 2D grid wave) và **`MotionChoreography`** (overlap 25–40%) | Tránh kéo dài tổng thời gian stagger quá `1.2s` làm chậm nhịp giảng |
| **4. Anticipation (Lấy đà)** | Lùi nhẹ trước khi bứt tốc tạo kỳ vọng thị giác | Đường cong `anticipate` / `runningStart` (Manim) trong `useMotionProgress` & `EmphasisImpulse` | Chỉ dùng ở các cú nhấn sự kiện (ví dụ trước khi bật kết quả bài toán), không dùng cho mọi bullet |
| **5. Squash & Stretch (Bảo toàn Thể tích)** | Nén/giãn theo hướng vận tốc nhưng giữ nguyên diện tích $s_x \cdot s_y = 1$ | Chế độ opt-in `squashStretch` trên `ScalePop` & `EmphasisImpulse` (`jello-squash`) gắn trực tiếp vào vận tốc đạo hàm $v(t)$ | Cường độ nhẹ (`0.04–0.12`) cho UI/STEM, tránh méo chữ LaTeX |
| **6. Staging (Dàn dựng Tiêu điểm)** | Chỉ hướng ánh nhìn vào một ý tưởng tại một thời điểm | Kết hợp **`MaskedRise`** + **`BlurFocusReveal`** + Exit nhanh hơn Entrance | Không để 3 vùng khác nhau cùng nảy đồng thời |
| **7. Timing & Weight** | Thời lượng ngắn = nhẹ/gấp; thời lượng dài + damping cao = nặng/uy nghiêm | Bộ **Motion Personality Tokens** (`snappy`, `editorial`, `gentle`, `heavy`, `bouncy`) | Mọi timing phải quy về **giây** để không biến dạng ở 60fps |

### 2.2. Apple SwiftUI / Fluid Interfaces (WWDC 2018–2025)

Apple đã tạo ra cuộc cách mạng lớn nhất trong thiết kế chuyển động UI hiện đại với 3 tư tưởng đột phá:

1. **Tham số hóa Lò xo theo Cảm nhận (`Perceptual Duration & Bounce`):**
   - Trước đây, lập trình viên phải mò mẫm `stiffness: 180, damping: 14, mass: 1.2` mà không hình dung được nó chạy mất bao lâu hay nảy bao nhiêu.
   - Từ SwiftUI 5 (`Spring(duration: 0.5, bounce: 0.2)`), Apple chuyển đổi hoàn toàn sang **2 tham số trực quan**: `durationSec` (thời gian cảm nhận để đạt đích) và `bounce` $\in [-1, 1]$ (`0` = *critically damped* không nảy, `> 0` = nảy dần lên, `< 0` = giảm chấn mạnh/lỳ đầm).
2. **Optical Blur-Scale & Content Transitions:**
   - Thay vì chỉ đổi `opacity` (trông phẳng và rẻ tiền), Apple kết hợp nhẹ `blur(8px → 0)` + `scale(0.96 → 1)` + `opacity(0 → 1)` (*Blur Replace*), và cuộn từng chữ số riêng biệt khi giá trị số thay đổi (*Numeric Text Transition*).
3. **Asymmetric Exit (Bất đối xứng Vào/Ra):**
   - Xuất hiện cần đủ chậm để mắt nhận diện (`~0.45s–0.6s`, giảm tốc êm); biến mất cần nhanh hơn `~0.65×–0.75×` (`~0.25s–0.35s`, tăng tốc thoát khỏi khung hình) để không gây cảm giác ì ạch.

### 2.3. Google Material 3 Expressive Motion System (2024–2026)

Material 3 Expressive đưa ra một phân tách kiến trúc cực kỳ thông minh mà rất ít thư viện video/web áp dụng đúng:

- **Spatial Springs (Lò xo Không gian):** Dùng cho `translate`, `scale`, `rotate`, `width/height`, `borderRadius`. Được phép có độ nảy nhẹ (*underdamped*, $\zeta \approx 0.75\text{–}0.9$) để tạo cảm giác tự nhiên, đàn hồi.
- **Effects Springs (Lò xo Hiệu ứng / Thuộc tính Phi-không-gian):** Dùng cho `opacity`, `color`, `blur`, `clip-path`. **Bắt buộc tắt nảy tuyệt đối (*critically damped*, $\zeta \ge 1.0$)** — bởi vì `opacity` hoặc màu sắc không thể vượt quá `1.0` rồi bật ngược lại mà không gây chớp nháy khó chịu!
- **3 Tầng Tốc độ Ngữ nghĩa:**
  - `Fast` (~`0.2s–0.3s`): Nhãn nhỏ, badge, chú thích, highlight.
  - `Default` (~`0.4s–0.55s`): Thẻ nội dung, phương trình, cột biểu đồ.
  - `Slow` (~`0.7s–0.95s`): Bố cục toàn màn hình, tiêu đề chính, chuyển cảnh khung lớn.

### 2.4. Manim (3Blue1Brown) & Motion Canvas — Chuẩn Mực Hoạt hình Khoa học

Hai công cụ số 1 thế giới về video Toán/Khoa học đóng góp 4 khái niệm cốt lõi mà các thư viện UI web thuần túy bỏ quên:

1. **Non-Monotonic Rate Functions (`there_and_back`, `wiggle`, `running_start`, `lingering`, `double_smooth`):**
   - Trong bài giảng khoa học, rất nhiều động tác không đi từ `0 → 1` rồi dừng, mà đi `0 → 1 → 0` (lên sáng rồi dịu lại, phóng to nhẹ rồi trả về, lắc nhẹ để cảnh báo sai lầm). Manim chuẩn hóa toàn bộ bằng các hàm tỷ lệ $r(t)$ thuần toán học.
2. **`LaggedStart` với `lag_ratio` tự bảo toàn Tổng Thời lượng:**
   - Trong `StaggerGroup` truyền thống, nếu truyền `staggerFrames={8}` cho 15 phần tử thì tổng thời gian phình lên `15 × 8 + 20 = 140 frames` (tràn khỏi cảnh!).
   - Manim dùng `lag_ratio` $\in [0, 1]$ kết hợp `totalDuration`: khi `lag_ratio = 0.25`, phần tử thứ $i$ tự động chia đều thời điểm bắt đầu và thời lượng con sao cho **toàn bộ nhóm luôn kết thúc chính xác tại `totalDuration`** bất kể có 3 hay 20 phần tử!
3. **`DrawBorderThenFill` & `Write` cho Đối tượng Vector SVG:**
   - Khi vẽ một đa giác hình học, mạch điện, hay biểu tượng phân tử, mắt người học nắm bắt cấu trúc rõ nhất khi **nét viền được vẽ theo đường dẫn trước (`stroke-dashoffset: 1 → 0`), sau đó mới tô màu nền (`fill-opacity: 0 → 1`)** trong 25–30% thời gian cuối.
4. **Orchestration Tường minh (`all`, `chain`, `sequence`):**
   - Motion Canvas và Manim cho phép viết chuỗi chuyển động có chồng lấn thời gian (*overlap*) mà không cần cộng tay `delayFrames={12}`, `delayFrames={28}`, `delayFrames={47}` dễ sai lệch khi chỉnh sửa nhịp giảng.

### 2.5. Framer Motion (`motion.dev`) & GSAP — Bậc Thầy Biến hình & Stagger Đa Chiều

- **FLIP Layout Morphing (`First → Last → Invert → Play`):** Biến đổi một hộp từ vị trí/kích thước A sang vị trí/kích thước B mượt mà. Trong Remotion (nơi không thể đọc `getBoundingClientRect()` giữa 2 frame vì render song song), ta áp dụng **Declarative Geometric FLIP** (`MorphContainer`): tác giả khai báo trực tiếp hình học các trạng thái `{x, y, width, height, radius, rotate}`, đảm bảo **100% deterministic & seek-safe**!
- **GSAP Advanced Stagger Grid & Easing Distribution:**
  - Phân bố thời điểm khởi phát theo đường cong (`ease: 'power2.out'` $\to$ các phần tử đầu bật liên tiếp nhanh, phần tử cuối giãn nhịp để hạ cánh êm).
  - **2D Grid Wave:** Với ma trận $R \times C$ (`CombinatorialGrid`, `HeatmapMatrix`, `StaggerGroup layout="grid"`), tính khoảng cách Euclid $d(r, c) = \sqrt{(r - r_0)^2 + (c - c_0)^2}$ từ bất kỳ ô nguồn nào (`center`, `top-left`, `[r0, c0]`) để tạo làn sóng lan tỏa cực kỳ mãn nhãn.
- **MotionPath (SVG Path Following):** Di chuyển phần tử dọc đường cong tham số kèm tự động xoay tiếp tuyến (`autoRotate`).

### 2.6. Editorial Keynote Motion (*Linear, Stripe Press, Apple Keynote, After Effects*)

Phong cách trình diễn tri thức cao cấp (*Editorial Motion*) tuân theo 3 kỹ thuật tinh gọn nhưng đẳng cấp:
- **Masked Typography Rise:** Văn bản không bay lơ lửng từ ngoài màn hình mà trồi lên từ một đường cắt vô hình (`overflow: hidden`) ngay dưới chân dòng chữ (`translateY(105%) → 0%` kèm tùy chọn xoay rất nhẹ `1.5deg → 0deg`).
- **Exponential Deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`):** Khởi đầu sắc bén, 70% hành trình cuối trượt êm như lụa, tạo cảm giác cực kỳ chuyên nghiệp và sang trọng.
- **Optical Tabular Odometer:** Mọi con số biến thiên trong báo cáo dữ liệu/vật lý đều dùng `tabular-nums` hoặc cuộn dọc từng trục số như đồng hồ cơ khí để tuyệt đối không gây rung giật chiều ngang.

### 2.7. Bảng Ma trận Đối chiếu Toàn cầu (`Global Motion Benchmark Matrix`)

| Tiêu chí Chuyển động Cơ bản | Apple Fluid (SwiftUI) | Material 3 Expressive | GSAP / Motion | Manim CE | Motion Canvas | `@lib/core` Hiện tại |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Perceptual Spring (`duration` + `bounce`)** | **Chuẩn vàng** | **Spatial vs Effects** | Có (`visualDuration`) | Không | Không | **Chưa có** (chỉ có `damping`/`stiffness` thô) |
| **Dual-Phase Lifecycle (Entrance + Exit đối xứng)** | **Đầy đủ** | **Đầy đủ (0.7× exit)** | **Đầy đủ** | `FadeIn`/`FadeOut` | **Đầy đủ** | **Mới chỉ `Fade`** (4 primitive còn lại thiếu Exit) |
| **Easing & Non-Monotonic Rate Functions** | Bezier + Spring | Emphasized Easing | 30+ Ease + Custom | **20+ Rate Functions** | Tween functions | **Hạn chế** (chỉ 4 easing đơn điệu + spring) |
| **Quỹ đạo Cong & Biến hình Hình học (`Arc`, `Morph`, `Flip`)** | `matchedGeometry` | Container Transform | `MotionPath` + `Flip` | `ArcBetweenPoints`, `Transform` | Path + Camera | **Chưa có** |
| **In-Place Micro-Emphasis (`wiggle`, `nod`, `jello`, `pop`)** | `symbolEffect` | State layers | Keyframes | `Indicate`, `Wiggle` | Coroutine impulse | **Chưa có** (mới có `PulseWave` dạng vòng tròn) |
| **Stagger Đa chiều (2D Wave, `lagRatio`, Easing Dist.)** | Thủ công | Thủ công | **Xuất sắc (2D grid)** | **Xuất sắc (`lag_ratio`)** | `sequence` | **Cơ bản** (chỉ 1D tuyến tính) |
| **SVG-Native Motion (`<g>` origin-safe + `StrokeDraw`)** | N/A | N/A | `DrawSVG` + `svgOrigin` | **`Write` / `DrawBorderThenFill`** | Native Canvas | **Chưa có** (tất cả 5 primitive đều bọc `<div>`) |
| **Typography & Numeric Motion (VN Grapheme + Odometer)** | `numericText` | Motion type | `SplitText` | `AddTextLetterByLetter` | Text tween | **Chưa có** |
| **Deterministic Seek-Safe + Static React Dual Runtime** | Không (Runtime UI) | Không (Runtime UI) | Một phần (`seek`) | Offline video | Canvas player | **Xuất sắc (Lợi thế cốt lõi của `@lib/core`)** |

---

## 3. Nền tảng Toán học & Vật lý cho Chuyển động Xác định (`Closed-Form Motion Math`)

Vì mọi component trong `@lib/core` phải tuân thủ **Định luật Bất biến Tua khung hình (`Seek-Invariance Law`)**:
$$S(f) = \Phi(f, \text{fps}, \theta)$$
không được phép dùng tích phân bước thời gian có trạng thái (`pos += vel * dt` lưu trong `useRef`), toàn bộ ngôn ngữ chuyển động mới phải đặt trên **5 mô hình toán học giải tích đóng**:

### 3.1. Chuyển đổi Lò xo Cảm nhận (`Perceptual Spring` $\to$ Tham số Vật lý)

Cho người dùng nhập hai đại lượng dễ hiểu nhất theo chuẩn Apple SwiftUI / M3:
- `durationSec` ($T > 0$): thời lượng cảm nhận đến trạng thái ổn định (ví dụ `0.45s`).
- `bounce` ($b \in [-0.95, 0.95]$): mức độ đàn hồi (`0` = *critically damped*, `0.2` = nảy tinh tế, `-0.3` = đầm chắc).

Ta quy đổi giải tích xác định sang `(stiffness, damping, mass)` để nạp trực tiếp vào `remotion.spring()` (hoặc bộ giải giải tích đóng kèm đạo hàm vận tốc):

$$\omega_0 = \frac{2\pi}{T}, \qquad \zeta(b) = \begin{cases} 1 - b & \text{nếu } b \ge 0 \\ \dfrac{1}{1 + b} & \text{nếu } b < 0 \end{cases}$$

$$k = m \cdot \omega_0^2, \qquad c = 2 \zeta(b) \sqrt{k m} = 2 m \zeta(b) \omega_0$$

Và vì ta biết nghiệm giải tích $p(t)$ của phương trình vi phân $m\ddot{p} + c\dot{p} + k(p - 1) = 0$ với $p(0)=0, \dot{p}(0)=0$, ta cũng tính được **vận tốc tức thời giải tích $v(t) = \dot{p}(t)$** tại bất kỳ frame nào với chi phí $O(1)$:

- **Underdamped ($\zeta < 1$, có nảy):** $\omega_d = \omega_0\sqrt{1 - \zeta^2}$
  $$p(t) = 1 - e^{-\zeta\omega_0 t}\left(\cos(\omega_d t) + \frac{\zeta\omega_0}{\omega_d}\sin(\omega_d t)\right), \qquad v(t) = \frac{\omega_0^2}{\omega_d} e^{-\zeta\omega_0 t}\sin(\omega_d t)$$
- **Critically Damped ($\zeta = 1$, không nảy, nhanh nhất):**
  $$p(t) = 1 - e^{-\omega_0 t}(1 + \omega_0 t), \qquad v(t) = \omega_0^2 t e^{-\omega_0 t}$$
- **Overdamped ($\zeta > 1$, đầm chắc):** $r_{1,2} = -\omega_0(\zeta \mp \sqrt{\zeta^2 - 1})$
  $$p(t) = 1 - \frac{r_2 e^{r_1 t} - r_1 e^{r_2 t}}{r_2 - r_1}, \qquad v(t) = \frac{r_1 r_2}{r_2 - r_1}(e^{r_2 t} - e^{r_1 t})$$

> **Giá trị đột phá của vận tốc giải tích $v(t)$:** Có $v(t)$ ở $O(1)$ mở khóa ngay **Squash & Stretch bảo toàn thể tích**, **nghiêng quán tính (Velocity Skew / Tilt)** khi thẻ trượt nhanh, và **độ mờ theo vận tốc** mà hoàn toàn không cần chạy vòng lặp mô phỏng!

### 3.2. Phân tách Đường cong Đơn điệu (`Easing`) và Hàm Tỷ lệ Phi-đơn-điệu (`RateFunction`)

1. **Bộ Giải `cubicBezier(x1, y1, x2, y2)` xác định (CSS/Keynote Parity):**
   - Dùng 5 vòng Newton-Raphson kết hợp fallback chia đôi (*bisection*) trên $x(u) = t$ để tìm $u \in [0, 1]$ với sai số $< 10^{-6}$, sau đó trả về $y(u)$.
   - Cho phép định nghĩa chính xác các đường cong danh tiếng thế giới:
     - `editorialOut`: `cubicBezier(0.16, 1, 0.3, 1)` (Linear / Stripe / Keynote).
     - `emphasizedDecelerate`: `cubicBezier(0.05, 0.7, 0.1, 1)` (Material 3 Entrance).
     - `emphasizedAccelerate`: `cubicBezier(0.3, 0, 0.8, 0.15)` (Material 3 Exit).
     - `easeOutBack`: $1 + c_3(t - 1)^3 + c_1(t - 1)^2$ ($c_1 = 1.70158, c_3 = c_1 + 1$).
     - `anticipate`: lùi nhẹ âm ở $t \in [0, 0.25]$ trước khi lao về `1`.
2. **Bộ Hàm Tỷ lệ Phi-đơn-điệu (`RATE_FUNCTIONS` — Cảm hứng Manim):**
   - `thereAndBack(t)`: $\sin^2(\pi t)$ hoặc `smooth(2t)` khi $t < 0.5$ và `smooth(2(1-t))` khi $t \ge 0.5$ — đi từ $0 \to 1 \to 0$.
   - `thereAndBackWithPause(t, pauseRatio = 0.3)`: lên $1$, giữ đỉnh trong `pauseRatio`, rồi dịu êm về $0$.
   - `wiggle(t, oscillations = 3)`: $\sin(2\pi \cdot \text{osc} \cdot t) \cdot \sin(\pi t)$ — dao động trơn có đường bao sin, bắt đầu và kết thúc chính xác tại `0`.
   - `runningStart(t, pullFactor = -0.25)`: kéo lùi nhẹ rồi bật tới `1`.
   - `doubleSmooth(t)`: chia đôi hành trình có điểm chững tinh tế ở giữa (tuyệt đẹp cho chuyển pha 2 bước).
   - `lingering(t)`: đạt 90% đích rất nhanh rồi trôi chậm đầy kịch tính ở đoạn cuối.

### 3.3. Quy luật Bất đối xứng Vào/Ra (`Dual-Phase Envelope`)

Với một phần tử có vòng đời hữu hạn `totalFrames` (hoặc `totalSec`), tiến độ tổng hợp `envelope` được tính tách biệt giữa pha vào (`inProgress`) và pha ra (`outProgress`):
- Pha vào $[d, d + T_{\text{in}}]$ dùng đường cong **giảm tốc** (`editorialOut` / `spatialSpring`).
- Pha ra $[T_{\text{total}} - T_{\text{out}}, T_{\text{total}}]$ tự động mặc định $T_{\text{out}} = \text{round}(0.7 \cdot T_{\text{in}})$ nếu người dùng bật `exit="auto"` mà không ghi đè, và dùng đường cong **tăng tốc** (`emphasizedAccelerate` / `easeInCubic`).
- Nhờ đó, **một primitive duy nhất** (`SpringSlide`, `ScalePop`, `ClipWipe`, `MaskedRise`, `BlurFocusReveal`) xử lý gọn cả xuất hiện lẫn rời sân khấu tự nhiên mà không phải lồng 2–3 wrapper ngược nhau!

### 3.4. Tham số hóa Độ dài Cung cho `ArcMotion` (Constant-Speed Curved Paths)

Nếu đánh giá trực tiếp đường cong Quadratic Bézier $B(u) = (1-u)^2 P_0 + 2(1-u)u P_1 + u^2 P_2$ với $u = p(t)$, tốc độ di chuyển sẽ bị méo gần đỉnh cung.
- Giải pháp thuần toán trong `geometry.ts`: Xây dựng bảng tra độ dài cung tích lũy $L_0, L_1, \dots, L_{N}$ ($N = 32$) từ $P_0, P_1, P_2$ (chỉ ~32 phép cộng/căn bậc hai, < 0.01ms), sau đó nội suy tuyến tính ngược $s = p(t) \cdot L_N \mapsto u(s)$ để lấy tọa độ $(x(u), y(u))$ và góc tiếp tuyến $\theta(u) = \text{atan2}(B'_y(u), B'_x(u))$.
- Đảm bảo **vận tốc dọc theo cung cong tuân thủ chính xác 100% đường cong easing/spring** và góc xoay mũi tên/vật thể luôn bám khít tiếp tuyến!

### 3.5. Bảo toàn Thể tích trong Squash & Stretch (`Area-Preserving Deformation`)

Cho cường độ biến dạng $\alpha \in [0, 0.25]$ và vận tốc chuẩn hóa $\hat{v}(t) = \text{clamp}(\frac{v(t)}{v_{\max}}, -1, 1)$ dọc trục chuyển động:
$$s_{\parallel} = 1 + \alpha \cdot |\hat{v}(t)|, \qquad s_{\perp} = \frac{1}{s_{\parallel}} \implies s_{\parallel} \cdot s_{\perp} \equiv 1$$
Khi vật lao nhanh, nó giãn nhẹ dọc hướng chuyển động và thu gọn tương ứng theo phương vuông góc; khi tới đích ($v \to 0$), hình dạng trở về tỷ lệ gốc $(1, 1)$ hoàn hảo không để lại sai số!

---

## 4. Kiểm toán Chuyên sâu Hiện trạng Phân hệ Chuyển động Cơ bản

Kiểm toán trực tiếp mã nguồn thực tế trong `src/libs/core/` (`Fade.tsx`, `SpringSlide.tsx`, `ClipWipe.tsx`, `motion/ScalePop.tsx`, `motion/StaggerGroup.tsx`, `timeline/useMotionProgress.ts`, `tokens.ts`):

### 4.1. Các Thành tựu Cốt lõi Đã Đạt Được
- **Hạ tầng L0 cực kỳ vững chắc:** Tất cả 5 primitive hiện tại đã tích hợp `useSafeFrame()`, `useSafeVideoConfig()`, `resolveTimingFrames()` (hỗ trợ cả `*Frames` lẫn `*Sec`), `useRenderCapabilities()` (`reducedMotion`, `staticBehavior`) và `StaticFrameProvider` sub-timeline.
- **Kỷ luật GPU & Determinism nghiêm ngặt:** 100% dùng `translate3d`, `opacity`, `clip-path`, zero CSS animation, zero `Math.random()`, zero `Date.now()`.

### 4.2. Kiểm toán Chi tiết từng Component & 8 Lỗ hổng Chiến lược

| Thành phần Hiện có | Cơ chế Hiện tại | Lỗ hổng / Hạn chế phát hiện trực tiếp từ mã nguồn |
| :--- | :--- | :--- |
| **`Fade.tsx`** | `interpolate(localFrame, [0, resolvedIn], [0, 1])` tuyến tính; có `outFrames` + `totalFrames` | 1) Dùng **linear** cứng nhắc, không nhận `easing` (`easeOutCubic`/`editorialOut`). 2) Thiếu `fromOpacity`/`toOpacity` (không làm được fade bán mờ `0.25 → 1` khi làm nổi bật bước đang giảng). |
| **`SpringSlide.tsx`** | Gọi trực tiếp `remotion.spring()` với `fromX`, `fromY`, `damping`, `stiffness` | 1) **Không dùng `useMotionProgress`** nên thiếu `easing`, `mass`, `overshootClamping`, `springPreset`, `bounce`. 2) **Không có pha Exit** (`outFrames`/`exitX`/`exitY`). 3) Luôn trượt đường thẳng — không có `fromOpacity` đi kèm và không có `arcHeight` tạo cung cong tự nhiên. |
| **`ClipWipe.tsx`** | `interpolate` tuyến tính trên 4 hướng `ltr \| rtl \| ttb \| btt` thành `clip-path: inset(...)` | 1) Chạy **linear đều tăm tắp** (thiếu `easing` mặc định `'easeOutExpo'`/`'editorialOut'`). 2) Thiếu hướng mở đối xứng từ tâm (`center-x`, `center-y`, `circle`, `diagonal`). 3) Không hỗ trợ pha Exit đóng màn trập. |
| **`motion/ScalePop.tsx`** | Dùng `useMotionProgress` (`fromScale`, `toScale`, `fromOpacity`, `origin`, `easing='spring'`) | 1) Tốt nhất trong 5 component hiện tại, nhưng vẫn **thiếu pha Exit**, thiếu `springPreset`/`bounce` ngữ nghĩa, và chưa có tùy chọn `squashStretch` bảo toàn thể tích. |
| **`motion/StaggerGroup.tsx`** | Cộng tuyến tính `initialDelay + rank * staggerFrames` cho 4 effect (`fade-slide`, `scale-pop`, `fade`, `clip-ltr`), 3 order (`forward`, `reverse`, `center-out`) | 1) **Bùng nổ thời lượng** khi danh sách dài (chưa có `lagRatio` / `totalStaggerDuration` kiểu Manim). 2) Chỉ phân bố tuyến tính — thiếu `distribution: 'easeOut' | 'easeIn'`. 3) Chế độ `layout="grid"` vẫn xếp thứ tự 1D thay vì **sóng 2D tỏa từ ô gốc (`grid-radial`)**. 4) Thiếu `masked-rise`, `blur-focus`, và `exitStagger`. |
| **`tokens.ts` (`VideoTheme.motion`)** | Chỉ có `{ defaultDamping: 20, defaultStiffness: 120 }` | **Thiếu hoàn toàn Motion Grammar:** Chưa phân tách `spatial` vs `effects` spring, chưa có các preset tính cách (`snappy`, `gentle`, `editorial`, `bouncy`, `crisp`), chưa có hằng số `exitSpeedMultiplier` theo từng theme (ví dụ `ACADEMIC_PAPER_THEME` nên có chuyển động trầm tĩnh, không nảy hơn `DARK_THEME`). |
| **`useMotionProgress.ts`** | Trả về `{ progress, rawProgress, isActive, isSettled, ... }` với 4 easing + `spring` | 1) Chỉ tính được **1 pha (entrance)**, chưa hỗ trợ **dual-phase (in + exit)** và chưa trả về **vận tốc giải tích `velocity`**. 2) Chưa có `cubicBezier`, `easeOutBack`, `anticipate`, `perceptualSpring`, và `RATE_FUNCTIONS` phi-đơn-điệu. |
| **Khoảng trống Kiến trúc Hệ sinh thái** | Toàn bộ 5 primitive đều bọc `<div>` | **Thiếu hoàn toàn:** (a) `<SvgMotionGroup>` & `<StrokeDraw>` cho bên trong `<svg>` của `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`; (b) Quỹ đạo cong `ArcMotion`; (c) Biến hình 3D `FlipCard3D` & FLIP `MorphContainer`; (d) Nhấn tại chỗ `EmphasisImpulse`; (e) Văn bản/Số động `KineticText` (chuẩn dấu tiếng Việt) & `AnimatedNumber`; (f) Bộ điều phối chuỗi `MotionChoreography`. |

---

## 5. Kiến trúc Mục tiêu & Thiết kế 9 Primitive Chuyển động Độc đáo (`@lib/core/motion v2`)

Hệ sinh thái Chuyển động Cơ bản mới được tổ chức thành **4 lớp nhất quán**, tương thích ngược 100% với toàn bộ code hiện hữu, đặt gọn trong `src/libs/core/motion/` và `src/libs/core/timeline/`:

```text
┌───────────────────────────────────────────────────────────────────────────────────┐
│  Lớp M3: Declarative Choreography (Không cần <Sequence>)                          │
│          MotionChoreography · KeyframedMotion · StaggerGroup v2 (2D Wave/LagRatio)│
├───────────────────────────────────────────────────────────────────────────────────┤
│  Lớp M2: Expressive, Spatial, Typographic & SVG-Native Primitives (9 mới)         │
│          DOM:  MaskedRise · BlurFocusReveal · ArcMotion · FlipCard3D              │
│                MorphContainer · EmphasisImpulse · KineticText · AnimatedNumber    │
│          SVG:  SvgMotionGroup · StrokeDraw (pathLength=1, DrawBorderThenFill)     │
├───────────────────────────────────────────────────────────────────────────────────┤
│  Lớp M1: Core Atomic Entrances/Exits (5 nâng cấp tương thích ngược)               │
│          Fade v2 · SpringSlide v2 · ClipWipe v2 · ScalePop v2 · StaggerGroup v2   │
├───────────────────────────────────────────────────────────────────────────────────┤
│  Lớp M0: Motion Grammar & Closed-Form Physics Kernel                              │
│          VideoTheme.motion (Spatial vs Effects) · resolvePerceptualSpring()       │
│          cubicBezier() · RATE_FUNCTIONS · useMotionProgress v2 (In/Out + Velocity)│
└───────────────────────────────────────────────────────────────────────────────────┘
```

---

### 5.1. Lớp M0 — Motion Grammar, Perceptual Springs & Dual-Phase Hook

#### a. Mở rộng `VideoTheme.motion` (Chuyển động mang Bản sắc của từng Theme)
```ts
export type SpringPresetName =
  | 'spatial'     // Mặc định cho vị trí/kích thước (bounce nhẹ 0.14)
  | 'effects'     // Critically damped (bounce = 0) cho opacity/blur/clip
  | 'snappy'      // Nhanh, dứt khoát cho badge, KPI, code line (0.32s, bounce 0.12)
  | 'gentle'      // Êm ái cho tiêu đề lớn, đồ thị, khung phân tích (0.65s, bounce 0.05)
  | 'bouncy'      // Giàu sinh khí cho điểm nhấn, hạt, nút hoàn thành (0.50s, bounce 0.32)
  | 'editorial';  // Chững chạc, không nảy cho slide học thuật/giấy (0.55s, bounce -0.1)

export interface PerceptualSpringConfig {
  durationSec: number;
  bounce: number; // [-0.95, 0.95]
  mass?: number;
}

export interface VideoThemeMotion {
  defaultDamping: number;    // Giữ nguyên để tương thích ngược 100%
  defaultStiffness: number;  // Giữ nguyên để tương thích ngược 100%
  /** Hệ số rút ngắn thời lượng khi Exit (chuẩn Material 3 / Apple: 0.7). */
  exitSpeedMultiplier: number;
  /** Bộ preset lò xo cảm nhận đồng bộ với tính cách từng Theme. */
  springs: Record<SpringPresetName, PerceptualSpringConfig>;
}
```
- **Điểm tinh tế theo Theme:** `ACADEMIC_PAPER_THEME` sẽ tự động có `spatial.bounce = 0` và `editorial` làm chủ đạo (phong thái sách in/Stripe Press đĩnh đạc), trong khi `DARK_THEME` có `spatial.bounce = 0.14` giàu động năng (phong thái Keynote/Linear), còn `HIGH_CONTRAST_THEME` dùng `snappy` rõ nét, không dư chấn!

#### b. Nâng cấp `EASING_PRESETS`, `cubicBezier()` & `RATE_FUNCTIONS`
```ts
export type EasingPreset =
  | 'linear'
  | 'easeInOut'
  | 'easeOutCubic'
  | 'easeInCubic'
  | 'easeOutExpo'
  | 'editorialOut'           // cubicBezier(0.16, 1, 0.3, 1)
  | 'emphasizedDecelerate'   // Material 3 entrance: cubicBezier(0.05, 0.7, 0.1, 1)
  | 'emphasizedAccelerate'   // Material 3 exit: cubicBezier(0.3, 0, 0.8, 0.15)
  | 'easeOutBack'
  | 'anticipate'
  | 'spring';

export type RateFunctionName =
  | 'thereAndBack'
  | 'thereAndBackWithPause'
  | 'wiggle'
  | 'runningStart'
  | 'doubleSmooth'
  | 'lingering';
```

#### c. Nâng cấp `useMotionProgress()` hỗ trợ Dual-Phase (`in` + `exit`) & Vận tốc Giải tích (`velocity`)
```ts
export interface UseMotionProgressOptions extends MotionTimingProps {
  easing?: EasingPreset | ((t: number) => number);
  /** Chọn preset lò xo ngữ nghĩa từ theme.motion.springs (tự suy ra damping/stiffness). */
  springPreset?: SpringPresetName;
  /** Hoặc chỉ định trực tiếp độ nảy cảm nhận [-0.95, 0.95] (chuẩn SwiftUI). */
  bounce?: number;
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  /** Hỗ trợ pha rời sân khấu đối xứng ngay trong cùng 1 hook! */
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exitEasing?: Exclude<EasingPreset, 'spring'>;
  staticBehavior?: StaticBehavior;
  reducedMotion?: boolean;
  disabled?: boolean;
}

export interface MotionProgressResult {
  /** Tiến độ tổng hợp (inProgress * (1 - outProgress)), sẵn sàng dùng ngay. */
  progress: number;
  /** Tiến độ pha vào [0..1] (có thể overshoot nhẹ khi dùng spatial spring). */
  inProgress: number;
  /** Tiến độ pha ra [0..1] (0 khi chưa tới vùng exit, 1 khi đã rời hẳn). */
  outProgress: number;
  /** Đạo hàm vận tốc chuẩn hóa dp/d(sec) — dùng cho Squash & Stretch, Velocity Skew. */
  velocity: number;
  /** Pha hiện tại giúp component dễ điều nhánh hiển thị. */
  phase: 'before' | 'entering' | 'holding' | 'exiting' | 'exited';
  rawProgress: number;
  frame: number;
  localFrame: number;
  fps: number;
  delayFrames: number;
  durationFrames: number;
  isActive: boolean;
  isSettled: boolean;
  isStatic: boolean;
  hasExplicitFrame: boolean;
}
```

---

### 5.2. Lớp M1 — Nâng cấp 5 Primitive Hiện có (Backward-Compatible Enhancements)

| Primitive | Nâng cấp Đề xuất (100% giữ nguyên API cũ) | Giá trị Thực tế |
| :--- | :--- | :--- |
| **`Fade` v2** | Thêm `easing?: EasingPreset` (mặc định `'emphasizedDecelerate'` khi vào, `'emphasizedAccelerate'` khi ra), `fromOpacity = 0`, `toOpacity = 1`, `blurPx?: number` (opt-in mềm hóa) | Tạo hiệu ứng dimming có kiểm soát (`0.2 → 1` khi nhấn bước) và fade mượt tự nhiên không bị khô tuyến tính |
| **`SpringSlide` v2** | Chuyển sang `useMotionProgress`, thêm `springPreset`, `bounce`, `fromOpacity` (tùy chọn fade kèm trượt không cần bọc thêm `<Fade>`), `arcHeight?: number` (độ võng parabol nhẹ tạo chuyển động cung Disney!), và `outFrames`/`exitX`/`exitY`/`totalFrames` | Giảm 50% JSX lồng `<Fade><SpringSlide>` và mang lại quỹ đạo cong tự nhiên ngay lập tức |
| **`ClipWipe` v2** | Chuyển mặc định từ linear sang `easing = 'editorialOut'`, mở rộng `direction` thêm `'center-x' \| 'center-y' \| 'circle' \| 'diagonal'`, thêm `featherPx` (mép cắt mềm qua CSS `mask-image`), và hỗ trợ `outFrames` đóng ngược | Nâng `ClipWipe` từ thanh cắt thô thành hiệu ứng chuyển cảnh đẳng cấp Keynote |
| **`ScalePop` v2** | Thêm `springPreset`, `bounce`, `squashStretch?: number` (bảo toàn diện tích gắn `velocity`), `outFrames`/`totalFrames` | Tạo độ đàn hồi sống động có cơ sở vật lý cho `StepBadge`, nút đồ thị, thẻ dữ liệu |
| **`StaggerGroup` v2** | Thêm `totalStaggerFrames`/`totalStaggerSec` + `lagRatio` (kiểu Manim, chống tràn timeline), `distribution?: 'linear' \| 'easeOut' \| 'easeIn'`, `order` thêm `'edges-in' \| 'grid-radial' \| 'seeded-random'`, `gridOrigin?: [number, number]`, thêm effect `'masked-rise' \| 'blur-focus'`, và `exitOrder` | Biến mọi lưới thẻ, ma trận tổ hợp, danh sách bước giải thành một bản hòa tấu nhịp điệu 2D tinh tế |

---

### 5.3. Lớp M2 — Thiết kế 9 Primitive Chuyển động Độc đáo & Xuất sắc Mới

Mỗi primitive dưới đây giải quyết một bài toán thực chiến đặc thù của hệ sinh thái STEM/Data/Code mà 5 primitive cũ chưa làm được, tuân thủ tuyệt đối **Mục 3 & Mục 4 của `AGENTS.md`**.

#### 1. `MaskedRise` — Trồi Khởi Biên tập (*Apple / Linear Editorial Mask Reveal*)
- **Vấn đề giải quyết:** Trong video bài giảng cao cấp, tiêu đề hoặc dòng định lý không nên bay từ giữa màn hình qua các phần tử khác gây rối mắt. `MaskedRise` tạo một "khe cắt vô hình" (`overflow: hidden`) ôm sát đối tượng để nội dung trồi mượt từ đường biên lên.
- **Điểm độc đáo:** Kết hợp `translate3d` (`108% → 0%`) + **xoay vi mô `tiltDeg`** (mặc định `1.8deg → 0deg` quanh gốc trái dưới) + đường cong `editorialOut` (`cubicBezier(0.16, 1, 0.3, 1)`). Chi phí **Tier 1 GPU** (chỉ `transform` + `overflow: hidden`).
- **Hỗ trợ Exit & Reduced Motion:** Pha ra tụt gọn xuống dưới đường cắt với tốc độ `0.7×`; ở `reducedMotion`, chuyển sang cross-fade tại chỗ không dịch chuyển.
```ts
export interface MaskedRiseProps extends MotionTimingProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  /** Độ dịch chuyển ban đầu theo % kích thước khung chứa (mặc định 108). */
  distancePct?: number;
  /** Góc xoay tinh tế ban đầu tạo cảm giác biên tập cao cấp (mặc định 0, khuyên dùng 1.5–2.5 cho tiêu đề lớn). */
  tiltDeg?: number;
  /** Đệm an toàn chống cắt dấu tiếng Việt (như Ậ, Ự, ệ) hoặc chân chữ g/p/y (mặc định '0.16em'). */
  overflowPadding?: string | number;
  easing?: EasingPreset;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```
> **Lưu ý đặc thù tiếng Việt:** Chữ tiếng Việt có dấu mũ + dấu thanh cao (như `Ấ`, `Ệ`, `Ữ`) và chân chữ (`g`, `y`, `q`). Thiết kế `overflowPadding` mặc định `'0.16em'` đảm bảo khung `overflow: hidden` **không bao giờ cắt mất dấu tiếng Việt** — một lỗi kinh điển khi dùng mask-up!

---

#### 2. `BlurFocusReveal` — Lấy Nét Quang học (*Optical Depth-of-Field Entrance/Exit*)
- **Vấn đề giải quyết:** Tạo hiệu ứng "đưa ống kính vào đúng tiêu cự" cực kỳ phù hợp khi giới thiệu công thức trọng tâm, thẻ định nghĩa, hoặc chuyển từ nền mờ sang nội dung sắc nét (phong cách Apple WWDC & Stripe).
- **Cơ chế thông minh theo `RenderCapabilitiesContext`:**
  - `quality === 'high' | 'balanced'`: nội suy đồng thời `filter: blur(fromBlurPx → 0px)` + `scale(fromScale → 1)` + `opacity(0 → 1)` bằng đường cong *Effects Spring* (không overshoot) hoặc `editorialOut`.
  - `quality === 'fast'` hoặc `reducedMotion === true`: tự động loại bỏ `filter: blur()` (tránh Tier 3 rasterize nặng), giữ lại `opacity` sắc nét.
```ts
export interface BlurFocusRevealProps extends MotionTimingProps {
  children: React.ReactNode;
  fromBlurPx?: number;    // Mặc định 12px
  fromScale?: number;     // Mặc định 0.96 (hoặc 1.04 cho hiệu ứng hạ tiêu cự từ gần về nét)
  fromY?: number;         // Mặc định 8px
  easing?: EasingPreset;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  quality?: EffectQuality;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```

---

#### 3. `ArcMotion` — Chuyển động Theo Quỹ đạo Cong Đều Cung (*Disney Arcs + Auto-Orient*)
- **Vấn đề giải quyết:** Di chuyển một đối tượng từ điểm A sang điểm B (ví dụ: một electron nhảy mức, một nhãn giá trị bay từ đồ thị sang bảng tổng hợp, một thẻ bài di chuyển trong bài toán xác suất) theo **đường cong tự nhiên thay vì đường thẳng robot**.
- **Toán học lõi:** Dùng hàm `sampleArcLengthQuadraticBezier()` mới trong `geometry.ts` (tra bảng 32 đoạn cung để đảm bảo tốc độ dọc cung đúng chuẩn `easing`/`spring`), tự tính điểm điều khiển $P_1$ từ `curvature` vuông góc với vector $\overrightarrow{AB}$, hoặc nhận trực tiếp mảng `waypoints`.
- **Điểm độc đáo:**
  - `autoOrient?: boolean`: Tự động xoay đối tượng theo góc tiếp tuyến quỹ đạo $\theta(u)$ (hoàn hảo cho tên lửa, mũi tên dữ liệu, hạt chuyển động).
  - `showGhostPath?: boolean`: Tùy chọn vẽ thêm đường quỹ đạo nét đứt mờ dẫn hướng thị giác (sử dụng `theme.colors.border` / `accent`).
```ts
export interface ArcMotionProps extends MotionTimingProps {
  children: React.ReactNode;
  from: {x: number; y: number};
  to: {x: number; y: number};
  /** Độ cong tương đối so với khoảng cách AB (-1..1; dương cong lên trên/trái, âm cong xuống). Mặc định 0.28. */
  curvature?: number;
  /** Hoặc chỉ định điểm điều khiển Bézier tường minh. */
  controlPoint?: {x: number; y: number};
  /** Tự động xoay đối tượng bám theo tiếp tuyến quỹ đạo. */
  autoOrient?: boolean;
  /** Góc xoay bù (độ) khi autoOrient=true. */
  orientOffsetDeg?: number;
  easing?: EasingPreset;
  springPreset?: SpringPresetName;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```

---

#### 4. `FlipCard3D` — Lật & Mở Gập Không gian 3D (*Perspective Fold & Dual-Face Card*)
- **Vấn đề giải quyết:** Trong giáo dục tương tác và thuyết trình câu hỏi – đáp án (*Flashcard STEM*), có 2 nhu cầu rất mạnh:
  1. **Unfold Reveal (1 mặt):** Thẻ nội dung mở gập từ góc $75^\circ \to 0^\circ$ như mở sách hoặc lật bản vẽ kỹ thuật.
  2. **Two-Face Flip (2 mặt — Độc đáo nhất):** Mặt trước hiển thị **Đề bài / Biểu thức chưa rút gọn**, tại `flipAtFrame` thẻ lật mượt $180^\circ$ trong không gian 3D (`perspective: 1200px`, `transformStyle: 'preserve-3d'`, `backfaceVisibility: 'hidden'`) sang mặt sau hiển thị **Lời giải / Đáp án** kèm ánh sáng giả lập (`brightness` tối nhẹ 8% ở góc $90^\circ$ tạo chiều sâu vật lý!).
```ts
export interface FlipCard3DProps extends MotionTimingProps {
  /** Mặt trước (hoặc nội dung duy nhất nếu dùng mode 'unfold'). */
  front: React.ReactNode;
  /** Mặt sau (khi truyền `back`, component hoạt động ở chế độ lật 2 mặt 0° → 180°). */
  back?: React.ReactNode;
  axis?: 'y' | 'x';
  /** Hướng lật: 1 (thuận chiều kim đồng hồ) hoặc -1 (ngược chiều). */
  direction?: 1 | -1;
  /** Góc bắt đầu khi không có `back` (chế độ unfold, mặc định -78°). */
  fromAngleDeg?: number;
  perspectivePx?: number; // Mặc định 1200
  /** Tự động hạ nhẹ độ sáng khi thẻ xoay ngang 90° tạo cảm giác đổ bóng 3D. */
  dynamicShading?: boolean;
  springPreset?: SpringPresetName;
  easing?: EasingPreset;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```
> **Hành vi `reducedMotion`:** Thay vì xoay 3D $180^\circ$, tự động chuyển thành cross-fade mượt từ `front` sang `back` tại đúng mốc `delayFrames`!

---

#### 5. `MorphContainer` — Biến hình Hình học Xác định (*Deterministic Keynote Magic Move / FLIP*)
- **Vấn đề giải quyết:** Một trong những hiệu ứng đắt giá nhất của Apple Keynote (*Magic Move*) và Framer Motion (`layoutId`) là một khối nội dung ở Cảnh 1 (ví dụ hộp nhỏ nằm góc trên phải) phóng to, đổi bo góc, trượt về trung tâm và trở thành khung chính ở Cảnh 2. Vì Remotion render song song từng frame nên không thể dùng DOM measurement FLIP động.
- **Giải pháp đột phá:** `MorphContainer` nhận mảng `states: MorphGeometryState[]` khai báo theo mốc thời gian `atFrame` / `atSec` với tọa độ, kích thước, bo góc, góc xoay và màu nền/viền (nội suy màu qua `lerpRgbColor()` đã có sẵn trong `@lib/core`!). Nội suy mảnh ghép liên tục (*piecewise smooth interpolation*) bằng `spring` hoặc `editorialOut`.
```ts
export interface MorphGeometryState {
  atFrame?: number;
  atSec?: number;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
  rotationDeg?: number;
  scale?: number;
  opacity?: number;
  backgroundColor?: string;
  borderColor?: string;
  easing?: EasingPreset;
}

export interface MorphContainerProps {
  states: MorphGeometryState[];
  /** Thời lượng chuyển tiếp giữa 2 state liên tiếp nếu không dùng hết khoảng cách giữa 2 mốc. */
  transitionFrames?: number;
  transitionSec?: number;
  /** Render prop tùy chọn nhận trạng thái hình học hiện tại để nội dung bên trong tự thích nghi. */
  children: React.ReactNode | ((current: Required<Pick<MorphGeometryState, 'x' | 'y' | 'width' | 'height' | 'opacity'>> & {stateIndex: number; segmentProgress: number}) => React.ReactNode);
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```

---

#### 6. `EmphasisImpulse` — Xung lực Nhấn Tại chỗ (*Manim-Inspired Micro-Choreography*)
- **Vấn đề giải quyết:** Sau khi một công thức, nút mạch điện, hay ô bảng đã xuất hiện trên sân khấu, giảng viên cần "gọi tên" nó ở giây thứ 4 (ví dụ: nhún nhẹ khi nhắc đến định lý, lắc ngang khi chỉ ra lỗi sai thường gặp, nhịp thở lơ lửng cho vật thể nổi).
- **Cơ chế đóng 100% Seek-Safe:** Sử dụng `RATE_FUNCTIONS` (`thereAndBack`, `wiggle`) và bảo toàn thể tích cho `jello-squash`. Hỗ trợ kích hoạt 1 lần tại `atFrame`/`atSec` hoặc lặp chu kỳ `repeatEveryFrames`/`repeatEverySec`.
```ts
export type EmphasisType =
  | 'pop'           // Phóng to nhẹ 1 → 1.1 → 1 bằng thereAndBack
  | 'shake-x'       // Lắc ngang tắt dần (báo lỗi/mâu thuẫn toán học)
  | 'nod-y'         // Gật dọc nhẹ (xác nhận đúng)
  | 'wiggle'        // Lắc xoay ±5° kiểu Manim Wiggle()
  | 'jello-squash'  // Nén/giãn bảo toàn diện tích sx * sy = 1
  | 'heartbeat'     // Hai nhịp đập đôi liên tiếp (nhấn mạnh trọng tâm)
  | 'float-ambient';// Lơ lửng hình sin tuần hoàn nhẹ nhàng

export interface EmphasisImpulseProps {
  children: React.ReactNode;
  type?: EmphasisType;
  atFrame?: number;
  atSec?: number;
  durationFrames?: number;
  durationSec?: number;
  /** Biên độ chuẩn hóa [0..2], mặc định 1 (tinh tế, vừa mắt). */
  intensity?: number;
  /** Nếu > 0, lặp lại xung lực theo chu kỳ. */
  repeatEveryFrames?: number;
  repeatEverySec?: number;
  origin?: string;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```
> **Hành vi `reducedMotion`:** Mọi dạng lắc/nhảy (`shake-x`, `wiggle`, `jello-squash`, `float-ambient`) tự động chuyển sang viền sáng hoặc nhấn độ sáng nhẹ không gây chóng mặt tiền đình.

---

#### 7. `KineticText` — Văn bản Chuyển động Nhịp điệu (*Vietnamese Grapheme-Safe*)
- **Vấn đề giải quyết:** Tạo tiêu đề bài giảng, câu trích dẫn định lý hoặc câu dẫn luận xuất hiện từng từ / từng cụm ký tự / từng dòng với nhịp điệu chuyên nghiệp.
- **Đột phá Kỹ thuật cho Tiếng Việt:**
  - Nếu tách chuỗi theo `text.split('')` thông thường, các chuỗi Unicode tổ hợp (NFD) hoặc emoji/ký hiệu toán sẽ bị **xé đôi dấu thanh ra khỏi nguyên âm**!
  - `KineticText` chuẩn hóa `text.normalize('NFC')` kết hợp `Intl.Segmenter` (granularity `'grapheme'` / `'word'`, kèm fallback an toàn) để bảo vệ tuyệt đối 100% dấu tiếng Việt.
  - Bảo toàn **WCAG Accessibility**: phần tử bao ngoài gắn `aria-label={text}`, các token con gắn `aria-hidden="true"` để trình đọc màn hình không bị ngắt từng chữ cái.
- **5 Preset Chuyển động:** `'mask-up'` (trồi từ khe cắt kèm `overflowPadding` chống cắt dấu tiếng Việt), `'blur-fade'`, `'spring-pop'`, `'wave-rise'`, `'typewriter'` (kèm con trỏ nhấp nháy xác định theo `frame`).
```ts
export type KineticTextPreset = 'mask-up' | 'blur-fade' | 'spring-pop' | 'wave-rise' | 'typewriter';

export interface KineticTextProps extends MotionTimingProps {
  text: string;
  splitBy?: 'word' | 'grapheme' | 'line';
  preset?: KineticTextPreset;
  staggerFrames?: number;
  staggerSec?: number;
  /** Tổng thời lượng phân bổ (kiểu lagRatio) — nếu đặt, tự tính stagger để không tràn timeline. */
  totalRevealFrames?: number;
  totalRevealSec?: number;
  order?: 'forward' | 'reverse' | 'center-out';
  showCursor?: boolean; // Dành cho preset 'typewriter'
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```

---

#### 8. `AnimatedNumber` — Đếm Số Khoa học & Odometer Cơ khí (*Tabular-Nums Precision*)
- **Vấn đề giải quyết:** Hiển thị giá trị tích phân hội tụ ($\frac{8}{3} \approx 2.667$), vận tốc tức thời, nồng độ pH, phần trăm tăng trưởng KPI mà **tuyệt đối không bị rung lắc ngang** khi chữ số đổi giữa `1` và `8`.
- **2 Chế độ Hiện đại:**
  - `mode="interpolate"`: Nội suy số thực từ `from` đến `to` qua `easeOutExpo` / `editorialOut`, bắt buộc áp dụng `fontVariantNumeric: 'tabular-nums'`, hỗ trợ `decimals`, `prefix`, `suffix`, `locale` (`'vi-VN'` / `'en-US'`), hoặc `renderLatex={(val) => ...}` để render trực tiếp bằng `<Latex />`!
  - `mode="odometer"`: Tách từng chữ số của kết quả cuối thành một "trống quay dọc" (`0..9` trong khung `overflow: hidden`) trượt độc lập có độ trễ vi mô giữa hàng đơn vị $\to$ hàng chục $\to$ hàng trăm (giống bảng điểm sân bay / Apple Watch / Stripe Dashboard).
```ts
export interface AnimatedNumberProps extends MotionTimingProps {
  from?: number;
  to: number;
  mode?: 'interpolate' | 'odometer';
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  formatValue?: (value: number) => string;
  /** Khi truyền, kết quả sẽ được render bằng <Latex /> chuẩn khoa học. */
  formatLatex?: (value: number) => string;
  easing?: EasingPreset;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}
```

---

#### 9. `SvgMotionGroup` & `StrokeDraw` — Chuyển động SVG Thuần (*Đột phá cho 4 Thư viện STEM!*)
Đây là thiết kế có **tác động nhân bản lớn nhất** tới `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`:

- **Vấn đề gốc rễ hiện nay:** Toàn bộ 5 primitive cũ (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`) đều trả về `<div>`, nên **không thể đặt bên trong `<svg>`**! Do đó các component đồ thị, mạch điện, phân tử và biểu đồ phải tự viết lại hàng trăm dòng `interpolate` / `spring` / `strokeDashoffset` thủ công lặp đi lặp lại.
- **Giải pháp A — `<SvgMotionGroup>`:**
  - Render thẻ `<g>` thuần SVG, hỗ trợ cùng lúc `fromX/fromY`, `fromScale`, `fromRotateDeg`, `fromOpacity`, `springPreset`, `outFrames`, và điểm neo **`origin: [ox, oy]` tính bằng ma trận dịch chuyển chuẩn SVG**:
    $$\text{transform} = \text{translate}(x + o_x,\; y + o_y)\;\text{rotate}(\theta)\;\text{scale}(s_x, s_y)\;\text{translate}(-o_x,\; -o_y)$$
  - Nhờ viết tường minh bằng phép nhân ma trận `translate → rotate → scale → translate(-origin)`, `<SvgMotionGroup>` **loại bỏ 100% lỗi sai lệch `transform-origin` trong `<svg>` giữa Chrome, Safari, Firefox và các trình export vector SVG**!
- **Giải pháp B — `<StrokeDraw>` (Cảm hứng Manim `Write` & `DrawBorderThenFill`):**
  - Bọc hoặc clone trực tiếp các hình học SVG (`<path>`, `<line>`, `<circle>`, `<rect>`, `<polygon>`, `<polyline>`) bằng thuộc tính chuẩn SVG2 **`pathLength={1}`** (không cần DOM `getTotalLength()`, hoạt động 100% trên SSR/Vitest/Node!).
  - Hỗ trợ 3 hướng vẽ: `'forward'` ($0 \to 1$), `'reverse'` ($1 \to 0$), `'center-out'` (mở từ tâm nét ra hai đầu!).
  - Hỗ trợ **`drawThenFill`** (vẽ viền trong 70% đầu, sau đó hiện màu tô `fillOpacity` trong 30% cuối) và tự động **ẩn nét khi `progress <= 0.002`** để tránh đọng chấm tròn `strokeLinecap="round"` tại frame 0 (tuân thủ chặt Mục 4.3 `AGENTS.md`).

```ts
export interface SvgMotionGroupProps extends MotionTimingProps {
  children: React.ReactNode;
  /** Điểm neo biến đổi trong hệ tọa độ SVG (tránh lỗi CSS transform-origin trên SVG). */
  origin?: [number, number];
  fromX?: number;
  fromY?: number;
  fromScale?: number;
  fromRotateDeg?: number;
  fromOpacity?: number;
  easing?: EasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

export interface StrokeDrawProps extends MotionTimingProps {
  /** Phần tử SVG (<path>, <circle>, <polygon>, ...) hoặc render-prop nhận stroke props đã tính sẵn. */
  children:
    | React.ReactElement<React.SVGProps<SVGElement>>
    | ((strokeProps: {
        pathLength: number;
        strokeDasharray: string;
        strokeDashoffset: number;
        strokeOpacity: number;
        fillOpacity?: number;
      }) => React.ReactNode);
  direction?: 'forward' | 'reverse' | 'center-out';
  /** Vẽ nét viền trước, sau đó hiện dần fill trong phần tỷ lệ cuối (ví dụ 0.3). */
  fillFadeRatio?: number;
  targetFillOpacity?: number;
  easing?: EasingPreset;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  staticBehavior?: StaticBehavior;
}
```

---

### 5.4. Lớp M3 — `MotionChoreography`: Điều phối Chuỗi Không Cần `<Sequence>`

Kết hợp trực tiếp **Sub-Timeline trên `StaticFrameProvider` vừa hoàn thiện ở Giai đoạn F3** (`offsetFrames`, `playbackRate`, `loopFrames`), ta có thể xây dựng một bộ điều phối khai báo siêu gọn:

```tsx
<MotionChoreography defaultOverlapRatio={0.3}>
  <MotionBeat durationSec={0.6}>
    <MaskedRise><TitleCard title="Định lý Cơ bản của Giải tích" /></MaskedRise>
  </MotionBeat>
  <MotionBeat durationSec={0.8} overlapRatio={0.25}>
    <BlurFocusReveal><Latex latex="\int_a^b f'(x)\,dx = f(b) - f(a)" displayMode /></BlurFocusReveal>
  </MotionBeat>
  <MotionBeat durationSec={0.9}>
    <StaggerGroup totalStaggerSec={0.6} order="center-out">
      {/* ... */}
    </StaggerGroup>
  </MotionBeat>
</MotionChoreography>
```

**Tại sao thiết kế này đột phá?**
1. **Không phải cộng tay `delayFrames`:** Khi tác giả đổi bước 1 từ `0.6s` lên `1.0s`, toàn bộ bước 2, 3, 4 tự động dịch chuyển khớp nhịp!
2. **Chạy cả trong Remotion lẫn Static React / MDX:** Vì `MotionChoreography` nội bộ chỉ bọc mỗi `<MotionBeat>` bằng `<StaticFrameProvider offsetFrames={computedStartFrame}>` (không phụ thuộc `<Sequence>` của Remotion), toàn bộ bài giảng có thể chạy ở chế độ preview tương tác, scrub bằng slider trên web tĩnh, hoặc render MP4 60fps trên Remotion mà **không đổi 1 dòng code**!

---

## 6. Cẩm nang Biên đạo STEM theo Domain & Chiến lược Tiếp cận (`Reduced Motion`)

### 6.1. Bảng Tra cứu Thực chiến Chọn Chuyển động theo Miền Tri thức

| Thư viện Domain | Tính cách Chuyển động (`SpringPreset` / `Easing`) | Primitive Khuyên dùng | Thời lượng Chuẩn (`Sec`) | Anti-Pattern Cần Tránh |
| :--- | :--- | :--- | :---: | :--- |
| **`@lib/general`** *(Tiêu đề, SplitFrame, Callout)* | `editorial` / `editorialOut` | `MaskedRise`, `BlurFocusReveal`, `FlipCard3D` (flashcard) | `0.45s – 0.70s` | Tránh `bouncy` quá đà cho tiêu đề bài giảng nghiêm túc |
| **`@lib/math`** *(Đồ thị, Hình học, Bảng xét dấu)* | `gentle` / `emphasizedDecelerate` | `StrokeDraw` (vẽ đường cong/đa giác), `SvgMotionGroup`, `EmphasisImpulse` (`pop` cực trị), `AnimatedNumber` (tích phân hội tụ) | `0.50s – 1.00s` | Tránh `blur` nặng trên lưới tọa độ mảnh (gây nhòe số trục) |
| **`@lib/physics`** *(Cơ học, Dao động, Mạch điện)* | `spatial` / `snappy` | `ArcMotion` (`autoOrient` cho hạt/vector), `SvgMotionGroup`, `EmphasisImpulse` (`shake-x` khi va chạm) | `0.35s – 0.80s` | Không trộn spring UI với phương trình vi phân vật lý thực (ODE/RK4 phải giữ đúng quỹ đạo vật lý) |
| **`@lib/chemistry`** *(Phân tử, Phản ứng, Thí nghiệm)* | `spatial` / `editorialOut` | `StrokeDraw` (liên kết hóa học), `ArcMotion` (electron dịch chuyển), `FlipCard3D` (trước/sau phản ứng) | `0.40s – 0.75s` | Tránh `squashStretch` trên vòng thơm benzene làm méo góc liên kết $120^\circ$ |
| **`@lib/charts`** *(Biểu đồ, KPI, Ma trận)* | `snappy` / `easeOutExpo` | `StaggerGroup` (`grid-radial` cho Heatmap, `lagRatio` cho BarChart), `AnimatedNumber` (`odometer` cho KPI), `MorphContainer` | `0.35s – 0.65s` | Cấm dùng `easeOutBack` vượt đỉnh cho cột dữ liệu (overshoot làm người xem đọc nhầm số liệu lớn hơn thực tế!) |
| **`@lib/code`** *(Code Walkthrough, Diff, API)* | `snappy` / `effects` | `MaskedRise`, `ClipWipe` (`ltr` + `editorialOut`), `KineticText` (`typewriter`), `EmphasisImpulse` (`nod-y`/`shake-x` kết quả test) | `0.25s – 0.45s` | Không dùng chuyển động chậm `> 0.7s` làm ngắt mạch theo dõi luồng thực thi |

### 6.2. Chiến lược `reducedMotion` Ngữ nghĩa (*Semantic Accessibility Mapping*)

Theo chuẩn **WCAG 2.2 (SC 2.3.3 Animation from Interactions)** và **Apple Reduce Motion**, khi `useRenderCapabilities().reducedMotion === true`, không nên chỉ "cắt cái rụp" mọi thứ về `progress = 1` ở frame 0 làm mất hoàn toàn trật tự thời gian của bài giảng:

| Nhóm Chuyển động | Hành vi Thường (`reducedMotion = false`) | Hành vi Thay thế Ngữ nghĩa (`reducedMotion = true`) |
| :--- | :--- | :--- |
| **Chuyển động Dịch chuyển / Phóng to / Lật 3D** (`SpringSlide`, `ScalePop`, `ArcMotion`, `FlipCard3D`, `MaskedRise`) | Di chuyển không gian, xoay 3D, nảy lò xo | Giữ nguyên vị trí đích, thay bằng **Opacity Cross-Fade ngắn (`≤ 0.2s`, tuyến tính/critically damped)** đúng tại mốc `delayFrames` để giữ trọn nhịp giảng mà không gây chóng mặt tiền đình |
| **Xung lực Rung lắc / Bật nảy** (`EmphasisImpulse`: `shake-x`, `wiggle`, `jello-squash`, `float-ambient`) | Dịch chuyển / xoay / co giãn lặp | Dừng dịch chuyển, chỉ tăng nhẹ độ sáng hoặc viền nhấn tĩnh tại chỗ trong thời gian xung lực |
| **Chuyển động An toàn Tiền đình** (`Fade`, `AnimatedNumber` kiểu `interpolate`, `StrokeDraw` chậm) | Biến đổi tại chỗ không dịch chuyển diện rộng | Giữ nguyên (hoặc rút gọn thời lượng), riêng `odometer` cuộn dọc tự hạ về `interpolate` tĩnh tại chỗ |

---

## 7. Lộ trình Triển khai Đề xuất (`M1 → M2 → M3`) & Tiêu chí Nghiệm thu

Lộ trình chia thành **3 giai đoạn cuốn chiếu**, mỗi giai đoạn đều đồng bộ đầy đủ: **mã nguồn `@lib/core` $\to$ tài liệu đặc tả (`01-core-contract.md`, `02-lib-primitives.md`) $\to$ Showcase Web App (`src/showcase/registry.tsx` + `subgroups.ts`) $\to$ Contract Tests (`contracts.test.tsx`)**.

---

### Giai đoạn M1 — Motion Grammar, Perceptual Springs, Rate Functions & Nâng cấp 5 Primitive Cốt lõi
**Mục tiêu:** Nâng cấp tầng động cơ toán học M0 và hoàn thiện đồng bộ bộ 5 primitive hiện có (100% tương thích ngược).

1. **Mở rộng `tokens.ts` & `ThemeContext.tsx` (`VideoTheme.motion`):**
   - Thêm `exitSpeedMultiplier` và bộ `springs` cảm nhận (`spatial`, `effects`, `snappy`, `gentle`, `bouncy`, `editorial`) khác biệt tinh tế cho cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`).
   - Hỗ trợ deep-merge `theme.motion.springs` trong `VideoThemeProvider`.
2. **Xây dựng `src/libs/core/timeline/motionMath.ts` (0 React, 0 DOM):**
   - `resolvePerceptualSpring({ durationSec, bounce, mass })` $\to$ `{ damping, stiffness, mass, zeta, omega0 }`.
   - `evaluateAnalyticalSpring(timeSec, config)` trả về đồng thời `{ value, velocity }` giải tích đóng $O(1)$.
   - `cubicBezier(x1, y1, x2, y2)` xác định (Newton-Raphson + bisection fallback).
   - Bổ sung `editorialOut`, `emphasizedDecelerate`, `emphasizedAccelerate`, `easeOutBack`, `anticipate` vào `EASING_PRESETS` và export `RATE_FUNCTIONS` (`thereAndBack`, `thereAndBackWithPause`, `wiggle`, `runningStart`, `doubleSmooth`, `lingering`).
   - Thêm `sampleArcLengthQuadraticBezier()` vào `geometry.ts`.
3. **Nâng cấp `useMotionProgress.ts`:**
   - Thêm `springPreset`, `bounce`, `outFrames`/`outSec`, `totalFrames`/`totalSec`, `exitEasing`, hàm easing tùy chỉnh `(t) => number`, và trả về thêm `inProgress`, `outProgress`, `velocity`, `phase`.
4. **Nâng cấp tương thích ngược 5 Primitive hiện có:**
   - `Fade` v2 (`easing`, `fromOpacity`, `toOpacity`, `blurPx`),
   - `SpringSlide` v2 (chuyển qua `useMotionProgress`, thêm `springPreset`, `bounce`, `fromOpacity`, `arcHeight`, Exit),
   - `ClipWipe` v2 (`easing='editorialOut'`, thêm `'center-x' | 'center-y' | 'circle' | 'diagonal'`, `featherPx`, Exit),
   - `ScalePop` v2 (`springPreset`, `bounce`, `squashStretch` bảo toàn diện tích, Exit),
   - `StaggerGroup` v2 (`totalStaggerFrames`/`lagRatio`, `distribution`, `order: 'edges-in' | 'grid-radial' | 'seeded-random'`, `gridOrigin`, `exitOrder`).

**Tiêu chí Nghiệm thu M1:**
- `resolvePerceptualSpring({ durationSec: 0.5, bounce: 0 })` đạt chính xác $\zeta = 1.0$ (zero overshoot, $p(t) \le 1.0001$ trên mọi $t \ge 0$).
- `evaluateAnalyticalSpring` cho cùng tiến độ vật lý tại `t = 0.25s` ở cả `30fps` và `60fps`.
- `StaggerGroup` với `totalStaggerSec={0.6}` cho 12 phần tử luôn kết thúc đúng khung thời gian mục tiêu và tạo sóng 2D đồng tâm khi `order="grid-radial"`.
- Toàn bộ 79+ test hiện có vượt qua 100% không breaking change.

---

### Giai đoạn M2 — 7 Primitive Biểu đạt, Không gian 3D & SVG-Native (`MaskedRise`, `BlurFocusReveal`, `ArcMotion`, `FlipCard3D`, `EmphasisImpulse`, `SvgMotionGroup`, `StrokeDraw`)
**Mục tiêu:** Mở rộng mạnh mẽ sức biểu đạt cho cả DOM lẫn bên trong `<svg>` của 4 thư viện STEM.

1. **DOM Expressive & Spatial Primitives:**
   - `MaskedRise.tsx` (kèm `overflowPadding` chống cắt dấu tiếng Việt + `tiltDeg` + Exit).
   - `BlurFocusReveal.tsx` (tự động hạ cấp blur theo `RenderCapabilitiesContext.quality`).
   - `ArcMotion.tsx` (parabol/Bézier đều cung + `autoOrient` tiếp tuyến).
   - `FlipCard3D.tsx` (chế độ 1 mặt `unfold` và 2 mặt `front`/`back` lật $180^\circ$ kèm `dynamicShading`).
   - `EmphasisImpulse.tsx` (7 kiểu xung lực tại chỗ bằng `RATE_FUNCTIONS` đóng + hỗ trợ lặp chu kỳ).
2. **SVG-Native Motion Primitives:**
   - `SvgMotionGroup.tsx` (`<g>` dùng ma trận dịch gốc tọa độ `origin: [ox, oy]` tránh lỗi `transform-origin` đa trình duyệt).
   - `StrokeDraw.tsx` (`pathLength={1}` SSR-safe, 3 hướng `forward`/`reverse`/`center-out`, `fillFadeRatio` kiểu Manim `DrawBorderThenFill`, ẩn nét khi `progress <= 0.002`).
3. **Cập nhật Showcase & Contract Tests:**
   - Đăng ký đầy đủ 7 component vào nhóm `core-motion` trong `src/showcase/registry.tsx` & `subgroups.ts` với demo trực quan (bao gồm demo `StrokeDraw` vẽ hình học + `FlipCard3D` Đề bài/Lời giải + `ArcMotion` quỹ đạo có `autoOrient`).

**Tiêu chí Nghiệm thu M2:**
- `SvgMotionGroup` và `StrokeDraw` render thuần `<svg>` hợp lệ trong `renderToStaticMarkup` (Node SSR) không có thẻ `<div>` con và không gọi DOM API.
- `FlipCard3D` và `EmphasisImpulse` chuyển đổi sạch sang semantic fallback khi `reducedMotion={true}`.
- `StrokeDraw` tại `frame = 0` ẩn hoàn toàn nét (`strokeOpacity = 0`) tránh đọng chấm `strokeLinecap="round"`.

---

### Giai đoạn M3 — Typography Motion, Layout Morphing & Declarative Choreography (`KineticText`, `AnimatedNumber`, `MorphContainer`, `MotionChoreography`)
**Mục tiêu:** Hoàn thiện bộ công cụ biên đạo cấp chuyên gia cho bài giảng tiếng Việt, báo cáo dữ liệu và thuyết trình đa cảnh.

1. **`KineticText.tsx`:** Chuẩn hóa `NFC` + `Intl.Segmenter` bảo vệ tuyệt đối dấu tiếng Việt, 5 preset (`mask-up`, `blur-fade`, `spring-pop`, `wave-rise`, `typewriter`), `aria-label` chuẩn WCAG.
2. **`AnimatedNumber.tsx`:** Bắt buộc `tabular-nums`, chế độ `interpolate` (hỗ trợ cả `<Latex />` via `formatLatex`) và `odometer` cuộn cột chữ số cơ học.
3. **`MorphContainer.tsx`:** FLIP hình học xác định đa trạng thái (`states: MorphGeometryState[]`), nội suy màu nền/viền qua `lerpRgbColor()`.
4. **`MotionChoreography.tsx` (`MotionChoreography` + `MotionBeat`):** Điều phối chuỗi thời gian có chồng lấn (`overlapRatio` / `gapSec`) dựa trên `StaticFrameProvider` sub-timeline, hoạt động đồng nhất trên cả Remotion lẫn Web tĩnh không cần `<Sequence>`.
5. **Tích hợp & Kiểm chứng Toàn diện:**
   - Cập nhật Showcase Web App (thêm mục trình diễn tương tác cho cả 4 primitive M3), cập nhật `02-lib-primitives.md`, và bổ sung ít nhất 1 cảnh sử dụng tổ hợp motion mới để kiểm chứng hiệu năng thực tế ở `16:9` và `9:16`.

**Tiêu chí Nghiệm thu M3:**
- `KineticText` tách đúng từng cụm ký tự tiếng Việt có dấu phức tạp (ví dụ `"Đạo hàm & Tích phân xác định"` — `Đ`, `ạ`, `ế`, `ệ`, `ư`, `ờ` không bị tách rời dấu thanh trên cả NFC lẫn NFD input).
- `AnimatedNumber` không bao giờ hiển thị `NaN`, bảo toàn `tabular-nums`, và dừng chính xác tại `to` khi `isStatic && !hasExplicitFrame`.
- `MotionChoreography` chạy đồng bộ trên cả Remotion `<Thumbnail>` (`isStatic: false`) lẫn `<StaticFrameProvider frame={...}>` (`isStatic: true`) với tổng độ sai lệch khung hình bằng `0`.
