# Hiến pháp Thiết kế Tối thượng: 48 `Domain Visuals` trên 3 Studio & 4 Canonical Themes (`design-003`)

- **Ngày:** 2026-12-21
- **Phiên bản:** `1.0` *(Chuẩn hóa tối cao áp dụng bắt buộc trước khi sửa mã nguồn `@webdocs/domain-visuals/src/renderers/` và 3 vỏ studio)*
- **Phạm vi:** Toàn bộ **48/48** component miền tại `js-interface-packages/domain-visuals/src/renderers/` + 3 vỏ hiển thị (`SlideCoreRendererShell`, `VideoCoreRendererShell`, `BookCoreRendererShell`) + 4 `CanonicalThemeId` (`editorial`, `modern`, `blueprint`, `chalkboard`)
- **Hệ quy chiếu quốc tế:** Edward Tufte (*The Visual Display of Quantitative Information*), Robert Bringhurst (*The Elements of Typographic Style*), Donald Knuth (TeX / Computer Modern), **ISO 80000-2** (Ký hiệu Toán), **IEC 60617 / ISO 31** (Mạch điện & Vật lý), **IUPAC** (*Green Book* & *Graphical Representation Standards*), **ASA / Leland Wilkinson** (*Grammar of Graphics*), **WCAG 2.1 AA/AAA & 1.4.11**, Grant Sanderson (*3Blue1Brown* choreography).
- **Tiền nhiệm (Trước đó):** [design-001](design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [rev-099](../reviews/rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md) · [plan-076](../plans/plan-076_2026-12-21_tai-cau-truc-triet-de-48-domains-remotion.md)
- **Kế nhiệm (Tiếp theo):** [plan-077_2026-12-21_dai-tu-toan-dien-48-domain-visuals-theo-design-003.md](../plans/plan-077_2026-12-21_dai-tu-toan-dien-48-domain-visuals-theo-design-003.md)

> **Điều khoản tối thượng:** Mọi component `Domain` muốn được hợp nhất (merge) hoặc đánh dấu hoàn thành **bắt buộc đạt >= 90/100 điểm Rubric (Phần V), 0 lỗi P0, và qua bước soi ảnh thực tế `1440×900`**. Không có ngoại lệ "tạm để vậy cho pass test SSR".

---

## Phần I — 7 Nguyên lý Thiết kế Khoa học Bất biến

### 1. Tỷ lệ Dữ liệu–Mực (*Edward Tufte — Data-Ink Ratio >= 0.75*)
- **Xóa bỏ khung hộp thừa:** Không bọc mọi nội dung trong card bo góc có nền xám đặc + bóng đổ dày + viền đôi. Mọi điểm ảnh phải phục vụ trực tiếp việc truyền tải đại lượng khoa học.
- **Lưới cực mảnh (Subtle Grid):** Lưới nền chỉ đóng vai trò dẫn mắt (`strokeWidth: 1.0–1.1px`, opacity `0.12–0.18`), tuyệt đối không tranh chấp thị giác với đường cong, vector hoặc thanh dữ liệu chính.
- **Nhãn trực tiếp (Direct Labeling):** Ưu tiên đặt tên chuỗi/điểm/vector **ngay cạnh đối tượng** thay vì đẩy người đọc sang một hộp chú giải (legend) ở xa. Chỉ dùng legend khi có >= 3 chuỗi giao cắt dày đặc.

### 2. Độ Chính xác Ký hiệu Học thuật Quốc tế (*Zero-ASCII Rule*)
Tuyệt đối **CẤM** hiển thị chuỗi ASCII thô kiểu `2x + 3 = 7`, `Ea = 85`, `1s2 2s2 2p2`, `y = 1.98x + 0.10`, `-2` trong sản phẩm cuối:
- **Toán học (ISO 80000-2 / TeX):**
  - Biến số và tên hàm in nghiêng: `$x$`, `$y$`, `$f(x)$`, `$f'(x)$`, `$\theta$`, `$\alpha$`.
  - Hằng số toán học, toán tử và vi phân in đứng: `$\mathrm{d}x$`, `$\mathrm{e}$`, `$\sin$`, `$\cos$`, `$\tan$`, `$\lim$`, `$\ln$`.
  - Vector bắt buộc có mũi tên hoặc in đậm đứng: `$\vec{F}$`, `$\vec{v}$`, `$\vec{u}$`.
  - Dấu trừ bắt buộc dùng dấu trừ toán học `−` (`U+2212`), không dùng gạch nối bàn phím `-`.
  - Mọi con số đo đạc/bảng biểu bắt buộc `font-variant-numeric: tabular-nums`.
- **Vật lý (IEC 60617 / ISO 31):**
  - **Mạch điện:** Bắt buộc vẽ đúng ký hiệu chuẩn quốc tế theo `kind`:
    - `source`: 2 vạch song song dài (`+`, mảnh) / ngắn (`−`, dày), có ngắt dây sạch giữa 2 bản.
    - `resistor`: răng cưa (zigzag IEEE) hoặc hộp chữ nhật IEC rỗng/nền canvas có ngắt dây sạch 2 đầu.
    - `capacitor`: 2 vạch song song bằng nhau, khe hở sạch.
    - `inductor`: 3–4 vòng cung bán nguyệt liên tiếp.
    - `switch`: 2 chấm cực + thanh đóng/mở nghiêng.
    - **CẤM TUYỆT ĐỐI** vẽ mọi linh kiện thành cùng một hình chữ nhật có dây đâm xuyên chữ.
  - **Quang học:** Thấu kính hội tụ phải có mũi tên hướng ra ngoài (2 đầu `^` / `v`), thấu kính phân kỳ hướng vào trong; trục chính mảnh, điểm `O`, `F`, `F'` có nhãn; tia sáng có **mũi tên chiều truyền** ở giữa đoạn; vật `AB` và ảnh `A'B'` là **mũi tên đứng** rõ gốc/ngọn.
- **Hóa học (IUPAC):**
  - Ký hiệu nguyên tố và công thức in đứng (`\mathrm{H_2O}`, `\mathrm{H_2SO_4}`, `\mathrm{CH_3COOH}`).
  - Chỉ số dưới & trên thật: `E_a`, `\Delta H`, `t_{1/2}`, `[C]`, `\mathrm{Fe^{3+}}`, `\mathrm{SO_4^{2-}}`.
  - Cấu hình electron bắt buộc superscript thật: `1\mathrm{s}^2\,2\mathrm{s}^2\,2\mathrm{p}^2`.
  - Phương trình năng lượng / động học phải có mũi tên gióng kích thước (`dimension arrows`) đo `E_a`, `\Delta H`, `t_{1/2}`.
- **Thống kê (ASA / Grammar of Graphics):**
  - Luôn có vạch chia trục (`ticks`), đơn vị, đường tham chiếu (`H_0`, `±z_{crit}`, `\alpha`, `\mu`, `R^2`).
  - Ký hiệu chuẩn LaTeX: `$\bar{x}$`, `$\mu$`, `$\sigma$`, `$\chi^2$`, `$H_0$`, `$H_1$`, `$p\text{-value}$`, `$E[X]$`.

### 3. Hệ thống Bề mặt 4 Tầng (`L0–L3`) & Tương phản Quang học (WCAG 2.1 AA/AAA)
- **Phân tầng bề mặt:** `L0` (nền canvas) → `L1` (vùng plot / card nhẹ) → `L2` (hộp chú thích / ô nổi / header bảng) → `L3` (tooltip / focus highlight).
- **Tương phản tối thiểu cứng:**
  - Chữ chính & công thức LaTeX trên nền: **>= 7.0:1** (mục tiêu AAA; sàn cứng **>= 4.5:1** AA).
  - Nhãn phụ (`muted`): **>= 4.5:1**.
  - Đối tượng đồ họa phi văn bản (đường cong, trục, mũi tên — WCAG 1.4.11): **>= 3.0:1**.
- **Luật Halo / Knockout Bắt buộc (Zero Line-Through-Text):**
  - Mọi nhãn chữ / `<SvgMathLabel>` có khả năng nằm gần hoặc cắt đường dây, trục, vector hoặc đường cong **bắt buộc** có lớp nền che sạch (`paint-order: stroke fill; stroke: var(--dv-canvas); stroke-width: 3–4px; stroke-linejoin: round`) hoặc hộp nền mờ opaque `canvas` padding `2px 5px`.
  - **Không bao giờ** để nét vẽ đâm xuyên qua ký tự (`m`, `R₁`, `R₂`, `U`, `F₁`).

### 4. Hợp đồng Bắt buộc về LaTeX / KaTeX (`SvgMathLabel` & `.dv-katex`)
Giải quyết triệt để lỗi gốc rễ đã chỉ ra trong [rev-099](../reviews/rev-099_2026-12-21_danh-gia-toan-dien-chat-luong-domains-mdxbook-va-slidekit.md):
1. **Mặc định bật LaTeX thật:** `SlideCoreRendererShell`, `BookCoreRendererShell`, và `VideoCoreRendererShell` **bắt buộc** truyền mặc định `latexMode="svg-foreign-object"` (trừ khi caller chủ động tắt).
2. **Đảm bảo KaTeX CSS luôn nạp:** Cả 3 vỏ phải đảm bảo `katex/dist/katex.min.css` được load (không phụ thuộc gián tiếp vào typography primitives).
3. **Định nghĩa chuẩn `.dv-katex`:** Reset `margin`, `padding`, `color: inherit`, `line-height: 1`, `white-space: nowrap`, `display: inline-flex; align-items: center;`, không bị ảnh hưởng bởi `font-family` sans bên ngoài (`katex` giữ Computer Modern gốc).
4. **Tính kích thước `<foreignObject>` động:** **Cấm** hardcode `boxWidth = 96, boxHeight = 28` trong `math-label.tsx`. Phải ước lượng theo độ dài ký tự hiển thị + hệ số độ cao khi biểu thức chứa `\frac`, `\dfrac`, `\sqrt`, `\int`, `\sum`, `\lim`, `^{}`, `_{}`, kết hợp `overflow: visible`.
5. **Chuẩn hóa Unicode tiếng Việt:** Mọi chuỗi hiển thị tiếng Việt đi qua `.normalize('NFC')` trước khi render.

### 5. Hình học Tự co giãn (*Auto-Fit World-to-Viewport*) & Chống Tràn Nhãn (*Zero-Clipping*)
- **Hàm `fitBoundsToViewport()` bắt buộc** cho mọi component tọa độ/hình học (`GeometryCanvasView`, `CoordinatePlaneView`, `GraphCanvasView`, `RayOpticsBenchView`, `VectorField2DView`):
  - Tự tính `minX, maxX, minY, maxY` của toàn bộ điểm/đường.
  - Áp padding **>= 12%** mỗi biên (tối thiểu `32px`).
  - Bảo toàn tỷ lệ **`1:1` (isotropic scaling)** cho hình học Euclid, đường tròn đơn vị, vector quay Phasor (không bao giờ bóp méo hình tròn thành elip).
- **Cấm hộp nhãn nhỏ hơn nội dung:** Mọi badge/pill bao nhãn (trên nhánh cây xác suất, giao Venn, hộp trạng thái Hess) phải tính độ rộng động theo số ký tự + padding ngang `>= 10px`.
- **Rút ngắn mũi tên (`trimEndpoint`):** Mọi cạnh đồ thị có hướng, mũi tên Hess, tia vector nối từ hộp phải trừ đúng bán kính nút/khoảng cách nửa hộp để đầu mũi tên chạm khít viền, **không chui vào trong chữ**.

### 6. Thang Nét Vẽ (`UNIFIED_STROKE_SCALE`) & Thang Khoảng cách 4px (`UNIFIED_SPACING_SCALE`)
- **Nét vẽ chuẩn (trên `viewBox` cơ sở `640×360`):**
  - `grid`: `1.0–1.1px` (opacity `0.12–0.18`).
  - `axis`: `1.6–1.75px` (mũi tên đầu trục thon mảnh `6×4px`).
  - `primary`: `2.6–3.0px` (đường cong chính, vector thành phần, cạnh hình học).
  - `emphasis`: `3.6–4.0px` (duy nhất 1 đối tượng trọng tâm: hợp lực, tiếp tuyến đang xét, miền bác bỏ).
- **Khoảng cách bội số 4px:** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64` (từ `UNIFIED_SPACING_SCALE`).
- **Bắt buộc dùng chung `CoreSvgCanvas` / `SvgFrame`:** Không tự viết thẻ `<svg>` rời rạc. Bắt buộc nhận `idPrefix` để mọi `<marker>`, `<clipPath>`, `<linearGradient>` có ID duy nhất, không đụng độ khi render nhiều hình trên cùng trang.

### 7. Nguyên tắc Tiết chế & Một Điểm nhấn Duy nhất (*Restraint & Single Focal Point*)
- Mỗi hình minh họa chỉ được phép chi màu nhấn mạnh (`accent` / `emphasis stroke`) cho **ĐÚNG 1 khái niệm trọng tâm** (ví dụ: đỉnh hoạt hóa `E_a`, miền bác bỏ `α`, vector hợp lực `\vec{R}`, bước kết quả `x = 2`).
- Tất cả đường gióng, nhãn phụ, trục, bước trước đó lùi xuống `muted` / `textSecondary` với nét mảnh hơn ít nhất `1px`.

---

## Phần II — Quy tắc Đặc thù cho Từng Studio (3 Medium Physics)

Từ cùng **1 nguồn renderer** `@webdocs/domain-visuals/renderers`, 3 studio điều chỉnh vật lý hiển thị theo đúng khoảng cách mắt và phương tiện:

| Thông số Vật lý | `SlideKit Studio` (`medium="slide"`) | `Remotion Studio` (`medium="video"`) | `MDX-Book Studio` (`medium="book"`) |
| :--- | :--- | :--- | :--- |
| **Kích thước / Khung chuẩn** | `1280×720` (16:9) · `4:3` | `1920×1080` (16:9) · `9:16` · `4:5` · `1:1` | Web `65ch` (~`680px`) · In A4 **`794px`** (`paged.css`) |
| **Khoảng cách mắt** | Xa (`3–8 m`, phòng học/hội trường) | Trung bình–Xa (màn hình/điện thoại, có nén H.264) | Gần (`35–60 cm`, đọc sâu & in giấy) |
| **Sàn chữ (`UNIFIED_SCALE_FLOORS`)** | `minBodyPx: 18` · `minCaptionPx: 14` · `minSvgLabelPx: 12` | `minBodyPx: 24` · `minCaptionPx: 18` · `minSvgLabelPx: 16` | `minBodyPx: 15` · `minCaptionPx: 12` · `minSvgLabelPx: 11` |
| **Độ dày nét (`strokeScale`)** | Chuẩn `1.0×` (`primary: 2.8–3.0px`) | **Tăng `+15–20%`** (`primary: 3.4–3.8px`) chống nhòe nén MP4 | Tinh mảnh `0.85–1.0×` (`primary: 2.2–2.6px`) sắc nét trên giấy in |
| **Chế độ `latexMode` mặc định** | `'svg-foreign-object'` | `'svg-foreign-object'` | `'svg-foreign-object'` |
| **Tiến trình `progress`** | `1` mặc định (mở dần theo `<Step>`; `?print=1` ép `1`) | Nội suy tất định từ `useSafeFrame()` (`0 → 1`) | Luôn `1` tĩnh |
| **Vùng an toàn (Safe Zone)** | Lề khung slide `>= 40px`; không che thanh điều khiển đáy | 16:9 lề `5%`; 9:16 tránh trên `10%`, đáy `20%`, phải `15%` | Không tràn ngang `680px` (web) / `714px` (A4 có lề); `break-inside: avoid` |

### Quy tắc Biên đạo Temporal cho `Remotion Studio` (`medium="video"`)
- **Nhịp 3 hồi chuẩn (3-Stage Choreography):**
  1. `progress ∈ [0.00, 0.25]`: Dựng khung trục, lưới, nền và tiêu đề (fade/grow mượt).
  2. `progress ∈ [0.20, 0.75]`: Vẽ đối tượng chính (`strokeDashoffset` theo path length, thanh cột mọc từ gốc trục, electron chạy vào quỹ đạo).
  3. `progress ∈ [0.70, 1.00]`: Lộ nhãn KaTeX, đường gióng kích thước và kết luận cuối cùng; **giữ hold beat >= 45 frames**.
- **An toàn hiệu năng:** `reducedMotion === true` → bỏ trượt/xoay lớn, chỉ hiện trạng thái `progress = 1` (fade nhẹ). `quality === 'fast'` → tắt `backdropFilter: blur(...)`, `feDropShadow`, `feTurbulence`.

### Quy tắc In ấn & Đọc sâu cho `MDX-Book Studio` (`medium="book"`)
- Mọi SVG bắt buộc khai báo `break-inside: avoid; page-break-inside: avoid;`.
- Ở chế độ in `@media print`, **không được phụ thuộc vào màu nền tối hoặc đổ bóng mờ** để phân tách vùng dữ liệu; đường phân cách, vạch chia trục và kiểu nét đứt/liền phải tự phân biệt được ngay cả khi in đen trắng (grayscale-safe).

---

## Phần III — Quy tắc Đặc thù cho Từng Style (4 Canonical Themes — Đã Chốt `plan-075`)

> Bảng dưới đã cũ ở một số màu. Giá trị đang dùng nằm ở `js-interface-packages/scene-renderer/src/theme/sources/` (bản chép: guide-008, mục 4.3).

| Token / Quy tắc | `editorial` (**Light**) | `modern` (**Dark**) | `blueprint` (**Dark**) | `chalkboard` (**Dark**) |
| :--- | :--- | :--- | :--- | :--- |
| **Cảm hứng thị giác** | Sách giáo khoa AMS / Cambridge / Giáo trình in giấy ngà | 3Blue1Brown / Keynotes công nghệ cao trên nền obsidian | Bản vẽ kỹ thuật CAD / STEM chính xác | Bảng phấn xanh rêu phòng học kinh điển |
| **Nền `canvas` (`L0`)** | `#f7f2e6` | `#09090b` | `#0a1628` | `#14261c` |
| **Bề mặt `surface` (`L1`)** | `#fffdf8` | `#141418` | `#11223d` | `#1b3326` |
| **Nổi `surfaceElevated` (`L2`)** | `#f2ead8` | `#1e1e24` | `#172e52` | `#234231` |
| **Chữ chính `ink`** | `#2a231a` | `#f4f4f5` | `#f8fafc` | `#f7f4e9` |
| **Chữ phụ `muted`** | `#635648` | `#a1a1aa` | `#94a3b8` | `#a6bfb0` |
| **Màu nhấn chính `accent`** | **`#8a2a1f`** *(đỏ gạch)* | **`#38bdf8`** *(cyan sáng)* | **`#38bdf8`** *(cyan CAD)* | **`#facc15`** *(phấn vàng)* |
| **Màu phụ `secondary`** | `#1e4d3b` *(xanh rừng trầm)* | `#a78bfa` *(tím dịu)* | `#60a5fa` *(lam nhạt)* | `#86efac` *(phấn xanh lá)* |
| **Màu nổi bật `highlight`** | `#b45309` *(hổ phách)* | `#f59e0b` *(vàng cam)* | `#fbbf24` *(vàng kỹ thuật)* | `#fda4af` *(phấn hồng)* |
| **Lưới `grid` & Viền `border`** | `rgba(42,35,26,0.18)` | `rgba(161,161,170,0.22)` | `rgba(56,189,248,0.28)` | `rgba(134,239,172,0.26)` |
| **Màu Halo / Knockout** | `#fffdf8` / `#f7f2e6` | `#141418` / `#09090b` | `#11223d` / `#0a1628` | `#1b3326` / `#14261c` |
| **Bo góc (`radius`)** | Nhẹ `4–8px` (học thuật cổ điển) | Vừa `8–12px` (tinh gọn hiện đại) | Sắc `2–6px` (kỹ thuật CAD) | Nhẹ `6–10px` (viền nét đứt tùy chọn) |
| **Typography tiêu đề / nhãn** | Serif `"Playfair Display", "EB Garamond"` + Sans | Sans `"Plus Jakarta Sans", "Inter"` | Sans sắc nét + `tabular-nums` mono | Sans thân thiện + `tabular-nums` |

### Điều cấm Tuyệt đối theo Từng Style
- **`editorial`:** **CẤM** dùng xanh dương SaaS `#2563eb` / `#1d4ed8` làm màu nhấn chính (lỗi đã thấy ở `BookStepDerivationBoard` & `BookEnergyProfile`).
- **`modern`:** **CẤM** nền trắng nhạt hoặc viền xám đặc làm mất chất chiều sâu obsidian.
- **`blueprint`:** **CẤM** bo góc tròn kiểu pill (`> 12px`) cho hộp linh kiện/bảng kỹ thuật; **CẤM** dùng nền sáng.
- **`chalkboard`:** **CẤM** dùng màu xanh dương tối hoặc đỏ sẫm tương phản thấp trên nền xanh rêu `#14261c`.

---

## Phần IV — Đặc tả Tối thượng cho ĐỦ `48/48` Domain Visuals

> Mọi bảng dưới đây liệt kê chính xác **`id` trong `DOMAIN_CATALOG_METADATA` (`catalog.ts`)**, không gộp chung, không viết tắt.

### 1. Toán học (`math` — 12 Components)

| Component (`id`) | Giải phẫu Hình học & Thị giác Chuẩn | Chuẩn LaTeX / Ký hiệu Bắt buộc | Anti-pattern Bị Cấm & Nghiệm thu (Pass/Fail) |
| :--- | :--- | :--- | :--- |
| **`VariationTableView`** | Bảng 3 hàng chuẩn SGK Việt Nam (`x`, `f'(x)`, `f(x)`), đường kẻ mảnh `1.2px`, vạch kép `\|\|` rõ khe hở cho điểm không xác định, mũi tên biến thiên có khoảng hở sạch quanh giá trị cực trị và giới hạn. | `<SvgMathLabel>` cho `x`, `f'(x)`, `f(x)`, `−∞`, `+∞`, nghiệm phân số/căn (`\frac{-1}{2}`, `\sqrt{3}`). | Cấm chữ `0` / `\|\|` đè sát vạch; cấm dùng `-∞` thay `−∞`. **Pass:** căn gióng dọc chuẩn từng mốc, KaTeX sắc nét. |
| **`SignTableView`** | Cột đầu cố định chứa nhân tử rộng tự co giãn theo biểu thức dài nhất; vạch `0` và `\|\|` căn đúng tâm cột nghiệm; phân biệt rõ hàng kết quả cuối bằng nền `L2` mảnh. | `<SvgMathLabel>` cho từng nhãn hàng (`x − 1`, `x^2 − 4`, `f(x)`), dấu `−` (`U+2212`). | Cấm cắt mất nhãn hàng dài bên trái. **Pass:** tất cả dấu `+`, `−`, `0`, `\|\|` căn giữa cột tuyệt đối. |
| **`NumberLineView`** | Trục số ngang có đầu mũi tên mảnh, vạch chia đều (`tabular-nums`), phân biệt rõ ngoặc `[`/`]` (chấm đặc) vs `(`/`)` (chấm rỗng viền canvas), vùng nghiệm tô sọc hoặc dải màu `accent` bán trong suốt. | `<SvgMathLabel>` cho `−∞`, `+∞`, khoảng `[-2, 3)`, nghiệm căn/phân số. | Cấm chấm rỗng trong suốt để lộ trục cắt xuyên tâm. **Pass:** phân biệt tức thì đóng/mở. |
| **`CoordinatePlaneView`** | Hệ trục Descartes `Oxy` có lưới mảnh `grid`, vạch chia `ticks`, mũi tên đầu trục, nhãn `O` ở góc phần tư III với halo; vẽ đường cong mịn (`bezier`/lấy mẫu >= 80 điểm); **hiển thị nhãn `curve.label` trực tiếp gần đầu cuối đường cong**. | `<SvgMathLabel>` cho `x`, `y`, `O`, `curve.label` (`y = x^2`), tọa độ điểm đặc biệt. | **Cấm nuốt `curve.label`**. Cấm thiếu ticks/mũi tên trục. **Pass:** đọc được ngay tên hàm và tọa độ. |
| **`GeometryCanvasView`** | **Bắt buộc `fitBoundsToViewport()` tỷ lệ `1:1` (isotropic)** với padding >= 12% mỗi biên; điểm vẽ chấm rõ + halo nhãn đẩy ra phía ngoài trọng tâm đa giác; ký hiệu góc vuông/góc bằng nhau mảnh. | `<SvgMathLabel>` cho tên đỉnh (`A`, `B`, `C`), độ dài, góc (`\angle ABC`, `\alpha`). | **CẤM lỗi chấm `4px × 3px` góc trên trái**. Cấm bóp méo đường tròn thành elip. **Pass:** hình chiếm 60–75% khung, rõ tên mọi đỉnh. |
| **`GraphCanvasView`** | Nút tròn có bán kính `r` chuẩn + halo viền; cạnh rút ngắn `trimEndpoint(r)` để đầu mũi tên (nếu có hướng) chạm khít viền nút; **trọng số `edge.weight` đặt lệch pháp tuyến kèm halo `canvas`**. | `<SvgMathLabel>` cho tên đỉnh và trọng số; `tabular-nums` cho số. | **Cấm dây cắt xuyên chữ trong nút**; cấm bỏ quên `latexMode`. **Pass:** đọc rõ đường đi ngắn nhất & trọng số. |
| **`UnitCircleView`** | Đường tròn bán kính chuẩn tỷ lệ **`1:1`**, lưới trục `Oxy`, cung góc `\theta` từ tia `+Ox` có mũi tên, tô rõ đoạn `sin` (dọc, `accent`) / `cos` (ngang, `secondary`) / `tan` (tiếp tuyến `x=1`); dải thông số đặt gọn bên cạnh **không sát đáy**. | `<SvgMathLabel>` cho `\theta`, `\cos\theta`, `\sin\theta`, `\tan\theta`, `\cot\theta`, các mốc `0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}`. | **Cấm cắt chữ `tan θ` / `cot θ` ở mép đáy (`height - 4`)**. **Pass:** tròn tuyệt đối, thông số thoáng. |
| **`RiemannSumView`** | Hệ trục có ticks, đường cong `f(x)` nét `primary` đè lên trên các hình chữ nhật bán trong suốt (`opacity 0.25–0.38`), chấm mẫu (`left`/`right`/`midpoint`) rõ trên đỉnh hình chữ nhật, khung tóm tắt bên phải hoặc trên. | `<SvgMathLabel>` cho `f(x)`, cận `a, b`, `S_n \approx ...`, `\int_a^b f(x)\,\mathrm{d}x`. | Cấm thiếu vạch chia trục; cấm in thô `n = ... · S ≈ ...` font mono. **Pass:** thấy rõ phần dư/thiếu diện tích. |
| **`StepDerivationBoardView`** | Bố cục 2 cột thẳng hàng: cột trái **biểu thức KaTeX căn dấu `=`** hoặc căn trái rõ ràng, cột phải **lý do/định lý** chữ `muted`; chỉ bước trọng tâm/hiện tại tô viền nhấn bằng **`accent` của theme** (không hardcode `#2563eb`). | `<SvgMathLabel>` cho 100% `step.expression` (phân số, căn, lũy thừa, hệ thức). | **CẤM monospace ASCII thô `2x + 3 = 7`**. **CẤM màu xanh `#2563eb` trên nền `editorial`**. **Pass:** giống trang chứng minh sách in AMS. |
| **`VectorField2DView`** | Hệ trục `Oxy` + lưới mũi tên chuẩn hóa độ dài (chống chồng lấn khi độ lớn lớn), tô màu theo độ lớn vector bằng thang màu đồng nhất từ `theme`, có nhãn trục & công thức trường vector `\vec{F}(x,y)`. | `<SvgMathLabel>` cho `x`, `y`, `\vec{F}(x,y) = (-y, x)`. | Cấm không có nhãn/trục; cấm mũi tên chồng rối mù. **Pass:** nhìn ra ngay xoáy/nguồn/bồn. |
| **`ProbabilityTreeView`** | Các tầng nút căn đều ngang; đường nhánh mượt; **hộp xác suất trên nhánh tự tính độ rộng động** theo độ dài text + halo `canvas`; hiện rõ xác suất đồng thời cuối nhánh. | `<SvgMathLabel>` cho `P(A)`, `P(B \mid A)`, phân số `\frac{1}{2}`, `P(A \cap B)`. | **Cấm hộp xác suất cứng `40×18` gây tràn chữ**. **Pass:** tổng xác suất từ 1 nút đọc rõ `= 1`. |
| **`VennProbabilityView`** | Khung không gian mẫu `\Omega` nét mảnh; 2–3 hình tròn chồng lấp bán trong suốt dùng `mix`/opacity hài hòa; **vùng giao tự tính hộp nhãn động**, có đường gióng nếu vùng giao hẹp. | `<SvgMathLabel>` cho `\Omega`, `A`, `B`, `A \cap B`, `A \cup B`. | **Cấm hộp giao cứng `76×26` tràn chữ**. **Pass:** nhãn sắc nét, không đè nhau khi 2 vòng sát nhau. |

### 2. Thống kê & Biểu đồ (`charts` — 13 Components)

| Component (`id`) | Giải phẫu Hình học & Thị giác Chuẩn | Chuẩn LaTeX / Ký hiệu Bắt buộc | Anti-pattern Bị Cấm & Nghiệm thu (Pass/Fail) |
| :--- | :--- | :--- | :--- |
| **`BoxPlotView`** | Trục giá trị có ticks & lưới dọc/ngang mảnh; hộp `Q_1–Q_3` gọn, đường trung vị `Q_2` đậm `accent`, râu (`whiskers`) kết thúc bằng gạch vuông, điểm ngoại lai (outliers) vẽ chấm rỗng viền `highlight`. | `<SvgMathLabel>` cho `Q_1`, `Q_2`, `Q_3`, `\mathrm{IQR}`, `tabular-nums` cho trục. | Cấm thiếu vạch chia trục hoặc nhãn giá trị. **Pass:** so sánh được ngay phân bố nhiều nhóm. |
| **`HistogramView`** | Các cột kề khít (gap `0–1px`) phản ánh biến liên tục, trục hoành gắn nhãn biên khoảng lớp căn đúng vạch, trục tung có ticks tần số/mật độ + đường mật độ (tùy chọn). | `tabular-nums`, đơn vị trục, nhãn `n`, `\bar{x}` nếu có. | Cấm vẽ cột thưa kiểu BarChart; cấm thiếu lưới ngang/ticks. **Pass:** biên lớp rõ ràng, đọc đúng đỉnh phân bố. |
| **`ScatterRegressionView`** | Hệ trục có grid mảnh & ticks; điểm dữ liệu tròn bán trong suốt tránh che khuất; đường hồi quy OLS nét `accent`; hộp phương trình góc trống **bằng KaTeX**. | `<SvgMathLabel>` cho `\hat{y} = ax + b` và `R^2 = 0.996`. | Cấm in thô `y = 1.98x + 0.10` / `R²` font mono. **Pass:** không đè phương trình lên điểm dữ liệu. |
| **`BarChartView`** | Cột bo nhẹ đầu (`0–4px`), gốc luôn bắt đầu từ **`0`**, lưới ngang mảnh `opacity 0.14`, nhãn giá trị đặt trực tiếp trên đỉnh cột (`tabular-nums`), ẩn đường trục tung thừa (Tufte). | `tabular-nums`, dấu phân cách/đơn vị rõ trên nhãn & trục. | Cấm cắt gốc trục `y > 0` gây sai lệch trực giác; cấm thiếu ticks. **Pass:** tỷ lệ chiều cao trung thực. |
| **`LineChartView`** | Hệ trục có grid/ticks; đường mịn hoặc gấp khúc rõ `strokeWidth 2.6–3px`, chấm đánh dấu điểm dữ liệu chính; **bắt buộc render `series.label` bằng Direct Labeling cuối đường (hoặc legend gọn khi >= 3 chuỗi)**. | `tabular-nums`, nhãn trục có đơn vị. | **Cấm bỏ qua `series.label`**. **Pass:** phân biệt tức thì từng chuỗi dữ liệu. |
| **`ConfidenceIntervalPlotView`** | Forest plot ngang: đường dọc nét đứt tham chiếu (`H_0` / `0`), mỗi khoảng có thanh `[lower, upper]` + chấm tròn `estimate` `accent`, nhãn nhóm thẳng cột trái + cột số phải `tabular-nums`. | `<SvgMathLabel>` cho `\hat{\theta}`, `\mathrm{CI}_{95\%}`, `H_0`. | Cấm chồng chữ giữa nhãn và thanh khoảng. **Pass:** nhận ra ngay khoảng nào cắt đường tham chiếu. |
| **`HypothesisTestStageView`** | Đường cong chuẩn mịn; tô rõ **miền bác bỏ (`\alpha`)** màu `accent`/`danger` bán trong suốt; vạch đứng `z_{crit}` và `z_{stat}` tách biệt; băng kết luận rõ ràng. | `<SvgMathLabel>` cho `H_0: \mu = ...`, `H_1`, `z`, `z_{\mathrm{crit}}`, `p < \alpha`. | Cấm in thô `H₀:` / `p = ... < α = ...` ASCII. **Pass:** kết luận bác bỏ / chưa bác bỏ rõ trong 1 giây. |
| **`DiscretePMFChartView`** | Biểu đồ que (lollipop) thanh mảnh + chấm tròn đỉnh (`accent` cho các `k` được nhấn), đường bậc thang CDF (tùy chọn) nét đứt `secondary`, trục hoành căn đúng số nguyên `k`. | `<SvgMathLabel>` cho `P(X = k)`, `F(k)`, `E[X] = ...`, `\mathrm{Var}(X)`. | Cấm vẽ thiếu vạch trục tung `0..1`. **Pass:** đọc ngay xác suất từng điểm và tổng. |
| **`SummaryStatsPanelView`** | Lưới thẻ số liệu tối giản (không viền dày/bóng nặng), phân cấp rõ **nhãn nhỏ `muted` trên** — **số lớn `tabular-nums` đậm dưới** — đơn vị nhỏ bên cạnh. | `<SvgMathLabel>` cho ký hiệu thống kê (`\bar{x}`, `s`, `s^2`, `n`, `\mathrm{IQR}`). | Cấm chữ số không `tabular-nums` hoặc bo viền màu sặc sỡ. **Pass:** quét hết chỉ số trong 2 giây. |
| **`ContingencyTableView`** | Bảng tần số chéo kẻ ngang mảnh (booktabs style — bỏ kẻ dọc thừa), phân biệt hàng/cột tổng lề bằng nền `L2` nhẹ, ô quan sát + tần số kỳ vọng `(E)` căn phải `tabular-nums`. | `<SvgMathLabel>` cho `\chi^2`, `\mathrm{df}`, `p\text{-value}`. | Cấm kẻ khung lưới Excel dày đen mọi ô. **Pass:** tổng hàng/cột khớp và dễ đối chiếu. |
| **`HeatmapMatrixView`** | Ma trận ô vuông/chữ nhật đồng đều, dải màu tuần tự hoặc phân kỳ đảm bảo **mù màu an toàn & tương phản chữ tự động đổi sáng/tối theo độ sáng từng ô**, có thanh thang màu (colorbar). | `tabular-nums` (2–3 chữ số thập phân cố định), dấu trừ `−` chuẩn. | Cấm chữ đen trên ô nền tối (mù tương phản). **Pass:** mọi ô đều đọc rõ giá trị số. |
| **`RadarChartView`** | Đa giác mạng nhện đồng tâm `4–5` vòng lưới cực mảnh, nhãn trục đẩy ra ngoài bán kính `+ 14px` tự căn `textAnchor` theo góc phần tư (`start`/`middle`/`end`) chống cắt biên. | `tabular-nums`, đơn vị/thang tối đa rõ ràng. | Cấm cắt nhãn trục trái/phải. **Pass:** đa giác dữ liệu nổi rõ trên lưới mảnh. |
| **`PieDonutChartView`** | Vành khuyên gọn (`innerRadius ~ 58%`), tổng/chỉ số chính đặt tâm donut; **legend tự tính cột/hàng theo chiều cao khung** (cấm hardcode `x = width * 0.66`), hiển thị `%` `tabular-nums`. | `tabular-nums`, ký hiệu `%` chuẩn. | **Cấm tràn legend sang phải/đáy** khi có >= 5 lát cắt. **Pass:** tối đa rõ ràng, không đè chữ. |

### 3. Vật lý (`physics` — 10 Components)

| Component (`id`) | Giải phẫu Hình học & Thị giác Chuẩn | Chuẩn LaTeX / Ký hiệu Bắt buộc | Anti-pattern Bị Cấm & Nghiệm thu (Pass/Fail) |
| :--- | :--- | :--- | :--- |
| **`ForceVectorView`** | Khối vật `m` có **chữ `m` nằm gọn tâm hộp nền `surface` opaque**; mọi vector lực **xuất phát từ biên hộp vật (hoặc đặt `m` lệch góc an toàn)** — **CẤM mũi tên đâm xuyên chữ `m`**; vẽ hình bình hành nét đứt mảnh khi có hợp lực `\vec{R}`. | `<SvgMathLabel>` cho `\vec{F}_1`, `\vec{F}_2`, `\vec{P}`, `\vec{N}`, `\vec{R}`, có **halo**. | **Cấm mũi tên nét đứt cắt xuyên chữ `m`**; cấm bỏ quên `latexMode`. **Pass:** thấy ngay điểm đặt, phương, chiều, độ lớn. |
| **`ElectricCircuitView`** | **Bắt buộc vẽ ký hiệu chuẩn IEC 60617 theo `el.kind`**: `source` (2 vạch dài/ngắn `+/−`), `resistor` (zigzag hoặc hộp IEC rỗng), `capacitor` (2 bản song song), `inductor` (cuộn vòng cung), `switch` (2 cực + thanh mở/đóng). **Ngắt sạch đoạn dây** tại đúng 2 đầu mỗi linh kiện. | `<SvgMathLabel>` cho `U`, `R_1`, `R_2`, `I`, `C`, `L`, đơn vị `\Omega`, `\mathrm{V}`, `\mathrm{A}`, `\mu\mathrm{F}`, đặt lệch ngoài linh kiện kèm halo. | **CẤM vẽ mọi linh kiện thành hộp chữ nhật giống nhau**. **CẤM dây điện cắt xuyên chữ `U`/`R₁`/`R₂`**. **Pass:** đọc mạch chuẩn SGK Vật lý. |
| **`EnergyLevelView`** | Các mức năng lượng ngang sắp đúng tỷ lệ tương đối, nhãn `n` bên trái, giá trị `eV` bên phải `tabular-nums`, mũi tên chuyển mức đứng kèm **chấm tròn gốc + màu bước sóng/photon phát ra**. | `<SvgMathLabel>` cho `n = 1`, `E_1 = -13.6\,\mathrm{eV}`, `\Delta E = h\nu`. | Cấm hardcode `eV` không căn thẳng cột. **Pass:** nhìn rõ sự giãn khoảng cách mức khi `n` tăng. |
| **`RayOpticsBenchView`** | **Auto-scale theo tiêu cự `f` và vị trí vật `d`**; trục chính mảnh, **thấu kính hội tụ (mũi tên hướng ra) / phân kỳ (mũi tên hướng vào)**; **vật `AB` và ảnh `A'B'` là mũi tên đứng rõ ngọn**; tia sáng có **mũi tên chiều truyền** ở giữa đoạn; nhãn `O`, `F`, `F'`, `A`, `B`, `A'`, `B'` có halo. | `<SvgMathLabel>` cho `O, F, F', A, B, A', B', d, d', f`. | **CẤM vẽ 1 thanh dọc + 2 đường không nhãn/không mũi tên**. Cấm hardcode `scale = 2.2` văng khỏi khung. **Pass:** giải thích ngay ảnh thật/ảo, cùng/ngược chiều. |
| **`ThermoCycleDiagramView`** | Hệ trục `P–V` có ticks, mũi tên đầu trục, đơn vị; mỗi quá trình đẳng tích/đẳng áp/đẳng nhiệt/đoạn nhiệt vẽ đúng dạng cong (đẳng nhiệt hyperbol `PV = const`), **có mũi tên chiều chu trình ở giữa mỗi cạnh**, tô mờ diện tích công `W` bên trong. | `<SvgMathLabel>` cho `P`, `V`, các trạng thái `(1),(2),(3),(4)`, `Q`, `W`. | Cấm vẽ đa giác thẳng không mũi tên chiều. **Pass:** nhận ra chiều thuận/nghịch (động cơ / máy lạnh). |
| **`WaveInterferenceView`** | Hệ trục rõ gốc & biên độ; 2 sóng thành phần nét mảnh `opacity 0.55`, sóng tổng hợp nét `emphasis` `accent`; ghi rõ độ lệch pha và loại giao thoa (tăng cường / triệt tiêu). | `<SvgMathLabel>` cho `\Delta\varphi = ...\,\mathrm{rad}`, `y_1`, `y_2`, `y = y_1 + y_2`. | Cấm in thô `Δφ` ASCII khó phân biệt sóng tổng. **Pass:** thấy ngay cộng/triệt biên độ. |
| **`SpringOscillatorView`** | Phần trên: tường cố định gạch chéo, lò xo zigzag chuẩn, khối vật `m` gắn thanh chỉ vị trí cân bằng `VTCB (x=0)` nét đứt đứng; phần dưới: đồ thị `x(t)` đồng bộ pha với vị trí hiện tại. | `<SvgMathLabel>` cho `x = 0`, `A`, `−A`, `T`, `x(t) = A\cos(\omega t + \varphi)`. | Cấm vẽ lò xo lệch trục hoặc không có đường gióng `VTCB`. **Pass:** khớp pha lò xo và đồ thị. |
| **`CollisionTrackView`** | Rãnh trượt ngang tách 2 hàng rõ ràng: **Trước va chạm** và **Sau va chạm**; khối vật vẽ tỷ lệ nhẹ theo khối lượng `m`, mũi tên vận tốc `\vec{v}` từ biên hộp (không đâm qua nhãn `A`/`B`), bảng tổng kết bảo toàn `Σp`, `ΣK` căn cột. | `<SvgMathLabel>` cho `m_1, m_2, \vec{v}_1, \vec{v}_2, \Sigma\vec{p}, \Sigma K`. | Cấm in dồn `m=... · v=...` đè lên xe. **Pass:** kiểm chứng trực quan bảo toàn động lượng. |
| **`PhasorDiagramView`** | Hệ trục thực/ảo hoặc chuẩn pha tỷ lệ **`1:1`**, vòng tròn tham chiếu mảnh; vector quay xuất phát từ tâm `O` với đầu mũi tên rõ; **cung góc pha `\varphi` tính động chính xác từ `Math.atan2` của 2 vector thật** (kèm halo nhãn `\varphi`). | `<SvgMathLabel>` cho `\vec{U}`, `\vec{I}`, `\vec{U}_R`, `\vec{U}_L`, `\vec{U}_C`, `\varphi`. | **CẤM hardcode đường cong góc pha cố định**. **Pass:** góc cung luôn khớp 100% vector thực tế. |
| **`NuclearDecayCurveView`** | Hệ trục `N(t)` theo `t` có ticks & lưới mảnh; đường cong mũ `N_0 e^{-\lambda t}` mượt; **đường gióng đứt đánh dấu chu kỳ bán rã `T_{1/2}, 2T_{1/2}, 3T_{1/2}`** tương ứng `N_0/2, N_0/4, N_0/8`. | `<SvgMathLabel>` cho `N_0`, `\frac{N_0}{2}`, `T_{1/2}`, `N(t) = N_0 \mathrm{e}^{-\lambda t}`. | Cấm thiếu vạch gióng `N_0/2`. **Pass:** đọc ngay thời gian bán rã trên đồ thị. |

### 4. Hóa học (`chemistry` — 10 Components)

| Component (`id`) | Giải phẫu Hình học & Thị giác Chuẩn | Chuẩn LaTeX / Ký hiệu Bắt buộc | Anti-pattern Bị Cấm & Nghiệm thu (Pass/Fail) |
| :--- | :--- | :--- | :--- |
| **`BohrAtomView`** | Hạt nhân rõ `Z+` ở tâm, các vòng quỹ đạo đồng tâm tỷ lệ **`1:1`**, electron phân bố đối xứng trên từng lớp vỏ `K, L, M, N` (chấm nổi có viền canvas); bên cạnh trình bày ký hiệu nguyên tử & **cấu hình electron superscript thật**. | `<SvgMathLabel>` cho `Z = 12`, `1\mathrm{s}^2\,2\mathrm{s}^2\,2\mathrm{p}^6\,3\mathrm{s}^2`, `[\mathrm{Ne}]\,3\mathrm{s}^2`. | **Cấm in thô `1s2 2s2 2p2` font mono**. **Pass:** đếm được electron từng lớp chuẩn. |
| **`OrbitalBoxView`** | Ô vuông lượng tử thẳng hàng theo phân lớp (`1s`, `2s`, `2p`, `3d`), vẽ **mũi tên spin SVG thật** (nửa đầu mảnh hướng lên/xuống chuẩn IUPAC/SGK, không dùng ký tự Unicode thô dễ lệch); gom nhóm rõ theo quy tắc Hund & Pauli. | `<SvgMathLabel>` cho nhãn phân lớp (`1\mathrm{s}`, `2\mathrm{p}`, `3\mathrm{d}`). | Cấm chữ `↑`/`↓` lệch tâm ô. **Pass:** dễ phân biệt ghép đôi / độc thân. |
| **`EnergyProfileView`** | Hệ trục có đầu mũi tên (`Năng lượng E`, `Tiến trình phản ứng`); đường cong mượt có đường gióng ngang mức `Reactants`, `Products`, và đỉnh trạng thái chuyển tiếp; **bắt buộc có mũi tên gióng kích thước 2 chiều (`dimension arrows`) đo đúng chiều cao `E_a` và `\Delta H`** (+ đường xúc tác nét đứt nếu có). | `<SvgMathLabel>` cho **`E_a`**, **`\Delta H`**, `E_a'`, nhãn chất đầu/sản phẩm. | **CẤM treo chữ `Ea = 85` lơ lửng không có đường gióng/mũi tên**. **CẤM thiếu `\Delta H`**. **Pass:** phân biệt tức thì thu nhiệt / tỏa nhiệt. |
| **`PeriodicTableHighlightView`** | Ma trận chuẩn 18 cột; **hiển thị ký hiệu nguyên tố mảnh ở cả ô không highlight** (opacity thấp) thay vì ô rỗng trơ; làm nổi rõ ô được chọn bằng `accent` + số hiệu `Z` & tên; ghi chú dải f-block (`Lantan`/`Actini`) nếu có. | Ký hiệu IUPAC in đứng, `Z` góc trên trái `tabular-nums`. | Cấm để ô không highlight trống trơn vô nghĩa. **Pass:** xác định tức thì chu kỳ & nhóm. |
| **`MoleculeDiagramView`** | Liên kết đơn/đôi/ba vẽ song song đúng khoảng cách; tự tính chiều dài cạnh cân đối tỷ lệ **`1:1`**; **mỗi nguyên tử có nền che tròn `canvas` dưới chữ** để liên kết không cắt xuyên ký tự; **bắt buộc render `atom.charge` superscript thật (`+`, `−`, `2+`, `2−`)**. | `<SvgMathLabel>` / IUPAC đứng (`\mathrm{O}`, `\mathrm{H}`, `\mathrm{N}`, `\mathrm{Fe^{3+}}`). | **Cấm bỏ rơi `atom.charge`**; cấm nét liên kết đâm xuyên chữ. **Pass:** công thức cấu tạo sạch chuẩn ChemDraw. |
| **`TitrationBenchView`** | Hệ trục `pH` (`0..14`) theo `V` có ticks & grid mảnh; đường cong chữ S mượt; đánh dấu rõ **điểm tương đương (`EP`)** bằng đường gióng ngang/dọc + chấm `accent`, tô dải đổi màu chất chỉ thị nhẹ nếu có. | `<SvgMathLabel>` cho `\mathrm{pH}`, `V_{\mathrm{td}}`, `(\mathrm{mL})`. | Cấm thiếu vạch `pH = 7` tham chiếu. **Pass:** đọc ngay bước nhảy pH. |
| **`ElectrochemicalCellView`** | Hai cốc điện phân **có mực dung dịch bán trong suốt**, 2 thanh điện cực rõ chất liệu/nhãn `(−) Anode` / `(+) Cathode`, **cầu muối hình chữ U rỗng có nhãn ion**, dây dẫn nối vôn kế tròn ở giữa kèm **mũi tên chiều electron `e⁻`**. | `<SvgMathLabel>` cho `E^\circ_{\mathrm{pin}}`, `\mathrm{e}^-`, nửa phản ứng ion `\mathrm{Cu^{2+} + 2e^- \to Cu}`. | **Cấm vẽ 2 hộp rỗng + 1 đường xám dày 14px làm cầu muối**. **Pass:** rõ chiều dòng electron & cực âm/dương. |
| **`PhaseDiagramPTView`** | Hệ trục `P` theo `T` có mũi tên; **tô 3 vùng Rắn / Lỏng / Khí bằng 3 sắc độ cực nhẹ phân biệt được**; đánh dấu rõ **Điểm ba (`TP`)** và **Điểm tới hạn (`CP`)** kèm đường gióng `T_t, P_t` & nhãn chất IUPAC. | `<SvgMathLabel>` cho `P`, `T`, `\mathrm{H_2O}`, `\mathrm{CO_2}`, `T_c`, `P_c`. | Cấm vẽ 3 đường rời rạc trên nền trắng trơn. **Pass:** nhìn ra ngay ranh giới 3 trạng thái. |
| **`ReactionKineticsPlotView`** | Hệ trục `[C]` theo `t` có ticks & grid mảnh; đường cong mượt kèm **đường gióng bán hủy `t_{1/2}` tại `[C]_0/2`**; hộp chú thích bậc phản ứng và hằng số tốc độ `k` gọn gàng. | `<SvgMathLabel>` cho `[A]`, `[A]_0`, `t_{1/2}`, `k`, đơn vị `\mathrm{mol/L}`. | Cấm in thô `t½ = ...` thiếu đường gióng. **Pass:** phân biệt bậc 0/1/2 rõ ràng. |
| **`HessCycleDiagramView`** | Các hộp trạng thái nhiệt động **tự co giãn độ rộng theo công thức**; mũi tên giữa các trạng thái **rút ngắn chính xác bằng giao điểm viền hộp** (bất kể ngang/dọc/xiên); nhãn `\Delta H_1, \Delta H_2, \Delta H_3` đặt lệch ngoài mũi tên kèm halo. | `<SvgMathLabel>` cho công thức hóa học đứng + `\Delta H_i^\circ = ...\,\mathrm{kJ/mol}`. | **Cấm hộp cứng `148×40` & cắt mũi tên cứng `58`/`24`**. **Pass:** rõ đường trực tiếp = tổng đường gián tiếp. |

### 5. Lập trình & Thuật toán (`code` — 3 Components)

| Component (`id`) | Giải phẫu Hình học & Thị giác Chuẩn | Chuẩn Ký hiệu / Typography Bắt buộc | Anti-pattern Bị Cấm & Nghiệm thu (Pass/Fail) |
| :--- | :--- | :--- | :--- |
| **`CodeWindowView`** | Cửa sổ mã tinh gọn kiểu IDE (header filename + ngôn ngữ), cột số dòng `tabular-nums` tách biệt nền nhẹ; **bắt buộc có syntax highlighting tối thiểu** (keyword, string, number, comment, function) khớp cả 4 theme sáng/tối; dòng highlight dùng vạch dọc `accent` bên trái. | `fontMono` (`JetBrains Mono` / `Source Code Pro`), `tabular-nums`, line-height `1.5–1.6`. | **Cấm render văn bản mã đơn sắc phẳng lỳ**. **Pass:** đọc cấu trúc hàm/vòng lặp tức thì. |
| **`CodeDiffView`** | Chế độ unified/split sạch; cột số dòng cũ/mới `tabular-nums`; **tiền tố `+` (nền xanh mờ) / `−` (nền đỏ mờ)** bảo đảm tương phản >= 4.5:1 trên cả theme sáng (`editorial`) lẫn 3 theme tối; giữ syntax highlighting nhẹ. | `fontMono`, `tabular-nums`, ký tự `−` (`U+2212`) hoặc `-` nhất quán. | Cấm nền đỏ/xanh chói làm chìm chữ mã nguồn. **Pass:** phân biệt dòng thêm/xóa ngay cả khi in đen trắng nhờ ký hiệu `+`/`−`. |
| **`TraceTableView`** | Bảng vết thuật toán style booktabs (kẻ ngang mảnh), cột `Bước` (`i`) căn giữa `tabular-nums`, tô sáng hàng hiện tại theo `progress`/bước active, đánh dấu ô **vừa thay đổi giá trị** bằng nền `accentSoft` + chữ đậm. | `fontMono` `tabular-nums` cho giá trị biến, mảng `[a, b, c]`, con trỏ `lo, mid, hi`. | Cấm không làm nổi bước active / ô đổi giá trị. **Pass:** lần theo được từng bước chạy thuật toán trong 3 giây. |

---

## Phần V — Thang điểm Nghiệm thu *Craft Gate 100 Điểm* & Quy trình Kiểm chứng

### 1. Rubric 100 Điểm Bắt buộc
| Tiêu chí | Điểm tối đa | Tiêu chuẩn chấm |
| :--- | ---: | :--- |
| **1. LaTeX / KaTeX & Ký hiệu Khoa học (ISO/IEC/IUPAC)** | **25** | Mọi công thức render KaTeX thật (`svg-foreign-object`), 0 chuỗi ASCII thô (`2x+3`, `Ea = 85`, `1s2`), dấu `−` chuẩn, `tabular-nums`, `.normalize('NFC')`. |
| **2. Hình học Tự co giãn & Zero-Collision** | **25** | `fitBoundsToViewport()` tỷ lệ `1:1` khi cần, `trimEndpoint`, Halo/Knockout sạch dưới mọi nhãn giao dây/trục, 0 cắt chữ biên, 0 hình `4px × 3px`. |
| **3. Thẩm mỹ Chuyên nghiệp & Tiết chế (Tufte)** | **20** | Data-Ink >= 0.75, đúng `UNIFIED_STROKE_SCALE`, 1 điểm nhấn duy nhất, Direct Labeling, không khung thừa kiểu wireframe "làm cho có". |
| **4. Tuân thủ 4 Canonical Themes & WCAG AA/AAA** | **15** | 0 hardcode màu lạc tông (`#2563eb` trên `editorial`), đạt WCAG AA (>= 4.5:1 chữ, >= 3.0:1 nét) trên cả `editorial`, `modern`, `blueprint`, `chalkboard`. |
| **5. Vật lý 3 Medium (`Slide` / `Video` / `Book`)** | **10** | Đúng `minSvgLabelPx` (12/16/11), nét video +15–20%, Safe Zone 9:16, `progress` mượt + hold beat, in A4 `break-inside: avoid` rõ nét. |
| **6. Phòng thủ Biên & Vệ sinh Kỹ thuật** | **5** | Không crash khi dữ liệu rỗng/`NaN`, dùng chung `CoreSvgCanvas` + `idPrefix` chống trùng `<defs>`, không rớt prop khai báo. |

- **Ngưỡng đạt (PASS):** Tổng điểm **`>= 90/100`** **VÀ** **`0` lỗi P0** (0 cắt chữ, 0 dây cắt xuyên chữ, 0 công thức ASCII thô, 0 hình bé tí mất tỷ lệ).

### 2. Quy trình Nghiệm thu 3 Tầng (Không được nhảy cóc)
1. **Static CI Gate:** `npm.cmd run verify:ecosystem:browser` (**16/16 cổng**, kiểm tra token, contrast WCAG AA, `idPrefix`, 0 hardcode màu cấm, `latexMode` mặc định).
2. **Unit & SSR Contract Gate:** `domain-visuals` tests kiểm tra mọi `defaultProps` của `48/48` component render HTML hợp lệ, có `.dv-katex` khi có biểu thức toán, không chứa `NaN`/`undefined`.
3. **Visual Pixel Gate (Bắt buộc):** Chụp ảnh thực tế **`1440×900`** của các component trọng yếu trên **`SlideKit` (`:3101`), `Remotion` (`:3100`), và `MDX-Book` (`:3102`)**, kiểm tra trực tiếp bằng mắt từng pixel trước khi đánh dấu hoàn thành bất kỳ kế hoạch nào.
