# Kế hoạch PK-01 `core`

> Kiểu dữ liệu, tiện ích, lỗi, sự kiện, RNG có hạt giống, hợp đồng Widget, Sim, Checker.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-01-core.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | S |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 8.5 ngày công; khoảng 3 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | Không |
| Gói phụ thuộc cố định vào gói này | [`schema`](pk-02-schema.md), [`i18n`](pk-03-i18n.md), [`units`](pk-04-units.md), [`numeric`](pk-05-numeric.md), [`probstats`](pk-06-probstats.md), [`symbolic`](pk-07-symbolic.md), [`geom`](pk-08-geom.md), [`topo`](pk-09-topo.md), [`graphs`](pk-10-graphs.md), [`discrete`](pk-11-discrete.md), [`logic`](pk-12-logic.md), [`automata`](pk-13-automata.md), [`a11y`](pk-63-a11y.md), [`sim-core`](pk-14-sim-core.md), [`chem-data`](pk-20-chem-data.md), [`trace`](pk-24-trace.md), [`algo-lib`](pk-25-algo-lib.md), [`cpu-sim`](pk-26-cpu-sim.md), [`os-sim`](pk-27-os-sim.md), [`net-sim`](pk-28-net-sim.md), [`db-sim`](pk-29-db-sim.md), [`compiler-lab`](pk-30-compiler-lab.md), [`dist-sim`](pk-31-dist-sim.md), [`ml-lab`](pk-32-ml-lab.md), [`crypto-edu`](pk-33-crypto-edu.md), [`data-lab`](pk-34-data-lab.md), [`gfx-lab`](pk-35-gfx-lab.md), [`web-lab`](pk-36-web-lab.md), [`vcs-lab`](pk-37-vcs-lab.md), [`office-lab`](pk-38-office-lab.md), [`edu-lab`](pk-39-edu-lab.md), [`olympiad-tools`](pk-40-olympiad-tools.md), [`mathrender`](pk-41-mathrender.md), [`plotkit`](pk-42-plotkit.md), [`geoboard`](pk-43-geoboard.md), [`scene3d`](pk-44-scene3d.md), [`circuitkit`](pk-46-circuitkit.md), [`diagramkit`](pk-47-diagramkit.md), [`vizkit`](pk-48-vizkit.md), [`codeview`](pk-49-codeview.md), [`editorkit`](pk-50-editorkit.md), [`audiokit`](pk-51-audiokit.md), [`runner`](pk-52-runner.md), [`lean-bridge`](pk-53-lean-bridge.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md), [`registry`](pk-55-registry.md), [`ui-book`](pk-56-ui-book.md), [`assess`](pk-57-assess.md), [`learner-state`](pk-58-learner-state.md), [`manifest`](pk-59-manifest.md), [`access`](pk-60-access.md), [`commerce`](pk-61-commerce.md), [`export`](pk-62-export.md), [`analytics`](pk-64-analytics.md), [`search`](pk-65-search.md), [`testkit`](pk-66-testkit.md), [`devtools`](pk-67-devtools.md), [`judge`](pk-69-judge.md), [`content-api`](pk-70-content-api.md), [`render-service`](pk-71-render-service.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Result, lỗi, sự kiện, id | 0 | 1.5 | R0, R1, R2a, R2b |
| [M2](#m2) | RNG có hạt giống | 0 | 1.5 | R0, R1, R2a, R2b |
| [M3](#m3) | Hợp đồng giai đoạn 0 | 0 | 3.5 | R0, R1, R2a, R2b |
| [M4](#m4) | Codec trạng thái, Sim, Checker | 1 | 2 | R2a, R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [21](../03-quyet-dinh-adr.md) | toStatic đồng bộ hay bất đồng bộ | M3 |

<a id="m1"></a>

## M1: Result, lỗi, sự kiện, id

**Mã:** `PK-01.M1` · **Giai đoạn:** 0 · **Ước lượng:** 1.5 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** 60 mốc ở các gói khác.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-01.M1.T1` | Result, BookError, quy ước mã lỗi, EventEmitter, id | 1 |
| `PK-01.M1.T2` | Cấu hình size-limit và kiểm thử cơ bản của gói | 0.5 |

**Tiêu chí nghiệm thu**

- [ ] Mã lỗi có kiểu, gói không phụ thuộc bên thứ ba và không chạm DOM
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-01-core/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: RNG có hạt giống

**Mã:** `PK-01.M2` · **Giai đoạn:** 0 · **Ước lượng:** 1.5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`testkit` M2](pk-66-testkit.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-01.M2.T1` | mulberry32, xoshiro128**, băm hạt giống chuỗi, fork | 1 |
| `PK-01.M2.T2` | Vectơ tham chiếu và kiểm định phân bố của int, shuffle | 0.5 |

**Tiêu chí nghiệm thu**

- [ ] Cùng hạt giống cho cùng chuỗi trên Node và trình duyệt, khớp vectơ tham chiếu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-01-core/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Hợp đồng giai đoạn 0

**Mã:** `PK-01.M3` · **Giai đoạn:** 0 · **Ước lượng:** 3.5 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`testkit` M1](pk-66-testkit.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-01.M3.T1` | Widget, WidgetContext, StaticOutput, ComponentManifest, Registry | 1 |
| `PK-01.M3.T2` | Trace, TraceEvent, các cổng CodeExecutor, ContentSource, RenderBackend | 1 |
| `PK-01.M3.T3` | Thử hợp đồng bằng ba widget giả khác loại: đồ thị, trình phát vệt, bài tập | 1.5 |

**Tiêu chí nghiệm thu**

- [ ] Ba widget giả biên dịch được với hợp đồng; quyết định toStatic đồng bộ hay bất đồng bộ được ghi thành ADR
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-01-core/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Codec trạng thái, Sim, Checker

**Mã:** `PK-01.M4` · **Giai đoạn:** 1 · **Ước lượng:** 2 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`sim-core` M3](pk-14-sim-core.md#m3), [`web-lab` M1](pk-36-web-lab.md#m1), [`testkit` M4](pk-66-testkit.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-01.M4.T1` | createCodec, base64url, di trú phiên bản, giới hạn độ dài, chặn khóa nguy hiểm | 1.5 |
| `PK-01.M4.T2` | Hợp đồng Sim, Checker, QuantityLike | 0.5 |

**Tiêu chí nghiệm thu**

- [ ] Fuzz decode không bao giờ ném ngoại lệ; di trú phiên bản 1 lên N đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-01-core/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Vectơ tham chiếu cố định cho hai thuật toán RNG (so với cài đặt gốc).
- Thuộc tính: `decode(encode(s))` bằng `s` với mọi JSON hợp lệ; chuỗi rác luôn trả `ok: false`.
- Chuỗi di trú: trạng thái phiên bản 1 đọc được bằng codec phiên bản N.
- Phân bố của `int` và `shuffle` đạt kiểm định chi bình phương với hạt giống cố định.

## Rủi ro và câu hỏi mở

- Sửa hợp đồng muộn kéo theo mọi gói. Hãy thử hợp đồng bằng ít nhất ba widget khác loại (đồ thị, trình phát vệt, bài tập) trước khi công bố 1.0.
- Câu hỏi mở: `toStatic()` đồng bộ hay bất đồng bộ? Đề xuất cho phép `StaticOutput | Promise<StaticOutput>` vì cảnh 3D và Mermaid cần chờ.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
