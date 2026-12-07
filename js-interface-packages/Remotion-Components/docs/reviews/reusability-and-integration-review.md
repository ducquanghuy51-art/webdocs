# Đánh giá Khả năng Tái sử dụng & Tích hợp của Hệ thống Thư viện (`src/libs/*`)

**Ngày đánh giá:** 2026-12-02  
**Phạm vi:** 7 thư viện trong `src/libs/` (`core`, `general`, `math`, `physics`, `chemistry`, `charts`, `code`) — tổng cộng **37 React components**, **2 Context/Hook**, **3 Core utilities/tokens** và **1 tokenizer**.  
**Mục tiêu đánh giá:** Khả năng trích tách, đóng gói và tích hợp các thư viện này vào:
1. Một **dự án Remotion khác** (video pipeline, Remotion Studio/Lambda).
2. Một **thư viện cấp cao hơn** (meta-library, course/STEM engine).
3. Một **ứng dụng web React thông thường** (Next.js, Vite, Remix, LMS/EdTech dashboard).

---

## 1. Tóm tắt đánh giá (Executive Summary)

| Khía cạnh | Mức độ hiện tại | Đánh giá ngắn gọn |
| :--- | :--- | :--- |
| **Kiến trúc phụ thuộc (DAG)** | **Tốt (9/10)** | Cấu trúc Hub-and-Spoke sạch sẽ; các thư viện domain chỉ import từ `../core`, tuyệt đối không import chéo lẫn nhau. |
| **Độc lập CSS & Styling** | **Tốt (8.5/10)** | Inline `React.CSSProperties` + inline `<svg>` thuần, không phụ thuộc Tailwind ở runtime (ngoại trừ `katex/dist/katex.min.css`). |
| **Tính đóng gói & Phân phối** | **Thấp (3/10)** | Chưa tách package/workspace; `package.json` gốc là private app, chưa có `exports`, `.d.ts` build hay alias `@lib/*`. |
| **Tích hợp vào Remotion App khác** | **Khá tốt (7.5/10)** | Copy thư mục `src/libs/*` là chạy ngay trong `<Composition>`/`<Player>`, an toàn timeline 0-based & deterministic. |
| **Tích hợp vào Web App ngoài Remotion** | **Hạn chế (4/10)** | Gần như mọi component gọi trực tiếp `useCurrentFrame()`/`useVideoConfig()` của `remotion`, bắt buộc phải bọc qua `@remotion/player`. |
| **Tùy biến giao diện (Theming)** | **Trung bình (5/10)** | Phụ thuộc `DEFAULT_THEME` (Dark mode cố định) và nhiều mã màu hardcode rải rác, chưa có `ThemeProvider`. |

**Kết luận tổng thể:** Kiến trúc mã nguồn bên trong (`src/libs/*`) có độ sạch và tính mô-đun rất cao để mở rộng thành bộ thư viện dùng chung. Tuy nhiên, để **tích hợp trơn tru vào các thư viện hoặc ứng dụng bên ngoài mà không phải copy-paste thủ công**, cần giải quyết 3 nút thắt chính: **(1) Đóng gói Workspace/NPM**, **(2) Tách lớp adapter khỏi Remotion hooks cho Web tĩnh**, và **(3) Thay `DEFAULT_THEME` tĩnh bằng `ThemeProvider`**.

---

## 2. Phân tích chi tiết từng thư viện

| Thư viện | Số lượng export chính | Phụ thuộc ngoài `react` | Điểm mạnh tái sử dụng | Giới hạn khi tích hợp ngoài |
| :--- | :--- | :--- | :--- | :--- |
| **`core`** | 6 components, `DEFAULT_THEME`, 2 geometry helpers | `remotion`, `katex`, `katex.min.css` | Nhẹ, gom chuẩn motion (`Fade`, `SpringSlide`, `ClipWipe`), `Latex`/`SvgLatex`, hàm toán `mapDomainToSvg` | `Latex.tsx` side-effect import `katex.min.css`; chưa có `ThemeProvider`; `Fade`/`SpringSlide`/`ClipWipe` gắn cứng `useCurrentFrame()` |
| **`general`** | 5 components (`TitleCard`, `SplitFrame`, `CalloutBox`, `LowerThird`, `StepBadge`) | `remotion`, `../core` | `SplitFrame` tự đổi `row`/`column` theo aspect ratio (`width >= height`); `TitleCard`/`LowerThird` scale theo canvas | `TitleCard` và `LowerThird` phụ thuộc `useVideoConfig()` (`width`, `height`, `durationInFrames`); `StepBadge` hardcode màu chữ `#0f172a` |
| **`math`** | 5 components + `CoordinateContext` / `useCoordinateSystem` | `remotion`, `../core` | Mô hình Context cho phép ghép custom SVG layer bên trong `<CoordinatePlane>`; `ShadedArea` dùng `useId()` tránh trùng `clipPath` | Bắt buộc nằm trong `<CoordinatePlane>` (throw error nếu thiếu); default `width=920, height=680` tối ưu cho 1080p |
| **`physics`** | 6 components + `PhysicsContext` / `usePhysicsStage` | `remotion`, `../core` | Tách hệ đơn vị vật lý (`pixelsPerMeter`, `timeScale`, `origin`) khỏi render SVG; dùng chung cho nhiều bài toán cơ/sóng | Bắt buộc bọc trong `<PhysicsStage>`; dùng `useCurrentFrame()` + `useVideoConfig()` trên mọi component con |
| **`chemistry`** | 5 components (`MoleculeDiagram`, `BohrAtom`, `ReactionEquation`, `EnergyProfile`, `BeakerVessel`) | `remotion`, `../core` | Hoạt động độc lập không cần wrapper context; `BeakerVessel` dùng `useId()` an toàn; LaTeX hóa học qua KaTeX | `MoleculeDiagram` bọc symbol bằng `\text{${atom.symbol}}` (hạn chế với nhóm có chỉ số như `CH_3`); `EnergyProfile`/`BohrAtom` hardcode màu nền/lưới |
| **`charts`** | 5 components (`DataTable`, `BarChart`, `LineChart`, `PieDonutChart`, `ComparisonMatrix`) | `remotion`, `../core` | Pure data-driven props, không cần Remotion `<AbsoluteFill>`; `BarChart`/`LineChart` SVG có `viewBox` + `maxWidth: '100%'` | `DataTable` và `ComparisonMatrix` vẫn kéo theo `remotion` qua `Fade`/`SpringSlide`; `PieDonutChart` thiếu `maxWidth: '100%'` và cố định `flexDirection: 'row'`; `DataTable` hardcode màu tối |
| **`code`** | 5 components + `tokenizeCodeLine` | `remotion`, `../core` | Kiến trúc slot (`CodeWindow` bọc `CodeReveal`/`LineHighlighter`/`CodeDiff`/`CodeAnnotation`), tái sử dụng `tokenizeCodeLine` | `tokenizeCodeLine` chỉ nhận 14 keyword JS/TS cố định; `CodeAnnotation` định vị `left: '100%'` nên dễ bị cắt nếu app đích đặt `overflow: hidden` trên wrapper ngoài |

---

## 3. Những điểm mạnh nổi bật cho khả năng tái sử dụng

### 3.1. Đồ thị phụ thuộc sạch (Zero Cross-Domain Coupling)
Qua kiểm tra toàn bộ `import` trong `src/libs/*`, quy tắc trong `AGENTS.md` và `docs/design/components/README.md` được tuân thủ triệt để:
- Các hàm toán/SVG dùng chung như `mapDomainToSvg` và `computePolylineLength` đã được hạ xuống `src/libs/core/geometry.ts` để `math`, `physics`, `chemistry` (`EnergyProfile`) và `charts` (`BarChart`, `LineChart`) dùng chung mà không cần import chéo nhau.
- **Lợi ích tích hợp:** Một ứng dụng chỉ cần module biểu đồ hoặc giải thích mã nguồn có thể trích xuất riêng `core` + `charts` hoặc `core` + `code` mà không phải mang theo logic vật lý, hóa học hay toán học.

### 3.2. Tự chứa về mặt giao diện (Zero External CSS Dependency cho Component)
- Ngoại trừ `katex/dist/katex.min.css` trong `src/libs/core/Latex.tsx`, không có component nào trong `src/libs/*` dùng Tailwind CSS hay file `.css` riêng.
- Việc dùng `React.CSSProperties` tĩnh và inline `<svg>` loại bỏ hoàn toàn xung đột class name, specificity, hoặc yêu cầu cấu hình PostCSS/Tailwind tại ứng dụng tích hợp.

### 3.3. Tính mở rộng qua Context & Slot Composition
- **`CoordinatePlane` (`CoordinateContext`)** và **`PhysicsStage` (`PhysicsContext`)** export cả Context lẫn hook (`useCoordinateSystem`, `usePhysicsStage`), cho phép thư viện bên ngoài tự viết component SVG chuyên biệt (ví dụ: đồ thị cực, trường vector 2D, ròng rọc) và đọc trực tiếp `toSvgX`, `toSvgY`, `timeScale`.
- **`CodeWindow`** tách riêng vỏ cửa sổ khỏi nội dung bên trong, cho phép kết hợp tự do `CodeReveal`, `LineHighlighter`, `CodeDiff` và `CodeAnnotation`.

### 3.4. An toàn khi render đa luồng & nhân bản nhiều instance
- Timeline chạy theo frame tương đối (`0`-based), dựa hoàn toàn vào `frame`, `fps` và `delayFrames`, không dùng `Math.random()`, `Date.now()` hay CSS transition.
- Các component sử dụng `<clipPath>` SVG (`ShadedArea`, `BeakerVessel`) đều dùng `React.useId()` để tạo ID duy nhất, không bị lỗi ghi đè `<defs>` khi ứng dụng nhúng nhiều biểu đồ/bình thí nghiệm trên cùng một trang web hoặc một scene.

---

## 4. Các rào cản & rủi ro khi tích hợp vào thư viện/ứng dụng khác

### 4.1. Chưa có cấu trúc đóng gói thư viện (Packaging & Distribution Gap)
Đây là rào cản lớn nhất hiện nay:
- `package.json` gốc là cấu hình của ứng dụng showcase (`"name": "react-example"`, `"private": true`, `"lint": "tsc --noEmit"`), không có trường `exports`, `main`, `types`, `peerDependencies` hay `workspaces`.
- `tsconfig.json` bật `"noEmit": true` và chỉ khai báo `"@/*": ["./*"]`, chưa định nghĩa path alias `@lib/*`.
- Các thư viện domain đang import core bằng relative path (`import { ... } from '../core'`). Nếu tách `@lib/math` thành gói npm riêng khỏi `@lib/core`, toàn bộ import tương đối này sẽ bị gãy.

### 4.2. Phụ thuộc cứng vào Remotion Runtime (Khó dùng ngoài `<Player>`)
- Tất cả component (kể cả nhóm hiển thị dữ liệu như `DataTable`, `ComparisonMatrix`, `BarChart`, `LineChart`, `PieDonutChart`, `MoleculeDiagram`, `CodeDiff`) đều phụ thuộc gián tiếp hoặc trực tiếp vào `remotion` (`useCurrentFrame`, `useVideoConfig`, `spring`, `interpolate`, `AbsoluteFill`).
- **Hệ quả:** Không thể import `DataTable` hay `MoleculeDiagram` vào một trang web React thông thường (ví dụ bài giảng tĩnh, tài liệu Markdown/MDX, dashboard) trừ khi ứng dụng đó cài đặt `@remotion/player` và bọc từng widget vào `<Player>`. Nếu render trực tiếp ngoài Remotion context, `useCurrentFrame()` sẽ ném lỗi runtime.

### 4.3. Hệ thống Theme tĩnh (`DEFAULT_THEME`) và Hardcode màu sắc
- Hiện tại `src/libs/core/tokens.ts` chỉ export hằng số `DEFAULT_THEME` (Dark slate `#0f172a` / `#1e293b` / `#f8fafc`), chưa có `ThemeContext` / `ThemeProvider`.
- Nhiều component không đọc toàn bộ màu từ props mà **hardcode trực tiếp** bên trong JSX:
  - `DataTable.tsx`: nền bảng `rgba(15, 23, 42, 0.92)`, header `#1e293b`, chữ `#cbd5e1` không có prop override.
  - `CodeWindow.tsx`: nền `#0b1120`, header `#111a2e`; `CodeAnnotation.tsx` hardcode nền callout `rgba(15, 23, 42, 0.94)`.
  - `StepBadge.tsx` & `BohrAtom.tsx`: hardcode màu chữ trên nền accent `#0f172a`.
  - `BarChart.tsx`, `LineChart.tsx`, `PieDonutChart.tsx`, `EnergyProfile.tsx`: tham chiếu thẳng `DEFAULT_THEME.colors.grid`, `DEFAULT_THEME.colors.axis`, `DEFAULT_THEME.colors.textMuted`.
- **Hệ quả:** Khi tích hợp vào ứng dụng dùng Light Mode hoặc bộ nhận diện màu sắc riêng, không thể đổi theme đồng bộ ở cấp ứng dụng mà phải chỉnh sửa mã nguồn từng component.

### 4.4. Side-effect CSS và `<foreignObject>` trong SVG
- `src/libs/core/Latex.tsx` dòng 2 thực hiện `import 'katex/dist/katex.min.css';`. Một số framework/bundler (Next.js khi build thư viện nội bộ, SSR server, hoặc build tool không xử lý CSS từ thư viện thứ ba) có thể báo lỗi nếu CSS được import trực tiếp bên trong module JS thay vì tách thành file CSS export riêng.
- `SvgLatex` render KaTeX qua `<foreignObject>` trong `<svg>`. Cách này hoạt động chuẩn trên Chromium/Remotion và trình duyệt web hiện đại, nhưng sẽ không tương thích nếu ứng dụng đích muốn **export chuỗi `<svg>` ra file vector thuần** cho Illustrator/Figma hoặc dùng SVG-to-PNG engine không hỗ trợ HTML `foreignObject`.

### 4.5. Giả định kích thước Full HD (1920×1080) & Một số chi tiết Responsive
- Nhiều giá trị mặc định được thiết kế cho khung hình 1920×1080 (`CodeWindow` `width = 1120`, `fontSize = 24`; `DataTable` `width = 1120`, `fontSize = 24`; `PieDonutChart` `radius = 200`, `flexDirection: 'row'`).
- Khi tích hợp vào layout hẹp (mobile, card dashboard, hoặc video dọc 9:16 `1080×1920`), người dùng phải tự override nhiều prop kích thước; riêng `PieDonutChart` hiện thiếu `style={{maxWidth: '100%', height: 'auto'}}` trên thẻ `<svg>` và chưa hỗ trợ xếp dọc legend.
- `CodeAnnotation` đặt vị trí `left: '100%'` bên ngoài hộp `CodeWindow`. Nếu ứng dụng tích hợp đặt `CodeWindow` trong thẻ container có `overflow: hidden`, phần chú thích sẽ bị cắt mất.

### 4.6. Giới hạn mở rộng theo nghiệp vụ (Domain Extensibility)
- **`@lib/code` (`tokenizeCodeLine`)**: Hiện dùng danh sách từ khóa JS/TS cố định (14 từ khóa). Khó tái sử dụng nguyên trạng cho app dạy Python, C++, Rust, SQL hoặc Java nếu chưa cho phép truyền prop `tokenizer` tùy biến.
- **`@lib/chemistry` (`MoleculeDiagram`)**: Render tên nguyên tử bằng `\\text{${atom.symbol}}`; với nhóm chức có chỉ số dưới như `CH_3` hoặc `SO_4^{2-}`, việc bọc `\text{...}` sẽ làm mất khả năng phân tích chỉ số LaTeX của KaTeX.
- **`@lib/charts` (`DataTable`)**: Dùng `rowIdx` làm React `key` và áp dụng `whiteSpace: 'nowrap'` + `textOverflow: 'ellipsis'` cho mọi ô, chưa phù hợp với bảng văn bản dài trong ứng dụng web tương tác.

---

## 5. Khuyến nghị & Lộ trình nâng cấp để sẵn sàng tích hợp

### Mức ưu tiên P0 — Bắt buộc nếu chia sẻ cho dự án/thư viện khác
1. **Chuyển sang Monorepo Workspaces + Build từng package:**
   - Tách `src/libs/<domain>` thành `packages/<domain>` (hoặc giữ `src/libs/*` nhưng cấu hình workspace + `tsup`/`vite` build ra ESM + `.d.ts`).
   - Định nghĩa `package.json` riêng cho từng thư viện (`@lib/core`, `@lib/math`, ...) với `peerDependencies` là `react` (`>=18`), `remotion` (`^4.0.0`) và `katex` (chỉ ở `@lib/core`).
   - Đổi toàn bộ `import ... from '../core'` thành `import ... from '@lib/core'`.
2. **Bổ sung `VideoThemeProvider` & `useVideoTheme()` trong `@lib/core`:**
   - Cung cấp preset `DARK_THEME` và `LIGHT_THEME`, cho phép ứng dụng đích bọc `<VideoThemeProvider theme={customTheme}>` ở root.
   - Thay thế các mã màu hardcode trong `DataTable`, `CodeWindow`, `CodeAnnotation`, `StepBadge`, `BohrAtom` bằng token từ `useVideoTheme()`.

### Mức ưu tiên P1 — Mở rộng khả năng nhúng vào Web App ngoài Remotion
3. **Tạo lớp trừu tượng Timeline (`useSafeFrame` / `StaticFrameProvider`) trong `@lib/core`:**
   - Hỗ trợ chế độ render **không cần Remotion context** (mặc định trả về frame cuối hoặc prop `staticProgress = 1`, `fps = 30`), giúp các thư viện như `@lib/charts`, `@lib/chemistry`, `@lib/code`, `@lib/math` có thể render như React UI component thông thường trong Next.js/Vite/MDX mà không bắt buộc bọc `<Player>`.
4. **Tách CSS side-effect của KaTeX:**
   - Di chuyển `import 'katex/dist/katex.min.css'` khỏi `Latex.tsx` sang entry stylesheet riêng (`@lib/core/katex.css` hoặc hướng dẫn app đích import một lần ở root) để thân thiện với SSR và library bundler.

### Mức ưu tiên P2 — Hoàn thiện API & Kiểm thử tích hợp
5. **Mở rộng điểm tùy biến (Extension Points):**
   - Thêm prop `tokenizeLine?: (line: string) => CodeToken[]` cho `CodeReveal`, `LineHighlighter`, `CodeDiff`.
   - Thêm tùy chọn `rawLatex?: boolean` cho `MoleculeAtom` trong `MoleculeDiagram` để hỗ trợ nhóm phân tử có chỉ số (`CH_3`, `NH_4^+`).
   - Thêm `maxWidth: '100%', height: 'auto'` và prop `legendPlacement?: 'right' | 'bottom'` cho `PieDonutChart`.
6. **Thiết lập Contract Tests tự động:**
   - Dùng Vitest kiểm tra: (a) không có cross-import giữa các thư viện domain, (b) tính deterministic (render 2 lần cùng `frame` cho output DOM/SVG giống hệt nhau), và (c) render không lỗi ở frame `0`, giữa animation và frame cuối.
