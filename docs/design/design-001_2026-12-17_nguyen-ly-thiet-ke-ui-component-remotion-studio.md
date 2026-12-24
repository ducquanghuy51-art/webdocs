# Nguyên lý Thiết kế UI cho Component `remotion-studio` (`design-001` — v2.0)

- **Ngày:** 2026-12-17
- **Phiên bản:** `2.0` *(Nâng cấp từ v1.0 theo [rev-051](../reviews/rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md) — bổ sung 9 trụ cột định lượng về không gian, typography, màu sắc, quang học, SVG, nhịp điệu, biên đạo, 9:16 và rubric 100 điểm)*
- **Phạm vi:** Toàn bộ component hiển thị, hiệu ứng, bố cục và scene template trong `js-interface-packages/remotion-studio/src/lib/` (`core/`, `primitives/`, `layouts/`, `domains/`, `video/`)
- **Tài liệu liên quan:** [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) · [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md)
- **Tiền nhiệm (Trước đó):** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [plan-045](../plans/plan-045_2026-12-17_don-sach-trung-lap-component-va-dong-bo-showcase.md) · [plan-046](../plans/plan-046_2026-12-17_mo-rong-nhom-ly-thuyet-va-dinh-ly-28-templates.md) · [rev-049](../reviews/rev-049_2026-12-17_phan-tich-loi-thi-giac-va-checklist-ra-soat-toan-thu-vien.md) · [rev-050](../reviews/rev-050_2026-12-17_hau-kiem-thi-giac-bounding-box-28-templates.md) · [rev-051](../reviews/rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md)
- **Kế nhiệm (Tiếp theo):** [plan-050](../plans/plan-050_2026-12-17_chuan-hoa-toan-bo-thu-vien-remotion-theo-design-001-v2.md)

---

## 1. Kiến trúc Phối hợp 4 Skill Thiết kế

Mọi tác vụ đánh giá, nâng cấp hoặc tạo mới UI component trong `remotion-studio` tuân theo sự phân vai rõ ràng giữa **4 skill** đã cài đặt:

| Skill | Vai trò trong quy trình | Khi nào kích hoạt |
| :--- | :--- | :--- |
| **`impeccable`** *(Chủ đạo)* | **Đánh giá (`critique`/`audit`) & Tái thiết kế (`redesign`/`polish`)** từng nhóm component về hierarchy, bố cục, typography, màu sắc, motion, accessibility và responsive 16:9 / 9:16. | Luôn dùng làm quy trình gốc khi review, sửa lỗi thị giác, làm gọn hoặc tái thiết kế bất kỳ nhóm component nào. |
| **`ui-ux-pro-max`** *(Dữ liệu thiết kế)* | **Tra cứu bảng màu, cặp font, kiểu biểu đồ & quy tắc UX** từ kho tri thức cục bộ (`scripts/search.py`). | Khi cần chọn lại palette cho theme/domain mới, chọn loại biểu đồ tối ưu trong `domains/charts/`, hoặc xử lý lỗi UX/accessibility cụ thể. |
| **`frontend-design`** *(Định hướng thẩm mỹ)* | **Định hình ngôn ngữ thị giác có chủ đích**, bám sát bản chất môn học STEM và loại bỏ cảm giác "template AI mặc định". | Khi làm mới các `Video*Scene` templates, `TitleCard`, `layouts/` hoặc các component trình bày cần bản sắc thị giác rõ nét. |
| **`design-system`** *(Hệ thống token & spec)* | **Chuẩn hóa kiến trúc token 3 lớp** (`Primitive → Semantic → Component`) và đặc tả props/trạng thái đồng bộ với `VideoTheme`. | Khi chuẩn hóa props, diệt hardcode màu/spacing, hoặc đồng bộ giao diện qua 4 `CanonicalThemeId`. |

---

## 2. Quy trình Đánh giá & Tái thiết kế Chủ đạo (`impeccable`)

### 2.1. Chọn Chế độ Bề mặt (Surface Mode) cho từng Loại Component Video
Không áp một độ "phô trương" giống nhau cho mọi component:
- **`Read` (Đọc & Hiểu — Tiết chế, chính xác, mạch lạc):** Áp dụng cho `templates/theory/`, `primitives/typography/`, `domains/code/`, `CalcVariationTable`, `CalcSignTable`. Ưu tiên độ rõ chữ, baseline LaTeX, tương phản cao, khoảng thở rộng.
- **`Experience` (Trải nghiệm thị giác — Táo bạo, có điểm nhấn):** Áp dụng cho `TitleCard`, `templates/opening/`, `primitives/effects/backdrops/`, `Space3DCanvas`, mô phỏng Vật lý & Hóa học. Vật thể trung tâm dẫn dắt, viền khung lùi lại.
- **`Operate` (Quét nhanh dữ liệu — Nhất quán, cấu trúc chặt):** Áp dụng cho `domains/charts/` (UI & `FastStats`), `FastTableView`, Showcase UI.
- **`Persuade` (Thu hút & Dẫn nhập):** Áp dụng cho `VideoNarrativeHookScene`, `VideoVerticalShortStage` (9:16 Reels/Shorts).

### 2.2. Phân biệt *Refinement (Tinh chỉnh)* vs *Redesign (Tái thiết kế)*
- **Refinement:** Giữ nguyên bố cục, tên props và nhận diện cốt lõi; chỉ xử lý lỗi tương phản, lệch căn lề, tràn chữ tiếng Việt, thiếu `reducedMotion` hoặc giật nhịp animation.
- **Redesign:** Khi thiết kế cũ quá thô hoặc lỗi thời (ví dụ bảng tĩnh thô, card hardcode màu sáng), xem giao diện cũ là *anti-reference*, lập bản thiết kế thay thế rõ ràng rồi thay dứt điểm — **không chắp vá nửa vời**.

### 2.3. Bộ Lệnh Đánh giá & Nâng cấp Chuẩn
Khi rà soát một nhóm component (ví dụ `primitives/surfaces/`, `domains/charts/faststats/`, `video/templates/theory/`), đi theo chu trình:
1. **`critique` + `audit`:** Chấm điểm visual hierarchy, độ tương phản (WCAG AA >= 4.5:1), tràn chữ trên 9:16, hiệu năng SVG/blur.
2. **Xử lý chuyên biệt theo đúng bệnh:**
   - Rối mắt / quá nhiều khung lồng nhau → **`distill` / `quieter`**
   - Quá nhạt / thiếu điểm nhấn → **`bolder` / `colorize`**
   - Chữ & LaTeX lệch nhịp → **`typeset`**
   - Khoảng cách & tỷ lệ 16:9 / 9:16 mất cân đối → **`layout` / `adapt`**
   - Chuyển động rời rạc / thiếu chủ đích → **`animate`**
   - Thiếu phòng thủ dữ liệu rỗng / số NaN / `reducedMotion` → **`harden`**
3. **`polish` + Kiểm chứng trực quan:** Xem thực tế trên Showcase ở cả 16:9 (1920×1080) và 9:16 (1080×1920) trước khi chốt.

---

## 3. Ngôn ngữ Thị giác có Chủ đích & Chống "Template Mặc định" (`frontend-design`)

### 3.1. Bám sát Bản chất Môn học (Subject-Grounded Aesthetics)
Thiết kế của mỗi nhóm component phải mang "vật liệu" tự nhiên của môn học thay vì nhét mọi thứ vào cùng một kiểu card bo góc:
- **Toán học & Hình học (`math/`):** Ngôn ngữ bản vẽ hình học sắc nét, đường gióng mảnh, ký hiệu LaTeX chuẩn sách giáo khoa, ưu tiên khoảng trống cho quỹ tích và biến đổi.
- **Vật lý (`physics/`):** Ngôn ngữ phòng thí nghiệm & đồ thị kỹ thuật (vector lực rõ đầu mũi tên, lưới tọa độ chuẩn mét, thước đo có vạch chia).
- **Hóa học (`chemistry/`):** Ngôn ngữ sơ đồ phân tử, ống nghiệm/nhãn trạng thái rõ màu sắc chất chỉ thị, công thức IUPAC in đứng.
- **Thống kê & Biểu đồ (`charts/`):** Ngôn ngữ biên tập số liệu (data journalism): số liệu `tabular-nums`, đường tham chiếu mảnh, chú thích trực tiếp gần dữ liệu thay vì nhồi legend dài.
- **Lập trình (`code/`):** Ngôn ngữ IDE tinh gọn, indent guide rõ, focus dòng đang chạy bằng làm mờ nhẹ phần còn lại.

### 3.2. Năm Dấu hiệu "AI-Template Mặc định" Bắt buộc Tránh
1. **Hội chứng "SaaS-card kit":** Chặt mọi nội dung thành các hộp bo tròn giống hệt nhau với cùng một `border-radius`, cùng bóng mờ xám và nền gradient trang trí vô nghĩa.
2. **Lạm dụng nhãn chrome lặp lại:** Đặt eyebrow `ALL CAPS` có letter-spacing rộng trên mọi tiêu đề, gắn số `01 / 02 / 03` ngay cả khi nội dung **không phải chuỗi tuần tự**, hoặc ghép chuỗi bằng `A · B · C` máy móc.
3. **Nhấn một từ rời rạc trong tiêu đề** (đổi màu/in nghiêng 1 từ giữa câu) một cách vô nghĩa thay vì dùng cấu trúc cỡ chữ và độ đậm để tạo phân cấp.
4. **Chuyển động rải rác thiếu chủ đích:** Áp `fade + slide-up` giống hệt nhau lên mọi thẻ con thay vì tạo **1 khoảnh khắc biên đạo chính** (orchestrated reveal) dẫn mắt người xem vào đúng trọng tâm.
5. **Văn bản giữ chỗ (copy) máy móc:** Dùng câu văn khẩu hiệu sáo rỗng; trong Remotion STEM, mọi văn bản mẫu phải là **kiến thức thật, câu chủ động, ngắn gọn dưới 80 ký tự/dòng**.

### 3.3. Nguyên tắc Tiết chế (Restraint)
> **Chỉ chi sự táo bạo vào ĐÚNG MỘT ĐIỂM NHẤN trong mỗi khung hình** (công thức chính, đường cong đang vẽ, hoặc con số bước ngoặt); mọi thành phần xung quanh phải lùi xuống làm nền tĩnh lặng. Trước khi hoàn tất một component, rà xem có thể bỏ đi ít nhất 1 đường viền, 1 nhãn phụ hoặc 1 hiệu ứng thừa mà nội dung vẫn rõ hơn không.

---

## 4. Kiến trúc Design Tokens 3 Lớp & Chuẩn hóa `VideoTheme` (`design-system`)

### 4.1. Luồng Token 3 Lớp (Không nhảy cóc, 0 Hardcode)

```text
Lớp 1: Primitive Tokens (Giá trị thô trong 4 Canonical Themes: editorial, modern, blueprint, chalkboard)
          ↓
Lớp 2: Semantic Tokens (VideoTheme từ useVideoTheme() tại src/lib/core/tokens/tokens.ts)
          ↓
Lớp 3: Component Tokens / Props (Biến cục bộ trong từng component, luôn có fallback về Lớp 2)
```

### 4.2. Bản đồ Bắt buộc Ánh xạ tới `VideoTheme` Hiện hành

| Nhóm thuộc tính | Token chuẩn trong `useVideoTheme()` | Quy tắc bắt buộc |
| :--- | :--- | :--- |
| **Nền & Bề mặt** | `theme.colors.background`, `surface`, `surfaceElevated`, `surfaceOverlay`, `surfaceCode`, `surfaceCodeHeader` | **Cấm tuyệt đối** hardcode `#ffffff`, `#0f172a`, `#1e293b` (lỗi làm chìm chữ khi đổi sang theme sáng/tối). |
| **Chữ & Tương phản** | `theme.colors.textPrimary`, `textSecondary`, `textMuted`, `textOnAccent` | Mọi chữ chính dùng `textPrimary`, phụ đề dùng `textSecondary`, nhãn phụ dùng `textMuted`; chữ trên nền `accent` dùng `textOnAccent`. |
| **Ngữ nghĩa & Dữ liệu** | `theme.colors.accent`, `accentSoft`, `success`, `warning`, `danger`, `seriesPalette[]`, `grid`, `axis` | Biểu đồ nhiều chuỗi luôn lấy màu tuần tự từ `seriesPalette[i % seriesPalette.length]`. |
| **Viền & Hình khối** | `theme.colors.border`, `borderSubtle`; `theme.layout.radiusSm/Md/Lg`, `strokeThin/Base/Bold`, `panelPadding` | Không dùng 1 giá trị `borderRadius` cố định cho mọi cấp; cấp lồng bên trong phải nhỏ hơn cấp ngoài (`radiusSm < radiusMd < radiusLg`). |
| **Kiểu chữ** | `theme.typography.fontFamily`, `monoFamily`, `titleSize`, `headingSize`, `subtitleSize`, `bodySize`, `labelSize`, `captionSize`, `codeSize`, `lineHeightRatio`, `mathScale` | Số liệu động bắt buộc `fontVariantNumeric: 'tabular-nums'`. Chuỗi tiếng Việt bắt buộc `.normalize('NFC')`. |
| **Hiệu ứng & Chuyển động** | `theme.effects.*` (`glassBg`, `glassFallbackBg`, `elevationShadows`, `calloutLineColor`), `theme.motion.*` (`springs`, `exitSpeedMultiplier`) | Mọi hiệu ứng kính mờ/blur phải tôn trọng `useRenderCapabilities()` (`quality === 'fast'` dùng `glassFallbackBg`; `reducedMotion` tắt chuyển động trượt/xoay lớn). |

### 4.3. Đặc tả Trạng thái & Props Chuẩn của Component Remotion
Mọi component UI mới hoặc tái thiết kế cần định nghĩa rõ bảng trạng thái tương đương cho môi trường video:

| Trạng thái | Hành vi chuẩn bắt buộc |
| :--- | :--- |
| **`entering` / `active`** | Chuyển động vào mượt qua `useMotionProgress()` / `theme.motion.springs`, hỗ trợ cả `delayFrames`/`durationFrames` và `delaySec`/`durationSec`. |
| **`focused` vs `dimmed`** | Component nhiều bước/mục (danh sách, chứng minh, bảng, code) nên hỗ trợ `activeIndex` để làm nổi mục hiện hành và hạ opacity mục phụ (`0.4–0.45`). |
| **`reducedMotion`** | Khi `capabilities.reducedMotion === true`, chỉ giữ fade nhẹ hoặc hiện thẳng ở trạng thái cuối — không quay 3D, không rung, không trượt xa. |
| **`quality="fast"`** | Tự động tắt `backdropFilter: blur(...)`, `feTurbulence`, đổ bóng nhiều lớp; chuyển sang `glassFallbackBg`. |
| **`empty / invalid`** | Dữ liệu rỗng (`items = []`), `NaN`, hoặc giá trị biên không bao giờ được làm crash render Remotion (return `null` hoặc fallback an toàn). |

---

## 5. Tra cứu Bảng màu, Cặp Font & Kiểu Biểu đồ (`ui-ux-pro-max`)

Khi cần làm mới bảng màu, cặp font hoặc thiết kế biểu đồ trong `domains/charts/` / `video/themes/`, dùng script cục bộ của `ui-ux-pro-max` với truy vấn ngắn 2–5 từ, **một mục đích duy nhất mỗi lệnh**:

```powershell
# 1. Chọn kiểu biểu đồ phù hợp mục đích dữ liệu (domains/charts/)
python "C:\Users\intel pc\.gemini\config\skills\ui-ux-pro-max\scripts\search.py" "distribution outlier comparison" --domain chart

# 2. Chọn bảng màu theo chủ đề giáo dục / khoa học
python "C:\Users\intel pc\.gemini\config\skills\ui-ux-pro-max\scripts\search.py" "academic science dark editorial" --domain color

# 3. Chọn cặp font rõ dấu tiếng Việt & toán học
python "C:\Users\intel pc\.gemini\config\skills\ui-ux-pro-max\scripts\search.py" "editorial technical readable" --domain typography

# 4. Tra cứu quy tắc UX/Accessibility cho thành phần nhỏ gọn
python "C:\Users\intel pc\.gemini\config\skills\ui-ux-pro-max\scripts\search.py" "orphan heading line balance" --domain ux
```

**Nguyên tắc áp dụng:**
- Chỉ xem kết quả `ui-ux-pro-max` là **đề xuất tham khảo** — mọi màu/font chọn ra phải qua kiểm tra tương phản WCAG AA trên cả 4 `CanonicalThemeId` (`editorial`, `modern`, `blueprint`, `chalkboard`) và hỗ trợ đầy đủ dấu tiếng Việt + KaTeX.
- Không lưu hay dán kết quả chưa xác minh vào mã nguồn.

---

## 6. Quy chuẩn Ứng dụng theo 6 Nhóm Component `remotion-studio`

1. **`core/motion/`:** Chỉ chứa chuyển động thuần GPU (`transform`, `opacity`, `clip-path`), hoàn toàn seek-safe theo `useSafeFrame()`, không chứa giao diện cụ thể.
2. **`primitives/` (`typography`, `overlays`, `surfaces`, `effects`):** Giữ tính **nguyên tử (atomic)**, không chứa logic môn học, không trùng lặp với `domains/` hay `video/templates/` (tuân thủ Mục 6.5 `remotion-studio/AGENTS.md`).
3. **`layouts/` (`*Frame`):** Tự thích ứng 16:9 ↔ 9:16 (đổi hướng chia cột → xếp dọc), tôn trọng `StageContext.safeInsets`, không hardcode kích thước pixel cố định làm vỡ khung dọc.
4. **`video/templates/` (28 `Video*Scene`):** Mỗi template có bố cục riêng biệt rõ mục đích sư phạm, hỗ trợ LaTeX (`TheoryRichText`), không cắt cụt dữ liệu cứng (`slice`), ưu tiên khe cắm `visual?: ReactNode` khi cần minh họa.
5. **`domains/` (`math`, `physics`, `chemistry`, `code`):** Đúng tiền tố nhận diện theo `guide-007` (`Geo*`, `Space*`, `Calc*`, `Graph*`, `Alg*`, `Stat*`, `Mech*`, `Thermo*`, `Em*`, `Quantum*`, `GenChem*`, `OrgChem*`, `InorgChem*`, `AppChem*`, `Chem*`, `Code*`), tách rõ `Layer` (trong Canvas mẹ) vs `Widget` độc lập.
6. **`domains/charts/`:** Tách rạch ròi `general/` (UI tổng quát) và `faststats/` (`Stat*` gắn `compatibleCommands`); tối giản gridline, gắn nhãn trực tiếp gần giá trị, dùng `tabular-nums`.

---

## 7. Nguyên lý Bố cục Hình học, Tương phản & Kiểm định Thị giác Thực tế (Bổ sung từ `rev-049`)

Rà soát ảnh render thực tế tại [rev-049](../reviews/rev-049_2026-12-17_phan-tich-loi-thi-giac-va-checklist-ra-soat-toan-thu-vien.md) cho thấy kiểm tra mã nguồn tĩnh là chưa đủ; mọi component trình bày (`video/templates/`, `layouts/`, `primitives/`) bắt buộc tuân thủ 7 nguyên tắc hình học và thị giác sau:

1. **An toàn Flexbox & Cấm tràn ngược (`Safe Vertical Overflow`):** Cấm đặt `justifyContent: 'center'` trực tiếp trên flex container có `height: '100%'` chứa nội dung cao biến thiên (vì khi nội dung vượt chiều cao, flexbox sẽ đẩy tràn đều cả hai đầu trên–dưới làm khối con đè vỡ `borderTop` của khung cha). Bắt buộc dùng `justifyContent: 'flex-start'` kết hợp `minHeight: 0` (hoặc `marginBlock: 'auto'` an toàn).
2. **Phân tách Cỡ Tiêu đề & Co theo Viewport (`Viewport-Aware Header Budget`):** `theme.typography.titleSize` (`96px`) chỉ dành cho bìa mở đầu (`TitleCard`). Các scene nội dung phải dùng cỡ tiêu đề thích ứng theo `stage.width` / `stage.height`, đảm bảo toàn bộ vùng `<header>` chiếm **≤ 22–24%** chiều cao stage ở 16:9.
3. **Quy tắc Tối đa 2 Lớp Bề mặt (`Max 2 Surface Layers`):** Cấm lồng 3–4 tầng card bo góc và cấm lặp 2 vạch nhấn màu sát nhau (`borderTop` cha + `borderLeft` con). Mặc định scene học thuật (`surfaceMode='read'`) phải để khung thân **frameless**, chỉ giữ **tối đa 1 điểm/vạch nhấn** trên toàn cảnh.
4. **Tương phản Công thức & Chữ trên `accentSoft`:** Cấm đặt chữ `theme.colors.accent` lên nền `theme.colors.accentSoft` cho công thức toán hoặc nội dung chính; bắt buộc dùng `theme.colors.textPrimary` (đạt tương phản $\ge 7:1$ trên video ở cả Dark và Light theme).
5. **Tách bạch Metadata Nội bộ (`No Dev Metadata Leak`):** Các nhãn nội bộ (`groupTag` như `THEORY · 01`, `STEM · 02`) phải ẩn theo mặc định trên video người học (`showDevMeta = false`).
6. **Khoảng thở Đáy & Ngân sách Mật độ (`Vertical Rhythm`):** Luôn giữ khoảng thở rõ ràng giữa Header – Body – Footer/Progress bar trên `1920×1080`, `1280×720` và `1080×1920`.
7. **Cổng Kiểm định Hình học Thực tế trên Trình duyệt (`Visual Geometry Gate`):** Mọi đợt tái thiết kế template/layout bắt buộc vượt qua bài đo `getBoundingClientRect()` trên trình duyệt thật (Playwright) ở 3 viewport (`1920×1080`, `1280×720`, `1080×1920`) × 2 theme (dark/light): `0` tràn khung (`childRect` nằm gọn trong `parentRect`), `0` chồng lấn khối anh em, header ≤ 24% chiều cao stage.

---

## 8. Hệ thống Tỷ lệ Không gian, Typography Toán học & Màu sắc Định lượng (v2.0 — P0)

### 8.1. Thang Spacing 8px, 3 Mức Mật độ & Ngân sách Khoảng trắng
Mọi `padding`, `gap`, `margin` trong `remotion-studio` phải lấy từ thang cơ sở **8px** (nhân theo `stageScale` từ `1920×1080`):

| Token | Giá trị chuẩn (1080p) | Vai trò sử dụng |
| :--- | :--- | :--- |
| `space1` | `4px` | Khoảng đệm micro trong badge, icon-text gap nhỏ |
| `space2` | `8px` | Khoảng cách giữa nhãn và giá trị, khe lưới chặt |
| `space3` | `12px` | Khoảng cách giữa các chip, dòng bảng |
| `space4` | `16px` | Padding nội bộ khối nhỏ, gap danh sách tiêu chuẩn |
| `space5` | `24px` | Gap giữa các thẻ/cột tiêu chuẩn, padding card vừa |
| `space6` | `32px` | Khoảng cách giữa Header – Body – Footer, padding panel lớn |
| `space7` | `48px` | Khoảng thở chính giữa 2 vùng trọng tâm (`asymmetric-split`) |
| `space8` | `64px` | Lề ngoài sân khấu (`stagePadding` ngang ở 1920×1080) |

- **3 Mức Mật độ (`density`):**
  - `spacious` (`×1.25`): `opening/`, `VideoKeyTakeawayQuoteScene`, `TitleCard`.
  - `standard` (`×1.0`): `theory/`, `analysis/`, `practice/`.
  - `dense` (`×0.8`): `stem/`, bảng dữ liệu nhiều hàng (`FastTableView`, `CalcVariationTable`).
- **Tỷ lệ chia vùng lưới chuẩn (12-column grid):** Chỉ dùng các tỷ lệ có chủ đích `50/50` (so sánh ngang hàng), `60/40` (trục nội dung + minh họa), `70/30` (đồ thị chính + chú giải), hoặc tỷ lệ vàng `61.8/38.2`.
- **Ngân sách khoảng trắng (`Whitespace Budget`):** Tối thiểu **30–40% diện tích khung hình** phải là không gian trống có chủ đích (bao gồm lề sân khấu, khoảng thở giữa các vùng và khoảng nghỉ quanh điểm neo).

### 8.2. Modular Type Scale, Ngưỡng Sàn Đọc Video & Chuẩn Tiếng Việt
- **Tỷ lệ Modular Scale:**
  - `1.333` (*Perfect Fourth*) cho `opening/` và `editorial`.
  - `1.25` (*Major Third*) cho `theory/`, `analysis/`, `stem/`.
- **Ngưỡng Sàn & Trần Kích thước Chữ tại `1920×1080` (`Scale Floors & Caps`):**
  - Bìa mở đầu (`TitleCard` / `opening`): `titleSize ≤ 96px`.
  - Tiêu đề scene nội dung (`sceneTitle`): `38px – 54px` (co theo `stageScale`).
  - Nội dung chính (`body`): **tối thiểu `24px`** (cấm giảm dưới `24px` ở 1080p).
  - Nhãn phụ / chú thích (`caption` / `label`): **tối thiểu `18px`** (nhãn micro trong SVG quy đổi tương đương **≥ `16px`**).
- **Độ dài dòng tối ưu (`Measure`):** `45–75` ký tự (`maxWidth: '62ch'`, tối đa `≤ 1100px` ở 1080p) cho mọi đoạn giải thích/định nghĩa.
- **Cặp `line-height` + `letter-spacing` chuẩn cho Tiếng Việt có dấu thanh:**
  - `display` / `title`: `lineHeight: 1.12 – 1.18`, `letterSpacing: '-0.02em'`, `textWrap: 'balance'`.
  - `heading` / `subtitle`: `lineHeight: 1.22 – 1.28`, `letterSpacing: '-0.01em'`, `textWrap: 'balance'`.
  - `body`: `lineHeight: 1.48 – 1.60`, `letterSpacing: '0'`, `textWrap: 'pretty'`.
  - `code` / `numeric`: `lineHeight: 1.45`, `fontVariantNumeric: 'tabular-nums'`.

### 8.3. Luật Tỷ lệ Màu 60–30–10, Bậc Độ cao Bề mặt & Chuẩn Tri giác `oklch()`
- **Luật Tỷ lệ Diện tích Màu `60–30–10`:**
  - **60%** nền canvas tĩnh (`L0: background`).
  - **30%** bề mặt trung tính & văn bản chính (`L1/L2: surface`, `textPrimary`, `textSecondary`).
  - **≤ 10%** màu nhấn (`accent`, `accentSoft`) cho điểm trọng tâm duy nhất trên frame. Cấm phủ nền `accentSoft` hoặc viền màu rực tràn lan quá `14%` diện tích khung hình.
- **Thang Độ cao Bề mặt 4 bậc (`Surface Elevation Ladder`):**
  - `L0 Canvas` (`background`) → `L1 Surface` (`surface`) → `L2 Elevated` (`surfaceElevated`) → `L3 Overlay` (`surfaceOverlay`).
  - Bắt buộc `surfaceElevated` có độ sáng phân biệt rõ với `surface` trên cả Dark (`modern`, `chalkboard`) và Light (`editorial`, `blueprint`) — không để 2 tầng trùng mã màu.
- **Chuẩn hóa Tri giác `oklch()`:** 4 canonical themes phải được cân chỉnh độ sáng (`L`) và độ bão hòa (`C`) theo `oklch()` để khi chuyển theme, tỷ lệ tương phản và độ êm mắt của vùng `60–30–10` giữ đồng nhất.

---

## 9. Căn chỉnh Quang học, Cân bằng Trọng lượng & Đồ họa SVG Đẳng cấp (v2.0 — P0)

### 9.1. Kỷ luật Trục Căn lề, Tâm Quang học & Điểm Neo Số 1
- **Kỷ luật Trục Căn lề (`Alignment Discipline`):**
  - `theory/`, `analysis/`, `practice/`, `stem/`: mặc định **căn trái mạnh theo trục dọc** cho tiêu đề, đoạn văn và danh sách để mắt quét theo đường thẳng sắc nét.
  - Chỉ `opening/`, `VideoKeyTakeawayQuoteScene`, `VideoSectionDividerScene` được phép **căn giữa**. Cấm trộn lẫn căn giữa + căn trái ngẫu nhiên trong cùng một frame.
- **Tâm Quang học (`Optical Center Lift`):** Với bố cục bìa hoặc sơ đồ đơn trung tâm, nâng tâm khối chính lên cao hơn tâm hình học **3–5%** (`translateY(-3.5%)` hoặc `paddingBottom > paddingTop`) để tránh cảm giác bị "trĩu xuống".
- **Cân bằng Trọng lượng 2 Cột (`Visual Weight Balance`):** Khi chia 2 cột (SVG/đồ thị vs văn bản), độ cao và mật độ hai cột phải tương xứng (chênh lệch chiều cao lý tưởng ≤ 25%) hoặc cố ý lệch theo tỷ lệ `65/35` có điểm neo rõ; tránh một bên đồ thị kín 600px, bên kia chỉ 3 dòng chữ ngắn lơ lửng.
- **Single Visual Anchor:** Mỗi frame chỉ được có **đúng 1 điểm hút mắt số 1** (công thức chính, đồ thị trung tâm, hoặc số liệu KPI nổi bật).

### 9.2. Chuẩn Đồ họa SVG, Đồng bộ Cỡ chữ DOM–SVG & Data-Ink Ratio
- **Công thức Đồng bộ Cỡ chữ DOM–SVG (`resolveSvgFontSize`):**
  Mọi nhãn chữ bên trong `<svg viewBox="0 0 W H">` phải tính cỡ chữ theo tỷ lệ hiển thị thực tế để tương đương cỡ chữ DOM:
  $$\text{svgFontSize} = \text{targetDomPx} \times \frac{\text{viewBoxWidth}}{\text{renderedWidth}}$$
  Đảm bảo chữ nhãn SVG khi render trên 1080p đạt tối thiểu tương đương `16–18px` DOM.
- **Thang Độ dày Nét vẽ (`strokeScale` ở 1080p):**
  - Lưới phụ (`grid`): `1 – 1.25px`, `opacity ≤ 0.14`.
  - Trục tọa độ / khung chia (`axis`): `1.5 – 2px`.
  - Đường đồ thị / hình chính (`primary`): `2.5 – 3.5px`.
  - Vector / điểm nhấn (`emphasis`): `3.5 – 4.5px`.
- **Nguyên lý `Data-Ink Ratio`:** Bỏ khung hộp bao thừa quanh biểu đồ, giảm số vạch lưới thừa, ưu tiên gắn nhãn trực tiếp gần đường/cột thay vì hộp legend rời; nghiêm cấm vẽ minh họa thô kiểu clip-art bằng các hình khối ghép sơ sài.

---

## 10. Thư viện Khung Bố cục, Nhịp điệu & Biên đạo Thời gian (v2.0 — P1)

### 10.1. 6 Layout Archetypes & Quy tắc Phá nhịp (`break_pattern`)
Để tránh 28 templates rơi vào trạng thái đồng phục ("Header trên – 2 cột dưới – Progress bar đáy"), mỗi template phải đăng ký rõ một trong **6 Archetypes**:
1. `editorial-hero`: Trung tâm quang học, tiêu đề lớn + phụ đề ngắn, `chromeVariant: 'minimal'`.
2. `asymmetric-split`: Chia `60/40` hoặc `61.8/38.2` giữa khối minh họa/biểu đồ và cột giải thích căn trái.
3. `full-bleed-visual`: Vùng đồ thị/mô phỏng chiếm ≥ 70% sân khấu, chú thích gọn ở dải biên (*marginalia*).
4. `bento-grid`: Lưới thẻ bất đối xứng có 1 ô trọng tâm (`span 2`) và 2–3 ô phụ trợ.
5. `stage-caption-strip`: Vật thể/công thức trình diễn ở vùng giữa, dải giải thích gọn ở phần dưới.
6. `timeline-rail`: Trục tiến trình dọc hoặc ngang dẫn dắt từng bước biến đổi.

- **Quy tắc Phá nhịp:** Trong chuỗi cảnh liên tiếp, **không lặp lại cùng 1 archetype quá 2 scene liên tiếp**. Hỗ trợ `chromeVariant: 'standard' | 'minimal' | 'immersive'` để ẩn header/progress bar ở các scene cao trào hoặc trích dẫn.

### 10.2. Biên đạo Thời gian (`Temporal Choreography`)
- **Thứ tự xuất hiện theo phân cấp đọc:** `(1) Khung & Tiêu đề` → `(2) Vật thể / Đồ thị trung tâm` → `(3) Chú thích & Điểm nhấn`.
- **Stagger & Thời lượng dựng cảnh:** `staggerFrames = 2 – 4 frames` (`~65–130ms` ở 30fps); tổng thời gian dựng hoàn chỉnh cảnh `≤ 0.8 – 1.2s` (`24 – 36 frames`).
- **Ngân sách Chuyển động Đồng thời:** Tối đa **≤ 2 vùng chuyển động cùng lúc** trên một frame.
- **Easing & Nhịp Giữ Tĩnh (`Hold Beat`):** `Read` dùng ease-out mượt không nảy; `Experience` dùng spring kiểm soát; mọi scene kiến thức phải giữ trạng thái hoàn chỉnh ít nhất **`1.5 – 2.5s` (`45 – 75 frames`)** để người học kịp đọc.

---

## 11. Chuẩn Tái cấu trúc Khung Dọc 9:16 & Đa Tỷ lệ (v2.0 — P1)

Khung dọc `1080×1920` (Shorts / Reels / TikTok) **không phải** bản thu nhỏ ép dọc của `16:9`:
- **9:16 Social Safe Zone:** Tránh đặt nội dung hoặc nhãn tương tác trong vùng bị UI nền tảng che: **`12%` đỉnh**, **`24–28%` đáy**, và **`15%` mép phải**.
- **Ngân sách Phần tử Khung Dọc:** Tối đa **3–4 khối dọc** trên 1 frame `9:16` (tự động rút gọn hoặc tách nhịp thay vì xếp 6–8 thẻ dài).
- **Tỷ lệ Chiều cao Chuẩn trên 9:16:** Visual/SVG **`40–45%`** · Văn bản **`35–40%`** · Khoảng thở & Safe Zone **`15–20%`**.

---

## 12. Quy trình 2 Vòng, Thang điểm Thẩm mỹ 100 điểm & Checklist Kiểm duyệt (v2.0)

### 12.1. Khai báo Hệ thống Trước Khi Code (`Upfront System Declaration`)
Trước khi viết JSX cho bất kỳ template/component trình bày mới hoặc tái thiết kế lớn nào, phải xác định rõ:
1. `surfaceMode` (`read` | `experience` | `operate` | `persuade`) & `archetype` (1 trong 6 mẫu).
2. Tỷ lệ vùng (`50/50`, `60/40`, `70/30`...) & `density` (`spacious` | `standard` | `dense`).
3. **Điểm neo số 1** duy nhất trên frame và trình tự biên đạo 3 bước.
4. Đối chiếu ít nhất **2 phương án bố cục** trước khi chốt phương án cài đặt.

### 12.2. Thang điểm Thẩm mỹ 100 điểm (`Visual Craft Rubric`)
Một component chỉ đạt chuẩn đẳng cấp khi vừa pass cổng hình học vừa đạt **≥ 80/100** điểm (và không trụ cột nào **< 14/20**):

| Trụ cột đánh giá | Điểm tối đa | Tiêu chí chấm |
| :--- | :---: | :--- |
| 1. Tỷ lệ & Khoảng trắng | `20` | Tuân thủ thang 8px, tỷ lệ chia vùng rõ, khoảng trống có chủ đích ≥ 30–40% |
| 2. Typography & Khả năng đọc | `20` | Modular scale rõ, đạt sàn `24px`/`18px`, `measure ≤ 75ch`, dấu tiếng Việt & KaTeX sắc nét |
| 3. Màu sắc & Tầng bề mặt | `20` | Đúng tỷ lệ `60–30–10`, phân bậc `L0–L3`, tương phản ≥ 4.5:1 trên cả 4 themes |
| 4. Cân bằng Quang học & SVG | `20` | Trục căn lề nhất quán, 1 điểm neo rõ, cân bằng 2 cột, cỡ chữ DOM–SVG đồng bộ |
| 5. Biên đạo & Hoàn thiện | `20` | Thứ tự vào cảnh mạch lạc, ≤ 2 vùng động đồng thời, 9:16 Safe Zone, 0 chi tiết thừa |

### 12.3. Checklist Cổng Kiểm duyệt Kỹ thuật & Hình học
- [ ] **Không trùng lặp:** Đã rà soát toàn bộ `src/lib/` trước khi thêm component mới (Mục 6.5 `remotion-studio/AGENTS.md`).
- [ ] **0 Hardcode Theme & Luật 60–30–10:** Toàn bộ màu nền, chữ, viền, spacing lấy từ `useVideoTheme()`; phân bậc `L0–L3` rõ; vùng màu nhấn ≤ 10–14%; tương phản ≥ 4.5:1 trên cả 4 canonical themes.
- [ ] **Typography & Tiếng Việt / LaTeX:** Chuỗi qua `.normalize('NFC')`, đạt sàn `body ≥ 24px` / `caption ≥ 18px` tại 1080p, `measure ≤ 75ch`, KaTeX (`trust: false`) đồng bộ baseline.
- [ ] **SVG & Data-Ink Parity:** Chữ SVG dùng `resolveSvgFontSize()`, `strokeWidth` phân cấp 4 mức, bỏ khung hộp thừa.
- [ ] **Đa tỷ lệ & 9:16 Safe Zone:** Không tràn chữ/vỡ lưới ở `16:9` (`1920×1080`, `1280×720`) và `9:16` (`1080×1920`), tôn trọng Social Safe Zone (`12%` đỉnh / `24–28%` đáy / `15%` phải).
- [ ] **Phòng thủ & Biên đạo:** Tôn trọng `reducedMotion`, hỗ trợ `quality="fast"`, chịu mảng rỗng/`NaN`, ≤ 2 vùng chuyển động đồng thời, đủ `hold beat`.
- [ ] **Kiểm định Hình học & Thẩm mỹ Trình duyệt (Visual Gate v2):** Render thật ở 1920×1080, 1280×720, 1080×1920 (Dark + Light) đạt 0 tràn viền, 0 đè khối, header ≤ 24% chiều cao, 0 chữ `accent` trên nền `accentSoft`, ẩn `groupTag` mặc định, đạt ngưỡng rubric ≥ 80/100.
- [ ] **Chất lượng kỹ thuật & Kiến trúc:** `npm.cmd run build:libs`, `npx.cmd tsc --noEmit`, `npm.cmd run build`, `npx.cmd vitest run`, và `node scripts/verify-interface-symmetry.mjs` đạt **13/13 PASS**.
