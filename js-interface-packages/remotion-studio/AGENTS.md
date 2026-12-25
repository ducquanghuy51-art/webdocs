# AGENTS.md — Quy tắc phát triển Thư viện Component Remotion & Web App Showcase

Tài liệu này quy định các nguyên tắc bắt buộc khi xây dựng, mở rộng và bảo trì hệ thống thư viện component Remotion và ứng dụng web trình diễn (Showcase App) trong repository này.

> [!IMPORTANT]
> **Tuân thủ Kế hoạch Tái cấu trúc (`docs/plans/`):** Mọi công việc phát triển, tổ chức lại component, phân nhóm Showcase và nâng cấp thư viện **BẮT BUỘC phải tuân thủ** định hướng và lộ trình từng bước trong [docs/plans/remotion-components-rebuild-plan.md](docs/plans/remotion-components-rebuild-plan.md):
> - Giữ lại `Core Primitives` (`@lib/core`) và `General Presentation` (`@lib/general`).
> - Tổ chức lại `Math & Coordinate` (`@lib/math`) thành **nhóm tương thích `fastgeo`** và **nhóm chưa phân loại (phát triển sau)**.
> - Giữ nguyên tạm thời `Physics Simulation`, `Chemistry`, `Charts & Tables`, `Code Walkthrough` để chỉnh sửa sau.

---

## 1. Tổ chức thư mục bắt buộc

- **Mã nguồn các thư viện để trong một thư mục riêng**: `src/lib/` (chuẩn hóa 6 ngăn: `core`, `layouts`, `primitives`, `domains`, `compute`, `video` + `src/lib/index.ts`).
- **Mỗi thư viện nằm trong một thư mục con riêng biệt** kèm file `index.ts` export public API.
- **Mọi ví dụ hoàn chỉnh (bài thuyết trình, video mẫu, composition minh họa — bao gồm cả `DefiniteIntegral` ban đầu) bắt buộc đặt trong thư mục `examples/` ở gốc** kèm `examples/index.ts` export công khai:

```text
remotion-studio/
├── docs/                    # Tài liệu thiết kế & hướng dẫn nội bộ (gồm docs/design/)
├── scripts/                 # build-libs.mjs
├── examples/                # Ví dụ hoàn chỉnh, phân nhóm theo gói tương thích trong Showcase
├── tests/                   # Toàn bộ unit/contract tests tập trung
└── src/
    ├── lib/                 # 6 ngăn thư viện chuẩn hóa của Remotion Studio
    │   ├── index.ts         # Public API barrel (VideoCore, VideoLayouts, VideoPrimitives, VideoDomains, VideoCompute, Video)
    │   ├── core/            # @lib/core — runtime, timeline, stage, surfaces, typography, motion, effects
    │   ├── layouts/         # @lib/general — TitleCard, SplitFrame, CalloutBox, LowerThird...
    │   ├── primitives/      # Re-export các primitive dựng cảnh chung (typography, motion, surfaces, effects)
    │   ├── domains/         # domainVisuals.tsx + math/, physics/, chemistry/, charts/, code/ (@lib/*)
    │   ├── compute/         # jsCompute.tsx — bridge kết nối js-compute-packages
    │   └── video/           # Ngăn đặc thù Video (stage/, navigation/, compiler/, themes/ 4 theme, templates/ 26 Video*Scene)
    ├── app/
    │   └── showcase/        # Dữ liệu demo, ví dụ cách dùng & UI phụ trợ cho Web App
    ├── App.tsx              # Web App Showcase hiển thị các thư viện, component, ví dụ và cách sử dụng
    ├── Root.tsx             # Remotion Root đăng ký các Composition từ examples/
    └── index.ts             # Remotion entry point (registerRoot)
```

### Quy tắc phụ thuộc giữa các thư viện
- Các thư viện chuyên biệt (`general`, `math`, `physics`, `chemistry`, `charts`, `code`, ...) **chỉ được import từ `@lib/core`** (qua workspace package / alias `@lib/*`, kèm `package.json` riêng trong mỗi `src/libs/<library>/`).
- **Tuyệt đối không import chéo** giữa các thư viện domain (ví dụ `physics` không import từ `math`). Nếu có logic toán/SVG dùng chung, đưa xuống `src/libs/core/geometry.ts`.
- **Các ví dụ trong `src/examples/`** chỉ được lắp ghép từ các thư viện nội bộ (`@lib/core`, `@lib/general`, `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`) và `remotion`, không phụ thuộc thư viện UI/đồ họa bên ngoài.

---

## 2. Quy tắc Web App Showcase & Cập nhật liên tục

Web App (`src/App.tsx` + `src/showcase/`) là giao diện chính để **trình diễn trực quan từng component và từng ví dụ hoàn chỉnh (`src/examples/`) bằng `@remotion/player` kèm hướng dẫn cách sử dụng**.

### Quy tắc điều hướng Sidebar (UX)
- **Thanh trái (sidebar) cuộn độc lập**: Trên màn hình desktop, sidebar có chiều cao cố định theo viewport (`h-screen sticky top-0`) và vùng danh sách có thể cuộn mượt (`overflow-y-auto`) độc lập với khung preview bên phải.
- **Mặc định các mục của sidebar trái & chế độ Danh sách (`ShowcaseListView`) đóng**: Khi khởi tạo giao diện Showcase hoặc chuyển sang chế độ **Danh sách (`Danh sách`)**, tất cả các nhóm lớn và nhóm phân loại theo chức năng – đối tượng **bắt buộc ở trạng thái đóng mặc định** (`false`, `aria-expanded={false}`) để tiết kiệm không gian và giữ danh sách điều hướng gọn nhẹ; chỉ mở khi người dùng nhấn chọn nhóm (hoặc khi có tìm kiếm).
- **Tách mục lớn thành các mục con theo chức năng, nhiệm vụ**: Mỗi mục lớn (thư viện hoặc nhóm `Examples`) có nút đóng/mở riêng kèm `aria-expanded`, đồng thời **bắt buộc phân tách bên trong thành các mục con theo chức năng, nhiệm vụ chuyên môn** (cũng có thể đóng/mở độc lập hoặc gom nhóm rõ ràng; ví dụ `core` tách thành *Runtime, Theme & Điều khiển Timeline*, *Sân khấu, Safe-Zone & Vật liệu Kính*, *Văn bản Khoa học, Chữ Động & Số liệu*, *Chuyển động Bộc lộ & Nhấn tại chỗ*, *Điều phối Chuỗi, Morph & Vector SVG*, *Điều hướng Chú ý & Chú thích*, *Camera Không gian 2.5D & Thời gian*, *Phông nền Sinh động & Khí quyển Khung*; `math` tách thành *Giải tích & Hàm số*, *Hình học 2D*, *Không gian Oxyz & 3D*, *Đại số, Tổ hợp & Bảng xét dấu*, tương tự với `physics`, `chemistry`, `charts`, `code` và `examples`).

### Quy tắc thư mục `examples` & Cập nhật liên tục (Continuous Update Rule)
- **Mọi ví dụ nằm ở thư mục `src/examples/`**: Bất kỳ video mẫu hoặc bài thuyết trình hoàn chỉnh nào (kể cả `DefiniteIntegral` ban đầu) đều được tính là ví dụ và phải đặt trong `src/examples/`.
- **Example luôn được cập nhật và hiển thị ở Web App ứng dụng**: Ngay sau khi thêm mới hoặc chỉnh sửa bất kỳ component trong `src/libs/*` hay ví dụ trong `src/examples/*`, **BẮT BUỘC phải cập nhật đồng bộ Web App trước khi kết thúc tác vụ**:

- **Phân loại ví dụ theo gói tương thích**: Mỗi ví dụ dùng một hoặc nhiều gói `*-ver-2` phải được đưa vào nhóm Showcase tương ứng với đúng tập gói được import. Ví dụ dùng nhiều gói thuộc nhóm tổ hợp chính xác đó; ví dụ không dùng gói tính toán tương thích thuộc nhóm `Chưa phân loại`.
- **Quy tắc tên tệp ví dụ**: Tên file trong `src/examples/` phải theo mẫu `<GóiTươngThích>_<STT hai chữ số>_<NộiDung>_<HàmNổiBật>.tsx`. Với nhiều gói, ghi đủ tên gói theo thứ tự cố định `FastCalc_FastGeo_FastGraph_FastStats`; chỉ ghi những gói thực sự dùng. `STT` tăng riêng trong từng nhóm tương thích. Với ví dụ chưa phân loại, dùng tiền tố `Unclassified`. Phần cuối là hàm tiêu biểu nhất của gói tương thích; nếu chưa phân loại thì ghi component/hàm nổi bật nhất trong ví dụ.
- Tên component export và composition ID có thể giữ nguyên khi đổi tên tệp; phải cập nhật barrel `src/examples/index.ts`, `src/Root.tsx` nếu import trực tiếp, `src/showcase/registry.tsx` (`filePath`) và mọi tham chiếu tệp khác.

1. **Đăng ký vào Showcase**: Thêm/cập nhật component vào đúng nhóm thư viện (`core`, `math`, `physics`, ...) hoặc thêm/cập nhật ví dụ vào nhóm `Examples` (`libraryId: 'examples'`, `packageName: 'src/examples'`), đồng thời đăng ký `<Composition>` tương ứng trong `src/Root.tsx`.
   - Phân ví dụ theo đúng gói `*-ver-2` mà source import: ví dụ FastCalc, FastGeo, hoặc tổ hợp các gói; ví dụ không tương thích với các gói này vào `Chưa phân loại`.
2. **Demo chạy trực tiếp**: Tạo scene minh họa cho component hoặc gắn trực tiếp composition ví dụ chạy trong `@remotion/player` (đúng `durationInFrames`, `fps`, `compositionWidth`, `compositionHeight`).
3. **Hướng dẫn cách sử dụng**: Hiển thị rõ:
   - Tên component / ví dụ, mô tả ngắn gọn và đường dẫn tệp chứa nó (`src/libs/...` hoặc `src/examples/...`).
   - Bảng/danh sách props chính (hoặc cấu trúc cảnh / thông số composition đối với ví dụ).
   - Đoạn code mẫu (usage snippet) có thể copy và chạy trực tiếp.
4. **Cú pháp và đầu vào phải minh bạch**:
   - Mỗi component trong Showcase phải có ví dụ cú pháp JSX cụ thể, thể hiện rõ tên component và cách truyền đầu vào, ví dụ `<AnimatedCurve fn={f} fromX={0} toX={2} />`.
   - Liệt kê các prop/đầu vào component nhận, gồm tên, kiểu dữ liệu, bắt buộc hay tùy chọn, giá trị mặc định và ý nghĩa. Không chỉ mô tả bằng lời chung chung.
   - Với ví dụ hoàn chỉnh, phải liệt kê các component thực sự được dùng trong mã nguồn và những prop được truyền cho từng component; nội dung này phải khớp source đang chạy trong preview.
   - **Liệt kê hàm backend tự đặt ngoài thư viện `fast*`:** Trong các ví dụ hoàn chỉnh (`src/examples/`), nếu bắt buộc phải tự viết thêm hàm tính toán/backend phụ trợ do chưa có sẵn hàm tương ứng trong các thư viện `fastcalc`, `fastgeo`, `fastgraph`, `faststats`, **bắt buộc phải có phần liệt kê rõ ràng** các hàm backend tự đặt thêm đó (tên hàm, mục đích, lý do chưa có ở `fast*`) để theo dõi và bổ sung về sau.
5. **Nút xem code thực tế**:
   - Showcase phải có nút `Code & Props` đặt cạnh nhóm lựa chọn giao diện (`Dark`, `Light`, `Paper`, `Contrast`, ...).
   - Nút mở phần xem mã nguồn thực tế của mục đang chọn, danh sách component được dùng và các prop đã truyền; với trang component riêng, hiển thị cú pháp sử dụng và danh sách đầu vào component hỗ trợ.
   - Mã nguồn hiển thị phải được tải theo `filePath` của mục hiện tại, tránh sao chép một snippet giả làm source chính thức.

---

## 3. Quy chuẩn kỹ thuật cho Component trong `src/libs/*`

Mọi component nằm trong `src/libs/*` phải tuân thủ đầy đủ thiết kế trong `docs/design/components/`:

- **Inline style & Inline SVG thuần**: Sử dụng `React.CSSProperties` tĩnh và inline `<svg>`. Không tự viết file `.css` ngoài hay class Tailwind bên trong `src/libs/*` (stylesheet KaTeX được tách riêng tại `@lib/core/katex.css` để ứng dụng tiêu thụ chủ động import một lần ở entry root thay vì side-effect trong `Latex.tsx`; Tailwind chỉ dùng cho vỏ UI của Web App Showcase ở `src/App.tsx` và `src/showcase/*`).
- **Theming động qua `useVideoTheme()`**: Mọi màu sắc, surface, border và font chữ mặc định phải đọc từ `useVideoTheme()` (cung cấp bởi `<VideoThemeProvider theme="editorial | modern | blueprint | chalkboard">`, giá trị lấy từ `@webdocs/scene-renderer/theme`), không hardcode màu tĩnh bên trong component.
- **Chuẩn hiển thị ký hiệu Toán/Lý/Hóa bằng LaTeX**: Mọi biểu thức, ký hiệu, công thức, biến số, chỉ số trên/dưới, phân số, tích phân, vector hay đơn vị khoa học **bắt buộc viết dưới dạng chuỗi LaTeX chuẩn** (ví dụ `\int_0^2 x^2 \, dx = \frac{8}{3}`, `f(x) = x^2`, `\vec{u} = (3, 1)`) và render qua component `<Latex />` của `src/libs/core/` (dùng `katex` với `trust: false`). Tuyệt đối không dùng ký tự Unicode chắp vá như `∫₀²`, `x²`, `8/3` để thay thế công thức toán học. Với nhãn nằm trong `<svg>`, bọc `<Latex />` trong `<foreignObject>` để đồng bộ font LaTeX.
- **Frame tương đối (`0`-based) & Tương thích Web tĩnh**: Mọi component trong `src/libs/*` bắt buộc dùng `useSafeFrame()` và `useSafeVideoConfig()` từ `@lib/core` thay vì gọi trực tiếp `useCurrentFrame()` / `useVideoConfig()` của `remotion`. Khi chạy trong `<Composition>`/`<Player>`, hook theo dõi timeline Remotion chuẩn; khi nhúng vào ứng dụng React thông thường (Next.js/Vite/MDX) ngoài Remotion, hook tự fallback an toàn sang `<StaticFrameProvider>` hoặc trạng thái tĩnh mặc định (`frame = 120`, `1920×1080`, `30fps`).
- **Deterministic tuyệt đối**: Cấm `Math.random()`, `Date.now()`, CSS animation/transition. Nếu cần ngẫu nhiên, dùng `random(seed)` của Remotion.
- **Tách riêng mỗi file**: Mỗi component là một file `.tsx` riêng với interface props được export rõ ràng.

---

## 4. Nguyên lý, Quy tắc Cú pháp & Chuẩn Code Thống nhất cho Component

Mọi component mới và mọi đợt chuẩn hóa component hiện có trong `src/libs/*` phải tuân thủ đồng bộ các nguyên lý và quy ước cú pháp dưới đây:

### 4.1. Nguyên lý Kiến trúc Cốt lõi
1. **Pure Function of Frame (`f(frame, props)`) — Seek-Safe tuyệt đối:** Mọi trạng thái chuyển động hoặc vật lý phải tính bằng công thức đóng từ `frame` hiện tại (tương đối `0`-based). Cấm tích lũy state qua `useRef`/`useState` theo từng frame; cấm `Math.random()`, `Date.now()`, `requestAnimationFrame`, CSS `@keyframes` và CSS `transition`.
2. **Tương thích kép Remotion & Static React:** Luôn dùng `useSafeFrame()`, `useSafeVideoConfig()` hoặc `useMotionProgress()` từ `@lib/core`. Mọi animation phải xử lý an toàn chế độ nhúng tĩnh ngoài Remotion (`isStatic && !hasExplicitFrame` thông qua `staticBehavior`: `'final' | 'rest' | 'disabled'`).
3. **Theme-First (Không hardcode màu UI):** Màu nền, chữ, viền, lưới, trục, bóng kính và bảng màu series mặc định phải đọc từ `useVideoTheme()` (kể cả `theme.effects` cho hiệu ứng). Chỉ cho phép mã màu cố định khi biểu diễn đại lượng khoa học chuẩn (quang phổ bước sóng, vạch phát xạ nguyên tử, chất chỉ thị pH) và vẫn phải cho phép override qua props.
4. **Tính mở rộng & Kết hợp (Composable & Overridable):** Component cấp container/SVG gốc luôn cho phép người dùng ghi đè `style?: React.CSSProperties` (merge sau cùng `...style`) và nhãn trợ năng (`ariaLabel?: string` cho SVG thông tin, `aria-hidden="true"` cho SVG trang trí).

### 4.2. Quy tắc Cú pháp TypeScript & Export
1. **Tên file & Định nghĩa Component:**
   - Tên file `.tsx` trùng khớp chính xác với tên component export chính (`<ComponentName>.tsx`).
   - Khai báo chuẩn: `export const <ComponentName>: React.FC<<ComponentName>Props> = ({ ... }) => { ... };`.
2. **Định nghĩa & Kế thừa Props Interface:**
   - Bắt buộc export `export interface <ComponentName>Props`.
   - Component chuyển động/hiệu ứng nên kế thừa `MotionTimingProps` hoặc `BaseEffectProps` từ `@lib/core` thay vì khai báo lặp rời rạc.
   - Bổ sung JSDoc ngắn (`/** ... */`) cho các prop chính hoặc prop có đơn vị đặc thù.
3. **Barrel Export (`index.ts`) tường minh:**
   - Mọi thư viện `src/libs/<lib>/index.ts` bắt buộc dùng **named exports tường minh** cho cả runtime symbol và TypeScript types (`export {Foo} from './Foo'; export type {FooProps, ...} from './Foo';`). Tuyệt đối tránh `export * from ...` để bảo toàn tree-shaking và kiểm soát public API.

### 4.3. Quy ước Đặt tên Props Thống nhất (Canonical Naming)
- **Thời gian theo khung hình (luôn kèm hậu tố `Frames`):** `delayFrames`, `durationFrames`, `staggerFrames`, `inFrames`, `outFrames`, `totalFrames`, `stepFrames`, `transitionFrames`, `periodFrames`, `holdFrames`. Tránh đặt tên thiếu đơn vị như `drawDuration`, `overlayDuration`, `regressionDuration`. Khi đổi tên một thuộc tính, sửa hết nơi dùng trong cùng lần đổi; không giữ tên cũ.
- **Thời gian vật lý thực (luôn kèm hậu tố `Sec`):** dùng thống nhất `...Sec` (ví dụ `periodSec`, `maxTimeSec`), tránh trộn lẫn `...Seconds` / không hậu tố.
- **Mốc kích hoạt (Keyframe / Timeline Step):** dùng `startFrame` cho mảng bước tuần tự (`walkthroughSteps`, `terminalLines`, `activeSteps`), `atFrame` cho điểm keyframe hiệu ứng (`SpotlightTarget`), `delayFrames` cho độ trễ cấp component.
- **Màu sắc & Nét vẽ:** màu lấy từ theme. Component chọn màu theo ý nghĩa bằng `tone` (`neutral`, `info`, `success`, `warning`, `danger`) hoặc theo thứ tự chuỗi dữ liệu bằng `seriesIndex`; không nhận mã màu qua props. `stroke`, `fill`, `strokeWidth` chỉ dùng ở primitive hình học SVG.
- **Biểu thức Toán/Lý/Hóa:** dùng `latex` cho prop chính và hậu tố `...Latex` cho nhãn phụ (`labelLatex`, `outputLatex`, `nameLatex`).
- **Tài nguyên SVG & Responsive:**
  - Mọi SVG `<mask>`, `<clipPath>`, `<filter>`, `<pattern>`, `<linearGradient>`, `<marker>` bắt buộc tạo ID bằng `useId().replace(/:/g, '')` (hoặc helper chuẩn hóa ID của `@lib/core`), tuyệt đối không dùng ID tĩnh hay ID thô chứa dấu `:`.
  - Mọi `<svg>` độc lập (không phải lớp overlay `inset: 0`) cần khai báo `viewBox` chuẩn và `style={{display: 'block', maxWidth: '100%', height: 'auto', ...style}}`.
  - Mọi phép gọi `interpolate(localFrame, [0, duration], ...)` phải bảo vệ `duration > 0` (hoặc dùng `useMotionProgress()`), và ẩn nét SVG khi `progress <= 0.002` để tránh đọng chấm `strokeLinecap="round"` tại frame 0.

### 4.4. Nguyên lý Thiết kế Đa Khung Hình & Bố cục Tự do (Multi-Frame & Custom Layout)
Chi tiết thảo luận và quy trình 4 bước xem tại [docs/design/frame-adaptation-and-layout-discussion.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/design/frame-adaptation-and-layout-discussion.md). Mọi component và example đa nền tảng phải tuân thủ 5 nguyên lý sau:
1. **Tách biệt Lõi nội dung & Vỏ bố cục (*Content Core vs. Frame Shell*):** Component nội dung (hình học, đồ thị, bảng biến thiên, code, công thức) phải đóng gói độc lập để vẽ sắc nét vừa khít ô được giao, không hardcode tọa độ hay kích thước pixel cố định theo màn `16:9`.
2. **Tự động là mặc định, Tùy chỉnh theo từng khung là ưu tiên (*Auto-Default, Override-First*):** Khung bố cục (`SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `layoutMath`) cung cấp gợi ý mặc định theo kích thước sân khấu, nhưng không ép cứng; example/composition có toàn quyền ghi đè cấu trúc, đảo thứ tự, ẩn/hiện khối hoặc tự sắp xếp layout riêng cho từng tỷ lệ (`16:9`, `9:16`, `4:5`, `1:1`) trên cùng một lõi nội dung.
3. **Phân biệt 3 dáng hình học thay vì chỉ "ngang / dọc":**
   - **Rộng (`16:9`):** Ưu tiên bố cục 2 cột song song (hình + giải thích đối chiếu).
   - **Vuông / Hơi cao (`1:1`, `4:5`):** Ưu tiên 1 khối trung tâm lớn + 1 dải tiêu đề/kết luận gọn; tránh gộp `4:5` vào kiểu xếp tầng dài của `9:16`.
   - **Dọc cao (`9:16`):** Bố cục 3 tầng gọn trong vùng an toàn `social-vertical` (Hook trên $\rightarrow$ Visual giữa $\rightarrow$ Kết luận dưới).
4. **Điều tiết mật độ thông tin theo khung (*Content Density & Pacing*):** Không nhồi toàn bộ lượng chữ của `16:9` vào `9:16` hoặc `4:5`; ưu tiên tách các bước giải/chứng minh thành từng nhịp nối tiếp nhau trên khung hẹp.
5. **Đồng bộ tỷ lệ từ khung cha & Kiểm chứng bằng HUD:** Cỡ chữ, khoảng đệm và độ dày nét vẽ phải tỷ lệ theo sân khấu hiện tại (`useStageContext()`); mọi bố cục `9:16` phải kiểm tra chéo với `HUD Overlay` trên Showcase trước khi hoàn tất.

---

## 5. Quy trình chuẩn khi thêm hoặc sửa Component / Example (Checklist)

1. Đọc spec tương ứng trong `docs/design/components/` (cập nhật file `.md` trước nếu bổ sung component hoặc thư viện mới).
2. Viết component tại `src/libs/<library>/<ComponentName>.tsx` tuân thủ Mục 3 & Mục 4 và export tường minh qua `src/libs/<library>/index.ts`; hoặc viết ví dụ hoàn chỉnh tại `src/examples/<ExampleName>.tsx`, export qua `src/examples/index.ts` và đăng ký trong `src/Root.tsx`.
3. Cập nhật ngay Web App Showcase (`src/showcase/registry.tsx` và `src/App.tsx`) với preview `@remotion/player`, mô tả thông số/props và code mẫu sử dụng.
   - Đặt nút `Code & Props` cạnh các nút giao diện xem trước; nút phải mở mã nguồn thực tế cùng danh sách component và các đầu vào tương ứng.
   - Mỗi component cần có cú pháp JSX minh họa và tài liệu đầu vào rõ ràng (tên, kiểu, bắt buộc/tùy chọn, mặc định, mô tả).
4. Chạy kiểm tra contract (`npm test`), biên dịch thư viện (`npm run build:libs`), TypeScript (`npm run lint`) và build (`npm run build`) thành công trước khi hoàn tất.

---

## 6. Quy ước Phân tầng Đối tượng, Đặt tên & Phân lớp Thư mục (Theo `guide-007`, `plan-039` & `guide-004`)

> Tham chiếu chuẩn mực đầy đủ tại [guide-007](../../docs/guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md).

1. **Phân tách 3 tầng đối tượng (`audience`):**
   - `dev-backend`: Context/Provider (`*Context`, `*Provider`, đặt trong `core/runtime/` hoặc `domains/*/contexts/`), Compute Engine adapters/builders (`compute/engines/<subject>/<fastpkg>.ts` + facade `engines/<subject>.ts`), Compiler (`video/compiler/`). Các mục này ẩn mặc định trong chế độ **Người dùng cuối** trên Showcase.
   - `author-advanced`: Canvas/Stage mẹ (`*Canvas`, `*Plane`, `*Stage`), Layer SVG con (đặt trong `layers/` kèm JSDoc `@requires <ParentCanvas>`), hiệu ứng `core/motion/*` và `primitives/effects/*`.
   - `end-user`: 26 `Video*Scene` templates, 26 `Video*` domain widgets chuẩn đa studio, `FastSceneView`, `FastTableView`, 5 Layouts (`*Frame`), Overlays và 3 Stage nền tảng.
2. **Phân biệt `Canonical · Đa Studio` vs `Native · Remotion`:**
   - Bộ `Video*` trong `domains/<subject>/Video*.tsx` là chuẩn dùng chung đa studio (`@webdocs/domain-visuals`).
   - Các component gốc không tiền tố `Video*` trong `domains/<subject>/<fastpkg>/` là bản `Native Remotion` (dùng khi cần kiểm soát animation từng frame chi tiết). Không tạo trùng lặp mới nếu bản `Video*` đã đáp ứng đủ.
3. **Quy tắc đặt tên Adapter trong `compute/engines/`:**
   - `from<FastPkg>*`: Data Adapter thuần chuyển output của gói `fast*` sang props component Remotion.
   - `from<FastPkg>*ToDomain`: Domain Visual Adapter chuyển sang payload `@webdocs/domain-visuals`.
   - `build<FastPkg>*Scene`: SceneIR Builder trả về `SceneIR` cho `<FastSceneView />`.
4. **Quy tắc đặt tên nhóm, phân tách `charts/` & khai báo `compatibleCommands` (theo `plan-041`):**
   - Nhãn nhóm trên Showcase dùng chuẩn `<Chủ đề> (<FastPackage>)` (ví dụ `(FastCalc)`, `(FastGeo)`, `(FastGraph)`, `(FastStats)`), **không** dùng cụm từ `"Tương thích"`.
   - Ngăn `domains/charts/` tách rạch ròi `general/` (Remotion UI tổng quát: `*Chart`, `*Table`, `*Card`, `*Matrix`) với `faststats/` (Thống kê – Xác suất `FastStats`), giữ 5 `Video*.tsx` ở gốc `domains/charts/`.
   - Mọi component gắn gói `Fast*` bắt buộc khai báo `compatibleCommands` trong `classification.ts` (tên hàm thực sự tồn tại trong `js-compute-packages`).
5. **Quy tắc Rà soát Toàn bộ Thư viện trước khi Đề xuất Component mới:**
   - Trước khi đề xuất hoặc tạo bất kỳ component mới nào, **bắt buộc rà soát toàn bộ các ngăn trong `src/lib/`** (`core/`, `layouts/`, `primitives/`, `domains/`, `video/navigation/`, `video/templates/`, `compute/`) và danh sách Showcase hiện có — **không chỉ kiểm tra cục bộ trong một nhóm đang khảo sát**.
   - Nếu chức năng đã có ở `domains/` (ví dụ `ChemReactionEquation`, `AlgStepDerivation`, `KpiStatCard`), `layouts/` (`ComparisonFrame`), `video/navigation/` (`VideoStepBadge`, `VideoLowerThird`) hoặc `video/templates/` (`VideoKeyTakeawayQuoteScene`, `VideoConceptDefinitionScene`, `VideoSplitComparisonScene`, `VideoSummaryChecklistScene`, `VideoClosingQaScene`), phải tái sử dụng/mở rộng ở đúng ngăn đó; **tuyệt đối không tạo component trùng lặp hoặc sai tầng** tại `primitives/`.
