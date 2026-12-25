# Hướng dẫn Xây dựng Ví dụ Live Deck Demo với SlideKit Studio & `js-compute-packages`

Tài liệu này hướng dẫn đầy đủ quy trình tạo một ví dụ **Live Deck Demo** chuẩn mực trong **SlideKit Studio**, kết hợp tính toán khoa học thời gian thực từ **`js-compute-packages`** (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) và hệ thống trình chiếu sân khấu `1280×720` của **`src/slide-kit/`**, tuân thủ quy chuẩn kiến trúc tại [AGENTS.md](../../AGENTS.md).

---

## 1. Kiến trúc 3 Lớp & Nguyên tắc Single Source of Truth

Mọi ví dụ Live Deck Demo trong SlideKit Studio phải tách biệt rõ ràng **3 lớp mã nguồn** (quy định tại `AGENTS.md` Mục 5) để người dùng có thể kiểm chứng trực tiếp trên 4 thẻ của **`LiveDeckCodeInspector`** (`js-compute`, `js-interface`, `Mã MDX`, `Đầu ra Runtime`):

```text
  [1] <deck-id>.compute.ts        (Thuần TypeScript + js-compute-packages)
         │  Trả về số liệu thật, SceneIR, SVG, bảng mẫu...
         ▼
  [2] <deck-id>.interface.tsx     (React Component + SlideKit 1280×720)
         │  Nhận kết quả compute và lắp vào slide component chính thức
         ▼
  [3] <deck-id>.mdx               (Tài liệu MDX trình chiếu chuẩn @mdx-js/mdx)
         │  Biên dịch trực tiếp trong MdxCompilerLab hoặc xuất bản Next.js
         ▼
  [4] live-deck-registry.ts       (Import ?raw từ 3 tệp trên + getRuntimeOutput)
```

### Quy tắc bất biến
- **Không fake số liệu:** Mọi giá trị hiển thị trên slide (tích phân, trung bình, khoảng cách đường đi ngắn nhất, tọa độ hình học, SVG) phải được tính trực tiếp từ `js-compute-packages` lúc runtime.
- **Single Source of Truth (`?raw`):** Mã nguồn hiển thị trong `LiveDeckCodeInspector` được Vite import trực tiếp bằng hậu tố `?raw` từ chính các tệp `.compute.ts`, `.interface.tsx`, `.mdx` đang chạy — không viết trùng lặp dưới dạng chuỗi string thủ công.
- **Tương thích trình duyệt & Next.js App Router:** Không sử dụng API Node.js (`fs`, `path`, `process.cwd`) bên trong `.compute.ts` hoặc `.interface.tsx`.

---

## 2. Cấu trúc Thư mục Chuẩn cho Một Ví dụ Mới

Tạo một thư mục riêng theo `<deck-id>` (`kebab-case`) bên trong `src/catalog/data/examples/`:

```text
src/catalog/data/examples/<deck-id>/
  ├── <deck-id>.compute.ts       # Lớp tính toán thuần túy (js-compute-packages)
  ├── <deck-id>.interface.tsx    # Lớp giao diện SlideKit (React 1280×720)
  └── <deck-id>.mdx              # Tài liệu MDX tương ứng (tùy chọn nhiều slide bằng ---)
```

Ví dụ tham chiếu đã triển khai sẵn trong repo:
- `src/catalog/data/examples/tich-phan-gauss/` (`fastcalc` + `faststats`)
- `src/catalog/data/examples/dijkstra-fastgraph/` (`fastgraph`)

---

## 3. Bước 1 — Viết Lớp Tính toán Thuần túy (`<deck-id>.compute.ts`)

### 3.1. Yêu cầu kỹ thuật
- Chỉ import từ `fastcalc`, `fastgeo`, `fastgraph`, `faststats` hoặc các adapter chính thức tại `../../../../slide-kit/compute/adapters`.
- **Tuyệt đối không** import React, JSX, CSS hay `src/catalog/`.
- Export một hàm chính (ví dụ `compute<Name>DeckData()`) trả về object JSON-serializable (`RuntimeOutput`) để vừa cấp dữ liệu cho `.interface.tsx`, vừa hiển thị ở thẻ **`Đầu ra Runtime`**.

### 3.2. Các API & Lưu ý Thực tế của `js-compute-packages`

#### A. `fastcalc` (Giải tích & Đồ thị hàm số)
```ts
import { computeIntegral, computeValueTable, createFunction } from 'fastcalc';
import { computeFastCalcPlot } from '../../../../slide-kit/compute/adapters';

const fn = createFunction('3.2 * exp(-0.5 * x^2)');
const integralValue = computeIntegral(fn, { range: [-1, 1] }).value;

// Lưu ý: computeValueTable chỉ nhận các khóa: range, steps, xValues, signal
// (không dùng `from`/`to`/`step`).
const table = computeValueTable(fn, { range: [-1, 1], steps: 9 });

// Dựng SVG + SceneIR + tô vùng tích phân theo phong cách SlideKit
const plot = computeFastCalcPlot({
  expression: '3.2 * exp(-0.5 * x^2)',
  bounds: { xMin: -3, xMax: 3, yMin: -0.5, yMax: 3.6 },
  integralRange: [-1, 1],
  style: 'academic-editorial', // 'academic-editorial' | 'obsidian-kinetic' | 'blueprint-studio'
});
```

#### B. `faststats` (Thống kê mô tả & Biểu đồ số liệu)
```ts
import { createRaw, statMean, statMedian, statStdDev } from 'faststats';
import { computeFastStatsSummary } from '../../../../slide-kit/compute/adapters';

// Lưu ý: statMean / statMedian / statStdDev nhận đối tượng `Dataset` từ `createRaw(values)`,
// không truyền mảng `number[]` thô trực tiếp.
const dataset = createRaw([1.94, 2.42, 2.82, 3.10, 3.20]);
const mean = statMean(dataset);
const median = statMedian(dataset);
const stdDev = statStdDev(dataset);

// Hoặc dùng adapter tổng hợp (trả về svg + scene + chỉ số thống kê)
const summary = computeFastStatsSummary({
  values: [10, 20, 30, 40, 50],
  style: 'academic-editorial',
});
```

#### C. `fastgeo` (Hình học phẳng 2D & Chiếu 3D)
```ts
import {
  computeFastGeoFigure,
  computeFastGeo3dCube,
} from '../../../../slide-kit/compute/adapters';

// Hình học phẳng theo preset (ví dụ: 'euler-line')
const figure = computeFastGeoFigure({
  preset: 'euler-line',
  stepIndex: 3,
  style: 'blueprint-studio',
});

// Chiếu phối cảnh khối lập phương 3D -> 2D SVG
const cube = computeFastGeo3dCube({
  yawDeg: 30,
  pitchDeg: 20,
  style: 'obsidian-kinetic',
});
```

#### D. `fastgraph` (Đồ thị & Thuật toán tìm đường)
```ts
import { computeFastGraphTrace } from '../../../../slide-kit/compute/adapters';

const trace = computeFastGraphTrace({
  source: 'A',
  target: 'E',
  style: 'academic-editorial',
});
// trace.distance = 10
// trace.path = ['A', 'C', 'B', 'D', 'E']
// trace.frames -> mảng AlgorithmTraceFrame chuẩn cho AlgorithmTraceEditorial
// trace.svg -> chuỗi SVG đồ thị
```

---

## 4. Bước 2 — Viết Lớp Giao diện Sân khấu (`<deck-id>.interface.tsx`)

### 4.1. Chọn Slide Component & Primitive Render
Bạn có thể dùng trực tiếp các slide component đã đăng ký trong `src/slide-kit` (`FunctionAnalysisEditorial`, `AlgorithmTraceEditorial`, `DataStoryChartEditorial`, `TheoremProofEditorial`, ...) hoặc kết hợp các primitive chuyên dụng từ `src/slide-kit/compute`:

| Component / Primitive | Mục đích sử dụng |
| :--- | :--- |
| `FunctionAnalysisEditorial` | Slide phân tích hàm số & tích phân (`fastCalcExpression` tự động gọi `computeFastCalcPlot`). |
| `AlgorithmTraceEditorial` | Slide truy vết từng bước thuật toán & đồ thị (`fastGraphDemo`, `fastGraphSource`, `fastGraphTarget`). |
| `FastSceneSvg` | Render chuỗi `svg` sinh ra từ `fastcalc` / `fastgeo` / `fastgraph` / `faststats`. |
| `FastSceneCanvas` | Render `SceneIR` trực tiếp lên `<canvas>` hiệu năng cao. |
| `FastSceneInteractive` | Render `SceneIR` tương tác kèm `hitTestScene` khi rê chuột và overlay công thức KaTeX. |
| `FastTableView` | Hiển thị bảng giá trị (`computeValueTable` / `convertFastTableToBlockData`). |
| `FastComputeErrorBox` | Hiển thị thông báo lỗi an toàn nếu biểu thức người dùng nhập bị lỗi cú pháp. |

### 4.2. Mẫu `.interface.tsx` chuẩn
```tsx
import { createElement, type ReactNode } from 'react';
import { FunctionAnalysisEditorial } from '../../../../slide-kit';
import {
  GAUSS_EXPRESSION,
  GAUSS_INTEGRAL_RANGE,
  computeIntegralGaussDeckData,
} from './tich-phan-gauss.compute';

export function createIntegralGaussSlides(): ReactNode[] {
  const data = computeIntegralGaussDeckData();

  return [
    createElement(FunctionAnalysisEditorial, {
      key: 'int-gauss-01',
      eyebrow: 'Toán · Giải tích Tích phân (fastcalc + faststats)',
      sectionCode: 'CALC · GAUSSIAN',
      title: 'Tích phân Xác định trên Đường cong Chuẩn Gauss',
      subtitle: `Diện tích ≈ ${data.integralValue.toFixed(3)}, trung bình ≈ ${data.meanHeight.toFixed(3)}`,
      fastCalcExpression: GAUSS_EXPRESSION,
      plot: {
        preset: 'gaussian-bell',
        xMin: -3,
        xMax: 3,
        yMin: -0.5,
        yMax: 3.6,
        xLabel: 'x',
        yLabel: 'f(x)',
        integralRange: GAUSS_INTEGRAL_RANGE,
        keyPoints: [
          { id: 'gauss-peak', x: 0, y: 3.2, label: 'Đỉnh (0, 3.2)', kind: 'extremum' },
        ],
      },
      formulaTitle: 'Tích phân & Giá trị Trung bình Thực tế',
      equationTag: `I = ${data.integralValue.toFixed(3)} · μ = ${data.meanHeight.toFixed(3)}`,
      formulaParts: [
        { latex: '\\int_{-1}^{1} 3.2 e^{-0.5 x^2}\\,dx \\approx ' },
        { latex: data.integralValue.toFixed(3), termId: 'integral-area' },
      ],
      formulaTerms: [
        {
          id: 'integral-area',
          symbolLatex: 'I',
          label: 'Diện tích tô màu',
          description: `fastcalc.computeIntegral trên [-1, 1] cho kết quả ${data.integralValue.toFixed(3)}`,
          colorIndex: 0,
        },
      ],
      sourceCitation: 'Tính toán thời gian thực bởi fastcalc & faststats',
      sectionTag: 'Giải tích · Tích phân (1 Slide)',
    }),
  ];
}
```

> [!TIP]
> Lưu ý đúng tên trường của `FunctionAnalysisEditorial`: `formulaParts` dùng `{ latex, termId? }` và `formulaTerms` dùng `{ id, symbolLatex, label, description, colorIndex }`. Các trường của `AlgorithmTraceFrame` là `stepLabel`, `codeLines`, `explanation`, `values`, `pointers`, `cellStates`, `invariantNote`.

---

## 5. Bước 3 — Viết Tài liệu Trình chiếu (`<deck-id>.mdx`)

Tạo tệp `<deck-id>.mdx` cùng thư mục với YAML frontmatter ở đầu tệp và phân tách nhiều slide bằng `---`:

```mdx
---
title: "Tích phân Xác định trên Đường cong Chuẩn Gauss"
deck: "tich-phan-gauss"
subject: "Toán · Giải tích (fastcalc + faststats)"
transition: "directional-slide"
---

<FunctionAnalysisEditorial
  eyebrow="Toán · Giải tích Tích phân (fastcalc + faststats)"
  sectionCode="CALC · GAUSSIAN"
  title="Tích phân Xác định trên Đường cong Chuẩn Gauss"
  subtitle="Tính trực tiếp bằng fastcalc trên [-1, 1]: diện tích ≈ 5.476, chiều cao trung bình (10 điểm) ≈ 2.651 qua faststats."
  fastCalcExpression="3.2 * exp(-0.5 * x^2)"
  plot={{
    preset: "gaussian-bell",
    xMin: -3,
    xMax: 3,
    yMin: -0.5,
    yMax: 3.6,
    xLabel: "x",
    yLabel: "f(x)",
    integralRange: [-1, 1],
    keyPoints: []
  }}
  formulaTitle="Tích phân & Giá trị Trung bình Thực tế"
  equationTag="I = 5.476 · μ = 2.651"
  formulaParts={[
    { latex: "\\int_{-1}^{1} 3.2 e^{-0.5 x^2}\\,dx \\approx " },
    { latex: "5.476", termId: "integral-area" }
  ]}
  formulaTerms={[
    {
      id: "integral-area",
      symbolLatex: "I",
      label: "Diện tích tô màu",
      description: "fastcalc.computeIntegral trên [-1, 1] cho kết quả 5.476",
      colorIndex: 0
    }
  ]}
  sourceCitation="Tính toán thời gian thực bởi fastcalc & faststats"
  sectionTag="Giải tích · Tích phân (1 Slide)"
/>
```

> [!IMPORTANT]
> Trong biểu thức JSX của MDX (`formulaParts={[...]}`), ký tự `\` của LaTeX cần viết thành `\\` (ví dụ `"\\int_{-1}^{1}"`) để `@mdx-js/mdx` giữ nguyên dấu gạch chéo ngược khi biên dịch.

---

## 6. Bước 4 — Đăng ký vào `live-deck-registry.ts`

Mở `src/catalog/data/live-deck-registry.ts`, import module thực thi kèm 3 chuỗi nguồn `?raw` và thêm entry vào mảng `LIVE_DECK_REGISTRY`:

```ts
import { computeMyDeckData } from './examples/my-deck/my-deck.compute';
import { createMyDeckSlides } from './examples/my-deck/my-deck.interface';
import myDeckComputeRaw from './examples/my-deck/my-deck.compute.ts?raw';
import myDeckInterfaceRaw from './examples/my-deck/my-deck.interface.tsx?raw';
import myDeckMdxRaw from './examples/my-deck/my-deck.mdx?raw';
```

Khai báo theo đúng hợp đồng `LiveDeckExample` (định nghĩa tại `src/catalog/data/live-decks.ts`):
- `subject`: `'math' | 'physics' | 'chemistry' | 'cs' | 'general'` (dùng để phân nhóm trong `DeckSelector`).
- `packagesUsed`: mảng các badge hiển thị (`'fastcalc'`, `'fastgeo'`, `'fastgraph'`, `'faststats'`, `'slide-kit'`).
- `sources`: `{ computeTs, interfaceTsx, mdxDocument, slideMdxBlocks }`.
- `getRuntimeOutput: (slideIndex) => computeMyDeckData()` (cung cấp JSON thật cho thẻ `Đầu ra Runtime`).

> [!NOTE]
> **Tách biệt Vite `?raw` và Node test runner:** Chỉ đặt các lệnh `import ...?raw` bên trong `live-deck-registry.ts` (dành cho Vite bundler). Giữ `src/catalog/data/live-decks.ts` và các tệp `.compute.ts` hoàn toàn không chứa `?raw` để `node --import tsx --test` có thể chạy unit test trực tiếp mà không gặp lỗi `ERR_MODULE_NOT_FOUND`.

---

## 7. Bước 5 — Viết Unit Test & Kiểm tra Toàn diện

### 7.1. Bổ sung Unit Test trong `src/catalog/data/deck-mdx.test.ts`
Mỗi ví dụ mới nên có đủ 2 bài kiểm thử:
1. **Kiểm tra lớp compute:** Xác minh tệp `.compute.ts` thực sự import từ `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`) và hàm tính toán trả về giá trị số học/đồ thị chính xác.
2. **Kiểm tra biên dịch MDX:** Dùng `compileMdxDeck(mdxContent)` xác nhận `compiled.errors.length === 0` và `compiled.slides.length` khớp số slide khai báo.

### 7.2. Chạy bộ lệnh xác minh (tại `js-interface-packages/slidekit-studio`)
```powershell
# 1. Chạy toàn bộ unit tests
node --import tsx --test `
  src/slide-kit/compute/compute-adapters.test.ts `
  src/slide-kit/slides/stem-geometry.test.ts `
  src/slide-kit/slides/catalog-integrity.test.ts `
  src/catalog/components/SlideCatalog/catalogFilters.test.ts `
  src/catalog/data/deck-mdx.test.ts `
  src/catalog/components/liveDeckInspectorUtils.test.ts

# 2. Kiểm tra TypeScript strict
npm.cmd run lint

# 3. Kiểm tra production build
npm.cmd run build
```

### 7.3. Checklist kiểm tra trực quan trên trình duyệt (`http://localhost:3002/`)
1. Mở mục **Live Deck Demo** ở sidebar trái, chọn ví dụ từ **`DeckSelector`** (kiểm tra đúng nhóm môn học và badge gói sử dụng).
2. Ở chế độ mặc định **`Chia đôi`**, bấm chuyển bước (`→` / `Space`) trên Stage `1280×720` và đối chiếu ngay với 4 thẻ ở bên phải:
   - `js-compute`: hiển thị đúng tệp `.compute.ts` gốc.
   - `js-interface`: hiển thị đúng tệp `.interface.tsx` gốc.
   - `Mã MDX`: chuyển đổi được `Slide i/N` ↔ `Toàn bộ Deck` và mở thử sang **`MDX Compiler`**.
   - `Đầu ra Runtime`: hiển thị đúng JSON số liệu thật khớp với kết quả đang vẽ trên Stage.
3. Xác nhận **0 lỗi console** và **0 HTTP lỗi (`>= 400`)**.
