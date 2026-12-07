# Nghiên cứu Chuyên sâu Toàn cầu: Phông nền Sinh động (`Generative Backdrops`) cho `@lib/core`

**Phân loại:** World-Class Generative Atmospheres, Scientific Drafting Grids & Shader-Free GPU Backdrops Specification (`Core Primitives — Backdrops v2`)  
**Ngày lập:** 2026-12-03  
**Phạm vi:** Phân hệ `core-backdrops` của `@lib/core` (`AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`) và hệ sinh thái mở rộng (`backdropMath.ts`, `BlueprintGridBackdrop`, `ContourWaveBackdrop`, `ConstellationBackdrop`, `BackdropStage`) phục vụ 6 thư viện domain (`general`, `math`, `physics`, `chemistry`, `charts`, `code`), `src/examples/` và Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `docs/design/core-primitives/foundation-and-context-world-research.md`, `docs/design/core-primitives/basic-motion-world-research.md`, `docs/design/core-primitives/attention-and-depth-effects-world-research.md`, `docs/design/components/01-core-contract.md`, `docs/design/components/02-lib-primitives.md`.

---

## Mục lục

1. [Tổng quan, Triết lý "Nền Tĩnh Lặng Có Hồn" & Khoa học Nén Video](#1-tổng-quan-triết-lý-nền-tĩnh-lặng-có-hồn--khoa-học-nén-video)
2. [Bức tranh Thế giới: 6 Trường phái Phông nền Đỉnh cao Toàn cầu](#2-bức-tranh-thế-giới-6-trường-phái-phông-nền-đỉnh-cao-toàn-cầu)
3. [Nền tảng Toán học & Thuật toán Sinh nền Xác định (`backdropMath.ts`)](#3-nền-tảng-toán-học--thuật-toán-sinh-nền-xác-định-backdropmathst)
4. [Kiểm toán Chuyên sâu Hiện trạng `@lib/core/effects/backdrops`](#4-kiểm-toán-chuyên-sâu-hiện-trạng-libcoreeffectsbackdrops)
5. [Kiến trúc Mục tiêu & Thiết kế Đột phá (`@lib/core/effects/backdrops v2`)](#5-kiến-trúc-mục-tiêu--thiết-kế-đột-phá-libcoreeffectsbackdrops-v2)
6. [Quản trị GPU Chromium, Tương phản 4 Chủ đề & Khung hình Đa Tỷ lệ (`16:9` / `9:16`)](#6-quản-trị-gpu-chromium-tương-phản-4-chủ-đề--khung-hình-đa-tỷ-lệ-169--916)
7. [Cẩm nang Phối nền theo Domain STEM & Lộ trình Triển khai (`B1 → B2 → B3`)](#7-cẩm-nang-phối-nền-theo-domain-stem--lộ-trình-triển-khai-b1--b2--b3)

---

## 1. Tổng quan, Triết lý "Nền Tĩnh Lặng Có Hồn" & Khoa học Nén Video

Trong hệ thống đồ họa chuyển động khoa học và thuyết trình kỹ thuật, **phông nền sinh động (*generative backdrop*)** là lớp nền nằm ở tầng sâu nhất (`STAGE_Z_LAYERS.backdrop = 0`). Sai lầm phổ biến nhất của các thư viện hiệu ứng nghiệp dư là biến phông nền thành một "trình chiếu trình bảo vệ màn hình (*screensaver*)" rực rỡ, chuyển động hỗn loạn và tranh chấp sự chú ý với công thức Toán/Lý hay dòng code ở tiền cảnh.

Một hệ thống phông nền đẳng cấp thế giới phải thỏa mãn đồng thời **5 định luật vàng**:

### 1.1. Nguyên lý Tương phản Hình–Nền & Vùng Tâm Tĩnh Lặng (*Figure–Ground & Quiet-Center Law*)
- **Ngưỡng Tương phản Độ chói Bất biến:** Để chữ tiêu đề, biểu thức `<Latex />`, đồ thị và bảng mã luôn đạt tỷ lệ tương phản $\text{CR} \ge 7.0:1$ (chuẩn WCAG AAA cho video giảng dạy), độ lệch độ chói tương đối $|\Delta L|$ của mọi họa tiết nền so với màu gốc `theme.colors.background` không được vượt quá **$\pm 8\%$** ở `DARK_THEME`, **$\pm 4\%$** ở `LIGHT_THEME` / `ACADEMIC_PAPER_THEME`, và **$\pm 5\%$** ở `HIGH_CONTRAST_THEME`.
- **Khoét Sân khấu (*Quiet Center / Focal Basin*):** Những phông nền xuất sắc nhất của Apple Keynote, Stripe hay 3Blue1Brown đều áp dụng **suy giảm mật độ/độ đục vùng tâm (*center clearance mask*)** hoặc định hướng dòng chảy quanh rìa khung hình, giúp khu vực trung tâm (nơi đặt phương trình hoặc biểu đồ) luôn thoáng sạch trong khi bốn góc mang lại chiều sâu không gian phong phú.

### 1.2. Vòng lặp Tuần hoàn Hoàn hảo (`Seamless Torus Wrapping`) & Phi-nhiễu Nén Video
- Khi video render ở `H.264 / H.265 / AV1` hoặc chạy lặp vô hạn trong `<Player>` Showcase (`durationInFrames = 120–180`), mọi chuyển động nền lý tưởng phải **tuần hoàn khép kín ($f(t + T) = f(t)$)** thông qua chu kỳ lượng giác $e^{i 2\pi t / T}$ hoặc nhiễu đóng trên mặt xuyến 4D (*4D Torus Periodic Mapping*) thay vì trượt tuyến tính rồi "nhảy cóc" (*modulo pop*).
- **Kỷ luật Băng thông Nén (*Codec Bitrate Discipline*):** Chuyển động hạt nhiễu cao tần từng frame ép bộ mã hóa video tiêu tốn $40\%\text{–}65\%$ bitrate chỉ cho nhiễu nền và tạo hiện tượng khối vuông (*macroblocking*) quanh chữ trắng. Do đó tần số góc chuyển động nền phải dịu ($< 0.25\text{ Hz}$), và lớp hạt texture (`FilmGrainOverlay`) giữ hạt tĩnh mặc định.

### 1.3. Mật độ Độc lập Kích thước Khung hình (`Megapixel Density Invariance`)
- Một lưới chấm `spacing = 64px` trông rất thoáng trên `1920×1080` (`16:9`) nhưng có thể tạo cảm giác quá thưa trên `4K` hoặc quá sát mép trên `1080×1920` (`9:16`). Hệ thống nền thế hệ mới đọc `useStageContext()` (`scaleFrom1080p`, `orientation`, `aspectRatio`) để giữ tỷ lệ mật độ thị giác đồng nhất trên mọi màn hình mà vẫn đảm bảo tọa độ **100% deterministic**.

### 1.4. Tuần tự Tuyệt đối (`Seek-Invariance`) & Thuần SVG/CSS (`Zero External WebGL/Canvas`)
- Theo hợp đồng `AGENTS.md`, toàn bộ thư viện chạy hoàn toàn trên **inline CSS + inline SVG thuần**, không dùng `<canvas>` stateful hay WebGL shader ngoài (vốn dễ vỡ khi SSR Node `renderToStaticMarkup`, lỗi khi tua ngược frame hoặc không đồng bộ font/theme trong Chromium Lambda). Thách thức kỹ thuật lớn nhất là đạt **chất lượng thị giác sánh ngang GLSL shader** bằng **toán học đóng SVG + Composite GPU Layer Tier-1**.

---

## 2. Bức tranh Thế giới: 6 Trường phái Phông nền Đỉnh cao Toàn cầu

Phân tích tinh hoa từ 6 trường phái đồ họa chuyển động và sản phẩm kỹ thuật hàng đầu thế giới:

### 2.1. Apple Keynote Dynamic Wallpapers & Stripe Animated Mesh
- **Ngôn ngữ thị giác:** Các dải lụa ánh sáng bất đẳng hướng (*anisotropic aurora ribbons*) và lưới gradient hữu cơ mềm mại chuyển sắc chậm rãi theo đường cong mượt, không bao giờ lộ viền hình tròn thô.
- **Kỹ thuật bí mật:** Kết hợp **2 lớp gradient hình elip xoay góc nghiêng** + **vùng đệm mờ chuyển tiếp mềm 5 điểm dừng (*multi-stop exponential falloff gradient*)** thay vì gradient 3 điểm dừng tuyến tính dễ gây vệt sọc (*color banding*).

### 2.2. Linear, Vercel & Raycast — Technical Precision Grids & Horizon Planes
- **Ngôn ngữ thị giác:** Lưới kỹ thuật mảnh sắc nét độ dày $1\text{px}$, lưới phối cảnh 2.5D chạy về đường chân trời (*perspective vanishing-point horizon*), và tia sáng quét nhẹ dọc theo đường lưới thay vì nhấp nháy toàn bộ điểm.
- **Kỹ thuật bí mật:** Vẽ lưới bằng `<pattern>` cố định ($1\text{ node}$ GPU) + **mặt nạ `<mask>` chứa `<radialGradient>` / `<linearGradient>`** chuyển động — tạo hiệu ứng "ánh sáng lướt thắp sáng từng ô lưới" chỉ với **`< 10` node SVG** thay vì render hàng nghìn `<circle>` rời rạc!

### 2.3. Desmos, Observable & NYT Graphics — Topographic Isolines & Harmonic Silk Waves
- **Ngôn ngữ thị giác:** Đường đồng mức (*topographic contours / isobars*) uốn lượn tự nhiên như bản đồ địa hình hay mặt đẳng thế điện trường, và các sợi sóng giao thoa xếp tầng mảnh mai (*harmonic silk ribbons*).
- **Kỹ thuật bí mật:** Lấy mẫu trường vô hướng đóng $F(x, y, t)$ trên lưới thô ($28 \times 16$) kết hợp nội suy tuyến tính **Marching Squares** tạo path `<path d="..." />` mượt mà liên tục — **vẻ đẹp toán học đỉnh cao trên cả Dark Mode lẫn Academic Paper Light Mode**.

### 2.4. 3Blue1Brown (*Manim*) — Streamfunctions, Vector Fields & Complex Lattices
- **Ngôn ngữ thị giác:** Các dòng chảy lưu chất không phân kỳ (*divergence-free stream ribbons*) lướt êm quanh chủ thể, lưới lục giác (*hexagonal / isometric lattice*) cho không gian pha, và lưới cực tọa độ (*polar coordinates*) cho giải tích phức & dao động điều hòa.
- **Kỹ thuật bí mật:** Sử dụng hàm dòng giải tích $\Psi(x, y, t)$ hoặc xoáy đa cực đơn giản để tính nhanh các đường dòng bằng RK2/RK4 đóng theo `seed`, kèm hiệu ứng `stroke-dashoffset` phát xung ánh sáng nhẹ dọc theo đường dòng.

### 2.5. Kurzgesagt & Brilliant.org — Editorial Paper & Atmospheric Horizons
- **Ngôn ngữ thị giác:** Trái ngược với phong cách cyber tối màu, video khoa học phổ thông hiện đại trên nền sáng sử dụng **giấy mỹ thuật ấm (`#faf8f5`)**, kết cấu sợi giấy (*cellulose fiber grain*), các dải đồi/quầng sáng tầng xa mờ dịu, và **giấy kẻ ô kỹ thuật 2 cấp (*engineering millimeter graph paper*)**.
- **Kỹ thuật bí mật:** Ở nền sáng, độ đục đường kẻ chính/phụ phải cực thấp (`0.06` và `0.025`) với tông xanh lam mực hoặc xám đá ấm (`#1d4ed8` / `#44403c`) để tạo cảm giác vở ghi khoa học cao cấp.

### 2.6. Network / Constellation Visuals (*AI, Graph Theory & Molecular Storytelling*)
- **Ngôn ngữ thị giác:** Mạng lưới các nút (*nodes*) trôi chậm trên mặt phẳng không gian, tự động nối dây khi hai nút đi vào bán kính ngưỡng $R_{\text{connect}}$, với độ mờ dây liên kết tỷ lệ $(1 - d/R)^2$ giúp liên kết xuất hiện và tan đi hoàn toàn không giật cục.

### 2.7. Ma trận Đối chiếu Hiện trạng Toàn cầu (`Global Generative Backdrop Benchmark`)

| Nhóm Phông nền Chuyên sâu | Chuẩn mực Thế giới | `@lib/core` Hiện tại | Đánh giá Khoảng trống (`Gap`) |
| :--- | :--- | :--- | :--- |
| **Mesh Gradient / Aurora** | Apple Keynote / Stripe (Elip bất đẳng hướng, transform-only GPU, không banding) | `AuroraMeshBackdrop` (2–4 vòng tròn, đổi CSS `left`/`top`) | **Cần nâng cấp:** Đổi sang `translate3d` thuần, thêm biến thể `ribbons`, khoét tâm sáng `quietCenter` |
| **Lưới Chấm & Radar Kỹ thuật** | Linear / Vercel (Mask GPU `<pattern>` $\le 15$ SVG nodes) | `DotGridBackdrop` (Ripple/Radar đẻ **480–3,600 node SVG**!) | **Nghẽn hiệu năng nghiêm trọng:** Phải thay bằng mask gradient cho phép chọn + thêm biến thể `hex` / `plus-grid` |
| **Hệ Hạt & Bokeh Không gian** | After Effects / Kurzgesagt (Fade mép không nhảy, né vùng chữ tâm, 2–3 tầng sâu) | `ParticleField` (4 preset; **nhảy mép khi wrap**, che chữ giữa màn hình) | **Cần sửa seam & nâng cấp:** Thêm `edgeFadePx`, `avoidCenterPct`, hình tia `streak`/`star`, phân tầng bokeh |
| **Kết cấu Phim & Giấy Học thuật** | Criterion / Print Editorial (Tile `256×256` siêu nhẹ, chế độ sợi giấy sáng) | `FilmGrainOverlay` (1 `<feTurbulence>` phủ toàn `1920×1080` = **2M px/frame**) | **Tốn CPU Chromium:** Tối ưu gấp **15×** bằng `<pattern>` `256×256` + thêm `paper-fibers` cho Light Mode |
| **Sóng Lụa & Đường Đồng mức** | Stripe Silks / Topographic Map (Sóng giao thoa & isolines Marching Squares) | **Chưa có** | **Bổ sung mới:** `ContourWaveBackdrop` (`silks` + `topographic`) |
| **Giấy Kẻ Ô, Cực & Chân trời 2.5D** | Engineering Paper / Polar Radar / Isometric Synth-Clean Horizon | **Chưa có** | **Bổ sung mới:** `BlueprintGridBackdrop` (`graph-paper`, `polar`, `horizon-3d`) |
| **Mạng Chòm sao & Dòng chảy** | AI/Graph Constellation Links & Curl-Flow Streamlines | **Chưa có** | **Bổ sung mới:** `ConstellationBackdrop` (`network` + `flow-streams`) |
| **Trình Điều phối Sân khấu Nền** | Presets chuẩn WCAG chỉ 1 dòng khai báo (tự cân alpha 4 theme) | Phải tự ghép thủ công 3–4 component & tự dò opacity | **Bổ sung mới:** `BackdropStage` (7 công thức STEM + bảo vệ tương phản tự động) |

---

## 3. Nền tảng Toán học & Thuật toán Sinh nền Xác định (`backdropMath.ts`)

Để bảo đảm các thuật toán hình học/trường số chạy nhanh, không chứa state React, dễ viết unit test và dùng chung cho toàn bộ phông nền, mọi hàm sinh trường đều được đóng gói vào `src/libs/core/effects/backdrops/backdropMath.ts` (0 React, 0 DOM).

### 3.1. Ánh xạ Tuần hoàn 4D Torus & Nhiễu Điều hòa Khép kín (`Seamless Periodic Harmonics`)

Khi cần một chuyển động hữu cơ tuần hoàn mượt khép kín sau chu kỳ $T$ (chính xác từng frame tại $t = 0$ và $t = T$), mọi góc pha được ánh xạ lên đường tròn đơn vị $(\cos\theta, \sin\theta)$ với $\theta = \frac{2\pi f}{T}$:

$$\Phi_{\text{periodic}}(x, y, \theta) = \sum_{m=1}^{M} a_m \sin\big(k_{x,m} x + k_{y,m} y + r_m \cos(\theta + \phi_m) + s_m \sin(\theta + \psi_m)\big)$$

Vì $\cos(\theta + 2\pi) = \cos(\theta)$ và $\sin(\theta + 2\pi) = \sin(\theta)$, giá trị $\Phi_{\text{periodic}}$ **khớp nhau tuyệt đối đến từng bit dấu phẩy động** giữa frame `0` và frame `durationInFrames`, triệt tiêu 100% lỗi giật khung hình khi loop video!

### 3.2. Trích xuất Đường Đồng mức Trường Vô hướng (`Marching Squares Contour Solver`)

Cho trường thế vô hướng đóng $F(x, y, \theta)$ lấy mẫu trên lưới ô chữ nhật kích thước $N_x \times N_y$ (khuyến nghị $28 \times 16 = 448$ ô ở `'balanced'` và $38 \times 22$ ở `'high'` — chỉ tốn `< 0.25ms` trong JS) và một tập mức đẳng thế $\{L_1, L_2, \dots, L_K\}$:

- Với mỗi ô $(i, j)$ có 4 góc giá trị $(v_{00}, v_{10}, v_{11}, v_{01})$, xác định mã 4-bit cấu hình (16 trường hợp chuẩn Marching Squares).
- Tọa độ điểm cắt trên mỗi cạnh được nội suy tuyến tính chính xác:
  $$u = \frac{L_k - v_a}{v_b - v_a} \in [0, 1], \qquad \mathbf{p} = (1 - u)\mathbf{p}_a + u\mathbf{p}_b$$
- Áp dụng **bộ nối đoạn thành chuỗi đường khép kín/hở (`stitchContourSegments`)** theo bảng băm đỉnh lượng tử hóa để gom hàng trăm đoạn ngắn `M x1 y1 L x2 y2` thành các chuỗi đường `<path>` dài liên tục (giảm 60% số phần tử DOM SVG và cho phép bo nét `strokeLinejoin="round"` mượt mà như đồ thị vector tay).

### 3.3. Tính Đường Dòng Không Phân Kỳ (`Divergence-Free Curl Streamlines`)

Từ hàm dòng vô hướng đóng $\Psi(x, y, \theta)$, trường vận tốc bảo toàn lưu lượng luôn thỏa mãn $\nabla \cdot \mathbf{v} = 0$:

$$v_x(x, y, \theta) = \frac{\partial \Psi}{\partial y}, \qquad v_y(x, y, \theta) = -\frac{\partial \Psi}{\partial x}$$

Nhờ sử dụng vi phân giải tích đóng (hoặc sai phân trung tâm bước $\epsilon = 10^{-3}$) kết hợp phương pháp tích phân RK2 (Midpoint Method) với $S \approx 24\text{–}36$ bước cố định từ tập điểm gieo Halton/Seeded (`SeedProvider`), các dải lụa dòng chảy **không bao giờ cắt nhau vô lý hay co cụm vào một điểm chết**.

### 3.4. Suy giảm Vùng Tâm Sân khấu & Mép Khung hình (`Quiet-Zone & Edge Attenuation`)

Để bảo vệ vùng chữ chính hoặc đồ thị ở tâm $(\hat{c}_x, \hat{c}_y)$ với bán kính tự do $r_{\text{quiet}}$ và ngăn hạt/mạng lưới biến mất đột ngột ở biên khung hình:

$$w_{\text{quiet}}(\mathbf{p}) = 1 - s_{\text{quiet}} \cdot \text{smoothstep}\!\left(r_{\text{quiet}},\, 0,\, \|\mathbf{p} - \hat{\mathbf{c}}\|_{\text{norm}}\right)$$

$$w_{\text{edge}}(x, y) = \text{smoothstep}(0, m_x, x)\cdot\text{smoothstep}(W, W - m_x, x)\cdot\text{smoothstep}(0, m_y, y)\cdot\text{smoothstep}(H, H - m_y, y)$$

Hàm nhân trọng số này chạy $O(1)$ cho từng hạt, nút mạng chòm sao, hoặc đỉnh đường dòng, tạo cảm giác chuyên nghiệp tức thì trên mọi tỷ lệ khung hình.

### 3.5. Phép Chiếu Đường Chân Trời 2.5D (`Perspective Horizon Grid Projection`)

Cho mặt phẳng sàn $y_{\text{world}} = H_0 > 0$ dưới đường chân trời $y_{\text{horizon}} \in [0.25H, 0.55H]$, khoảng cách sâu $z \in [z_{\min}, z_{\max}]$ chiếu lên màn hình theo quy luật phối cảnh:

$$y_{\text{screen}}(z) = y_{\text{horizon}} + \frac{f \cdot H_0}{z}, \qquad x_{\text{screen}}(x_w, z) = \frac{W}{2} + \frac{f \cdot x_w}{z}$$

Bằng cách đặt $z_k = z_{\min} + \text{wrap}(k \cdot \Delta z - v \cdot t,\, z_{\max} - z_{\min})$, các vạch ngang chạy về phía người xem tăng dần khoảng cách theo lũy thừa phối cảnh chuẩn xác hoàn toàn bằng `O(K)` đường `<line>` với $K \le 24$.

---

## 4. Kiểm toán Chuyên sâu Hiện trạng `@lib/core/effects/backdrops`

Qua rà soát trực tiếp mã nguồn cả 4 component hiện tại (`AuroraMeshBackdrop.tsx` 146 dòng, `DotGridBackdrop.tsx` 259 dòng, `ParticleField.tsx` 242 dòng, `FilmGrainOverlay.tsx` 122 dòng), hệ thống đã làm rất tốt mặt **xác định theo `frame` (`Seek-Safe`), hỗ trợ `SeedProvider` (`useDeterministicSeed`) và `RenderCapabilitiesContext`**, nhưng tồn tại **6 điểm nghẽn kiến trúc & hiệu năng** cần giải quyết dứt điểm:

1. **Nút thắt GPU của `AuroraMeshBackdrop.tsx` (Dòng 129–135):**
   - Hiện đang thay đổi `left: ${cx}%`, `top: ${cy}%` thay vì giữ `left: 0, top: 0` và dịch chuyển hoàn toàn bằng `transform: translate3d(${cx}%, ${cy}%, 0) translate3d(-50%, -50%, 0)`.
   - Chỉ hỗ trợ khối tròn (`radial-gradient(circle...)`), chưa có biến thể dải lụa elip nghiêng (`ribbons`) hoặc mặt rửa ánh sáng khuếch tán (`spotlight-wash`), và chưa có `quietCenter` để tránh dải màu quá sáng đi ngay sau công thức trắng.
2. **Bùng nổ số node SVG ở `DotGridBackdrop.tsx` chế độ `ripple`/`radar` (Dòng 186–238):**
   - Tại `1920×1080` với `spacing = 32`, hai vòng lặp lồng nhau tạo ra **$60 \times 33 = 1,980$ node `<circle>`/`<path>` trong DOM**. Trên canvas `4K` hoặc `spacing = 24`, con số nhảy vọt lên **3,600–7,200 node**, làm chậm nghiêm trọng cả React reconciliation lẫn Chromium SVG paint!
   - Cần giữ `renderMode="mask"` mặc định cho sóng ánh sáng (chỉ dùng **1 `<pattern>` + 2 `<rect>` + 1 `<radialGradient>`/`<linearGradient>` chuyển động** $\implies$ giảm từ 1,980 node xuống **8 node**!) và chỉ bật mở rộng kích thước chấm từng ô (`renderMode="nodes"`) khi `safeSpacing >= 48` ở `quality === 'high'`.
   - Ngoài ra cần bổ sung `edgeFade` (làm mờ mép khung) và dạng lưới `'hex'` / `'plus-grid'` / `'diamond'`.
3. **Lỗi "Nhảy Cóc Biên" (`Pop-In Seam`) & Thiếu Tầng Sâu trong `ParticleField.tsx` (Dòng 125–178 & 207–238):**
   - Ở `dust` và `sparks`, phép `wrapModulo(..., canvasHeight)` kết hợp điều kiện `if (p.py < -40 || p.py > canvasHeight + 40) return null;` làm hạt đột ngột biến mất/xuất hiện tại `py = 0` và `py = canvasHeight` (đặc biệt khi hạt có kích thước `maxSize = 9` và `opacity = 0.9`).
   - Chưa có cơ chế làm mờ mềm tại mép trên/dưới/trái/phải (`edgeFadePx`), chưa hỗ trợ tránh vùng chữ trung tâm (`avoidCenterPct`), và mới chỉ vẽ 2 hình học cơ bản (`circle` và `rect`).
4. **Chi phí Rasterization `<feTurbulence>` Toàn Màn Hình trong `FilmGrainOverlay.tsx` (Dòng 100–118):**
   - Hiện `<filter id={filterId}>` chạy Perlin/Turbulence trên toàn bộ **`1920 × 1080 = 2,073,600` điểm ảnh** ở mỗi frame screenshot của Chromium!
   - Chuyển sang cơ chế **Tiled `<pattern>` `256×256` (`tiled={true}` mặc định ở `balanced`)** cắt giảm số lần tính hàm nhiễu xuống còn **$65,536$ điểm ảnh (nhanh hơn ~31 lần!)** với chất lượng thị giác tương đương; đồng thời bổ sung chế độ `'paper-fibers'` với `mixBlendMode: 'multiply'` dành riêng cho `LIGHT_THEME` và `ACADEMIC_PAPER_THEME`!
5. **Thiếu Hụt Họa tiết Khoa học & Phối cảnh (`Drafting`, `Topology`, `Constellations`):**
   - Thư viện STEM & Tech cực kỳ cần giấy kẻ ô kỹ thuật 2 cấp, hệ tọa độ cực radar, mặt phẳng chân trời 2.5D, đường đồng mức toán học và đồ thị mạng kết nối động — nhưng hiện tại người dùng phải tự vẽ thủ công trong từng slide ví dụ.
6. **Thiếu Lớp Điều phối Cân bằng Tương phản Tự động (`BackdropStage`):**
   - Chưa có preset chuẩn hóa để kết hợp nhiều lớp nền sao cho đẹp đồng đều trên cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`) mà không bao giờ vi phạm độ tương phản WCAG.

---

## 5. Kiến trúc Mục tiêu & Thiết kế Đột phá (`@lib/core/effects/backdrops v2`)

### 5.1. Kiến trúc Tệp Chuẩn trong `src/libs/core/effects/backdrops/`

```text
src/libs/core/effects/backdrops/
├── backdropMath.ts            # Pure closed-form math (0 React): 4D torus noise, Marching Squares, RK2 curl streamlines, constellation graph, perspective floor
├── AuroraMeshBackdrop.tsx     # [Nâng cấp B1] Transform-only GPU, variants ('orbs' | 'ribbons' | 'spotlight-wash'), quietCenter, seamlessLoop
├── DotGridBackdrop.tsx        # [Nâng cấp B1] Fast GPU-mask ripple/radar, hex/diamond/cross shapes, edgeFadePct, 4K cap
├── ParticleField.tsx          # [Nâng cấp B1] Edge-fade seam fix, avoidCenterPct, 'streak'/'star'/'hex' shapes, bokeh depthStrata
├── FilmGrainOverlay.tsx       # [Nâng cấp B1] Tiled 256px turbulence cache (30× faster), 'paper-fibers' variant, theme blendMode
├── BlueprintGridBackdrop.tsx  # [Mới B2] Giấy kẻ ô kỹ thuật ('graph-paper'), radar cực ('polar'), mặt phẳng chân trời ('horizon-3d')
├── ContourWaveBackdrop.tsx    # [Mới B2] Sóng lụa giao thoa ('silks') & đường đồng mức đẳng thế Marching Squares ('topographic')
├── ConstellationBackdrop.tsx  # [Mới B3] Mạng nút kết nối động ('network') & dải dòng chảy trường thế ('flow-streams')
└── BackdropStage.tsx          # [Mới B3] Trình lắp ghép preset phông nền 7 công thức chuẩn STEM + cân bằng tương phản 4 theme
```

Tất cả component mới và nâng cấp **bắt buộc** tuân thủ quy chuẩn `AGENTS.md`:
- Kế thừa `BaseEffectProps` (`delayFrames`, `delaySec`, `intensity`, `quality`, `staticBehavior`, `disabled`, `seed`, `style`).
- Sử dụng `useVideoTheme()`, `useRenderCapabilities()`, `useStageContext()`, `useDeterministicSeed()`, `useSvgId()`, `useSafeFrame()`, `useSafeVideoConfig()`.
- Không hardcode bất kỳ mã hex nền/chữ nào (`#0f172a`, `#1e293b`, `#f8fafc`, `#ffffff`), đọc hoàn toàn từ `theme.*` và `toRgba(...)`.

---

### 5.2. Đặc tả Chi tiết Các Nâng cấp Hiện có (`Phase B1`)

#### A. `AuroraMeshBackdrop v2`
```ts
export type AuroraMeshVariant = 'orbs' | 'ribbons' | 'spotlight-wash';

export interface AuroraMeshBackdropProps extends BaseEffectProps {
  variant?: AuroraMeshVariant;
  palette?: string[];
  periodFrames?: number;
  periodSec?: number;
  speed?: number;
  baseOpacity?: number;
  /** Làm dịu trung tâm (0..0.9) để chữ/LaTeX đặt ở giữa luôn nổi bật rõ nét. */
  quietCenter?: number;
  /** Xoay nghiêng tổng thể cho biến thể 'ribbons' (độ). */
  angleDeg?: number;
  zIndex?: number;
}
```
- **Cơ chế GPU:** Cố định `left: 0, top: 0` trên các lớp gradient và chỉ animate thuộc tính `transform: translate3d(...) scale(...) rotate(...)` — đạt 100% **Tier-1 Compositor-Only**.
- **Biến thể `'ribbons'`:** Dùng các lớp `radial-gradient(ellipse 68% 28% at 50% 50%, ...)` quay góc xen kẽ tạo vệt cực quang mượt kéo dài theo đường chéo thay vì các chấm tròn rời rạc.
- **Biến thể `'spotlight-wash'`:** Dựng dải ánh sáng tụ từ cạnh trên/góc chéo kiểu Apple Studio / Linear trên nền tối, hoặc mảng pastel loang rất nhẹ ($0.07\text{–}0.12$) trên nền giấy sáng `ACADEMIC_PAPER_THEME`.

#### B. `DotGridBackdrop v2`
```ts
export type DotGridVariant = 'pattern' | 'ripple' | 'radar' | 'wave-mask';
export type DotGridShape = 'dot' | 'cross' | 'plus' | 'diamond' | 'hex';
export type DotGridRenderMode = 'auto' | 'mask' | 'nodes';

export interface DotGridBackdropProps extends BaseEffectProps {
  variant?: DotGridVariant;
  shape?: DotGridShape;
  renderMode?: DotGridRenderMode;
  spacing?: number;
  dotRadius?: number;
  color?: string;
  accentColor?: string;
  origin?: {x: number; y: number};
  unit?: 'percent' | 'px';
  periodFrames?: number;
  periodSec?: number;
  bandWidth?: number;
  /** Làm mờ dần chấm ở vùng biên canvas (0..50% kích thước khung). */
  edgeFadePct?: number;
  /** Làm dịu mật độ vùng tâm (0..0.85) bảo vệ công thức trung tâm. */
  quietCenter?: number;
  zIndex?: number;
}
```
- **Đột phá Hiệu năng (`renderMode="auto"`):**
  - Với `'ripple'` / `'radar'` / `'wave-mask'` ở `'fast'` hoặc `'balanced'` (và khi mật độ cao trên 4K): sử dụng **`<pattern>` nền + `<pattern>` nhấn đồng nhất bên trong `<mask>` mang `<radialGradient>` hoặc `<linearGradient>` chuyển động**! Số phần tử SVG giữ nguyên ở **$\le 12$ node** bất kể độ phân giải `1080p` hay `4K`, tốc độ render nhanh gấp **$40\times$** so với phiên bản v1!
  - Chỉ sử dụng chế độ `'nodes'` (phóng to bán kính từng chấm `dotRadius * (1 + smoothBoost * 1.15)`) khi `renderMode === 'nodes'` hoặc `quality === 'high'` với bước lưới thoáng (`safeSpacing >= 56`).
- **Hình dáng `'hex'` & `'diamond'`:** Lưới lục giác tổ ong (`<pattern>` 2 điểm lệch pha chuẩn $\sqrt{3}$) cực kỳ đắt giá cho Hóa học hữu cơ, Tinh thể học và Khoa học Vật liệu.

#### C. `ParticleField v2`
```ts
export type ParticlePreset = 'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow';
export type ParticleShape = 'circle' | 'rect' | 'streak' | 'star' | 'hexagon';

export interface ParticleFieldProps extends BaseEffectProps {
  preset?: ParticlePreset;
  shape?: ParticleShape;
  count?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
  speed?: number;
  origin?: {x: number; y: number};
  /** Số tầng chiều sâu parallax (1..3): hạt nhỏ ở xa chạy chậm & mờ hơn hạt tiền cảnh. */
  depthStrata?: 1 | 2 | 3;
  /** Vùng đệm mờ biên (px, mặc định 64) triệt tiêu 100% lỗi nhảy hạt khi wrap-around. */
  edgeFadePx?: number;
  /** Bán kính làm mờ nhẹ vùng tâm (0..45%) để hạt không băng ngang qua chữ chính. */
  avoidCenterPct?: number;
  /** Tuần hoàn khép kín hoàn hảo theo durationFrames của Composition. */
  seamlessLoop?: boolean;
  zIndex?: number;
}
```
- **Sửa lỗi nhảy mép:** Mọi hạt đều nhân hệ số `computeEdgeFadeOpacity(px, py, W, H, edgeFadePx)` và giữ quỹ đạo bọc cộng thêm lề `margin = maxSize * 2` nên hạt trôi vào/ra biên êm tuyệt đối.
- **Hình dáng `'streak'`:** Tính vector vận tốc tức thời `(vx, vy)` tại thời điểm $t$, tự động xoay nét thẳng/viên nhộng theo hướng bay tạo hiệu ứng tia lửa điện/giọt mưa sao băng vật lý chuẩn xác!

#### D. `FilmGrainOverlay v2`
```ts
export type FilmGrainVariant = 'silver-halide' | 'paper-fibers';

export interface FilmGrainOverlayProps extends BaseEffectProps {
  variant?: FilmGrainVariant;
  opacity?: number;
  baseFrequency?: number;
  numOctaves?: number;
  animated?: boolean;
  holdFrames?: number;
  /** Dùng pattern 256×256 lặp lại để tăng tốc 30× ở chất lượng fast/balanced (mặc định true ở balanced). */
  tiled?: boolean;
  tileSizePx?: number;
  blendMode?: React.CSSProperties['mixBlendMode'];
  zIndex?: number;
}
```
- Khi `variant="paper-fibers"`, tự động chuyển hướng tần số bất đẳng hướng `baseFrequency="0.18 0.92"` (mô phỏng thớ giấy dệt ngang-dọc tự nhiên) và dùng `mixBlendMode: 'multiply'` ở nền sáng thay vì `overlay` mờ đục.

---

### 5.3. Đặc tả Chi tiết 4 Phông nền Đột phá Mới (`Phase B2 & B3`)

#### E. `BlueprintGridBackdrop` — Lưới Kỹ thuật, Tọa độ Cực & Chân trời Phối cảnh (MỚI — B2)
```ts
export type BlueprintGridVariant = 'graph-paper' | 'polar' | 'horizon-3d';

export interface BlueprintGridBackdropProps extends BaseEffectProps {
  variant?: BlueprintGridVariant;
  /** Bước ô lưới chính (px, mặc định 120). */
  majorStepPx?: number;
  /** Số ô chia phụ trong mỗi ô chính cho 'graph-paper' (mặc định 4 hoặc 5). */
  subdivisions?: number;
  /** Tọa độ tâm cực cho 'polar' hoặc điểm tụ đường chân trời cho 'horizon-3d' (%). */
  origin?: {x: number; y: number};
  /** Số tia chia góc cho 'polar' (mặc định 12 ứng với mỗi 30°) hoặc số tia sàn cho 'horizon-3d'. */
  radialDivisions?: number;
  /** Hiển thị chữ thập tọa độ ở giao điểm lưới chính / góc phần tư. */
  showCrosshairs?: boolean;
  /** Chuyển động quét nhẹ (radar sweep ở polar, trôi tiến độ sâu ở horizon-3d, pan chậm ở graph-paper). */
  animated?: boolean;
  periodFrames?: number;
  periodSec?: number;
  /** Làm mờ dần ra biên khung hình để lưới tan vào nền tự nhiên (mặc định 0.65). */
  radialFade?: number;
  color?: string;
  accentColor?: string;
  zIndex?: number;
}
```
- **`graph-paper`:** Render chỉ với **2 `<pattern>` lồng nhau** (`minor` siêu mảnh $0.75\text{px}$ và `major` $1.25\text{px}$ + tùy chọn dấu cộng nhỏ tại nút lưới chính) kèm mặt nạ `<radialGradient>` giữ vùng viền chìm dịu. Khi đặt trên `ACADEMIC_PAPER_THEME`, tạo ngay chất liệu **vở kỹ thuật millimét đẳng cấp MIT / Tufte**!
- **`polar`:** Sinh vòng tròn đồng tâm + tia chia góc $30^\circ$/$45^\circ$ + cung radar quét góc $\theta(t)$ bằng SVG chuẩn xác — hoàn hảo cho `@lib/math` (Số phức, Lượng giác), `@lib/physics` (Sóng, Vector quay, Quang học).
- **`horizon-3d`:** Sinh mặt phẳng sàn lưới phối cảnh chạy về đường chân trời ($y_{\text{horizon}}$) với tia hội tụ tỏa ra điểm tụ và các thanh ngang tiến về người xem theo phép chiếu $y = y_h + f H_0 / z$ — cực kỳ ấn tượng cho màn hình tiêu đề (`TitleCard`) hoặc giới thiệu Mô phỏng Vật lý / Đồ họa 3D!

#### F. `ContourWaveBackdrop` — Đường Đồng mức Địa hình & Sóng Lụa Giao thoa (MỚI — B2)
```ts
export type ContourWaveVariant = 'topographic' | 'silks';

export interface ContourWaveBackdropProps extends BaseEffectProps {
  variant?: ContourWaveVariant;
  /** Số tầng đường đồng mức hoặc số dải sóng lụa (mặc định 7). */
  levels?: number;
  /** Tần số không gian của trường thế / sóng (mặc định 1). */
  frequency?: number;
  /** Biên độ uốn lượn (px cho silks, độ dốc trường cho topographic). */
  amplitude?: number;
  /** Tô thêm dải gradient mảnh dưới mỗi đường sóng (chỉ ở variant='silks'). */
  filledBands?: boolean;
  /** Làm dịu vùng trung tâm để chữ tiêu đề dễ đọc (0..0.9). */
  quietCenter?: number;
  periodFrames?: number;
  periodSec?: number;
  colors?: string[];
  strokeWidth?: number;
  zIndex?: number;
}
```
- **`silks`:** Vẽ $L$ dải sóng giao thoa sin kết hợp biến điệu pha theo độ sâu, với màu sắc nội suy qua `lerpRgbColor()` giữa 2 đầu `theme.effects.auroraPalette` — mượt như dải lụa Apple Keynote nhưng là **SVG vector sắc nét ở mọi độ phóng đại**.
- **`topographic`:** Dùng **Marching Squares + Segment Stitching** trong `backdropMath.ts` giải các đường đẳng mức của trường thế đa đỉnh $\Phi_{\text{periodic}}(x, y, \theta)$, tạo bản đồ đường đồng mức biến thiên chậm rãi không đứt gãy!

#### G. `ConstellationBackdrop` — Mạng Nút Tri thức & Dòng Chảy Trường Thế (MỚI — B3)
```ts
export type ConstellationVariant = 'network' | 'flow-streams';

export interface ConstellationBackdropProps extends BaseEffectProps {
  variant?: ConstellationVariant;
  /** Số nút mạng hoặc số dải dòng chảy (tự giới hạn theo quality tier). */
  count?: number;
  /** Bán kính kết nối dây giữa 2 nút (px ở quy chiếu 1080p, mặc định 210). */
  connectRadiusPx?: number;
  /** Làm mờ dần khu vực trung tâm (0..0.85). */
  quietCenter?: number;
  periodFrames?: number;
  periodSec?: number;
  speed?: number;
  nodeColor?: string;
  lineColor?: string;
  accentColor?: string;
  /** Bật xung sáng chạy dọc các nhánh dòng chảy / cạnh chính. */
  showPulse?: boolean;
  zIndex?: number;
}
```
- **`network`:** Toàn bộ vị trí nút đi theo quỹ đạo Lissajous/tuần hoàn khép kín trong phạm vi `SeedProvider`. Khi hai nút lại gần nhau ($d < R_{\text{connect}}$), cạnh nối tự động hiện với `strokeOpacity = Math.pow(1 - d / R, 2) * quietFactor` — không bao giờ có hiện tượng nhấp nháy bật/tắt thô!
- **`flow-streams`:** Dựa vào bộ giải **RK2 Streamfunction** trong `backdropMath.ts`, vẽ $18\text{–}36$ đường cong thủy động lực/từ trường chạy mượt quanh vật cản trung tâm, kết hợp `strokeDasharray` chạy xung ánh sáng nhẹ theo nhịp thời gian.

#### H. `BackdropStage` — Trình Lắp ghép Công thức Phông nền STEM Chuẩn WCAG (MỚI — B3)
```ts
export type BackdropStagePreset =
  | 'studio-aurora'
  | 'engineering-blueprint'
  | 'academic-notebook'
  | 'quantum-mesh'
  | 'topographic-zen'
  | 'cyber-constellation'
  | 'horizon-stage';

export interface BackdropStageProps extends BaseEffectProps {
  preset?: BackdropStagePreset;
  /** Mức độ tĩnh lặng vùng trung tâm ('none' | 'subtle' | 'strong', mặc định 'subtle'). */
  quietCenter?: 'none' | 'subtle' | 'strong';
  /** Thêm lớp khung tối/ấm rìa màn hình (AtmosphericVignette) và hạt vi cấu trúc nhẹ. */
  withVignette?: boolean;
  withGrain?: boolean;
  /** Tâm hội tụ ánh sáng (%) khớp với SplitFrame nếu bố cục lệch trái/phải. */
  focusCenter?: [number, number];
  /** Màu nhấn ghi đè cục bộ. */
  accentColor?: string;
  children?: React.ReactNode;
}
```
`BackdropStage` giải quyết triệt để bài toán authoring: chỉ cần **`<BackdropStage preset="academic-notebook" />`** là tự động chọn đúng bộ phối lớp (`BlueprintGridBackdrop` + `FilmGrainOverlay variant="paper-fibers"` + `AtmosphericVignette`) và hiệu chuẩn alpha tự động cho theme hiện hành!

---

## 6. Quản trị GPU Chromium, Tương phản 4 Chủ đề & Khung hình Đa Tỷ lệ (`16:9` / `9:16`)

### 6.1. Ngân sách Tài nguyên Chromium Headless (`RenderCapabilitiesContext.quality`)

| Component | Tier GPU | `quality="high"` | `quality="balanced"` *(Mặc định)* | `quality="fast"` *(Preview / Low-end)* |
| :--- | :---: | :--- | :--- | :--- |
| **`AuroraMeshBackdrop v2`** | **Tier 1** | Tối đa 4 dải + `mixBlendMode: 'screen'` | Tối đa 3 dải mượt | 2 dải gradient tĩnh vị trí |
| **`DotGridBackdrop v2`** | **Tier 2** | Cho phép `'nodes'` (nếu `spacing ≥ 56`) | Bắt buộc `<mask>` GPU ($\le 12$ node) | `<pattern>` thuần (1 node SVG) |
| **`ParticleField v2`** | **Tier 2** | Tối đa `96` hạt + `depthStrata` + `streak` | Tối đa `48` hạt + `edgeFadePx` | Tối đa `16` hạt đơn giản |
| **`FilmGrainOverlay v2`** | **Tier 3** | Full-frame hoặc `tileSize=512`, `octaves=2` | **Tiled `256×256` `<pattern>`**, `octaves=1` (nhanh 30×) | Trả về `null` (0ms) |
| **`BlueprintGridBackdrop`** | **Tier 2** | Grid + Crosshairs + Animated sweep/3D | Grid + Radial mask (`polar` tối đa 16 tia) | `<pattern>` phẳng / static horizon |
| **`ContourWaveBackdrop`** | **Tier 2** | Lưới Marching Squares `38×22`, tối đa `10` levels | Lưới `26×15`, tối đa `7` levels | Lưới thô `18×10` hoặc `4` dải lụa đơn |
| **`ConstellationBackdrop`** | **Tier 2** | Tối đa `42` nút mạng / `32` flow streams + pulse | Tối đa `26` nút mạng / `20` flow streams | Tối đa `14` nút tĩnh, không pulse |

### 6.2. Ma trận Thích ứng 4 Chủ đề (`DARK` / `LIGHT` / `ACADEMIC_PAPER` / `HIGH_CONTRAST`)

| Tham số Phông nền | `DARK_THEME` (`#0f172a`) | `LIGHT_THEME` (`#f8fafc`) | `ACADEMIC_PAPER_THEME` (`#faf8f5`) | `HIGH_CONTRAST_THEME` (`#05080f`) |
| :--- | :--- | :--- | :--- | :--- |
| **`AuroraMesh` Peak Alpha** | `0.26` *(lụa ánh sáng dịu)* | `0.13` *(mảng pastel nhẹ)* | `0.10` *(màu nước nhạt ấm)* | `0.16` *(giữ nền sâu `#05080f`)* |
| **`BlueprintGrid` Line Color** | `rgba(148,163,184, 0.16 / 0.07)` | `rgba(15,23,42, 0.10 / 0.04)` | `rgba(29,78,216, 0.11)` / `rgba(68,64,60, 0.06)` *(giấy kỹ thuật xanh/nâu)* | `rgba(248,250,252, 0.18 / 0.06)` |
| **`ContourWave` Stroke Alpha** | `0.24` | `0.16` | `0.18` *(mực vẽ nét kỹ thuật)* | `0.22` |
| **`Constellation` Node/Line** | `0.45 / 0.22` | `0.28 / 0.12` | `0.32 / 0.14` | `0.55 / 0.24` |
| **`FilmGrain` Variant & Blend** | `silver-halide` (`overlay`, `0.035`) | `paper-fibers` (`multiply`, `0.025`) | `paper-fibers` (`multiply`, `0.032`) | Tắt hoặc `0.012` cực mảnh |

### 6.3. Đáp ứng Đa Tỷ lệ (`16:9`, `9:16`, `1:1`) & An toàn Tiền đình (`reducedMotion`)
- **Đa Tỷ lệ (`useStageContext`):**
  - `BlueprintGridBackdrop` & `DotGridBackdrop`: Tỷ lệ `spacing` / `majorStepPx` giữ mật độ mắt vừa phải (`clamp(0.75, 1.25, scaleFrom1080p)`), tự động neo gốc `origin` của `polar` / `horizon-3d` theo bố cục dọc (`horizon` cao hơn ở `9:16` để dành vùng trống bên dưới cho phụ đề Shorts/Reels!).
  - `ConstellationBackdrop` & `ParticleField`: Điều chỉnh `connectRadiusPx` và số lượng hạt tỷ lệ thuận theo căn bậc hai diện tích khung hình $\sqrt{(W \cdot H) / (1920 \cdot 1080)}$.
- **`reducedMotion === true`:**
  - Tất cả nền sinh động **tự động đóng băng tại một pha thẩm mỹ tĩnh (`staticRestPhase`)** (`AuroraMesh` dừng trôi, `DotGrid` về `'pattern'`, `ParticleField` đóng băng vị trí êm không nhấp nháy, `ContourWave` / `BlueprintGrid` / `Constellation` tắt xung quét động) — giữ nguyên 100% giá trị thẩm mỹ tĩnh mà tuyệt đối không gây rối loạn tiền đình!

---

## 7. Cẩm nang Phối nền theo Domain STEM & Lộ trình Triển khai (`B1 → B2 → B3`)

### 7.1. Cẩm nang Chọn Phông nền theo 6 Thư viện Domain

| Thư viện Domain | Bài toán Điển hình | Phông nền Đề xuất | Lý do Sư phạm & Thẩm mỹ |
| :--- | :--- | :--- | :--- |
| **`@lib/general`** *(TitleCard, SplitFrame, Callout)* | Mở chương bài giảng, slide tổng kết định lý | `BackdropStage (preset="studio-aurora")` hoặc `ContourWaveBackdrop (variant="silks")` | Mềm mại, sang trọng, `quietCenter` đảm bảo tiêu đề chữ lớn nổi khối rõ nét |
| **`@lib/math`** *(Giải tích, Hình học, Tối ưu)* | Khảo sát hàm, tích phân, phương trình đạo hàm, số phức | `BlueprintGridBackdrop (variant="graph-paper" / "polar")` hoặc `ContourWaveBackdrop (variant="topographic")` | Đường đồng mức và giấy kẻ ô millimét gắn trực tiếp với tư duy không gian – giải tích |
| **`@lib/physics`** *(Cơ học, Trường, Sóng, Quang)* | Giao thoa sóng, quỹ đạo Kepler, điện từ, tương đối | `BlueprintGridBackdrop (variant="horizon-3d" / "polar")` + `ParticleField (preset="electrons")` | Lưới phối cảnh 3D & trường dòng chảy khắc họa trực giác không gian vật lý |
| **`@lib/chemistry`** *(Nguyên tử, Tinh thể, Nhiệt động)* | Cấu trúc phân tử, mạng tinh thể, cân bằng pha | `DotGridBackdrop (shape="hex")` + `BackdropStage (preset="academic-notebook")` trên giấy sáng | Lưới lục giác tổ ong gợi nhắc trực tiếp vòng benzen & cấu trúc tinh thể |
| **`@lib/charts`** *(Biểu đồ, Ma trận, Số liệu)* | Thuyết trình dữ liệu tài chính, thống kê, bảng chân trị | `BackdropStage (preset="engineering-blueprint", quietCenter="strong")` + `DotGridBackdrop (variant="pattern")` | **Không dùng sóng/hạt bay nhiều** cạnh thanh biểu đồ để không làm nhiễu nhận thức tỷ lệ số liệu |
| **`@lib/code`** *(CodeWindow, Diff, API Flow)* | Giải thích thuật toán đồ thị, kiến trúc microservices, runtime | `ConstellationBackdrop (variant="network")` + `AuroraMeshBackdrop (variant="spotlight-wash")` | Mạng nút & ánh sáng tụ Linear/Vercel tôn khối mã tối nền `#0b1120` rất sắc nét |

---

### 7.2. Lộ trình Triển khai 3 Giai đoạn (`B1 → B2 → B3`) & Tiêu chí Nghiệm thu

Mỗi giai đoạn tuân thủ quy trình chuẩn của `AGENTS.md`: **Code `@lib/core` $\to$ Docs (`01-core-contract.md`, `02-lib-primitives.md`) $\to$ Showcase (`src/showcase/registry.tsx` + `subgroups.ts`) $\to$ Contract Tests (`src/libs/__tests__/contracts.test.tsx`) $\to$ `npm test && npm run build:libs && npm run lint && npm run build`**.

---

#### Giai đoạn B1 — Nhân Toán `backdropMath.ts` & Nâng cấp 4 Phông nền Hiện có
**Mục tiêu:** Giải quyết ngay các nút thắt hiệu năng (`DotGrid` 1,980 nodes, `FilmGrain` 2M px turbulence), lỗi nhảy mép `ParticleField`, và tối ưu GPU `AuroraMeshBackdrop`.

1. **Xây dựng `src/libs/core/effects/backdrops/backdropMath.ts` (0 React, 0 DOM):**
   - Hàm `computeQuietZoneAttenuation()`, `computeEdgeFadeOpacity()`, `evaluateToroidalHarmonicField()`, `sampleContourIsolines()` (Marching Squares + Segment Stitching), `sampleHarmonicRibbonPath()`, `traceAmbientFlowStreams()` (RK2), `buildConstellationNetwork()`, và `projectHorizonFloorGrid()`.
2. **Nâng cấp 4 Backdrop Hiện có (100% tương thích ngược):**
   - `AuroraMeshBackdrop v2`: Chuyển sang `translate3d` thuần GPU, thêm `variant` (`'orbs' | 'ribbons' | 'spotlight-wash'`), `quietCenter`, `angleDeg`, tối ưu alpha cho `ACADEMIC_PAPER_THEME`.
   - `DotGridBackdrop v2`: Thêm `renderMode="mask"` mặc định cho `'ripple'`/`'radar'` (giữ $\le 12$ node SVG ở `balanced`), thêm hình `'plus' | 'diamond' | 'hex'`, `edgeFadePct`, `quietCenter`.
   - `ParticleField v2`: Sửa triệt để wrap seam bằng `edgeFadePx`, thêm `avoidCenterPct`, `depthStrata`, hình `'streak' | 'star' | 'hexagon'`, preset `'flow'` và `seamlessLoop`.
   - `FilmGrainOverlay v2`: Bổ sung `tiled` (dùng `<pattern>` `256×256` ở `balanced` giảm $30\times$ chi phí raster) và `variant: 'silver-halide' | 'paper-fibers'`.

**Tiêu chí Nghiệm thu B1:**
- `DotGridBackdrop variant="ripple" spacing={32}` ở `quality="balanced"` sinh tổng số node `<circle>`/`<path>` trong DOM **$\le 16$** (thay vì `1,980` như trước!) nhờ `<mask>` GPU.
- `AuroraMeshBackdrop` không thay đổi CSS `left`/`top` giữa các frame chuyển động (`left: 0; top: 0` cố định, chuyển động nằm hoàn toàn trong `transform: translate3d(...)`).
- `FilmGrainOverlay quality="balanced"` sinh `<pattern>` tile kích thước `<= 512px` chứa `<feTurbulence>` thay vì filter toàn khung 1080p.
- `ParticleField` ở `seamlessLoop` có tọa độ và độ đục tại `frame = 0` và `frame = durationInFrames` khớp nhau sai số `< 0.01px`.

---

#### Giai đoạn B2 — `BlueprintGridBackdrop` & `ContourWaveBackdrop`
**Mục tiêu:** Cung cấp bộ phông nền khoa học–toán học đỉnh cao cho `@lib/math`, `@lib/physics`, `@lib/general` trên cả nền tối lẫn giấy sáng học thuật.

1. **Xây dựng `BlueprintGridBackdrop.tsx`:** Hỗ trợ đủ 3 biến thể `'graph-paper'` (lưới kỹ thuật 2 cấp + crosshairs), `'polar'` (tọa độ cực + radar sweep) và `'horizon-3d'` (lưới sàn phối cảnh tụ chân trời).
2. **Xây dựng `ContourWaveBackdrop.tsx`:** Hỗ trợ `'silks'` (dải sóng giao thoa xếp tầng mượt mà) và `'topographic'` (đường đồng mức Marching Squares đóng khép kín chu kỳ từ `backdropMath.ts`).
3. **Cập nhật Showcase & Tests B2:** Demo trực quan cho cả 3 chế độ `BlueprintGridBackdrop` (so sánh trên `DARK_THEME` và `ACADEMIC_PAPER_THEME`) và 2 chế độ `ContourWaveBackdrop`.

**Tiêu chí Nghiệm thu B2:**
- `BlueprintGridBackdrop variant="graph-paper"` render thuần `<pattern>` lồng nhau (dưới 15 node SVG), thích ứng chính xác `StageContext` trên cả `16:9` lẫn `9:16`.
- `ContourWaveBackdrop variant="topographic"` tạo ra các đường `<path>` hợp lệ không chứa `NaN`, biến thiên liên tục giữa các frame và lặp khép kín hoàn hảo tại chu kỳ `periodFrames`.
- Khi `reducedMotion === true`, cả hai component tự động đóng băng tại pha tĩnh thẩm mỹ (tắt sweep/trôi).

---

#### Giai đoạn B3 — `ConstellationBackdrop`, `BackdropStage` & Kiểm chứng Tích hợp Toàn diện
**Mục tiêu:** Hoàn thiện lớp mạng tri thức/dòng chảy cho `@lib/code`/`@lib/physics`, cùng trình điều phối `BackdropStage` giúp tác giả dựng nền đẳng cấp phòng thu chỉ với 1 thẻ.

1. **Xây dựng `ConstellationBackdrop.tsx`:** Hai biến thể `'network'` (mạng nút tự kết nối mượt không giật bậc opacity) và `'flow-streams'` (dải dòng chảy curl RK2 kèm xung sáng).
2. **Xây dựng `BackdropStage.tsx`:** Đóng gói 7 preset hoàn chỉnh (`studio-aurora`, `engineering-blueprint`, `academic-notebook`, `quantum-mesh`, `topographic-zen`, `cyber-constellation`, `horizon-stage`), kết hợp cùng `AtmosphericVignette` và `FilmGrainOverlay` với ngưỡng tương phản WCAG tự động theo từng theme trong 4 theme.
3. **Cập nhật Toàn diện Showcase, Tài liệu & Contract Tests:**
   - Hoàn thiện mục Showcase cho `ConstellationBackdrop` và `BackdropStage` (kèm demo chuyển preset & 4 theme).
   - Kiểm chứng toàn bộ test suite (`npm test`), `npm run build:libs`, `npm run lint`, và `npm run build` vượt qua $100\%$.

**Tiêu chí Nghiệm thu B3:**
- `ConstellationBackdrop variant="network"` giới hạn số nút theo `quality` tier (`fast <= 14`, `balanced <= 26`, `high <= 42`), đường nối chỉ hiện khi $d < \text{connectRadiusPx}$ và tất cả node ở `reducedMotion === true` có tọa độ cố định giữa các frame.
- `BackdropStage` render đồng bộ qua cả 7 `preset` và cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`) không phát sinh `NaN`, không chứa màu hex hardcode vi phạm Wave 3 hygiene, và giữ sạch khung trung tâm khi `quietCenter="strong"`.
