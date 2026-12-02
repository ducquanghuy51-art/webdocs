// Công tắc giả lập người đọc và phương án màn hình khóa, chỉ có ở web xem trước (M3 nhóm 4).
// Dùng biểu mẫu thường nên chạy được cả khi tắt JavaScript.
import type { DemoUser, LockVariant } from "../lib/published";

const USERS: { id: DemoUser; label: string }[] = [
  { id: "guest", label: "Khách chưa mua" },
  { id: "buyer", label: "Người đã mua" },
  { id: "broken", label: "Lỗi kiểm quyền" },
];

const VARIANTS: { id: LockVariant; label: string }[] = [
  { id: "card", label: "1. Thẻ giữa trang" },
  { id: "blurred", label: "2. Khung mờ" },
];

export function AccessSwitch({ user, variant, next }: { user: DemoUser; variant: LockVariant; next: string }) {
  return (
    <form method="post" action="/api/demo-access" data-part="access-switch">
      <input type="hidden" name="next" value={next} />
      <span>Xem như:</span>
      {USERS.map((item) => (
        <button key={item.id} type="submit" name="user" value={item.id} aria-pressed={item.id === user}>
          {item.label}
        </button>
      ))}
      <span>Màn hình khóa:</span>
      {VARIANTS.map((item) => (
        <button key={item.id} type="submit" name="variant" value={item.id} aria-pressed={item.id === variant}>
          {item.label}
        </button>
      ))}
    </form>
  );
}