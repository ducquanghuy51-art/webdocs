# Kế hoạch chuẩn bị Web Docs trên Claude Cloud

- **Trạng thái:** 🟡 GĐ0–3 hoàn tất; setup sạch và smoke đạt, full cloud:check còn 7 gate đã phân loại. Branch đã push; Claude Cloud/mobile và xử lý các gate sản phẩm còn mở.
- **Ngày tạo:** 2026-12-24
- **Phạm vi:** Kho Web Docs gồm FastDocs, JS Compute, JSAtlas, ba studio và thư viện dùng chung.
- **Tiền nhiệm (Trước đó):** [plan-081](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · [rev-111](../reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md).
- **Kế nhiệm (Tiếp theo):** [plan-083](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) trong luồng JSAtlas, sau khi môi trường cloud được xác nhận.

## 1. Mục tiêu và giới hạn

Từ một checkout GitHub mới, cài dependency theo lockfile, build thư viện theo thứ tự, chạy ứng dụng và kiểm tra dự án trong Claude Code trên cloud. Chủ dự án tiếp tục qua tab Code của Claude mobile.

Nghiệm thu hoàn tất chỉ sau khi chạy trên Claude Cloud thật. Môi trường cloud có giới hạn thời gian và tài nguyên. Dữ liệu cục bộ chưa có trong Git phải được xử lý riêng.

## 2. Hiện trạng đã xác nhận

- Kho GitHub là ducquanghuy51-art/webdocs. Nhánh master ở commit 172beeb đã được fetch.
- Nhánh codex/claude-cloud được tạo từ origin/master, commit eac5798 đã push lên origin và được xác nhận bằng git ls-remote. Candidate có 3.783 đường dẫn thay đổi; worktree sạch và theo dõi origin/codex/claude-cloud.
- Commit ghi tác giả Nguyễn Minh Dương <nguyenminhduong.work@gmail.com> theo thông tin chủ dự án cung cấp.
- Có chín thư mục npm cần lockfile. Lockfile của domain-visuals được tạo sau khi chủ dự án đồng ý. Doctor và npm ci --dry-run đạt ở cả chín thư mục.
- Phiên bản Node cục bộ là 26.14.0. Gốc có .nvmrc và giới hạn engines Node 22.18 trở lên.
- Các gói nội bộ dùng file dependency. Setup build JS Compute và ba thư viện dùng chung trước khi cài ba studio và FastDocs.
- Catalog JSAtlas còn việc ở plan-083. guide:verify-order không ghi đè dữ liệu; khi chạy cho thấy 12 tệp thư viện JSAtlas sinh ra đang cũ so với nguồn chuẩn.
- Thư mục fastdocs/.published và fastdocs/.local-data, file môi trường riêng, cache và cấu hình AI của máy cá nhân bị loại khỏi nhánh theo quy tắc repository.
- Lượt cloud:setup sạch cuối cùng sau mọi điều chỉnh đã cài dependency trong cả chín thư mục và build xong các gói theo thứ tự, mã thoát 0.
- cloud:smoke đạt 5/5 ứng dụng sau lượt cài sạch cuối: JSAtlas, Remotion, SlideKit, MDX Book và FastDocs. Tiến trình con được dọn sau smoke.
- Lượt cloud:check đầu kết thúc mã thoát 1 với 9 gate chưa đạt. Sau api:sync và atlas:sync, api:verify và guide:verify-order đạt; full cloud:check sau sync cũng đã kết thúc với 7 gate lỗi. JSAtlas verify:examples ghi 459 pass, 80 MWE lỗi và 6/9 library examples đạt. Log đầy đủ trong worktree staging bị .gitignore loại khỏi commit.

## 3. Giai đoạn thực hiện

### Giai đoạn 0 — Kiểm tra hiện trạng — ✅ Hoàn thành

- [x] Đọc quy tắc gốc và quy tắc các dự án trong phạm vi.
- [x] Kiểm tra Git, remote, nhánh master, Node/npm, lockfile và đường dẫn file dependency.
- [x] Xác nhận tệp bí mật và dữ liệu riêng được loại theo ignore rules.

### Giai đoạn 1 — Chuẩn bị công cụ và hướng dẫn — ✅ Hoàn thành

- [x] Thêm lệnh gốc cloud:doctor, cloud:setup, cloud:check và cloud:smoke.
- [x] Thêm CLAUDE.md, .nvmrc, Node engine và hướng dẫn trong README.
- [x] Tạo lockfile domain-visuals sau khi được đồng ý.
- [x] Tạo worktree codex/claude-cloud từ lịch sử GitHub hiện có.

### Giai đoạn 2 — Xác nhận cài đặt và vận hành cục bộ — 🟡 Hoàn tất xác nhận; còn 7 gate sản phẩm

- [x] cloud:doctor đạt.
- [x] npm ci --dry-run đạt cho chín thư mục cài npm.
- [x] Chạy cloud:setup sạch trên worktree tách biệt sau mọi thay đổi dependency: npm ci cả 9 thư mục và build theo thứ tự đạt, exit code 0.
- [x] Chạy cloud:smoke sau lượt cài sạch cuối: HTTP đạt 5/5 ứng dụng và tiến trình được dọn.
- [x] Chạy trọn cloud:check và phân loại lượt đầu: 9 gate lỗi. Sinh lại manifest/catalog từ nguồn chuẩn; api:verify và guide:verify-order đều xanh.
- [x] Chạy lại trọn cloud:check sau sync. Còn 7 gate: JSAtlas verify:examples; mdx-book-studio test; remotion-studio lint; slidekit-studio lint; slidekit-studio test; slidekit-studio verify:lib; fastdocs build.
- [x] Ghi kết quả theo dự án, phiên bản và điều kiện chạy bên dưới; không đánh dấu toàn kho đạt khi còn lỗi.

#### Kết quả và phân loại gate

| Gate | Kết quả quan sát | Phân loại / điểm tiếp tục |
| --- | --- | --- |
| JS Compute lint, test, build và kiểm tra SceneIR/API nội bộ | Đạt; SceneIR contract 12/12 | Giữ làm baseline xanh. |
| api:verify | Lượt đầu có 2 manifest fastnuclearquantum và fastappliedchemistry thiếu/cũ; đã chạy api:sync | Đã verify lại đạt cho 12 package. |
| guide:verify-order | Lượt đầu có 12 tệp thư viện JSAtlas sinh ra cũ; đã chạy atlas:sync | Đã verify lại đạt; báo cáo `[PASS]` đúng ordering guide-006 ở 12 package. |
| JSAtlas verify:examples | Sau sync vẫn 459 pass, 80 MWE lỗi SceneIR v1 envelope/render options; 6/9 library examples pass, 3 lỗi | Tiếp tục plan-083: đồng bộ MWE, OutputContract và catalog. Không hạ validator hoặc thêm fallback legacy. |
| scene-renderer và domain-visuals lint/build/test | Đạt sau sửa consumer viewport và thêm react-dom devDependency; domain-visuals 60/60 test, scene-renderer 12/12 test | Đã xác nhận trực tiếp trong worktree. |
| studio-shell lint/test/build | Đạt | Không còn blocker ở gate package này. |
| MDX Book tests | Gate test lỗi tại DomainFigure, FastSceneView, FastFigure, catalog và compile baseline; typecheck đạt | Cần cập nhật consumer theo SceneIR v1 và renderer contract hiện hành, rồi cập nhật baseline có chủ đích. |
| Remotion lint | Không tương thích type SceneIR giữa package producer và fastcalc; còn option SVG cũ theme/includeBackground | Migration consumer theo contract chuẩn; xóa API cũ trong cùng cutover, không thêm adapter. |
| SlideKit lint/test/verify:lib | Ba gate lỗi; lint cùng nhóm lệch SceneIR/SVG options, test và verify:lib có lỗi assertion/contract | Đối chiếu từng failing assertion với package APIs; không bỏ qua gate. Static geometry gate đạt (4 theme WCAG AA + 75 mục audit). |
| FastDocs typecheck/test | Đạt; 62/62 test | Giữ baseline xanh. |
| FastDocs production build | Lỗi thu thập page data cho /read/[bookSlug]/[lessonSlug]: đọc componentName từ giá trị undefined | Sửa đăng ký/cấu hình component và chứng minh production build thành công. |
| Audit dependency trong lần npm ci | FastDocs ghi nhận 10 advisory: 4 low, 2 moderate, 2 high, 2 critical; MDX 3 low, SlideKit 4 low | Mở riêng việc đánh giá và nâng dependency. Không chạy auto-fix major trong kế hoạch chuẩn bị cloud. |

Trong lượt full check sau sync, test của cả 12 package JS Compute, SceneIR contract 12/12, thứ tự guide-006 12/12, JSAtlas lint/build, scene-renderer, domain-visuals và studio-shell đều đạt. Remotion tests 201/201, FastDocs tests 62/62 và typecheck đều đạt. FastDocs build compile/typecheck được rồi lỗi tại page-data collection cho `/read/[bookSlug]/[lessonSlug]` do đọc `componentName` từ undefined. Lỗi test và type consumer của MDX, Remotion, SlideKit cùng nhóm contract cần được xử lý theo plan-083 và kế hoạch tích hợp kế nhiệm.

Khi chạy trong sandbox bị giới hạn, registry npm và loopback local bị từ chối; lượt xác nhận cần quyền mạng cục bộ được duyệt đã chạy trọn và cho kết quả nêu trên. Đây là giới hạn thực thi của sandbox, không được tính là gate xanh hay lỗi sản phẩm.

### Giai đoạn 3 — Commit và push — ✅ Hoàn thành

- [x] Chủ dự án đã cho phép commit bàn giao lên nhánh mới.
- [x] Tạo nhánh từ origin/master để giữ lịch sử GitHub.
- [x] Overlay bản workspace hiện tại, bỏ các tệp cũ không còn, loại cache, dữ liệu cục bộ và cấu hình AI của máy.
- [x] Stage và rà inventory 3.783 đường dẫn. Không có `.env`, khóa riêng hoặc tệp credentials trong candidate; `mdx-book/.claude/launch.json` chỉ là deletion, không có nội dung AI local được thêm.
- [x] Nhận tên/email tác giả từ chủ dự án và ghi đúng vào commit.
- [x] Tạo commit eac5798 trên codex/claude-cloud.
- [x] Push nhánh mới và xác nhận SHA eac579846d2ee470a50a59587ad9704047b1e948 qua git ls-remote. Không sửa hoặc force-push nhánh master.

### Giai đoạn 4 — Nghiệm thu Claude Cloud — 🟡 Chờ chủ dự án mở phiên bằng tài khoản Claude

- [ ] Mở Claude Code trên web hoặc điện thoại, chọn repository và nhánh codex/claude-cloud.
- [ ] Trên checkout cloud mới, chạy cloud:doctor, cloud:setup, cloud:smoke và cloud:check.
- [ ] Xác nhận Claude đọc CLAUDE.md, AGENTS.md, plan-081 và plan-085.
- [ ] Ghi phiên bản Node/npm, thời gian chạy, kết quả từng lệnh và lỗi còn lại.
- [ ] Tạo thay đổi thử nghiệm nhỏ, chạy kiểm tra liên quan và xác nhận diff hiện trên phiên mobile. Không push thay đổi thử nghiệm.

### Giai đoạn 5 — Bàn giao công việc đang làm — ⬜ Chờ nghiệm thu cloud

- [ ] Ghi trạng thái nghiệm thu vào kế hoạch và chỉ mục docs/plans/README.md.
- [ ] Tiếp tục plan-081 Giai đoạn 4 theo plan-083.

**Cập nhật 24/12/2026:** lỗi lệch hợp đồng SceneIR ở MDX Book, Remotion và SlideKit đã được sửa; phần còn mở ghi ở [rev-115](../reviews/rev-115_2026-12-24_chuyen-doi-downstream-sang-hop-dong-sceneir-v1.md).

## 4. Trạng thái đích sau khi hoàn tất kế hoạch

| Vấn đề | Trạng thái đích | Bằng chứng nghiệm thu |
| --- | --- | --- |
| Không có cài đặt tái lập | Chín thư mục cài npm có lockfile và cài được từ checkout mới | cloud:doctor và cloud:setup đạt trên checkout cloud sạch |
| Thứ tự dependency nội bộ | Gói compute và thư viện dùng chung build trước các consumer | Log cloud:setup xác nhận toàn bộ bước build và cài đạt |
| Không rõ cách chạy ứng dụng | Năm ứng dụng trả HTTP thành công và tiến trình được dọn | cloud:smoke đạt 5/5 |
| Không rõ tình trạng kiểm tra toàn kho | Từng gate có trạng thái và lý do rõ ràng | cloud:check chạy hết. Không còn lỗi chưa phân loại |
| Manifest API và catalog sinh bị lệch | Hai manifest API và 12 tệp catalog được đồng bộ với nguồn chuẩn | api:verify và guide:verify-order xanh; diff chỉ chứa đầu ra sinh đúng từ script |
| MWE đồ họa còn SceneIR/render option cũ | MWE, producer và consumer dùng cùng SceneIR v1/SVG contract | JSAtlas verify:examples và toàn bộ library examples đạt; test chứng minh input cũ bị từ chối |
| Ba studio và MDX còn lệch contract | Consumer và baseline dùng contract hiện hành, không compatibility layer | Lint/test/verify:lib của MDX, Remotion, SlideKit xanh; SceneIR và SVG typecheck đồng nhất |
| FastDocs production build lỗi page data | Route đọc được cấu hình component đầy đủ trên build sạch | fastdocs npm run build hoàn tất trên checkout sạch |
| Advisory dependency còn mở | Mọi advisory được nâng/giảm rủi ro có lý do và mức còn lại được chấp nhận có bằng chứng | Báo cáo audit mới sau cài sạch; không còn critical/high chưa xử lý hoặc có quyết định chấp nhận có chủ đích |
| Phiên AI thiếu quy tắc và lịch sử | Claude có hướng dẫn gốc và điểm tiếp tục công việc | CLAUDE.md, AGENTS.md, plan-081 và plan-085 có trong branch |
| Mã chỉ có ở checkout cục bộ | Branch bàn giao có trên GitHub từ lịch sử đúng | Push branch codex/claude-cloud thành công, commit eac579846d2ee470a50a59587ad9704047b1e948 được xác nhận qua ls-remote |
| Chưa xác nhận mobile | Claude Code mở repository, chạy được kiểm tra và xem được diff | Ghi nhận phiên Claude mobile sau smoke task |

Kế hoạch còn mở cho đến khi 7 gate nêu trên được sửa hoặc có kế hoạch successor được chủ dự án chấp thuận; dependency advisory được xử lý; và Claude Cloud thật xác nhận checkout, lệnh setup, smoke, check cùng phiên mobile. Branch đã sẵn sàng cho Claude Code; cần chủ dự án đăng nhập và mở repository để hoàn tất nghiệm thu tài khoản.

## 5. Hướng dẫn trên Claude mobile

Mở tab Code trong Claude mobile. Chọn repository ducquanghuy51-art/webdocs và branch codex/claude-cloud. Yêu cầu Claude đọc CLAUDE.md và plan-085. Trên checkout cloud mới, chạy npm run cloud:doctor, npm run cloud:setup, npm run cloud:smoke và npm run cloud:check. Sau đó tiếp tục plan-081 Giai đoạn 4 qua plan-083.

Tham khảo [Claude Code trên cloud](https://code.claude.com/docs/en/claude-code-on-the-web) và [mở Claude mobile](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link).
