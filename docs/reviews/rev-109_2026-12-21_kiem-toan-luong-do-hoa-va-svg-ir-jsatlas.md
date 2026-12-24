# `rev-109` — Kiểm toán luồng đồ họa và giải nghĩa SVG / IR trong JSAtlas

- **Ngày:** 2026-12-21
- **Trạng thái:** 🟡 Hai subpath SVG/Canvas đều có đủ 12/12 gói; API function có đủ nhưng driver class, method shape và SceneIR schema chưa đồng nhất; MWE đồ họa còn lệch hợp đồng
- **Tiền nhiệm (Trước đó):** [rev-108 — Hậu kiểm sửa GĐ6–GĐ7 plan-079](rev-108_2026-12-21_hau-kiem-sua-gd6-gd7-plan-079-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [plan-080 — Chuẩn hóa SceneIR và renderer 12 gói](../plans/plan-080_2026-12-21_chuan-hoa-hop-dong-sceneir-va-renderer-12-goi.md) · [rev-110 — Kiểm toán chuẩn hóa toàn bộ 12 package JSAtlas](rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md)

## Tóm tắt điều hành

“Lệnh đồ họa không thấy hình” không có một nguyên nhân duy nhất. Renderer JSAtlas đã hiển thị SVG đúng khi code trả một chuỗi SVG hoặc object có thuộc tính `svg`; runner cũng có thể nhận diện một số hình dạng SceneIR và gọi `renderSvg`. Tuy vậy, nhiều ví dụ graphics hiện chỉ trả `{ exported: typeof api, from: ... }`, nên runner không nhận được hình nào để vẽ. Caption vẫn hứa có SceneIR/hình minh họa. Đây là lỗi chất lượng ví dụ và hợp đồng trình bày, không phải bằng chứng rằng mọi SVG engine đều hỏng.

Kiểm tra trực tiếp đã tái hiện được cả hai nhánh:

| API | Kết quả quan sát | Ý nghĩa |
| --- | --- | --- |
| `fastthermodynamics/buildPistonScene` | Ví dụ chỉ kiểm tra `typeof buildPistonScene`; kết quả runner chỉ có tab JSON/metrics, không có SVG hoặc SceneIR | API chưa được gọi, không có dữ liệu hình để render |
| `fastthermodynamics/renderSvg` | Ví dụ chỉ kiểm tra `typeof renderSvg`; không có chuỗi SVG | Tên API là renderer nhưng sample không gọi renderer |
| `fastgeo/createFigure` | Ví dụ dựng scene, gọi `SvgDriver.renderToString(scene)`, trả `{ svg }`; runner hiện tab SVG, Canvas và ảnh Triangle ABC | Đường render trong UI hoạt động khi sample tuân thủ output contract |

`npm run verify:examples` báo **611 passed, 0 failed**. Lệnh này xác nhận snippet trong registry chạy và không trả `undefined`, nhưng không bắt lỗi “snippet chạy thành công nhưng không trả loại kết quả mà caption/API contract hứa”. Vì vậy số PASS hiện tại không phải bằng chứng rằng toàn bộ lệnh graphics đều có preview trực quan.

## Phát hiện theo mức độ

### P1 — Ví dụ mặc định của API đồ họa kiểm tra export thay vì dựng hình

Tại trang `#/fastthermodynamics/fastthermodynamics-buildpistonscene`, snippet là:

```js
import { buildPistonScene } from 'fastthermodynamics/ir';
return { exported: typeof buildPistonScene, from: 'fastthermodynamics/ir' };
```

Nó không gọi `buildPistonScene`, không tạo SceneIR và không gọi `renderSvg`. Trong khi đó caption khẳng định đầu ra là SceneIR sẵn sàng render. API `renderSvg` cũng có sample chỉ kiểm tra `typeof renderSvg`. UI chọn tab theo kết quả runtime nên không thể tự tạo hình từ một function reference.

Đây là điểm đứt chính giữa catalog và runner. Các MWE fallback dạng `typeof` phù hợp để smoke-check export nhưng không phù hợp làm ví dụ mặc định tương tác, nhất là khi metadata quảng bá khả năng đồ họa.

### P1 — Kiểm tra ví dụ hiện cho PASS giả đối với hợp đồng hiển thị

`scripts/verify-examples.mjs` chỉ yêu cầu mỗi MWE trả về giá trị khác `undefined`, sau đó có một kiểm tra SVG chuyên biệt ngăn FastGeo rơi về geometry fallback không mong muốn. Nó không đối chiếu `outputContract.kind`, không yêu cầu ví dụ `svg` trả SVG, không yêu cầu `scene-ir` trả SceneIR, và không kiểm tra caption.

Hệ quả: ví dụ `{ exported: 'function' }` vẫn PASS. Cần phân biệt kiểm tra “snippet chạy” với kiểm tra “snippet minh họa đúng hợp đồng/hiển thị đúng loại output”.

### P2 — Hợp đồng SceneIR có type name `unknown`

`buildPistonScene` có `outputContract.kind = 'scene-ir'` và trường `version/width/height/theme/viewport/layers`, nhưng `typeName = 'unknown'`. Trang chi tiết vì thế hiện `SceneIR (Đồ họa trung gian) · unknown`. Các trường bên dưới lại mô tả SceneIR khá rõ, làm nhãn `unknown` trở thành nhiễu và giảm độ tin cậy của contract.

### P2 — `CORE` bị gán cho API export từ subpath `/ir` hoặc `/svg`

Metadata của `buildPistonScene` đặt `entryPointRole: 'core'` dù `subpath` và `exportSubpaths` là `fastthermodynamics/ir`. Header hiển thị badge `CORE`; API `renderSvg` cũng có metadata `entryPointRole: 'core'` dù export từ `/svg`.

Trong khi đó sidebar ưu tiên badge `IR`/`SVG` dựa trên output contract hoặc regex của example code. Hai cách dán nhãn đang trả lời hai câu hỏi khác nhau nhưng không được giải thích: vai trò export (`entryPointRole`) và subpath import (`/ir`, `/svg`). Với người dùng, `CORE` cạnh một API `/svg` dễ bị hiểu là phải import từ package root. Nên thay badge bằng nhãn nguồn import/subpath hoặc định nghĩa lại `entryPointRole` nhất quán.

### P2 — Library switcher hiện `0 API` cho FastThermodynamics dù sidebar có API

Trên cùng route, picker hiển thị `FastThermodynamics · v2.0.0 · 0 API`, trong khi sidebar tải các nhóm `41` compute, `27` graphics và `25` SDK/type item. `LibrarySwitcher` nhận danh sách thư viện stub; sau khi chi tiết library được tải riêng, picker vẫn đếm trên stub rỗng. Đây không trực tiếp làm mất hình nhưng khiến người dùng nghi ngờ catalog chưa đồng bộ hoặc package không có API.

### P1/P2 — `SceneIR` cùng tên nhưng chưa phải một schema chung xuyên 12 package

Mỗi package định nghĩa `SceneIR` trong namespace của chính package. Bốn gói toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) gần như cùng shape (`kind: 'scene'`, theme, width/height, viewport, layers) nhưng không khai báo version. Nhóm package vật lý/hóa học có biến thể riêng: `kind` là `'SceneIR'`, `'scene-ir'` hoặc bỏ hẳn; có gói thêm `version`, `package`, `latexLabels` hoặc `meta`; `fastnuclearquantum` dùng `ThemeSpec` thay `ThemeId`; `fastorganicchemistry` có `SceneViewport`/`SceneLatexLabel` riêng.

Vì thế, **IR không phải một class/runtime object dùng chung**, và tên type `SceneIR` không bảo đảm hai package hiểu cùng một JSON. Điều này có thể là chủ đích domain, nhưng khi đó hợp đồng cần nói rõ SceneIR là package-local. Nếu mục tiêu là luân chuyển scene giữa 12 package và Studio, cần có canonical SceneIR có version + adapter package-specific. Hiện JSAtlas dùng duck-typing để nhận một số shape thay vì kiểm tra một schema chung.

### P2 — Function/driver class và Canvas/SVG có parity bề mặt chưa nhất quán

Đã kiểm tra `package.json` và source renderer của cả 12 gói:

| Hợp đồng | Kết quả kiểm toán |
| --- | --- |
| Export subpath `./svg` + `./canvas` | Đủ **12/12** gói |
| Hàm `renderSvg` + `renderCanvas` | Đủ **12/12** gói |
| Cặp class `SvgDriver` + `CanvasDriver` | Có ở **10/12**; `fastinorganicchemistry` và `fastorganicchemistry` chỉ có function API |
| Phương thức SVG trong class | `renderToString()` ở `fastgeo`, `fastcalc`, `fastgraph`, `faststats`; `render()` ở 6 gói còn lại |
| Phương thức Canvas trong class | `render()` ở cả 10 gói có class |
| Giá trị trả về Canvas | Có package trả `CanvasRenderSummary`, package khác trả `void` dù tên API đều là `renderCanvas`/`CanvasDriver.render` |

Do đó câu “Canvas có thì SVG phải có” **đúng ở tầng public function và subpath**: không thấy gói nào chỉ có một driver function mà thiếu driver function còn lại. Sự lệch nằm ở tầng class API, tên method và hợp đồng trả về; UI JSAtlas có thêm một lệch nữa là ví dụ/renderable output không đối xứng. Việc SVG trả `string` còn Canvas vẽ vào context và trả `void`/summary là khác biệt tự nhiên của hai medium, không tự nó là lỗi parity.

## Vì sao một số lệnh graphics không hiện hình

Runner nhận preview từ **giá trị trả về thật**, không từ tên API hoặc `outputContract`:

1. Một chuỗi bắt đầu bằng `<svg` tạo preview SVG.
2. Object có thuộc tính `svg: string` tạo preview SVG.
3. SceneIR trực tiếp hoặc trong `{ scene }` được nhận diện theo shape hiện hỗ trợ; nếu package có loader `/svg`, worker gọi `renderSvg` để tạo preview.
4. Kết quả chỉ gồm số, object thông thường hoặc `{ exported: typeof fn }` được đưa vào JSON/metrics, không thể trở thành hình.

Vì vậy:

- `build*Scene` thường **dựng dữ liệu hình học/trình bày**, chưa chắc đã trả SVG.
- `renderSvg(scene)` phải được gọi mới tạo chuỗi SVG.
- `renderCanvas(scene, ctx)` vẽ lên Canvas context và thường cần context thật; chỉ trả `SceneIR` sẽ cho phép runner tự render SVG hoặc Canvas nếu shape/loader khớp.
- Hàm viewport, layer, hit-test, ticks, projector và nhãn là công cụ hỗ trợ; đầu ra riêng lẻ của chúng có thể là tọa độ/metadata, không phải một bức hình hoàn chỉnh.
- Trình nhận diện SceneIR hiện là heuristic dựa trên `kind`, `layers` cùng bounds/viewport/width, hoặc `primitives` cùng bounds. IR hợp lệ nhưng dùng shape khác sẽ không được tự render.

MWE đồ họa tối thiểu nên gọi thật API, dựng dữ liệu mẫu đại diện, rồi trả `{ scene, svg }` hoặc trực tiếp trả object SceneIR đã được runner hỗ trợ. Nếu ví dụ chỉ dạy cách import/export thì phải đặt nhãn “Kiểm tra export”, không ghi caption hứa có hình.

## Vì sao tồn tại `renderSvg`, `SvgDriver`, `IR` và `SceneIR`

### `renderSvg` và `SvgDriver` là hai cách gọi cùng một loại công việc

- Tên public export hiện tại là **`renderSvg`** (camel-case `Svg`), không phải `renderSVG`.
- `renderSvg(scene, options)` là **API function một lần gọi**: ngắn, dễ tree-shake, hợp phong cách functional của workspace.
- `new SvgDriver(defaultOptions).render(scene, overrides)` hoặc `.renderToString(...)` là **API object có cấu hình mặc định**: hữu ích khi một caller tái sử dụng theme/options cho nhiều scene, hoặc muốn dependency được truyền dưới dạng driver object.
- `CanvasDriver` cũng có cùng ý định cho Canvas: giữ default options rồi nhận scene và target/context lúc render.

Hai API **không nên là hai implementation độc lập**. Chúng nên gọi chung một lõi render để output nhất quán. Ở `fastgeo`, `renderSvg` là facade tạo `new SvgDriver()` rồi gọi `renderToString`; ở các package khác hướng ủy quyền có thể ngược lại hoặc class chỉ bọc function. Điều đó làm tên gọi có vẻ như hai renderer, dù ý định là hai facade.

Lớp class chỉ đáng giữ khi có cấu hình mặc định/reuse hoặc interface driver hữu ích cho dependency injection. Nếu class chỉ có `name` và `render()` gọi thẳng function không giữ config, nó gần như một adapter mỏng; cần chuẩn hóa lý do tồn tại. Hiện `fastthermodynamics` là ví dụ class `SvgDriver`/`CanvasDriver` chỉ chuyển tiếp, trong khi `fastgeo` giữ default options và validate constructor. Hai package không tạo cùng một giá trị thêm cho class.

### `IR` là tầng/module; `SceneIR` là dữ liệu

```text
entities / domain inputs
          ↓
IR module: buildScene(), layer builders, viewport/layout helpers
          ↓
SceneIR value: kích thước + viewport + theme + layers/primitives
          ↓
SVG driver → chuỗi <svg>       Canvas driver → vẽ lên context
```

- **IR** (Intermediate Representation) gọi tên tầng dựng và thao tác dữ liệu trung gian. Trong package, `pkg/ir` chứa builder, layer helpers, viewport và các API liên quan.
- **SceneIR** là một giá trị/TypeScript interface mà builder có thể tạo ra. Nó là bản mô tả scene, không phải một renderer và không nhất thiết là class.
- **SVG/Canvas** là hai backend tiêu thụ scene đó. Cùng SceneIR có thể được chuyển thành hai medium; chúng không cần trả cùng một loại output.

Vậy `IR` và `SceneIR` không phải hai thứ trùng chức năng: một bên là tầng/module, bên kia là data contract. Điểm yếu hiện nay là `SceneIR` được định nghĩa lại theo package với shape khác nhau, nên tên giống nhau dễ tạo ấn tượng có một chuẩn chung trong khi source chưa thiết lập chuẩn đó.

## Ma trận nhất quán và quyết định kiến trúc

| Câu hỏi | Kết quả | Đánh giá |
| --- | --- | --- |
| Có cả SVG và Canvas package entry point không? | Có ở 12/12 package | Parity ở mức package exports đạt |
| Có function cho cả hai không? | `renderSvg` và `renderCanvas` có ở 12/12 | Parity bề mặt function đạt; semantics vẫn cần verify theo contract |
| Có class driver cho cả hai không? | Chỉ 10/12 | Chưa đồng bộ; hai package hóa học thiếu cả hai class |
| `SvgDriver` gọi giống nhau không? | 4 dùng `renderToString`; 6 dùng `render` | Chưa đạt một surface API thống nhất |
| SceneIR có phải common type không? | Không; 12 type package-local, một số shape khác rõ | Interop cần adapter hoặc canonical/versioned schema |
| `renderSvg` và `SvgDriver` có hai engine? | Mục tiêu là không; đây là function/object facade của cùng backend | Cần test parity để ngăn output/options drift |
| Canvas có cần trả SVG giống SVG không? | Không; Canvas vẽ lên target/context | Cần parity về scene/theme/primitive support, không phải return type |

## Khuyến nghị chuẩn hóa

1. Chọn **function API làm canonical** (`renderSvg`, `renderCanvas`) theo pure-functional rule; class chỉ là facade tùy chọn cho reusable defaults. Ghi rõ rationale và bảo đảm mọi class gọi cùng implementation.
2. Chuẩn hóa class surface nếu giữ: `SvgDriver.renderToString(scene, options?) -> string`; `CanvasDriver.render(scene, target, options?) -> CanvasRenderSummary` (hoặc `void`, nhưng chọn một return contract). Bổ sung driver classes cho hai package thiếu hoặc chủ động tuyên bố function-only ở docs/package contract.
3. Giữ khác biệt medium có chủ đích: SVG trả string; Canvas nhận context/element và trả summary/void. Đồng bộ options dùng chung như theme, includeBackground, accessibility label; các tùy chọn đặc thù như className/DPR được nêu riêng.
4. Chốt nghĩa của `SceneIR`: nếu package-local, đổi label/consumer hints để nói rõ; nếu cross-package, tạo một schema canonical có `kind`, `version`, `width/height`, `viewport`, `theme`, `layers`, kèm branded metadata/adapter khi domain cần thêm fields.
5. Thêm parity validation theo 12 package: public exports, method signatures, output type, default/override option behavior, scene sample renderable qua cả SVG và Canvas; so sánh semantic layer/primitive support chứ không so string SVG với draw-call result.
6. Trong JSAtlas, hiển thị import subpath và output kind riêng; MWE `scene-ir` nên render thêm SVG preview hoặc có chỉ dẫn “đây là IR, chưa phải hình cuối”.

## Giải nghĩa nhãn và thuật ngữ

| Nhãn | Nghĩa trong JSAtlas | Ví dụ |
| --- | --- | --- |
| **SVG** | Scalable Vector Graphics: định dạng vector dạng XML/text (`<svg>…</svg>`), phóng to không vỡ hình; subpath `pkg/svg` chứa renderer SVG | `renderSvg(scene)` trả chuỗi SVG; runner có thể inline, phóng to hoặc tải `.svg` |
| **IR / SceneIR** | Intermediate Representation: dữ liệu scene trung gian, thường gồm kích thước, viewport, theme, layers/primitives; chưa phải bitmap/SVG cuối | `buildPistonScene(...)` tạo mô tả hình, `renderSvg(scene)` chuyển nó thành SVG |
| **Canvas** | API vẽ raster của trình duyệt qua `CanvasRenderingContext2D`; subpath `pkg/canvas` chứa driver | `renderCanvas(scene, ctx)` vẽ lên canvas thay vì trả chuỗi SVG |
| **CORE** | Trong code hiện tại là `entryPointRole === 'core'`, tức nhãn metadata về vai trò entry point; **không đồng nghĩa chắc chắn với package root** | Hiện đặt cạnh `buildPistonScene` dù symbol import từ `fastthermodynamics/ir`; cần chuẩn hóa để không gây hiểu nhầm |
| **TBL** | Badge suy ra từ output contract `table` hoặc code chứa bảng | Kết quả hiển thị bảng, không phải hình SVG |

Chuỗi `/ir` và `/svg` trong breadcrumb/metadata là subpath import, không phải loại kết quả tự động. Một API `/ir` có thể tạo SceneIR; một API `/svg` thường render SVG. Chỉ khi sample gọi đúng hàm và trả kết quả phù hợp runner mới hiện hình.

## Đánh giá kiến trúc và hướng khắc phục

Luồng tách **API tính toán/dựng scene → SceneIR → driver SVG/Canvas → preview** là hợp lý và có thể mở rộng. Vấn đề hiện tại nằm ở hợp đồng giữa bốn lớp: catalog gán loại output, MWE không luôn tạo output đó, worker nhận diện một tập shape cụ thể, UI dùng runtime result để chọn tab. Không có một validator nối bốn lớp này.

Ưu tiên khắc phục:

1. Thay MWE `typeof` cho các API graphics bằng ví dụ thực thi có output nhìn thấy được; tối thiểu sửa `buildPistonScene`, `renderSvg` và renderer/scene builder có cùng pattern.
2. Mở rộng `verify:examples` để đối chiếu contract và runtime output: `svg` phải có SVG thật; `scene-ir` phải có SceneIR nhận diện được hoặc cảnh báo rõ; `table` phải trả bảng. Tách pass “export smoke” khỏi “visual MWE”.
3. Sửa `typeName: 'unknown'` thành `SceneIR`/type công khai chuẩn tương ứng; rà toàn catalog graphics cho placeholder type/caption.
4. Thay hoặc giải nghĩa `CORE`; ưu tiên hiển thị chính xác import path (`fastthermodynamics/ir`, `/svg`) và để loại output là badge riêng.
5. Cho LibrarySwitcher dùng library đã load hoặc metadata count ổn định, không giữ `0 API` từ stub trong lúc/ sau khi sidebar đã có API.
6. Bổ sung preview message cho kết quả SceneIR chưa nhận diện: nêu shape hiện không hỗ trợ, thay vì âm thầm chỉ hiện JSON.

## Phạm vi xác minh và giới hạn

- Đọc luồng `ApiDetail` → `JsLiveRunner` → `sandboxWorker`, catalog FastGeo/FastThermodynamics, MWE generator và `verify-examples`.
- Đối chiếu exports/subpaths, driver function/class presence/method names và interface `SceneIR` trong source của đủ 12 package; xác nhận `./ir`, `./svg`, `./canvas`, `renderSvg`, `renderCanvas` đều tồn tại 12/12.
- Quan sát trực tiếp trên Chrome: FastThermodynamics `buildPistonScene`, FastThermodynamics `renderSvg`, và FastGeo `createFigure`.
- Chạy `npm run verify:examples`: **611 PASS / 0 FAIL**; kết quả không khẳng định mọi API graphics có preview.
- Đây là kiểm toán static API/contract toàn bộ 12 package và browser smoke đại diện, không phải pixel parity test cho từng primitive/option của mọi renderer. Chưa sửa API package, catalog hay runner trong lượt review này.

## Kết luận

Không nên kết luận “SVG engine hỏng” từ việc một số API không có ảnh. Bằng chứng cho thấy renderer có thể vẽ; nhiều ví dụ không đưa dữ liệu renderable cho nó. `renderSvg`/`SvgDriver` là hai facade hợp lý nếu class quản lý reusable defaults, còn `IR` là tầng dựng và `SceneIR` là dữ liệu trung gian. Nhưng driver-class parity và SceneIR contract đang lệch giữa 12 package; đây là nợ kiến trúc thật, tách biệt với lỗi MWE. Cần đóng cả validator/output contract của JSAtlas và chuẩn API parity trước khi tuyên bố luồng đồ họa thống nhất.
