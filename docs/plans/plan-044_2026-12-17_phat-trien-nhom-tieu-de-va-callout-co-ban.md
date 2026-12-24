# Kế hoạch Phát triển Toàn diện Nhóm Tiêu đề & Callout Cơ bản (`plan-044`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/primitives/overlays/`, `src/lib/primitives/index.ts`, `src/app/showcase/`, `tests/lib/primitives/`
- **Tiền nhiệm (Trước đó):** [rev-038_2026-12-17_danh-gia-nhom-tieu-de-va-callout-co-ban.md](../reviews/rev-038_2026-12-17_danh-gia-nhom-tieu-de-va-callout-co-ban.md)
- **Kế nhiệm (Tiếp theo):** *(Đã hoàn tất toàn bộ GĐ 1–4)*
- **Trạng thái:** ✅ Hoàn thành (Giai đoạn 1–4)

---

## Giai đoạn 1 — Đợt 1: Nền tảng Thiết yếu ✅
- [x] **1.1.** Tạo `calloutTone.tsx` (helper dùng chung `CalloutTone` + `resolveCalloutToneStyle(theme, tone)` + SVG icon chuẩn theme).
- [x] **1.2.** Nâng cấp `CalloutBox.tsx` (thêm `tone`, `variant`, `showIcon`) và `VideoCallout.tsx` (dùng `useVideoTheme()`, thêm `animate`, `showIcon`).
- [x] **1.3.** Xây dựng `SectionHeader.tsx` (tiêu đề đầu cảnh gọn + số mục/kicker + đường kẻ nhấn động + phụ đề).
- [x] **1.4.** Xây dựng `FloatingNotice.tsx` (toast trượt nổi tự vào/tự thoát theo `holdFrames`, 6 vị trí neo).

## Giai đoạn 2 — Đợt 2: Sư phạm & Tương tác ✅
- [x] **2.1.** Xây dựng `MistakeVsFixCallout.tsx` (so sánh *Sai lầm ❌ vs Cách đúng ✅*).
- [x] **2.2.** Xây dựng `SpeechBubble.tsx` (bong bóng ghi chú có đuôi mũi tên 4 hướng).
- [x] **2.3.** Xây dựng `DefinitionCard.tsx` (thẻ ghim định nghĩa / công thức tích hợp `RichMathText`).

## Giai đoạn 3 — Đợt 3: Hoàn thiện Mạch Video ✅
- [x] **3.1.** Xây dựng `TopicPillBar.tsx` (dải breadcrumb / tag chủ đề – chương – bài – thời lượng).
- [x] **3.2.** Xây dựng `EndCard.tsx` (thẻ kết bài / tóm tắt / chuyển tiếp bài học tiếp theo).

## Giai đoạn 4 — Tích hợp Showcase, Unit Tests & Kiểm chứng ✅
- [x] **4.1.** Export tường minh qua `overlays/index.ts` và `primitives/index.ts` (0 `export *`, 0 `@deprecated`).
- [x] **4.2.** Đăng ký 8 mục mới vào `registry.tsx` và `subgroups.ts` (`primitives-overlays`), nâng Showcase lên **360 mục**.
- [x] **4.3.** Viết unit tests trong `tests/lib/primitives/overlays.test.tsx`.
- [x] **4.4.** Chạy `build:libs` (9/9), `tsc --noEmit` (0 lỗi), `vite build` (3287 modules), `vitest` (`showcase/` + `primitives/` PASS), và `verify-interface-symmetry.mjs` (**13/13 PASS**).
