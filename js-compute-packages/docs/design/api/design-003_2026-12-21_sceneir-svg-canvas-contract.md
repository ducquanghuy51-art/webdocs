# Hợp đồng chuẩn tắc SceneIR và Drivers SVG / Canvas

**Mã tài liệu:** `design-003`  
**Ngày lập:** 2026-12-21  
**Áp dụng:** 12 package `fast*` và JSAtlas trong workspace JS-Compute Packages  
**Căn cứ:** Giai đoạn 1 của [plan-080](../../../../docs/plans/plan-080_2026-12-21_chuan-hoa-hop-dong-sceneir-va-renderer-12-goi.md), phát hiện tại [rev-109](../../../../docs/reviews/rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md)  
**Trạng thái:** Đã triển khai ở 12 gói và JSAtlas (plan-082, plan-083); SceneIR `schemaVersion: 1`

## 1. Quyết định chuẩn tắc

Đây là hợp đồng duy nhất cho bề mặt dựng scene và render trong 12 package. Tên trường, literal, thứ tự tham số, option, mã lỗi và kết quả trong tài liệu này là normative: implementation nào lệch phải được sửa, không mở ngoại lệ theo package.

- `IR` chỉ là module/subpath `package/ir`, nơi export scene builders và các type đồ họa.
- `SceneIR` là data type duy nhất cho scene có thể render. Không có type/schema runtime khác tên `IR`.
- Mọi package dùng đúng một top-level SceneIR envelope ở schema version `1`.
- Mọi package có cùng function pair `renderSvg` / `renderCanvas` và class pair `SvgDriver` / `CanvasDriver`.
- Không có legacy support: không adapter, alias, fallback, dual-read, dual-write hay heuristic nhận dạng shape. Input cũ/sai schema bị reject.
- Những thay đổi này là breaking cutover. Producers và consumers thuộc workspace cập nhật cùng đợt; release public phải tăng major version theo semver.

## 2. Phạm vi package

| `packageId` | Package |
| --- | --- |
| `fastgeo` | `fastgeo` |
| `fastcalc` | `fastcalc` |
| `fastgraph` | `fastgraph` |
| `faststats` | `faststats` |
| `fastmechanicdynamics` | `fastmechanicdynamics` |
| `fastthermodynamics` | `fastthermodynamics` |
| `fastinorganicchemistry` | `fastinorganicchemistry` |
| `fastorganicchemistry` | `fastorganicchemistry` |
| `fastnuclearquantum` | `fastnuclearquantum` |
| `fastappliedchemistry` | `fastappliedchemistry` |
| `fastgeneralchemistry` | `fastgeneralchemistry` |
| `fastelectromagnetics` | `fastelectromagnetics` |

`PackageId` là union chính xác của 12 literal trong bảng. Không được thay `packageId` bằng trường `package`, bỏ trường nhận dạng, hoặc cho phép package khác render scene ngoài package identity của chính nó.

## 3. Hợp đồng IR và SceneIR

### 3.1 `IR` là module, `SceneIR` là dữ liệu

`package/ir` là import path/module chứa `buildScene`, builders chuyên domain, layer builders và type đồ họa. `IR` không phải instance, class, output runtime hoặc tên schema. Mọi builder đồ họa, bất kể tên (`buildScene`, `build*Scene`, builder object), phải trả đúng `SceneIR` dưới đây.

### 3.2 Canonical envelope

```ts
export type PackageId =
  | 'fastgeo'
  | 'fastcalc'
  | 'fastgraph'
  | 'faststats'
  | 'fastmechanicdynamics'
  | 'fastthermodynamics'
  | 'fastinorganicchemistry'
  | 'fastorganicchemistry'
  | 'fastnuclearquantum'
  | 'fastappliedchemistry'
  | 'fastgeneralchemistry'
  | 'fastelectromagnetics';

export interface SceneViewport {
  readonly x: readonly [min: number, max: number];
  readonly y: readonly [min: number, max: number];
  readonly padding: readonly [top: number, right: number, bottom: number, left: number];
}

export type SceneMetadataValue =
  | string
  | number
  | boolean
  | null
  | readonly SceneMetadataValue[]
  | { readonly [key: string]: SceneMetadataValue };

export interface SceneLayerBase {
  readonly id: string;
  readonly kind: string;
  readonly visible: boolean;
}

export interface SceneIR {
  readonly kind: 'scene-ir';
  readonly schemaVersion: 1;
  readonly packageId: PackageId;
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: SceneViewport;
  readonly layers: readonly SceneLayer[];
  readonly title: string | null;
  readonly metadata: Readonly<Record<string, SceneMetadataValue>>;
}
```

Normative validation rules:

1. Top-level keys are exactly `kind`, `schemaVersion`, `packageId`, `width`, `height`, `themeId`, `viewport`, `layers`, `title`, `metadata`. No extra/missing key; every field is present (nullable `title` uses `null`, not omission).
2. `kind` is exactly `'scene-ir'`; `schemaVersion` is exactly numeric literal `1`; renderer rejects every other value.
3. `width`, `height`, viewport endpoints and padding values are finite numbers. Dimensions are greater than zero, `min < max`, padding is non-negative.
4. `themeId` is a non-empty canonical theme ID string. A `ThemeSpec` object is resolved by the builder before it reaches SceneIR; objects are not accepted in this field.
5. `layers` is an immutable array of package-local discriminated `SceneLayer` unions. Every layer has exactly the common identity fields `id`, `kind`, `visible`; payload fields are typed by its package and stay under that layer. This is the only permitted package-specific part of the scene shape.
6. `title` is always a string or `null`. `metadata` is always a frozen, JSON-safe object. LaTeX labels, annotations and other renderable content become typed layers; they are not sibling top-level keys.
7. Scene, viewport, metadata, layer array, each layer and nested arrays/objects are deeply immutable.
8. A renderer validates the whole envelope and exact `packageId` before drawing. It never guesses a package or shape from field presence.

This replaces the current `kind: 'scene'`, `kind: 'SceneIR'`, `kind: 'scene-ir'`, `version`, `package`, package-local `theme` object, varying viewport and top-level `latexLabels`/`meta` variants. None remain as accepted runtime shapes after cutover.

## 4. SVG and Canvas render contract

### 4.1 Shared options and merge rules

```ts
export interface RenderOptions {
  readonly themeId?: string;
  readonly background?: string | null;
  readonly scale?: number;
}

export interface SvgRenderOptions extends RenderOptions {
  readonly title?: string | null;
  readonly description?: string | null;
}

export interface CanvasRenderOptions extends RenderOptions {
  readonly clear?: boolean;
}
```

- `themeId`: omitted means `scene.themeId`; a supplied value overrides it for this render.
- `background`: omitted means renderer default; `null` means transparent/no background; a string is the explicit background color.
- `scale`: finite number greater than zero; applies equally to geometry and output dimensions for either medium.
- SVG `title` / `description`: omitted means use scene title / no description; `null` suppresses that element.
- Canvas `clear`: omitted means `true`; `false` preserves the target before drawing the scene.
- For class calls, merge precedence is `scene values < constructor defaults < per-call options`. The merge is shallow, deterministic, and does not mutate any argument. Unknown option keys are rejected.
- Shared options must have the same meaning in both media. The four named medium-specific keys above cannot be silently added to another package.

### 4.2 Public signatures

```ts
export function renderSvg(
  scene: SceneIR,
  options?: SvgRenderOptions,
): string;

export class SvgDriver {
  constructor(defaultOptions?: SvgRenderOptions);
  renderToString(scene: SceneIR, options?: SvgRenderOptions): string;
}

export function renderCanvas(
  scene: SceneIR,
  target: Canvas2DContextLike | CanvasLike,
  options?: CanvasRenderOptions,
): CanvasRenderSummary;

export class CanvasDriver {
  constructor(defaultOptions?: CanvasRenderOptions);
  render(
    scene: SceneIR,
    target: Canvas2DContextLike | CanvasLike,
    options?: CanvasRenderOptions,
  ): CanvasRenderSummary;
}
```

The scene-first argument order is mandatory for both functions and classes. `SvgDriver.render()` is not part of the new API and must be absent from source, declarations and exports. `CanvasLike` is the minimal structural target with numeric `width`, numeric `height`, and `getContext('2d'): Canvas2DContextLike | null`. `Canvas2DContextLike` is the exact package-exported structural subset needed by that package's layer renderer; there is no DOM type dependency.

### 4.3 Return and runtime behavior

| API | Return contract | Side effects / environment |
| --- | --- | --- |
| `renderSvg`, `SvgDriver.renderToString` | Complete well-formed SVG document string with namespace, width, height and viewBox; no wrapper object | Pure, no DOM/global access; same in browser, Node and SSR |
| `renderCanvas`, `CanvasDriver.render` | Deep-frozen `CanvasRenderSummary` below | Draws only to the supplied target; works with a structural/mock target in SSR and never accesses `window`/`document` |

SVG embeds an accessible `<title>` from `SvgRenderOptions.title` or `SceneIR.title`, plus `<desc>` when `description` is supplied. Canvas rendering does not own DOM accessibility because the API accepts a context as well as a canvas element; the host UI must put an accessible name/description on its canvas wrapper/element, sourced from the same scene title and example description. JSAtlas preview controls own these DOM labels. The package must not reach into a DOM target to set ARIA state.

```ts
export interface CanvasRenderSummary {
  readonly width: number;
  readonly height: number;
  readonly drawCalls: number;
  readonly layersRendered: number;
}
```

Summary dimensions include scale. `drawCalls` counts issued primitive draw operations; `layersRendered` counts visible layers successfully processed. Empty scene layers produce zero counts and do not throw. Neither renderer may return `undefined` or silently skip unsupported content.

### 4.4 Semantic parity

For the same SceneIR and shared options, SVG and Canvas must draw the same visible layers, theme, background, viewport, scale, labels and dimensions. Pixel/markup equality is not required. A layer kind unsupported by a package renderer is a hard `UNSUPPORTED_LAYER` error in both media, never a partial render.

## 5. Errors and validation

Every package retains its branded `Fast<Pkg>Error`, but all 12 packages use this exact render `code` union:

| Code | Condition |
| --- | --- |
| `INVALID_SCENE` | Required field, value range or JSON-safe metadata validation fails |
| `SCHEMA_VERSION_UNSUPPORTED` | `schemaVersion` is not literal `1` |
| `PACKAGE_ID_MISMATCH` | `packageId` does not equal the renderer package |
| `INVALID_OPTION` | Unknown option or invalid option value |
| `INVALID_CANVAS_TARGET` | Canvas target/context is incomplete or cannot provide a 2D context |
| `UNSUPPORTED_LAYER` | A layer discriminant is not implemented by that package's renderer |
| `RENDER_FAILED` | A low-level drawing operation throws; original cause is retained in `details` |

Error includes package-branded error identity, `code`, operation (`renderSvg`, `renderCanvas`, `SvgDriver.renderToString` or `CanvasDriver.render`), actionable message, and immutable structured details. SVG and Canvas report equivalent scene/options failures with the same code. They may differ only for an invalid Canvas target or a backend-specific low-level failure. No error is swallowed or converted to JSON success.

## 6. Exports and `IR` / type ownership

| Subpath | Required exports |
| --- | --- |
| `package/ir` | Scene builders; `SceneIR`, `SceneViewport`, `SceneLayer`, package-local layer union and `PackageId` types |
| `package/svg` | `renderSvg`, `SvgDriver`, `SvgRenderOptions` |
| `package/canvas` | `renderCanvas`, `CanvasDriver`, `CanvasRenderOptions`, `CanvasLike`, `Canvas2DContextLike`, `CanvasRenderSummary` |
| `package/types` | Re-exports the same canonical public types for explicit type-only imports; it does not declare alternate shapes |

There is no runtime export called `IR`, no `IR` constructor/interface/schema type, and no duplicate Scene type. Package root may re-export convenience symbols where current public policy permits, but every re-export must resolve to these exact definitions.

## 7. Cutover inventory (no compatibility window)

G1 records the complete in-workspace migration surface. G2–G4 must update all rows in the same breaking cutover; completion is blocked if source search finds an old accepted shape, alias or fallback.

| Producer / consumer | Exact locations to update |
| --- | --- |
| Scene producers | Each of the 12 packages: `src/ir/**`, SceneIR/layer declarations in `src/types/**`, package barrel and `./ir` exports |
| SVG consumers and implementation | Each package: `src/drivers/svg/**`, `./svg` exports and class/function tests |
| Canvas consumers and implementation | Each package: `src/drivers/canvas/**`, `./canvas` exports and class/function tests |
| Package surface metadata | Each package: `package.json` export map, `docs/reference/api-surface.json`, package API/reference docs and MWE |
| JSAtlas registry/generator | `JSAtlas/scripts/sync-js-libraries.mjs`, source metadata and generated `JSAtlas/src/data/libraries/*.ts` |
| JSAtlas example execution | `JSAtlas/src/workers/**`, runner/preview output contract, `JSAtlas/scripts/mwe-registry/*.mjs`, `scripts/verify-examples.mjs` and related fixtures |
| Local consumers | Every source/test/example/docs import found by workspace search for SceneIR shapes, `SvgDriver.render`, `renderSvg`, `renderCanvas` and `CanvasRenderSummary` |

Downstream projects outside `js-compute-packages` are not modified by this G1 task. Before the breaking release, their consumer imports must be identified and owners coordinated; no legacy adapter is added to the packages to avoid that coordination.

## 8. G1 acceptance checklist

- [x] `IR` module and `SceneIR` data are distinct concepts with one canonical definition.
- [x] Exact SceneIR top-level keys, field types, literals, validation and package identity are defined.
- [x] Exact SVG/Canvas function/class signatures, options, merge precedence, SSR behavior and result types are defined.
- [x] Common error codes are defined and equivalent failures have equivalent codes.
- [x] All 12 package producers/renderers and local JSAtlas/test/catalog consumers are inventoried for the single breaking cutover.
- [x] Legacy shapes, `SvgDriver.render()`, adapters, aliases, heuristic recognition and fallback are explicitly forbidden after cutover.

G1 is complete when this document is linked from plan-080. Runtime implementation, exact cross-package parity tests, MWE updates and browser verification remain in GĐ2–G7.
