# Nghiên cứu Chuyên sâu Toàn cầu: Hiệu ứng Nhấn, Nhãn & Chiều sâu (`Attention, Callout Labels & Depth Effects`) cho `@lib/core`

**Phân loại:** World-Class Optics, Attention & Spatial Depth Specification (`Core Primitives — Level 1b & Level 2`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Phân hệ `core-effects` của `@lib/core` (`SpotlightMask`, `HighlighterSweep`, `PulseWave`, `TiltCard3D`, `MotionBlurTrail`, `VideoTheme.effects`, `STAGE_Z_LAYERS`) và hệ sinh thái mở rộng cho **Nhãn chú thích khoa học (`LeaderCallout`, `EquationSweep`)**, **Quang học bề mặt & Chiều sâu (`GlassSurface`, `ShimmerSheen`, `DepthParallaxStack`, `AtmosphericVignette`)**, và **Quay phim & Thời gian (`CameraRig`, `PrismSplitReveal`)** phục vụ 6 thư viện domain (`general`, `math`, `physics`, `chemistry`, `charts`, `code`), `src/examples/` và Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/core-primitives/foundation-and-context-world-research.md`, `docs/design/core-primitives/basic-motion-world-research.md`, `docs/design/core-primitives-and-effects.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/02-lib-primitives.md`.

---

## Mục lục

1. [Tổng quan, Song nghĩa "Nhấn & Nhãn" và Khoa học Thị giác](#1-tổng-quan-song-nghĩa-nhấn--nhãn-và-khoa-học-thị-giác)
2. [Bức tranh Thế giới: 6 Trường phái Nhấn, Nhãn & Chiều sâu Kinh điển](#2-bức-tranh-thế-giới-6-trường-phái-nhấn-nhãn--chiều-sâu-kinh-điển)
3. [Nền tảng Toán học & Quang học Xác định (`Closed-Form Optics & Depth Math`)](#3-nền-tảng-toán-học--quang-học-xác-định-closed-form-optics--depth-math)
4. [Kiểm toán Chuyên sâu Hiện trạng `@lib/core/effects` & `VideoTheme.effects`](#4-kiểm-toán-chuyên-sâu-hiện-trạng-libcoreeffects--videothemeeffects)
5. [Kiến trúc Mục tiêu & Thiết kế Đột phá (`@lib/core/effects v2`)](#5-kiến-trúc-mục-tiêu--thiết-kế-đột-phá-libcoreeffects-v2)
6. [Quản trị GPU (Tier 1/2/3), Chủ đề Sáng/Giấy & An toàn Tiếp cận (`reducedMotion`)](#6-quản-trị-gpu-tier-123-chủ-đề-sánggiấy--an-toàn-tiếp-cận-reducedmotion)
7. [Cẩm nang Ứng dụng theo Domain STEM & Lộ trình Triển khai (`E1 → E2 → E3`)](#7-cẩm-nang-ứng-dụng-theo-domain-stem--lộ-trình-triển-khai-e1--e2--e3)

---

## 1. Tổng quan, Song nghĩa "Nhấn & Nhãn" và Khoa học Thị giác

Sau khi **Level 0 (Nền tảng & Ngữ cảnh F1–F3)** và **Level 1a (Chuyển động Cơ bản M1–M3)** đã chuẩn hóa hoàn chỉnh trục thời gian, lò xo cảm nhận, typography tiếng Việt có dấu và `MotionChoreography`, bước đột phá quyết định **chiều sâu điện ảnh, khả năng dẫn mắt sư phạm và chất lượng hoàn thiện cấp phòng thu (*studio-grade finish*)** nằm ở tầng **Level 1b & Level 2: Hiệu ứng Nhấn, Nhãn chú thích & Chiều sâu**.

Trong kiến trúc biểu đạt của thư viện STEM & Thuyết trình kỹ thuật, bài toán này bao trùm **hai trụ cột bổ trợ chặt chẽ cho nhau**:

- **Trụ cột I — Hiệu ứng Nhấn & Nhãn (*Attention & Editorial Callout Labels*):** Không chỉ làm nổi bật vùng đang giảng (*spotlight*, bút dạ quang, gạch bỏ đại số, sóng radar), mà còn **gắn nhãn giải thích trực tiếp lên đối tượng** bằng đường dẫn thanh lịch (*leader callouts*), tia quét công thức KaTeX và lớp làm tối ngữ cảnh.
- **Trụ cột II — Hiệu ứng Chiều sâu, Ánh sáng & Quay phim (*Depth, Optical Lighting & Camera Rig*):** Thoát khỏi cảm giác "slide PowerPoint phẳng 2D" bằng phân tầng độ cao vật lý (bóng đổ hai lớp + viền sáng góc $45^\circ$), kính quang học (*Liquid Glass*), lướt sáng (*Keynote Sheen*), thị sai đa lớp $Z$-depth (*Parallax*), và dàn máy quay ảo xác định (*CameraRig*: pan/zoom/tilt/damped shake).

### 1.1. Bốn Định luật Khoa học Nhận thức & Quang học Thị giác

1. **Xử lý Tiền chú ý (*Pre-attentive Processing — Anne Treisman*):** Trước khi não bộ đọc một chữ nào, vỏ não thị giác V1/V4 đã lọc tự động 4 tín hiệu trong `< 200ms`: **tương phản sáng-tối** (`SpotlightMask` / `AtmosphericVignette`), **màu nhấn bão hòa trên nền trung tính** (`HighlighterSweep`), **chuyển động đồng tâm/chớp nhịp** (`PulseWave`), và **độ sắc nét viền theo chiều sâu** (*Depth-of-Field*). Khi cả slide đều sặc sỡ như nhau, người học mất định hướng ngay lập tức (*visual overload*).
2. **Nguyên lý Cận kề Không gian & Giảm Chia cắt Chú ý (*Spatial Contiguity — Richard Mayer*):** Khi chú thích nằm tách rời trong một hộp "Chú giải (Legend)" ở góc màn hình, mắt người học phải quét qua lại liên tục giữa sơ đồ (`BohrAtom`, `RayOpticsBench`, `LineChart`) và hộp chữ — tiêu tốn bộ nhớ làm việc vô ích. **Nhãn dẫn tuyến trực tiếp (`LeaderCallout`)** đặt lời giải thích ngay sát cấu trúc được chỉ, nối bằng dây dẫn mảnh gãy khúc sạch sẽ, giúp tốc độ lĩnh hội tăng $30\%\text{–}45\%$.
3. **5 Tín hiệu Chiều sâu Đơn nhãn (*Monocular Depth Cues*):** Dù màn hình video là mặt phẳng 2D, mắt người cảm nhận không gian 3D ngay lập tức khi có đủ 5 tín hiệu đồng bộ:
   - *Che khuất & Đổ bóng tiếp xúc (Occlusion + Contact/Ambient Shadow):* Thẻ nổi cao hơn có bóng mềm rộng hơn và bóng viền tiếp xúc sắc hơn.
   - *Ánh sáng Viền & Phản xạ Bề mặt (Directional Rim Light & Fresnel Sheen):* Cạnh trên-trái hứng sáng mạnh hơn cạnh dưới-phải tạo độ dày kính/kim loại vật lý.
   - *Thị sai Tỉ lệ Theo Độ sâu $Z$ (Depth Parallax):* Khi camera lia, lớp tiền cảnh di chuyển nhanh hơn lớp trung cảnh và nền lưới di chuyển chậm hơn.
   - *Suy giảm Khí quyển (Atmospheric Attenuation):* Vật thể ở xa giảm nhẹ độ tương phản/độ nét (*subtle haze/blur*) để đẩy chủ thể chính bật ra phía trước.
4. **Định luật Bất biến Tua khung hình (`Seek-Invariance`):** Mọi ánh sáng, vệt chuyển động màn trập, thị sai và máy quay đều phải là hàm thuần toán học đóng của `(frame, fps, seed, theme)` — tuyệt đối không phụ thuộc chuột (*mouse hover*), DOM layout measurement lúc chạy, hay tích lũy trạng thái qua `useRef`.

---

## 2. Bức tranh Thế giới: 6 Trường phái Nhấn, Nhãn & Chiều sâu Kinh điển

Để `@lib/core/effects` đạt đẳng cấp thiết kế ngang tầm các sản phẩm hàng đầu thế giới mà vẫn thuần túy **deterministic & SVG/CSS-safe**, cần tổng hợp tinh hoa từ **6 trường phái kinh điển**:

### 2.1. Apple Liquid Glass & Keynote Optical Depth (*WWDC 2024–2025*)
Apple định nghĩa chuẩn mực vật liệu kính và chiều sâu hiện đại dựa trên quang học thật thay vì `opacity` mờ đục:
- **Directional Specular Rim ($45^\circ$ Bevel):** Bề mặt kính không bao giờ chỉ có `border: 1px solid rgba(...)` đồng đều 4 cạnh. Ánh sáng đi từ góc trên-trái tạo ra **cạnh trên/trái sáng rõ (`0.28–0.45` trắng)**, cạnh dưới/phải tối hơn hoặc bắt ánh phản xạ môi trường nhẹ, thể hiện qua `box-shadow` nội (`inset 0 1px 0 rgba(...)`) hoặc gradient viền mask.
- **Layered Shadow Plume (Bóng kép Vật lý):** Tách riêng **Contact Shadow** (gần, đậm, blur nhỏ $2\text{–}6\text{px}$ để neo thẻ) và **Ambient Shadow** (xa, dịu, blur lớn $24\text{–}48\text{px}$ mang sắc độ hơi ngả màu nền/accent).
- **Keynote Metallic Sheen Sweep:** Một dải phản xạ chéo lướt ngang trong $0.6\text{–}0.9\text{s}$ tạo cảm giác bề mặt có độ bóng thủy tinh/kim loại cao cấp mà không che khuất chữ bên dưới.

### 2.2. Linear, Stripe & Vercel — Dark-Space Precision Optics
Đồ họa sản phẩm kỹ thuật hàng đầu chứng minh rằng "chiều sâu trên nền tối" không phải là neon lòe loẹt (`box-shadow: 0 0 30px cyan` kiểu thập niên 2010), mà là **kiểm soát dải tương phản hẹp (*low-contrast tonal layering*)**:
- **Hairline Spotlight Border:** Đường viền $1\text{px}$ có radial-gradient hội tụ tại điểm nhấn, phần còn lại gần như hòa tan vào nền.
- **Asymmetric Surface Step:** Nền (`#0f172a`) $\to$ Thẻ cấp 1 (`#1e293b`) $\to$ Thẻ nổi kính + viền sáng siêu mảnh (`1px solid rgba(248,250,252,0.16)`).
- **Zero-Muddy Vignette:** Viền tối góc khung hình (*radial vignette*) rất nhẹ ($12\%\text{–}22\%$) đủ để giữ mắt người xem ở tâm khung hình $16:9$ mà không làm xỉn vùng an toàn.

### 2.3. Google Material 3 Tonal Elevation & Contrast Scrims
Material 3 giải quyết một lỗ hổng lớn mà hầu hết thư viện hiệu ứng mắc phải — **sự bất đối xứng giữa Dark Mode và Light/Paper Mode**:
- Ở **Light Mode / Academic Paper**, chiều sâu tạo bởi **bóng đổ tự nhiên** dưới đáy đối tượng + độ sáng bề mặt thuần khiết (`#ffffff` trên nền `#faf8f5`). Phủ quá nhiều kính mờ hoặc `glow` phát sáng trên nền trắng sẽ trông bẩn/lờ mờ.
- Ở **Dark Mode**, bóng đen gần như vô hình trên nền `#0f172a`, nên chiều sâu bắt buộc tạo bởi **Tonal Lift (bề mặt cao hơn sáng hơn một nấc)** + **Specular Top Rim** + **Spotlight Scrim** kiểm soát chặt độ tương phản WCAG.

### 2.4. Manim (*3Blue1Brown*) & Motion Canvas — Điểm nhấn Toán học & Camera Toàn-Cục
Manim và Motion Canvas sở hữu ngôn ngữ nhấn và quay phim chuyên biệt cho tư duy logic mà không thư viện UI web nào có sẵn:
- **`Circumscribe` / `Indicate`:** Khoanh tròn hoặc làm bừng sáng ngắn công thức đúng lúc người giảng nhắc tới rồi **rút lui êm** (*non-monotonic focus*), không để màn hình đầy vết gạch chân vĩnh viễn sau 5 phút.
- **`Cross` (Gạch chéo triệt tiêu đại số):** Cực kỳ thiết yếu trong Toán/Lý/Hóa để gạch bỏ hai vế giống nhau ($\cancel{2x}$) hoặc rút gọn tử-mẫu phân số bằng hai nét chéo vẽ tuần tự như phấn bảng!
- **`MovingCameraScene` (Auto-Frame Camera):** Thay vì bắt tác giả tự chia tỷ lệ phóng to cho từng thành phần, máy quay ảo phóng vào một vùng tọa độ mục tiêu (`focusBounds`), lia mượt sang phần chứng minh tiếp theo, rồi `reset` toàn cảnh.

### 2.5. Tufte, NYT Graphics, Observable & Brilliant.org — Nghệ thuật Nhãn Dẫn Tuyến (*Editorial Callout Labels*)
- **Direct Labeling (*Nguyên tắc Nhãn Trực tiếp*):** Mọi đồ thị khoa học, mạch điện, phản ứng hay cấu trúc tinh thể đẳng cấp thế giới đều gắn **nhãn dẫn tuyến (`LeaderCallout`)** có điểm neo (*anchor dot/ring*), đoạn dẫn gập góc chuẩn hình học ($45^\circ$ hoặc $90^\circ$ vuông góc gọn gàng), **vầng hào quang tách nền (*optical stroke halo*)** khi dây dẫn cắt qua lưới/đường cong, và hộp nhãn hỗ trợ `<Latex />`.
- **Collision-Free Stack:** Khi 3–5 nhãn cùng chỉ vào các đường đồ thị sát nhau theo chiều dọc, hệ thống phải tự động dàn khoảng cách dọc tối thiểu (*vertical relaxation*) để không bao giờ đè chữ lên nhau.

### 2.6. Điện ảnh & After Effects Optics (*Shutter Blur, Chromatic Prism, Impact Shake*)
- **180° Shutter-Angle Velocity Gating:** Trong quay phim thật, máy quay mở màn trập trong $1/2$ thời gian khung hình (`180°`). Vật đứng yên **tuyệt đối không có bóng ma**; vật đang bay nhanh mới sinh vệt mờ tỷ lệ thuận với độ lớn vận tốc $|\mathbf{v}|$.
- **Chromatic Prism Dispersion:** Tách nhẹ 3 kênh sắc độ (Cyan / Primary / Magenta hoặc sắc độ từ `theme.colors.seriesPalette`) lệch $\pm 4\text{–}10\text{px}$ khi xuất hiện nhanh, rồi hội tụ chính xác về điểm 0 — cực kỳ ấn tượng cho chủ đề Quang học, Lượng tử và Code Walkthrough.
- **Damped Impact Shake:** Khi hai vật va chạm (`CollisionTrack`) hoặc khi định lý chốt hạ xuất hiện, camera rung theo dao động điều hòa tắt dần theo hàm mũ $A e^{-\lambda t} \sin(\omega t)$ dọc theo hướng va chạm thay vì rung nhiễu giả tạo không định hướng.

### 2.7. Ma trận Đối chiếu Toàn cầu (`Global Attention, Labeling & Depth Benchmark`)

| Tiêu chí Kỹ thuật | Apple Liquid Glass / Keynote | Linear / Stripe Optics | Material 3 Elevation | Manim CE / Motion Canvas | Tufte / NYT Sci-Viz | `@lib/core/effects` Hiện tại |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Spotlight Đa mục tiêu & So sánh song song** | Focus Ring | Radial Mask | Scrim | `FocusOn` | Dim/Highlight series | **Mới 1 vùng cắt/lần** + `<feGaussianBlur>` nặng |
| **Bút nhấn, Khoanh vùng & Gạch triệt tiêu (`Cross`)** | Markup Pen | Underline | — | `Indicate`, `Circumscribe`, **`Cross`** | Inline arrows | **Thiếu `strikethrough`/`cross` & `exit`** |
| **Nhãn dẫn tuyến Khoa học (`LeaderCallout`)** | Keynote Callout | Tooltip | Rich Tooltip | `BraceBetweenPoints` + Text | **Chuẩn vàng (`45°/90°` + Halo)** | **Chưa có** (các domain tự vẽ rời rạc) |
| **Quét sáng Công thức KaTeX (`EquationSweep`)** | Magic Move | Beam reveal | — | **`Write` + `TransformByGlyph`** | Step highlight | **Chưa có** (đã đề xuất nhưng chưa code) |
| **Vật liệu Kính Quang học (`GlassSurface` + Rim)** | **Liquid Glass (45° Rim)** | Dark Glass | Tonal Surface | — | Card backdrop | **Gắn cứng trong `TiltCard3D`**, mất tương phản ở `fast` |
| **Bóng đổ Phân tầng + Phản xạ Sheen** | **Contact + Ambient + Sheen** | Hairline + Plume | **Tonal + 5 cấp dp** | — | Flat shadow | **Hardcode 1 bóng tĩnh** trong `TiltCard3D` |
| **Chiều sâu Thị sai Z-Layers (`Parallax`)** | Spatial Layers | Multi-plane hero | — | 3D Camera | Layered SVG | **Chưa có** |
| **Dàn Máy quay Ảo (`CameraRig`: Pan/Zoom/Shake)** | Keynote Zoom | — | — | **`MovingCameraScene`** | Zoomable SVG | **Chưa có** |
| **Vệt Thời gian Thông minh & Tán sắc Quang học** | Blur Replace | Chromatic hover | — | Motion trail | — | **`MotionBlurTrail` lặp mù** không kiểm tra vận tốc |
| **Deterministic + Static React + Light/Paper Parity** | UI Runtime | Web Hover | UI Runtime | Video Offline | Static/Interactive SVG | **Lợi thế cốt lõi sẵn có của `@lib/core`** |

---

## 3. Nền tảng Toán học & Quang học Xác định (`Closed-Form Optics & Depth Math`)

Mọi primitive mới trong `@lib/core/effects` đều vận hành dựa trên một nhân toán thuần túy không phụ thuộc React (`src/libs/core/effects/opticsMath.ts`), bảo đảm tính chất $O(1)$ hoặc $O(N)$ nhỏ, **100% deterministic và seek-safe**.

### 3.1. Phép chiếu Thị sai Z-Depth & Hệ số Phóng đại Phối cảnh (`Parallax Projection`)

Giả sử camera ảo nằm ở khoảng tiêu cự chuẩn $f > 0$ (mặc định $f = 1200\text{px}$ khớp `perspective: 1200px`), tâm khung hình là $\mathbf{O}$, và vector dịch chuyển camera trong mặt phẳng chuẩn $z = 0$ là $\Delta \mathbf{c} = (c_x, c_y)$. Một lớp nội dung nằm tại cao độ $z$ (với $z > 0$ gần mắt hơn, $z < 0$ lùi sâu ra nền, kẹp an toàn $z \le 0.75 f$ để tránh kỳ dị chia 0):

$$\text{scale}(z) = \frac{f}{f - z}, \qquad \mathbf{p}_{\text{screen}}(z) = \mathbf{p}_{\text{world}} \cdot \text{scale}(z) - \Delta\mathbf{c} \cdot \big(\text{scale}(z) - 1 + \kappa_{\text{pan}}\big)$$

Trong trường hợp **2.5D Parallax Plane** chuẩn (giữ nguyên kích thước thiết kế ở trạng thái tĩnh nếu `scaleCompensate = true` — kỹ thuật kinh điển giúp tác giả thiết kế đúng font size trên `1920×1080` mà không bị méo kích thước khi ở khác độ sâu $z$!):

$$\text{parallaxGain}(z) = \frac{f}{f - z}, \qquad \Delta\mathbf{p}_{\text{layer}}(z) = \Delta\mathbf{c} \cdot \text{parallaxGain}(z)$$

- Lớp nền xa ($z = -600, f = 1200$): $\text{gain} = \frac{1200}{1800} = 0.667\times$ (trôi chậm lại).
- Lớp mặt phẳng chính ($z = 0$): $\text{gain} = 1.0\times$.
- Lớp thẻ/nhãn tiền cảnh ($z = +240$): $\text{gain} = \frac{1200}{960} = 1.25\times$ (lướt nhanh tạo chiều sâu rõ nét).

**Suy giảm Khí quyển & Độ sâu Trường ảnh (DoF Attenuation):** Khi bật `focusZ` (mặt phẳng nét của camera), độ lệch tiêu cự chuẩn hóa là:

$$\delta(z) = \frac{|z - z_{\text{focus}}|}{f_{\text{dof}}}, \qquad \text{blurPx}(z) = \min\big(b_{\max},\, b_{\text{base}} \cdot \max(0, \delta(z) - \delta_{\text{deadzone}})\big)$$

(luôn có vùng chết *deadzone* quanh $z_{\text{focus}}$ để chữ chính luôn sắc $100\%$, và tự đưa `blurPx = 0` khi `quality === 'fast'`).

### 3.2. Mô hình Ánh sáng Viền Hướng góc & Phản xạ Bề mặt (`Directional Rim & Specular`)

Cho bề mặt nghiêng góc $(\theta_x, \theta_y)$ tính bằng radian (hoặc từ góc chiếu ánh sáng toàn cục $\alpha_{\text{light}} = -135^\circ$, tức từ góc **trên-trái** chiếu xuống). Pháp tuyến đơn vị gần đúng của tấm thẻ nghiêng là:

$$\mathbf{N} = \text{normalize}\big(-\sin\theta_y,\, \sin\theta_x,\, \cos\theta_x \cos\theta_y\big)$$

Với vector hướng sáng chuẩn $\mathbf{L} = (-0.52, -0.52, 0.68)$ và hướng nhìn $\mathbf{V} = (0, 0, 1)$, vector phân giác (*half-way vector* Blinn-Phong) là $\mathbf{H} = \text{normalize}(\mathbf{L} + \mathbf{V})$:

1. **Tâm điểm lóe sáng (*Specular Hotspot* %):**
   $$u_{\text{sheen}} = 50 - 3.4\,\theta_y^{\circ} + 16\,L_x, \qquad v_{\text{sheen}} = 50 + 3.4\,\theta_x^{\circ} + 16\,L_y$$
2. **Cường độ Phản xạ Bề mặt & Fresnel Viền:**
   $$I_{\text{spec}} = \max(0, \mathbf{N}\cdot\mathbf{H})^{p_{\text{shininess}}}, \qquad F(\theta) = F_0 + (1 - F_0)(1 - \max(0, \mathbf{N}\cdot\mathbf{V}))^3$$
   Giá trị $F(\theta)$ quyết định độ sáng tăng dần của viền kính (`rimIntensity`) khi thẻ nghiêng gắt về phía mép — tạo cảm giác **Liquid Glass** chân thực thay vì lớp màu chết cứng.

### 3.3. Hình học Dây dẫn Nhãn (*Elbow Leader Routing & Vertical De-overlap*)

Cho điểm neo trên đồ thị/sơ đồ $\mathbf{A} = (x_a, y_a)$ và vị trí nhãn mong muốn $\mathbf{B} = (x_b, y_b)$ (hoặc hướng gắn nhãn `'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'auto'`):

- **Định tuyến Khuỷu $45^\circ$ (`elbow-45` — Chuẩn đồ họa kỹ thuật & Apple/Tufte):**
  Gọi $\Delta x = x_b - x_a$, $\Delta y = y_b - y_a$, $s_x = \text{sign}(\Delta x)$, $s_y = \text{sign}(\Delta y)$. Chọn đoạn chéo có độ dài chiếu trục dọc $d = \min(|\Delta y|, |\Delta x| \cdot 0.65)$:
  $$\mathbf{K} = \big(x_a + s_x \cdot d,\; y_a + s_y \cdot d\big), \qquad \text{Path} = \mathbf{A} \longrightarrow \mathbf{K} \longrightarrow (x_b, y_b)$$
  Đoạn cuối $\mathbf{K} \to \mathbf{B}$ luôn nằm ngang hoàn toàn (`y = y_b`), tạo bệ đỡ tự nhiên cho dòng chữ hoặc công thức `<Latex />`!
- **Định tuyến Vuông góc Góc Bo (`orthogonal`):**
  $$\mathbf{K}_1 = (x_a + \alpha \Delta x,\, y_a), \qquad \mathbf{K}_2 = (x_a + \alpha \Delta x,\, y_b)$$
  kèm tùy chọn bo góc cung tròn bán kính $r = \min(r_{\text{corner}}, \frac{|\Delta y|}{2}, \frac{|\Delta x|}{4})$ bằng lệnh SVG `Q` (Quadratic Bézier corner fillet).
- **Giải pháp Chống Đè Nhãn Đóng (*1D Deterministic Label Relaxation*):** Khi dùng nhóm `<LeaderCalloutGroup minGapPx={36}>`, tọa độ $y_i$ của các nhãn cùng phía (trái/phải) được sắp xếp tăng dần và đẩy tách một lượt xác định (*single-pass sweep + boundary clamp* trong `[safeTop, safeBottom]`), mất $O(N \log N)$ thuần số học mà không cần đo DOM thật!

### 3.4. Đèn rọi Đa Mục tiêu Không Blur Tốn Kém (`Zero-Blur Smooth Spotlight`)

Hiện tại `SpotlightMask.tsx` dùng `<filter><feGaussianBlur stdDeviation={featherPx / 2} /></filter>` bên trong SVG `<mask>`. Khi render 1080p/4K trên Chromium, `<feGaussianBlur>` trên một vùng lớn bằng cả canvas là **Tier 3 rasterization bottleneck**.

Giải pháp toán học tối ưu gấp **4–8 lần** cho `shape === 'circle'` hoặc vùng sáng mềm:
- **Gradient Mask (`blurMode: 'gradient'`):** Với hình tròn/ellipse, dùng trực tiếp `<radialGradient>` 3 điểm dừng từ `stopOpacity="0"` (trong suốt ở `r_inner = max(0, r - feather)`) $\to$ `stopOpacity="0.5"` tại `r` $\to$ `stopOpacity="1"` ở `r + feather`, biến bước lọc Gaussian 2D ($O(K^2 \cdot W \cdot H)$) thành hàm khoảng cách hướng tâm $O(W \cdot H)$ phần cứng!
- **Multi-Target Comparison:** Trong `<mask id={maskId}>`, render toàn bộ tập `targets` có `group === activeGroup` (hoặc khoảng chồng lấn keyframe) bằng **tổng hợp hình học màu đen (`fill="black"`)** trên nền trắng (`fill="white"`). Nhờ quy tắc mặt nạ SVG, nhiều lỗ sáng tự động hợp nhất trơn tru (*boolean union*) khi rọi 2 cột biểu đồ hoặc 2 phương trình đối chiếu nhau!

### 3.5. Máy quay Ảo & Rung chấn Tắt dần Xác định (`CameraRig & Impact Shake`)

Cho chuỗi keyframe đã sắp xếp $(t_k, x_k, y_k, z_k, r_k)$ tại các mốc thời gian (`atFrame` / `atSec`). Ở thời điểm $t$, chọn cặp $(k, k+1)$ với tỷ lệ nội suy đã qua đường cong $u = E\big(\frac{t - t_k}{t_{k+1} - t_k}\big)$:

1. **Nội suy Tọa độ Khung nhìn Bất biến Tâm (*Viewport-Anchored Transform*):**
   Để phóng đại mượt vào điểm $(f_x, f_y)$ trên canvas kích thước $(W, H)$ sao cho điểm $(f_x, f_y)$ nằm đúng tâm khung hình khi `zoom` $= Z$:
   $$T_x = \frac{W}{2} - f_x, \qquad T_y = \frac{H}{2} - f_y$$
   Và áp dụng ma trận CSS theo đúng thứ tự bất biến:
   $$\text{transform} = \text{translate3d}\Big(\frac{W}{2}\text{px},\frac{H}{2}\text{px},0\Big)\;\text{scale}(Z)\;\text{rotate}(R^\circ)\;\text{translate3d}\big(-f_x\text{px}, -f_y\text{px}, 0\big)$$
   *(Nhờ đặt tâm phép biến đổi ở `transformOrigin: '0 0'` và dịch chuyển tâm trước/sau `scale`, tác giả có thể chỉ trực tiếp tọa độ pixel $(f_x, f_y)$ của điểm cực trị đồ thị hay dòng code số 14 mà **không bao giờ bị lệch tâm khi zoom thay đổi từ $1\times \to 2.4\times$**!)*
2. **Rung chấn Tắt dần Xác định (`Damped Impact Shake`):**
   Tại sự kiện va chạm có tuổi $\tau = \frac{\text{frame} - f_{\text{impact}}}{\text{fps}} \in [0, D_{\text{sec}}]$:
   $$\mathbf{s}(\tau) = A \cdot e^{-\lambda \tau / D_{\text{sec}}} \cdot \Big(\sin(2\pi f_x \tau + \phi_x)\,\hat{u}_x,\; \sin(2\pi f_y \tau + \phi_y)\,\hat{u}_y\Big)$$
   với $\phi_x, \phi_y$ lấy từ `random(seed)` của Remotion và tần số bất tương xứng ($f_y \approx 1.37 f_x$) để đường đi của rung chấn là đường Lissajous tự nhiên, không bao giờ lặp chu kỳ đơn điệu!

### 3.6. Vệt Màn trập Cảm biến Vận tốc (`Velocity-Gated Shutter-Angle Blur`)

Thay vì `MotionBlurTrail` luôn nhân bản `ghostCount` subtree ngay cả khi đối tượng đang đứng yên (lãng phí CPU và làm mờ cạnh tĩnh), ta kết hợp 2 cơ chế:
1. **Cửa sổ Hoạt động (`activeWindows` hoặc `motionThreshold`):** Chỉ sinh bóng ma trong khoảng thời gian đối tượng thực sự chuyển động, hoặc tự động suy giảm `ghostOpacity` theo **hệ số cửa màn trập**:
   $$g(f) = \text{clamp}_{[0, 1]}\!\left(\frac{\|\mathbf{p}(f) - \mathbf{p}(f - 1)\|_2}{\text{thresholdPx}}\right)$$
2. **Chế độ Nhẹ Không Nhân bản Subtree (`mode="transform-echo"` vs `"timeline-sample"`):**
   - `"timeline-sample"` (hiện tại): dùng `StaticFrameProvider` lấy mẫu lại quá khứ (mạnh cho SVG tự biến dạng như `PendulumRig`), nhưng giới hạn chặt theo `quality`.
   - `"chromatic-echo"`: nhân 2–3 lớp màu tách sắc độ (`theme.colors.accent` / `danger` hoặc Cyan/Magenta) bằng opacity tắt dần theo hàm mũ $\alpha_k = \alpha_0 \cdot \gamma^{k-1}$.

---

## 4. Kiểm toán Chuyên sâu Hiện trạng `@lib/core/effects` & `VideoTheme.effects`

Dưới đây là kết quả kiểm toán trực tiếp từng tệp mã nguồn hiện có trong `src/libs/core/`:

### 4.1. Kiểm toán Token `VideoThemeEffects` (`src/libs/core/tokens.ts`)

Hiện tại `VideoThemeEffects` (dòng 4–16) có **11 trường**: `spotlightBackdrop`, `spotlightRing`, `glassBg`, `glassBorder`, `glassBlurPx`, `sheenColor`, `highlightMarker`, `highlightStroke`, `glowStrength`, `grainOpacity`, `auroraPalette`.

**Các lỗ hổng token quan trọng cần bổ sung:**
1. **Thiếu Thang Đổ bóng Phân tầng (`elevationShadows`):** Không có token shadow chuẩn cho 3–4 nấc chiều sâu (`sm`, `md`, `lg`, `floating`), khiến `TiltCard3D.tsx` phải **hardcode** `'0 24px 48px rgba(2, 6, 23, 0.46)'` và `'0 20px 42px rgba(15, 23, 42, 0.12)'` bên trong component — vi phạm nguyên tắc Theme-First cho `ACADEMIC_PAPER_THEME` và `HIGH_CONTRAST_THEME`!
2. **Thiếu Viền Sáng Hướng góc (`glassRimHighlight`, `glassRimShadow`):** Không phân biệt được cạnh bắt sáng ($45^\circ$ trên-trái) và cạnh tối ($-135^\circ$ dưới-phải) để dựng vật liệu Liquid Glass.
3. **Thiếu Token Nhãn & Khung tối (`calloutStroke`, `calloutBg`, `vignetteColor`, `prismColors`):** Khi dựng `LeaderCallout`, `AtmosphericVignette`, `PrismSplitReveal`, mỗi component sẽ dễ bị rơi vào hardcode màu nếu không có token gốc trong `VideoTheme.effects`.

### 4.2. Kiểm toán 5 Component Effects Hiện tại

| Component Hiện có | Điểm Mạnh Đã Đạt | Lỗ hổng Kỹ thuật & Thẩm mỹ Đã Phát hiện (Audit Trực tiếp) | Mức độ Ưu tiên |
| :--- | :--- | :--- | :---: |
| **`SpotlightMask.tsx`** *(416 dòng)* | Hỗ trợ `targets[]`, `rect`/`circle`/`pill`, `unit: 'px' \| 'percent'`, `useSvgId()`, `in/out/totalFrames`, `STAGE_Z_LAYERS.spotlight`. | 1. **Chỉ rọi được 1 vùng cùng lúc:** Không thể so sánh song song 2 công thức hay 2 cột biểu đồ (`group` multi-cutout).<br>2. **Tier 3 Bottleneck:** `useBlur` luôn chạy `<feGaussianBlur>` trên hình chữ nhật khi `featherPx > 0` — rất nặng ở 4K; chưa có nhánh tối ưu `radialGradient` zero-blur.<br>3. **Easing & Timing cứng:** Transition dùng cứng `'easeInOut'`, `inFrames`/`outFrames` dùng `interpolate` tuyến tính thay vì `editorialOut`/`emphasizedAccelerate`; `SpotlightTarget` chỉ có `atFrame`, thiếu `atSec`.<br>4. **Thiếu Nhãn & Tương tác Focus:** Không gắn được nhãn tiêu đề/badge ngay cạnh khung rọi. | **Cao** |
| **`HighlighterSweep.tsx`** *(251 dòng)* | 5 variant (`marker`, `underline`, `double-underline`, `circle`, `bracket`), nhiễu Bézier `random(seed)`, `mixBlendMode: 'multiply'` ở Light Mode. | 1. **Không thể biến mất (`Exit`):** Thiếu `outFrames`/`outSec`/`totalFrames`/`exit`, dẫn đến vết bút dính vĩnh viễn dù bài giảng đã chuyển sang bước khác.<br>2. **Thiếu biến thể Triệt tiêu & Khối:** Thiếu `strikethrough`, `cross` (gạch chéo X rút gọn phân số Toán/Hóa!), `box`, `underline-wave`.<br>3. **Méo tỉ lệ ở `circle`:** Dùng `viewBox="0 0 100 100" preserveAspectRatio="none"` khiến nét cong đầu/cuối của `circle` bị bẹt khi bọc quanh phương trình dài `400×40px`.<br>4. **Easing cứng `'easeOutCubic'`** thay vì `editorialOut` hoặc `rateFunction` Manim. | **Cao** |
| **`PulseWave.tsx`** *(234 dòng)* | Dual-export (`PulseWave` DOM + `SvgPulseWave`), 2 mode (`loop`/`impulse`), `quality` giới hạn số vòng (`fast`: 2, khác: 5), freeze sạch khi `reducedMotion`. | 1. **Chỉ có hình tròn (`<circle>`):** Khi nhấn một thẻ `KpiStatCard`, `CodeWindow` hoặc nút hình chữ nhật bo góc, vòng tròn đồng tâm trông lệch pha với hình học khối chữ nhật — thiếu `shape: 'rect' | 'pill' | 'crosshair'`.<br>2. **Easing cứng `'easeOutCubic'`**, chưa cho tùy biến `easing` hoặc đường kính tỉ lệ tự động theo hộp con. | **Trung bình** |
| **`TiltCard3D.tsx`** *(189 dòng)* | `perspective: 1200px`, chế độ `float` Lissajous & `entrance`, radial sheen bám theo `(rotX, rotY)`, dừng phẳng khi `reducedMotion`. | 1. **Gộp cứng `GlassSurface` vào bên trong:** Không có component `GlassSurface` tách riêng để dùng cho thẻ phẳng (`CalloutBox`, `LowerThird`, `KpiStatCard`).<br>2. **Rớt tương phản ở `quality === 'fast'`:** Khi `resolvedQuality === 'fast'`, chỉ bỏ `backdropFilter` mà **giữ nguyên `glassBg` bán trong suốt (`0.62`)** $\to$ chữ dễ bị nền đằng sau làm chói/khó đọc! Cần tự động tăng alpha lên mức đục an toàn (`0.90–0.96`).<br>3. **Hardcode `boxShadow`** trong JSX (dòng 165–168), thiếu viền sáng góc $45^\circ$ và thiếu `ShimmerSheen` lướt sáng. | **Cao** |
| **`MotionBlurTrail.tsx`** *(100 dòng)* | Tận dụng thông minh `<StaticFrameProvider>` để lấy mẫu subtree quá khứ, giới hạn `qualityMaxGhosts` (`2 / 5 / 8`), tắt khi `reducedMotion`. | 1. **Nhân bản subtree không điều kiện:** Dù vật con đã dừng hẳn ở trạng thái tĩnh, component vẫn render lại toàn bộ cây React `children` thêm `4–8` lần mỗi frame!<br>2. **Thiếu `stepSec`**, thiếu `tintMode` sắc độ (`chromatic` / `accent`), và thiếu chế độ kiểm soát cửa sổ hoạt động (`activeStartFrame`..`activeEndFrame`) hay ngưỡng tắt trail khi hết chuyển động. | **Trung bình** |

### 4.3. Tổng kết 6 Khoảng trống Chiến lược Chưa Có Mã Nguồn
1. **`LeaderCallout` & `SvgLeaderCallout`:** Chưa có hệ thống nhãn dẫn tuyến khoa học chuẩn SVG + `<Latex />` (chấm neo, dây gập góc $45^\circ$/vuông góc có halo, badge nhãn vẽ đồng bộ).
2. **`EquationSweep`:** Đã được đề cập trong `core-primitives-and-effects.md` nhưng **chưa tồn tại**, khiến việc quét sáng từng vế công thức KaTeX phải làm thủ công.
3. **`GlassSurface` & `ShimmerSheen`:** Chưa tách vật liệu kính chuẩn Liquid Glass và dải lướt sáng Tier-1 GPU.
4. **`DepthParallaxStack` & `ParallaxLayer`:** Chưa có tầng phân lớp $Z$-depth tạo không gian 2.5D và suy giảm khí quyển giữa nền – đồ thị – nhãn nổi.
5. **`CameraRig` + `useCameraContext`:** Chưa có máy quay ảo toàn cục (pan/zoom/tilt/impact shake) — khoảng trống lớn nhất khi minh họa đồ thị chi tiết hoặc bảng 30 dòng code trên cả `16:9` lẫn `9:16`.
6. **`AtmosphericVignette` & `PrismSplitReveal`:** Chưa có khung tối điện ảnh nhẹ và hiệu ứng tán sắc quang học.

---

## 5. Kiến trúc Mục tiêu & Thiết kế Đột phá (`@lib/core/effects v2`)

### 5.1. Cấu trúc Module Đề xuất trong `src/libs/core/effects/`

Tất cả tuân thủ tuyệt đối hợp đồng `AGENTS.md` (inline style + inline SVG, `useSvgId()`, `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `useRenderCapabilities()`, export tường minh không dùng `export *`):

```text
src/libs/core/effects/
├── opticsMath.ts                  # Thuần toán học (0 React/DOM): Parallax, Fresnel/Sheen, Elbow routing, Shake, Label de-overlap
├── attention/
│   ├── SpotlightMask.tsx          # v2: Multi-cutout groups, gradient zero-blur path, atSec, rateFunction, label slot
│   ├── HighlighterSweep.tsx       # v2: Thêm strikethrough, cross, box, wave, exit lifecycle, aspect-safe circle
│   ├── PulseWave.tsx              # v2: Thêm shape 'rect' | 'pill' | 'crosshair'
│   ├── LeaderCallout.tsx          # MỚI: Nhãn dẫn tuyến DOM+SVG & SvgLeaderCallout thuần SVG + LeaderCalloutGroup
│   └── EquationSweep.tsx          # MỚI: Tia quét sáng & bộc lộ vế công thức <Latex /> (giữ trust: false)
├── depth/
│   ├── GlassSurface.tsx           # MỚI: Vật liệu Liquid Glass (45° rim bevel, contrast-safe fast fallback, elevation shadow)
│   ├── ShimmerSheen.tsx           # MỚI: Vệt lướt sáng Keynote Tier-1 GPU (loop/impulse)
│   ├── TiltCard3D.tsx             # v2: Kế thừa GlassSurface + elevation tokens + dynamic rim/specular
│   ├── DepthParallaxStack.tsx     # MỚI: Hệ nhiều mặt phẳng Z-depth parallax + DoF attenuation + Camera coupling
│   └── AtmosphericVignette.tsx    # MỚI: Khung tối điện ảnh & tia sáng góc không tốn filter
├── camera/
│   └── CameraRig.tsx              # MỚI: Pan/Zoom/Rotate keyframes (px/percent/bounds) + Damped Shake + CameraContext
├── temporal/
│   ├── MotionBlurTrail.tsx        # v2: Thêm activeWindow, stepSec, chromatic tint mode, static optimization
│   └── PrismSplitReveal.tsx       # MỚI: Tách sắc độ quang học RGB/Theme hội tụ theo spring
└── index.ts
```

---

### 5.2. Lớp Token Quang học Mới (`VideoThemeEffects v2` trong `tokens.ts`)

Mở rộng tương thích ngược hoàn toàn trên `VideoThemeEffects`:

```ts
export interface VideoThemeElevationShadows {
  sm: string;       // Thẻ phẳng nâng nhẹ / badge nhãn
  md: string;       // Callout nổi / CodeWindow / Chart panel
  lg: string;       // TiltCard3D / Modal giải thích
  floating: string; // Nhãn HUD / Lớp z > 200
}

export interface VideoThemeEffects {
  // === Các trường hiện có (giữ nguyên tên 100%) ===
  spotlightBackdrop: string;
  spotlightRing: string;
  glassBg: string;
  glassBorder: string;
  glassBlurPx: number;
  sheenColor: string;
  highlightMarker: string;
  highlightStroke: string;
  glowStrength: number;
  grainOpacity: number;
  auroraPalette: [string, string, string];

  // === Mở rộng v2 cho Nhãn, Ánh sáng & Chiều sâu ===
  /** Nền đặc dùng tự động khi quality='fast' tắt backdrop-filter để bảo toàn độ tương phản chữ WCAG. */
  glassFallbackBg: string;
  /** Viền bắt sáng cạnh trên-trái (góc chiếu 45° Liquid Glass). */
  glassRimTopLeft: string;
  /** Viền cạnh khuất sáng dưới-phải. */
  glassRimBottomRight: string;
  /** Hệ 4 cấp bóng đổ (Contact + Ambient Plume) hiệu chỉnh riêng cho Dark/Light/Paper/HighContrast. */
  elevationShadows: VideoThemeElevationShadows;
  /** Màu dây dẫn mặc định và viền tách nền (halo) của LeaderCallout. */
  calloutLineColor: string;
  calloutHaloColor: string;
  /** Màu mép tối cho AtmosphericVignette. */
  vignetteColor: string;
  /** Cặp 2 màu phụ tách sắc độ cho PrismSplitReveal & MotionBlurTrail chromatic mode. */
  prismColors: [string, string];
}
```

---

### 5.3. Đặc tả Chi tiết Các Primitive Nhấn & Nhãn (*Attention & Callouts*)

#### A. `LeaderCallout`, `SvgLeaderCallout` & `LeaderCalloutGroup` — Nhãn Dẫn Tuyến Sư phạm (MỚI)

Giải quyết trọn vẹn bài toán **"Hiệu ứng Nhãn"** trên mọi đồ thị, mạch điện, phản ứng hóa học và khối mã nguồn:

```ts
export type CalloutRouting = 'elbow-45' | 'orthogonal' | 'straight';
export type CalloutAnchorMarker = 'dot' | 'ring' | 'arrow' | 'crosshair' | 'none';
export type CalloutPlacement = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left' | 'right' | 'auto';

export interface LeaderCalloutBaseProps extends BaseEffectProps {
  /** Tọa độ điểm neo trên đối tượng cần chú thích (hệ px hoặc % tùy `unit`). */
  anchorX: number;
  anchorY: number;
  /** Tọa độ đặt hộp nhãn (nếu bỏ trống sẽ tự tính theo `placement` + `distancePx`). */
  labelX?: number;
  labelY?: number;
  placement?: CalloutPlacement;
  distancePx?: number;
  /** Kiểu gập khúc dây dẫn: elbow-45 chuẩn kỹ thuật, orthogonal vuông bo góc, hoặc straight. */
  routing?: CalloutRouting;
  cornerRadius?: number;
  marker?: CalloutAnchorMarker;
  /** Vẽ vầng halo cùng màu nền phía dưới dây dẫn để không bị lẫn vào lưới tọa độ/đồ thị. */
  halo?: boolean;
  haloWidth?: number;
  color?: string;
  strokeWidth?: number;
  /** Chuỗi LaTeX khoa học (render qua <Latex />) hoặc nội dung React tùy ý. */
  latex?: string;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  /** Tỉ lệ thời gian vẽ dây trước khi hộp nhãn trồi lên (mặc định 0.55). */
  lineLeadRatio?: number;
  /** Chế độ thẻ nhãn: 'glass' (Liquid Glass), 'solid' (nền đặc viền màu), 'minimal' (chữ thuần có chân gạch). */
  badgeVariant?: 'glass' | 'solid' | 'minimal';
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
}

export interface LeaderCalloutProps extends LeaderCalloutBaseProps {
  unit?: 'px' | 'percent';
  width?: number;
  height?: number;
  zIndex?: number;
}

export interface SvgLeaderCalloutProps extends LeaderCalloutBaseProps {
  /** Kích thước hộp <foreignObject> cho nhãn bên trong SVG thuần. */
  badgeWidth?: number;
  badgeHeight?: number;
}
```

**Cơ chế Hoạt họa 3 Nhịp Đồng bộ (Choreographed Micro-Sequence):**
1. **Nhịp `0.0 → 0.25`:** Điểm neo tại `(anchorX, anchorY)` nở ra bằng `ScalePop` / chấm tròn + vòng nhẫn `PulseWave` cực nhẹ.
2. **Nhịp `0.15 → 0.65`:** Dây dẫn (kèm lớp *halo* bên dưới) vẽ mượt từ điểm neo ra khuỷu tới bệ nhãn theo `pathLength={1}` và `editorialOut`.
3. **Nhịp `0.55 → 1.0`:** Nhãn `<Latex />` / `title` mở theo kiểu `MaskedRise` nhẹ (`8px → 0`) ngay trên bệ ngang của dây dẫn.
4. **`LeaderCalloutGroup`:** Nhận nhiều `<LeaderCallout>` (hoặc mảng specs), tự động chạy thuật toán *1D vertical relaxation* trong `opticsMath.ts` nếu hai nhãn gần nhau có nguy cơ đè chồng theo trục Y, và hỗ trợ `staggerSec` giữa các nhãn.

---

#### B. `EquationSweep` — Quét Sáng & Bộc lộ Vế Công thức KaTeX (MỚI)

Thiết kế tuân thủ nghiêm ngặt quy tắc **không chạm DOM nội bộ của KaTeX (`trust: false`)**:

```ts
export type EquationSweepMode = 'reveal' | 'sweep-highlight' | 'dual-wave';

export interface EquationSweepProps extends BaseEffectProps {
  /** Công thức LaTeX (tự render qua <Latex />) hoặc bọc trực tiếp <Latex /> qua children. */
  latex?: string;
  displayMode?: boolean;
  fontSize?: number;
  children?: React.ReactNode;
  mode?: EquationSweepMode;
  direction?: 'ltr' | 'rtl';
  /** Độ rộng tia sáng laser quét ở mép phải mặt nạ (px). */
  beamWidthPx?: number;
  beamColor?: string;
  /** Nếu bật dimBaseOpacity (ví dụ 0.28) ở mode='sweep-highlight', công thức nền hiện mờ trước rồi bừng sáng 100% khi tia quét qua. */
  dimBaseOpacity?: number;
  easing?: EasingPreset;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
}
```

- Ở `mode="reveal"`: Mở mặt nạ `clipPath: inset(...)` mượt từ trái sang phải (trả về từ vế trái sang vế phải phương trình), đi kèm một vạch sáng mỏng dựng bằng `linear-gradient` di chuyển đồng bộ đúng mép cắt như tia viết bảng kính.
- Ở `mode="sweep-highlight"`: Toàn bộ công thức đã hiển thị ở `dimBaseOpacity` (`0.25`), lớp trên hiển thị $100\%$ sáng + sắc thái `beamColor` quét qua một dải trượt (*band window*) để **dẫn mắt người học đọc từ trái sang phải đúng theo nhịp thuyết minh**, cực kỳ hữu ích với phương trình tích phân dài hoặc phản ứng oxi hóa khử phức tạp.

---

#### C. Nâng cấp `SpotlightMask v2`, `HighlighterSweep v2`, `PulseWave v2`

- **`SpotlightMask v2`:**
  - `SpotlightTarget` thêm `atSec?: number`, `group?: string` (mặc định `'default'` — cho phép 1 keyframe chứa **nhiều target cùng `group` hoặc cùng `atFrame`** để khoanh sáng đồng thời 2 vùng đối chiếu!), và `label?: { text?: string; latex?: string; placement?: 'top' | 'bottom' }`.
  - Thêm `blurMode?: 'auto' | 'gradient' | 'filter'`: `'auto'` ưu tiên `<radialGradient>` zero-blur cho `circle` ở `quality !== 'high'` và chỉ dùng `<feGaussianBlur>` khi thực sự cần hình chữ nhật bo góc mềm ở `quality === 'high'`.
  - Chuyển `in`/`out`/transition sang `applyEasing(..., 'editorialOut')` + hỗ trợ `transitionEasing?: EasingPreset`.
- **`HighlighterSweep v2`:**
  - Thêm `HighlightVariant`: `'strikethrough' | 'cross' | 'box' | 'underline-wave'`. Đặc biệt `'cross'` vẽ hai nét chéo tuần tự ($0\to 0.5$ nét `\` và $0.45\to 1$ nét `/`) với màu `theme.colors.danger` (hoặc `color` tùy chỉnh) chuyên dùng **rút gọn biểu thức đại số & triệt tiêu ion hóa học**.
  - Thêm `outFrames`/`outSec`/`totalFrames`/`totalSec`/`exit` để vết đánh dấu rút gọn sạch sẽ khi chuyển ý!
  - Fix biến dạng `circle` trên khung ngang dài bằng cách tính bán kính bo dựa trên tỉ lệ ước lượng hoặc dùng `preserveAspectRatio="xMidYMid meet"` cho `cross` / ellipse cân đối.
- **`PulseWave v2` & `SvgPulseWave v2`:**
  - Thêm `shape?: 'circle' | 'rect' | 'pill' | 'crosshair'` và `boxWidth?: number`, `boxHeight?: number`, `borderRadius?: number`. Khi `shape="rect"` bọc quanh `children` hoặc truyền `boxWidth`/`boxHeight`, sóng lan tỏa giữ nguyên hình dáng bo góc đồng dạng với thẻ!

---

### 5.4. Lớp Quang học, Vật liệu & Chiều sâu (*Depth, Surfaces & Camera Rig*)

#### D. `GlassSurface` & `ShimmerSheen` — Vật liệu Liquid Glass & Lướt Sáng Keynote (MỚI)

Tách hoàn toàn lớp vật liệu ra khỏi `TiltCard3D` để mọi thẻ trong `@lib/general`, `@lib/charts`, `@lib/code`, `@lib/math` đều dùng lại được:

```ts
export type GlassElevation = 'flat' | 'sm' | 'md' | 'lg' | 'floating';

export interface GlassSurfaceProps extends BaseEffectProps {
  children: React.ReactNode;
  /** Bậc chiều sâu ánh xạ thẳng tới theme.effects.elevationShadows. */
  elevation?: GlassElevation;
  borderRadius?: number;
  padding?: number;
  /** Hiển thị viền sáng cạnh trên-trái 45° kiểu Apple Liquid Glass. */
  rimLight?: boolean;
  /** Cường độ viền sáng nội bộ (0..1). */
  rimIntensity?: number;
  /** Lớp hạt thủy tinh siêu mịn tĩnh (chỉ bật ở balanced/high nếu noiseOpacity > 0). */
  frostNoiseOpacity?: number;
  /** Tùy chọn gắn vệt ShimmerSheen tự động lướt qua bề mặt. */
  sheen?: boolean;
  backgroundColor?: string;
  borderColor?: string;
}

export interface ShimmerSheenProps extends BaseEffectProps {
  children?: React.ReactNode;
  mode?: 'loop' | 'impulse';
  angleDeg?: number;       // Mặc định 115°
  bandWidthPct?: number;   // Độ rộng dải sáng (mặc định 34%)
  periodFrames?: number;
  periodSec?: number;
  pauseRatio?: number;     // Khoảng nghỉ giữa các lần lướt (mặc định 0.45)
  color?: string;
  borderRadius?: number;
}
```

**Cơ chế Đảm bảo Tương phản Khi Hạ Cấp (`Contrast-Safe Fallback`):**
- Khi `resolvedQuality === 'fast'` hoặc `theme.mode === 'light'` trên nền quá rực: `GlassSurface` tự chuyển nền từ `theme.effects.glassBg` sang `theme.effects.glassFallbackBg` (độ đục $\approx 0.90\text{–}0.96$) thay vì giữ nền trong suốt không blur làm chữ bị nhiễu.
- Viền Liquid Glass được tạo bằng **1 `boxShadow` nội siêu nhẹ (`inset 1px 1px 0 ${rimTopLeft}, inset -1px -1px 0 ${rimBottomRight}`)** kết hợp với bậc shadow từ `theme.effects.elevationShadows[elevation]` — **100% Tier-1/Tier-2 GPU, không dùng thêm `<svg>` hay filter nặng**.

---

#### E. `DepthParallaxStack` & `ParallaxLayer` — Chiều sâu Không gian 2.5D Đa Lớp (MỚI)

```ts
export interface DepthParallaxStackProps extends BaseEffectProps {
  children: React.ReactNode;
  /** Khoảng tiêu cự phối cảnh (px, mặc định 1200). */
  perspectivePx?: number;
  /** Độ dịch camera thủ công (px) hoặc tự động trôi theo quỹ đạo Lissajous/Pan mượt nếu có `driftPx`. */
  cameraOffsetX?: number;
  cameraOffsetY?: number;
  driftPx?: {x: number; y: number};
  driftPeriodSec?: number;
  /** Mặt phẳng nét Z (px, mặc định 0). Các lớp xa |z - focusZ| lớn có thể giảm nhẹ độ nét ở quality='high'. */
  focusZ?: number;
  dofBlurMaxPx?: number;
  /** Bắt buộc liên kết tự động nếu bọc bên trong <CameraRig>. */
  linkCamera?: boolean;
}

export interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Cao độ Z (px): âm = lùi ra hậu cảnh (< 0), 0 = mặt phẳng chính, dương = nổi về phía khán giả (> 0). */
  z: number;
  /** Giữ nguyên kích thước font/box thiết kế ở trạng thái tĩnh (chỉ dịch chuyển thị sai theo camera). */
  preserveSize?: boolean;
  /** Tùy chọn giảm nhẹ độ tương phản ở hậu cảnh rất xa (atmospheric haze 0..0.4). */
  atmosphericFade?: number;
  zIndex?: number;
  style?: React.CSSProperties;
}
```

---

#### F. `CameraRig` — Dàn Máy quay Ảo Xác định cho Toàn Cảnh STEM (MỚI)

Đây là nâng cấp "tạo bước nhảy lượng tử" cho video Toán, Lý, Hóa và Code Walkthrough:

```ts
export interface CameraKeyframe {
  atFrame?: number;
  atSec?: number;
  /** Điểm tâm khung nhìn cần đưa vào giữa màn hình (px hoặc % tùy `unit`, mặc định giữa canvas). */
  x?: number;
  y?: number;
  /** Hệ số phóng đại (1 = toàn cảnh, 1.8 = cận cảnh, 0.85 = thu rộng). */
  zoom?: number;
  rotationDeg?: number;
  /** Nghiêng 2.5D nhẹ của mặt phẳng sân khấu (chỉ bật khi perspectivePx > 0). */
  tiltXDeg?: number;
  tiltYDeg?: number;
  easing?: EasingPreset;
}

export interface CameraShakeEvent {
  atFrame?: number;
  atSec?: number;
  durationFrames?: number;
  durationSec?: number;
  amplitudePx?: number;
  /** Hướng va chạm chuẩn hóa (ví dụ [1, 0] cho va chạm ngang trên CollisionTrack); bỏ trống = đa hướng. */
  direction?: [number, number];
  frequencyHz?: number;
  dampingLambda?: number;
  seed?: string;
}

export interface CameraRigProps extends BaseEffectProps {
  children: React.ReactNode;
  keyframes: CameraKeyframe[];
  unit?: 'px' | 'percent';
  /** Các cú rung chấn vật lý tắt dần (ví dụ va chạm cơ học hoặc điểm nhấn định lý). */
  shakes?: CameraShakeEvent[];
  perspectivePx?: number;
  /** Độ mượt giữa các keyframe khi không chỉ định riêng trên từng keyframe. */
  defaultEasing?: EasingPreset;
  /** Cắt gọn overflow khung hình chuẩn sân khấu. */
  clipToStage?: boolean;
}
```

- **`useCameraContext()`:** Export hook nội bộ cho phép `ParallaxLayer` và các overlay HUD đọc được trạng thái `{panX, panY, zoom, rotationDeg}` hiện tại của `CameraRig` mà **không cần truyền props tay xuống nhiều tầng**!
- **An toàn `reducedMotion`:** Khi `reducedMotion === true`, `CameraRig` **tắt hoàn toàn `shakes` và `rotationDeg`/`tilt`**, còn chuyển cảnh `zoom/pan` được cắt gọn thành bước chuyển tức thì hoặc cross-fade an toàn tiền đình.

---

#### G. `AtmosphericVignette` & `PrismSplitReveal` — Khí quyển Điện ảnh & Tán sắc Quang học (MỚI)

1. **`AtmosphericVignette`:** Tạo lớp khung tối/ấm siêu mảnh ở rìa khung hình bằng 1 `<div style={{ background: 'radial-gradient(...)' }}>` **Tier-1 GPU (zero SVG filter)**, hỗ trợ `focusCenter: [x%, y%]` (tạo điểm hội tụ sáng tinh tế lệch tâm theo bố cục *SplitFrame*), tự điều chỉnh ngưỡng mờ cho `LIGHT_THEME` / `ACADEMIC_PAPER_THEME` để viền giấy trông như ánh sáng phòng giảng thay vì vệt đen bẩn!
2. **`PrismSplitReveal`:** Bọc `children`, tạo 2 lớp sắc độ (`theme.effects.prismColors[0]` và `[1]`) lệch nhau theo vector `(spreadPx, spreadPx * 0.3)` tại `progress = 0` và hội tụ khít về `(0, 0)` theo lò xo `snappy` khi `progress → 1`. Sử dụng thuần `transform: translate3d` + `opacity` (**Tier-1 GPU**) với `mixBlendMode: theme.mode === 'dark' ? 'screen' : 'multiply'` vừa nhẹ vừa đẹp rực rỡ trên cả nền tối lẫn nền giấy sáng!

---

## 6. Quản trị GPU (Tier 1/2/3), Chủ đề Sáng/Giấy & An toàn Tiếp cận (`reducedMotion`)

### 6.1. Ngân sách Hiệu năng Chromium Headless (`RenderCapabilitiesContext.quality`)

Khi Remotion chụp ảnh từng frame ở $1920\times 1080$ hay $3840\times 2160$, mỗi hiệu ứng bắt buộc tuân thủ quy tắc phân cấp tự động:

| Component | Tier GPU Mặc định | Chế độ `'high'` | Chế độ `'balanced'` (Mặc định) | Chế độ `'fast'` (Preview nhanh / Low-end) |
| :--- | :---: | :--- | :--- | :--- |
| **`ShimmerSheen`, `AtmosphericVignette`, `PrismSplitReveal`, `CameraRig`** | **Tier 1** *(Composite-Only)* | Đầy đủ | Đầy đủ | Đầy đủ (chỉ dùng `translate3d`/`opacity`/`gradient`) |
| **`LeaderCallout`, `HighlighterSweep v2`, `EquationSweep`** | **Tier 2** *(SVG Vector)* | Đầy đủ + Halo + Beam | Đầy đủ + Halo | Bỏ `beamGlow` phụ, giữ nguyên đường nét vector sắc bén |
| **`SpotlightMask v2`** | **Tier 2 / Tier 3** | Cho phép `<feGaussianBlur>` ở `rect`/`pill` | Dùng `<radialGradient>` zero-blur khi `circle`, `<feGaussianBlur>` nhẹ (`≤ 8px`) cho `rect` | **0 `<feGaussianBlur>`**, dùng gradient hoặc viền cắt sạch $0\text{ms}$ |
| **`GlassSurface` & `TiltCard3D v2`** | **Tier 2 / Tier 3** | `backdropFilter: blur()` + `frostNoiseOpacity` | `backdropFilter: blur()` (không noise filter) | Tắt `backdropFilter`, **tự chuyển `backgroundColor: theme.effects.glassFallbackBg`** giữ chuẩn tương phản chữ |
| **`DepthParallaxStack`** | **Tier 1 / Tier 3** | Cho phép `dofBlurMaxPx` trên lớp xa | Giới hạn `dofBlur <= 3px` | Tắt DoF `blur()`, **giữ nguyên Parallax `translate3d`** (rất nhẹ!) |
| **`MotionBlurTrail v2`** | **Tier 3** | Tối đa `8` ghosts + `blurPx` + chromatic | Tối đa `4` ghosts + velocity gating | Tối đa `2` ghosts, `0 blur`, tự ngắt ngay khi `velocity ≈ 0` |

### 6.2. Ma trận Thích ứng 4 Chủ đề (`DARK` / `LIGHT` / `ACADEMIC_PAPER` / `HIGH_CONTRAST`)

Một lỗi phổ biến khi thiết kế effect là làm đẹp trên `DARK_THEME` nhưng sang `LIGHT_THEME` hoặc `ACADEMIC_PAPER_THEME` lại bị mất nét, lóa hoặc bẩn:

| Tham số Quang học | `DARK_THEME` (`#0f172a`) | `LIGHT_THEME` (`#f8fafc`) | `ACADEMIC_PAPER_THEME` (`#faf8f5`) | `HIGH_CONTRAST_THEME` (`#05080f`) |
| :--- | :--- | :--- | :--- | :--- |
| **`glassBg` / `glassFallbackBg`** | `rgba(30,41,59,0.62)` / `rgba(30,41,59,0.94)` | `rgba(255,255,255,0.76)` / `rgba(255,255,255,0.96)` | `rgba(255,255,255,0.86)` / `rgba(255,255,255,0.98)` | `rgba(13,20,36,0.90)` / `rgba(13,20,36,0.98)` |
| **`glassRimTopLeft`** *(Viền sáng 45°)* | `rgba(248,250,252,0.28)` | `rgba(255,255,255,0.95)` | `rgba(255,255,255,0.98)` | `rgba(255,255,255,0.55)` |
| **`elevationShadows.md`** | `0 2px 6px rgba(2,6,23,0.6), 0 18px 36px rgba(2,6,23,0.48)` | `0 1px 3px rgba(15,23,42,0.08), 0 14px 30px rgba(15,23,42,0.10)` | `0 1px 2px rgba(28,25,23,0.07), 0 10px 24px rgba(28,25,23,0.08)` | `0 0 0 1px rgba(255,255,255,0.28), 0 18px 36px rgba(0,0,0,0.8)` |
| **`calloutLineColor` / `Halo`** | `#cbd5e1` / `rgba(15,23,42,0.88)` | `#334155` / `rgba(248,250,252,0.92)` | `#1c1917` / `rgba(250,248,245,0.95)` | `#f8fafc` / `rgba(5,8,15,0.96)` |
| **`vignetteColor`** | `rgba(2, 6, 23, 0.42)` | `rgba(15, 23, 42, 0.10)` | `rgba(68, 64, 60, 0.12)` *(viền giấy ấm)* | `rgba(0, 0, 0, 0.55)` |
| **`prismColors`** | `['#38bdf8', '#f472b6']` | `['#0284c7', '#db2777']` | `['#1d4ed8', '#b45309']` | `['#22d3ee', '#facc15']` |

> **Kiểm định WCAG tự động:** Mọi badge trong `LeaderCallout` và `SpotlightMask` sử dụng `pickReadableTextColor()` từ `src/libs/core/colorUtils.ts` để đảm bảo tỷ lệ tương phản chữ tối thiểu $\ge 4.5:1$ (hoặc $\ge 7.0:1$ trong `HIGH_CONTRAST_THEME`).

### 6.3. Chiến lược `reducedMotion` Ngữ nghĩa (An toàn Tiền đình WCAG 2.2)

| Primitive | Hành vi Bình thường (`reducedMotion = false`) | Hành vi An toàn Tiền đình (`reducedMotion = true`) |
| :--- | :--- | :--- |
| **`CameraRig`** | Pan + Zoom mượt + Rotate + Damped Impact Shake | **Tắt hoàn toàn `shakes`, `rotationDeg`, `tiltX/Y`**; chỉ nhảy mượt tới khung zoom tĩnh tại mốc keyframe (không lia quét lớn gây chóng mặt) |
| **`DepthParallaxStack` & `TiltCard3D`** | Nghiêng 3D + trôi thị sai đa tầng | Khóa góc nghiêng về `(tiltX, tiltY)` tĩnh và khóa parallax offset về `0`; giữ nguyên `GlassSurface` và bóng đổ chiều sâu tĩnh |
| **`PrismSplitReveal`** | Hai bóng sắc độ trượt tách từ ngoài hội tụ vào | Không tách bóng lệch không gian; thay bằng cross-fade $0.2\text{s}$ tại chỗ |
| **`LeaderCallout` & `HighlighterSweep` & `EquationSweep`** | Vẽ nét SVG + tia quét laser | Hiện trực tiếp ở trạng thái rõ nét đúng mốc `delayFrames` (hoặc fade rất ngắn tại chỗ), bỏ tia sáng chớp |
| **`PulseWave v2` & `ShimmerSheen`** | Sóng lan rộng liên tục / dải lướt | Dừng tại 1 pha tĩnh thẩm mỹ (hoặc ẩn vệt lướt) để tránh nhấp nháy gây mất tập trung |

---

## 7. Cẩm nang Ứng dụng theo Domain STEM & Lộ trình Triển khai (`E1 → E2 → E3`)

### 7.1. Phối hợp Thực chiến Hiệu ứng Nhấn, Nhãn & Chiều sâu theo 6 Thư viện Domain

| Thư viện Domain | Tình huống Điển hình | Tổ hợp Hiệu ứng Đỉnh cao Đề xuất | Lưu ý Sư phạm |
| :--- | :--- | :--- | :--- |
| **`@lib/general`** *(Slide, Callout, LowerThird)* | Mở màn chương học hoặc thẻ tóm tắt công thức trọng tâm | `AtmosphericVignette` + `GlassSurface (elevation="md", rimLight)` + `ShimmerSheen` (1 nhịp `impulse`) | Chỉ dùng `ShimmerSheen` cho thẻ chốt kiến thức, không chạy loop liên tục gây mỏi mắt |
| **`@lib/math`** *(Giải tích, Hình Oxyz, Bảng xét dấu)* | Giảng cực trị $(x_0, y_0)$, diện tích tích phân, rút gọn phân thức | `CameraRig` (toàn cảnh $\to$ zoom vùng cực trị) + `SvgLeaderCallout` (`$f'(x_0) = 0$`) + `HighlighterSweep (variant="cross")` rút gọn vế + `EquationSweep` | Luôn bật `halo={true}` cho `SvgLeaderCallout` khi dây dẫn đi qua lưới `CoordinatePlane` |
| **`@lib/physics`** *(Cơ học, Va chạm, Mạch điện, Quang học)* | Hai xe va chạm trên `CollisionTrack`, phân tích lực hoặc vạch quang phổ | `CameraRig (shakes: [{ atSec, direction: [1, 0] }])` + `DepthParallaxStack` (nền lưới xa $z=-400$, vật lý $z=0$, nhãn lực $z=+150$) + `MotionBlurTrail v2` | Shake chỉ rung $\le 0.35\text{s}$ với biên độ $6\text{–}10\text{px}$ đúng theo phương va chạm |
| **`@lib/chemistry`** *(Nguyên tử Bohr, Chu trình Hess, Chuẩn độ)* | Gắn nhãn orbital, làm tối khung hình rọi vào bước chuyển electron | `SpotlightMask v2` (multi-target so sánh chất tham gia & sản phẩm) + `SvgLeaderCallout` (`$\Delta H^\circ$`) + `PrismSplitReveal` cho vạch phát xạ | Trên `ACADEMIC_PAPER_THEME`, ưu tiên `LeaderCallout (badgeVariant="solid")` và `HighlighterSweep` kiểu mực giấy |
| **`@lib/charts`** *(Biểu đồ, Ma trận, Bảng chân trị)* | Nhấn 2 cột chênh lệch lớn nhất hoặc ô dữ liệu bất thường | `SpotlightMask v2` (2 targets cùng `group` đối chiếu) + `LeaderCalloutGroup` tự giãn khoảng cách dọc + `PulseWave (shape="rect")` | Không dùng `TiltCard3D` nghiêng gắt lên `BarChart`/`LineChart` vì góc phối cảnh làm sai lệch nhận thức độ cao cột số liệu! |
| **`@lib/code`** *(CodeWindow, Diff, API Playground)* | Phóng to vào vòng lặp lồng nhau và gắn chú thích độ phức tạp $O(n\log n)$ | `CameraRig` zoom vào vùng dòng `12..20` + `HighlighterSweep (variant="marker")` + `LeaderCallout (routing="orthogonal")` + `GlassSurface` cho watch panel | Giữ `CameraRig` transition sắc gọn (`0.45s`, `editorialOut`), không rung lắc |

---

### 7.2. Lộ trình Triển khai 3 Giai đoạn (`E1 → E2 → E3`) & Tiêu chí Nghiệm thu

Mỗi giai đoạn triển khai tuân theo chu trình chuẩn của `AGENTS.md`: **Code `@lib/core` $\to$ Docs (`01-core-contract.md`, `02-lib-primitives.md`) $\to$ Showcase (`src/showcase/registry.tsx` + `subgroups.ts`) $\to$ Contract Tests (`src/libs/__tests__/contracts.test.tsx`) $\to$ `npm test && npm run build:libs && npm run lint && npm run build`**.

---

#### Giai đoạn E1 — Token Quang học `VideoTheme.effects v2`, Nâng cấp Bộ 3 Attention & `LeaderCallout` + `EquationSweep`
**Mục tiêu:** Giải quyết ngay lập tức toàn bộ trụ cột **Hiệu ứng Nhấn & Nhãn chú thích khoa học**, sửa các nút thắt hiệu năng/biến dạng hiện có.

1. **Mở rộng `tokens.ts` & `ThemeContext.tsx`:**
   - Bổ sung `glassFallbackBg`, `glassRimTopLeft`, `glassRimBottomRight`, `elevationShadows` (`sm/md/lg/floating`), `calloutLineColor`, `calloutHaloColor`, `vignetteColor`, `prismColors` cho cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`), hỗ trợ deep-merge `elevationShadows` trong `VideoThemeProvider`.
2. **Xây dựng `src/libs/core/effects/opticsMath.ts` (0 React, 0 DOM):**
   - `computeElbowCalloutPath()` (`elbow-45`, `orthogonal` có fillet bo góc, `straight`).
   - `relaxVerticalCalloutPositions()` (chống đè nhãn 1D xác định).
   - `computeParallaxLayerTransform()` & `computeDofBlurPx()`.
   - `computeFresnelSheenParams()` & `computeCameraViewportTransform()` & `evaluateCameraShake()`.
3. **Nâng cấp 3 Primitive Attention Hiện có (100% tương thích ngược):**
   - `SpotlightMask.tsx` v2: hỗ trợ multi-target cùng `group`, `atSec`, `blurMode` (`auto`/`gradient` zero-blur), `easing`/`transitionEasing`, optional `label` trên khung sáng.
   - `HighlighterSweep.tsx` v2: thêm `strikethrough`, `cross`, `box`, `underline-wave`, hỗ trợ `outFrames`/`outSec`/`totalFrames`/`exit`, xử lý aspect-safe cho `circle` & `cross`.
   - `PulseWave.tsx` v2: thêm `shape: 'circle' | 'rect' | 'pill' | 'crosshair'`.
4. **Xây mới `LeaderCallout.tsx` (`LeaderCallout`, `SvgLeaderCallout`, `LeaderCalloutGroup`) & `EquationSweep.tsx`:**
   - Hỗ trợ `<Latex />` chuẩn (`trust: false`), halo tách lưới, 3 nhịp vẽ đồng bộ.
5. **Showcase & Tests E1:**
   - Cập nhật demo cho 3 primitive nâng cấp và thêm mới mục trình diễn cho `LeaderCallout` (dùng trên đồ thị toán/sơ đồ), `EquationSweep` (quét công thức Euler/Tích phân).

**Tiêu chí Nghiệm thu E1:**
- `SpotlightMask` với 2 target cùng `group` tạo đúng 2 vùng mở sáng đồng thời trên `<mask>`, và `blurMode="gradient"` không sinh node `<feGaussianBlur>` trong DOM SVG.
- `HighlighterSweep variant="cross"` vẽ 2 nét chéo tuần tự đúng tỷ lệ pha và ẩn hoàn toàn tại `frame = 0` (`strokeOpacity = 0`).
- `SvgLeaderCallout` render thuần SVG hợp lệ qua `renderToStaticMarkup` không có thẻ `<div>` bọc ngoài `<g>`; `LeaderCalloutGroup` tách được 2 nhãn trùng tọa độ $Y$ đạt khoảng cách tối thiểu `minGapPx`.
- `EquationSweep` không sửa HTML bên trong `katex`, giữ `trust: false` và hiển thị toàn phần tại chế độ tĩnh mặc định.

---

#### Giai đoạn E2 — Vật liệu `GlassSurface`, `ShimmerSheen`, `TiltCard3D v2`, `DepthParallaxStack` & `AtmosphericVignette`
**Mục tiêu:** Chuẩn hóa ngôn ngữ **Chiều sâu & Ánh sáng Quang học** theo chuẩn Apple Liquid Glass + Material 3 Tonal Elevation cho toàn bộ 4 theme.

1. **Xây dựng `GlassSurface.tsx`:** Composable container với 5 bậc `elevation`, viền sáng $45^\circ$, và tự chuyển sang `glassFallbackBg` ở `quality="fast"` (kiểm chứng độ tương phản WCAG không suy giảm).
2. **Xây dựng `ShimmerSheen.tsx`:** Dải lướt sáng Tier-1 GPU (`loop` / `impulse`, cấu hình `angleDeg`, `pauseRatio`, `reducedMotion` safe).
3. **Nâng cấp `TiltCard3D.tsx` v2:** Tái sử dụng `GlassSurface` + `theme.effects.elevationShadows` + viền sáng Fresnel theo góc nghiêng + prop `shimmer`.
4. **Xây dựng `DepthParallaxStack.tsx` (`DepthParallaxStack` + `ParallaxLayer`) & `AtmosphericVignette.tsx`:** Thị sai $Z$-depth đa mặt phẳng kèm tự suy giảm theo `focusZ` khi `quality === 'high'`.
5. **Showcase & Tests E2:**
   - Demo 2.5D trực quan cho `DepthParallaxStack` (3 lớp chiều sâu: nền chấm $\to$ đồ thị/thẻ chính $\to$ nhãn nổi tiền cảnh) và `GlassSurface` chuyển đổi trực tiếp giữa 4 theme (`DARK` / `LIGHT` / `ACADEMIC_PAPER` / `HIGH_CONTRAST`).

**Tiêu chí Nghiệm thu E2:**
- `GlassSurface` ở `quality="fast"` bỏ `backdropFilter` nhưng sử dụng `glassFallbackBg` (đảm bảo `getContrastRatio(textPrimary, fallbackBg) >= 4.5` trên cả 4 theme!).
- `TiltCard3D` không còn hardcode chuỗi `boxShadow` trong JSX mà đọc hoàn toàn từ `theme.effects.elevationShadows`.
- `DepthParallaxStack` giữ nguyên kích thước thiết kế (`preserveSize`) khi ở trạng thái nghỉ và dịch chuyển đúng tỷ lệ $\frac{f}{f-z}$ khi có `cameraOffset` / `driftPx`.

---

#### Giai đoạn E3 — Dàn Máy quay Ảo `CameraRig`, Tán sắc `PrismSplitReveal` & `MotionBlurTrail v2`
**Mục tiêu:** Hoàn thiện lớp điều phối không gian điện ảnh cấp Level 2 (`CameraRig` + `DepthParallaxStack` coupling) và tối ưu hóa các hiệu ứng thời gian.

1. **Xây dựng `CameraRig.tsx` (`CameraRig` + `useCameraContext`):**
   - Hỗ trợ `keyframes` với `atSec`/`atFrame`, tọa độ `px`/`percent`, `zoom`, `rotationDeg`, `tiltX/Y`.
   - Hỗ trợ `shakes` tắt dần hàm mũ xác định theo `seed` + vector hướng.
   - Tích hợp ngược vào `DepthParallaxStack` (`linkCamera={true}`): khi `CameraRig` lia sang vùng $(x, y)$, các `ParallaxLayer` tự động hưởng hiệu ứng thị sai theo chiều sâu $Z$!
2. **Xây dựng `PrismSplitReveal.tsx`:** Hiệu ứng tán sắc sắc độ hội tụ bằng Tier-1 `translate3d` + `mixBlendMode`.
3. **Nâng cấp `MotionBlurTrail.tsx` v2:** Thêm `stepSec`, `activeStartFrame`/`activeEndFrame` (ngắt nhân bản subtree khi hết chuyển động), `tintMode: 'neutral' | 'chromatic' | 'accent'`.
4. **Kiểm chứng Tích hợp Thực chiến:**
   - Bổ sung Showcase interactive cho `CameraRig`, `PrismSplitReveal`, và kiểm thử song song ở cả `16:9` (`1920×1080`) lẫn `9:16` (`1080×1920`) với `reducedMotion={true}` / `quality="fast"`.

**Tiêu chí Nghiệm thu E3:**
- `CameraRig` với `keyframes: [{atSec: 0, x: 50, y: 50, zoom: 1}, {atSec: 1.5, x: 75, y: 30, zoom: 2}]` (`unit="percent"`) đặt điểm `(0.75W, 0.30H)` nằm đúng chính giữa viewport $(0.5W, 0.5H)$ tại `t = 1.5s` (sai số $< 0.5\text{px}$ trên mọi độ phân giải `16:9`, `9:16`, `1:1`).
- Khi `reducedMotion === true`, `CameraRig` tắt $100\%$ `shakes`, `rotationDeg` và `tilt`, không tạo chuyển động xoay/rung tiền đình.
- `MotionBlurTrail` với `activeEndFrame={40}` tại `frame = 60` render **0** node ghost ẩn thừa trong DOM (chỉ còn đúng 1 `children` gốc).
- Toàn bộ test suite (`npm test`), `npm run build:libs`, `npm run lint`, và `npm run build` vượt qua $100\%$.
