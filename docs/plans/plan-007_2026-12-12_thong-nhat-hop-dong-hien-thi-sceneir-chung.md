# Kế hoạch 1 (`plan-007`): Thống nhất Hợp đồng Hiển thị `SceneIR` Chung cho `js-interface-packages`

**Trạng thái:** ✅ Hoàn thành toàn bộ (Giai đoạn 1–5 — Đã mở khóa `plan-008`)  
**Ngày lập:** 2026-12-12  
**Tiền nhiệm (Trước đó):** [guide-002_2026-12-12_he-thong-git-va-dong-bo-webdocs.md](../guide/guide-002_2026-12-12_he-thong-git-va-dong-bo-webdocs.md) · [js-compute guide-002](../../js-compute-packages/docs/guide/guide-002_2026-12-10_kieu-du-lieu-dau-ra-fast-packages.md)  
**Kế nhiệm (Tiếp theo):** [plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md](plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md)  
**Phạm vi:** `js-interface-packages/slidekit-studio`, `js-interface-packages/remotion-studio`, `js-interface-packages/mdx-book-studio`

---

## 1. Bối cảnh & Vấn đề Cần Giải quyết

Hiện tại 4 gói `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) đều đã chuẩn hóa đầu ra đồ họa trung gian **`SceneIR`** (`./ir`, `./themes`, `./svg`, `./canvas`). Tuy nhiên, ở tầng giao diện (`js-interface-packages`):
1. **`slidekit-studio`** tự viết `FastSceneInteractive`, `FastSceneSvg`, `theme-mapper.ts`, `scene-helpers.ts` trong `src/slide-kit/compute/`.
2. **`remotion-studio`** tự viết `SceneIRCanvas` và adapter trong `src/adapters/jsCompute.tsx`.
3. **`mdx-book-studio`** chưa có bộ render `SceneIR` chuẩn.

Việc tách rời này gây trùng lặp logic chiếu tọa độ, lệch bảng màu giữa các app, thiếu chuẩn điều khiển thống nhất theo bước (`step`) và tiến trình (`progress 0..1`), đồng thời xử lý KaTeX trên hình vẽ chưa đồng nhất.

---

## 2. Thiết kế Hợp đồng Hiển thị `SceneIR` Chung (`UnifiedSceneContract`)

Hợp đồng chung đặt tại một module/gói thuần React + TypeScript dùng chung (đề xuất `js-interface-packages/scene-renderer/` hoặc xuất chuẩn độc lập, **không** phụ thuộc `remotion`, `tailwindcss`, hay API Node.js để nhúng được vào cả Vite, Next.js App Router, và trình đọc sách).

### 2.1. Hợp đồng Đầu vào (`UnifiedSceneRendererProps`)

```ts
export interface SceneViewportConfig {
  width?: number;                 // mặc định theo scene.viewport.width
  height?: number;                // mặc định theo scene.viewport.height
  padding?: number;               // lề an toàn tránh cắt nhãn biên (px)
  responsive?: boolean;           // co giãn giữ đúng tỷ lệ aspectRatio
  maxWidth?: number | string;
}

export type InterfaceThemeName =
  | 'slidekit-editorial' | 'slidekit-kinetic' | 'slidekit-blueprint'
  | 'remotion-dark' | 'remotion-light'
  | 'book-classic' | 'book-modern' | 'book-notebook';

export interface ScenePlaybackState {
  /** Điều khiển hiển thị tích lũy theo lớp (0..layers.length), dùng cho Slide / Sách */
  stepIndex?: number;
  /** Tiến trình diễn hoạt chuẩn hóa 0..1, dùng cho Video Remotion hoặc motion */
  progress?: number;
  /** Chế độ vẽ nét tuần tự cho line/polyline/circle */
  animatePaths?: boolean;
}

export interface UnifiedSceneRendererProps {
  scene: SceneIR;
  /** Render fallback SVG tĩnh (khi in ấn, SSR, hoặc chưa hydrate) */
  fallbackSvg?: string;
  theme?: InterfaceThemeName | ThemeId;
  viewport?: SceneViewportConfig;
  playback?: ScenePlaybackState;
  /** Cấu hình lớp phủ công thức KaTeX cho các primitive có trường `latex` */
  latexOverlay?: {
    enabled?: boolean;
    mode?: 'dom-overlay' | 'svg-foreign-object';
    scale?: number;
  };
  /** Bật inspect tọa độ/nhãn khi hover (dùng hitTestScene) */
  interactive?: boolean;
  ariaLabel?: string;
  className?: string;
}
```

### 2.2. Bốn Trụ cột Chuẩn hóa Bắt buộc

| Trụ cột | Cơ chế chuẩn hóa | Yêu cầu kỹ thuật |
| :--- | :--- | :--- |
| **1. Viewport** | Chuẩn hóa khung `scene.viewport` & `toViewportPoint` | Giữ đúng `preserveAspectRatio="xMidYMid meet"`; tự tính `padding` an toàn để nhãn ở biên không bị cắt ở khung `1280×720` (`slidekit`), `1920×1080` (`remotion`), và cột đọc sách (`mdx-book`). |
| **2. Theme Mapping** | `resolveUnifiedTheme(theme)` ánh xạ về 12 `ThemeId` của `fast*` | Ánh xạ 1-1: `slidekit-editorial`/`book-classic` → `sgk-vietnam`/`ams-classic`; `slidekit-kinetic`/`remotion-dark` → `cinema-dark`; `slidekit-blueprint` → `blueprint-cad`; `book-notebook` → `manuscript-parchment`. Kiểm chứng tương phản WCAG AA (`>= 4.5`) tự động bằng unit test. |
| **3. KaTeX Overlay** | Đọc `getSceneLatexLabels(scopedScene)` + `toViewportPoint` | Hỗ trợ 2 mode: `dom-overlay` (lớp HTML định vị tuyệt đối khớp SVG, tối ưu cho web/slide/sách) và `svg-foreign-object` (tối ưu khi export video Remotion hoặc PDF phẳng). Tuyệt đối không dùng ký tự Unicode chắp vá. |
| **4. Điều khiển `step` / `progress 0..1`** | `sliceSceneByPlayback(scene, playback)` | - `stepIndex`: cắt `scene.layers.slice(0, stepIndex + 1)` để dựng hình từng bước.<br>- `progress (0..1)`: nội suy `stroke-dashoffset` và độ mờ (`opacity`) cho các primitive trong lớp hiện tại; `progress = 1` và không truyền `stepIndex` sẽ hiển thị toàn bộ hình tĩnh hoàn chỉnh. |

---

## 3. Lộ trình Triển khai Chi tiết (5 Giai đoạn)

### ✅ Giai đoạn 1 — Thiết kế Package/Module Chung & Type Contract (Hoàn thành 2026-12-12)
- [x] **Bước 1.1:** Đã tạo thư mục `js-interface-packages/scene-renderer/` (`@webdocs/scene-renderer`) kèm `package.json`, `tsconfig.json`, `.gitignore`, `src/types.ts`, `src/index.ts`.
- [x] **Bước 1.2:** Đã định nghĩa đầy đủ `UnifiedSceneRendererProps`, `SceneViewportConfig`, `InterfaceThemeName`, `ScenePlaybackState`, `SceneLatexOverlayConfig`, `UnifiedThemeResolution`, `SceneViewportMetrics`, `UnifiedLatexOverlayItem`.
- [x] **Bước 1.3:** Đảm bảo không phụ thuộc `remotion`, `tailwindcss` hay API Node (`fs`, `path`); đã cài đặt và kiểm tra `tsc --noEmit` **Pass**.

### ✅ Giai đoạn 2 — Xây dựng Core Logic (Viewport, Theme Mapper, Slicer, KaTeX Overlay) (Hoàn thành 2026-12-12)
- [x] **Bước 2.1 — `viewport.ts`:** Chuẩn hóa tính `viewBox` kèm lề an toàn, `projectScenePoint` và `computeAspectLockedScale` giữ tỷ lệ 1:1.
- [x] **Bước 2.2 — `theme-bridge.ts`:** Cài đặt `INTERFACE_TO_FAST_THEME` ánh xạ đủ 8 theme giao diện ↔ 12 `ThemeId` của `js-compute-packages` kèm `resolveUnifiedTheme()` và `assertThemeWcagAa()`.
- [x] **Bước 2.3 — `playback.ts`:** Cài đặt `sliceSceneByStep(scene, stepIndex)`, `computePrimitiveReveal(index, total, progress)` và `resolveScenePlayback()`.
- [x] **Bước 2.4 — `latex-overlay.ts` & `UnifiedSceneView.tsx`:** Cài đặt `extractLatexOverlays()`, render SVG + lớp phủ KaTeX (`dom-overlay` & `svg-foreign-object`) + `hitTestScene` tooltip + `fallbackSvg`.
- [x] **Bước 2.5:** Viết bộ unit test `src/scene-renderer.test.ts` (`4/4` pass) và `tsc --noEmit` (**Pass**).

### ✅ Giai đoạn 3 — Tích hợp vào `slidekit-studio` (Hoàn thành 2026-12-12)
- [x] **Bước 3.1:** Đã gắn `@webdocs/scene-renderer` vào `slidekit-studio/package.json` và kết nối vào `theme-mapper.ts`, `scene-helpers.ts`, `FastSceneSvg.tsx` (`UnifiedSceneView` khi truyền `scene`) và `FastSceneInteractive.tsx` (`resolveSceneViewportMetrics`, `stepIndex`).
- [x] **Bước 3.2:** Giữ nguyên toàn bộ public API hiện tại của `src/slide-kit/index.ts` và re-export `UnifiedSceneView` cùng helpers tại `src/slide-kit/compute/index.ts`.
- [x] **Bước 3.3:** Chạy lại `35/35` unit tests, `tsc --noEmit` và `vite build` (`6.98s`) của `slidekit-studio`: **Pass**.

### Giai đoạn 4 — Tích hợp vào `remotion-studio` ✅
- [x] **Bước 4.1:** Khai báo chính thức `"fastcalc"`, `"fastgeo"`, `"fastgraph"`, `"faststats"` trong `remotion-studio/package.json` thay cho cấu hình đi vòng.
- [x] **Bước 4.2:** Nâng cấp `SceneIRCanvas` trong `src/adapters/jsCompute.tsx` dùng `UnifiedSceneView`, tự động nối `useSafeFrame()` → `playback.progress` (`0..1`) và `useVideoTheme()` → `theme`.
- [x] **Bước 4.3:** Kiểm tra lại các ví dụ `FastGeo_*`, `FastCalc_*` trên Showcase, chạy `npm run lint`, `npm test`, `npm run build`.

### Giai đoạn 5 — Nghiệm thu Chéo & Bàn giao sang `plan-008` ✅
- [x] **Bước 5.1:** Xác minh cùng một `SceneIR` (từ `fastcalc`, `fastgeo`, `fastgraph`, `faststats`) render nhất quán về màu sắc, tỷ lệ và công thức KaTeX trên cả `slidekit-studio` lẫn `remotion-studio`.
- [x] **Bước 5.2:** Đánh dấu hoàn thành `plan-007`, cập nhật `docs/plans/README.md` và mở khóa triển khai `plan-008` cho `mdx-book-studio`.
