import {
  BookSectionShell,
  ComparisonBlockLayout,
  FocusBlockLayout,
  GridBlockLayout,
  SplitBlockLayout,
} from "../../../../lib/layouts/index";
import type { SlotStageProps } from "./types";

const slotBox = (label: string, sub: string, accent = false) => (
  <div
    style={{
      borderRadius: 10,
      border: accent ? "2px dashed #3b82f6" : "2px dashed #cbd5e1",
      background: accent ? "rgba(59, 130, 246, 0.08)" : "rgba(148, 163, 184, 0.08)",
      color: accent ? "#1e3a8a" : "#334155",
      padding: "22px 16px",
      minHeight: 120,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }}
  >
    <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700 }}>{label}</div>
    <div style={{ fontSize: 11.5, opacity: 0.78, marginTop: 4 }}>{sub}</div>
  </div>
);

export function LayoutStage({ wbItem }: SlotStageProps) {
  return (
    <div style={{ padding: 12 }}>
      {wbItem.id === "SplitBlockLayout" ? (
        <SplitBlockLayout
          ratio={[3, 2]}
          gap={16}
          align="stretch"
          primary={slotBox("primary (3)", "Hình minh họa / Đồ thị / Công thức", true)}
          secondary={slotBox("secondary (2)", "Đoạn văn giải thích trong sách")}
        />
      ) : wbItem.id === "GridBlockLayout" ? (
        <GridBlockLayout
          columns={3}
          gap={12}
          items={["Khái niệm chính", "Định lý / Hệ quả", "Ứng dụng", "Ví dụ mẫu", "Lưu ý sai lầm", "Tóm tắt"].map((sub, index) => ({
            id: sub,
            content: slotBox(`items[${index}]`, sub, index === 0),
          }))}
        />
      ) : wbItem.id === "FocusBlockLayout" ? (
        <FocusBlockLayout
          ratio="70-30"
          gap={16}
          focus={slotBox("focus (70%)", "Khối nội dung / Định lý trọng tâm", true)}
          aside={slotBox("aside (30%)", "Ghi chú lề")}
        />
      ) : wbItem.id === "ComparisonBlockLayout" ? (
        <ComparisonBlockLayout
          gap={16}
          left={{ title: "Trường hợp A", content: slotBox("left", "Đặc điểm / Chứng minh A", true) }}
          right={{ title: "Trường hợp B", content: slotBox("right", "Đặc điểm / Chứng minh B") }}
          verdict="verdict · Kết luận chọn phương án nào"
        />
      ) : (
        <BookSectionShell
          gap={16}
          style={{ borderRadius: 12, border: "2px dashed #cbd5e1", padding: 20, background: "rgba(148, 163, 184, 0.04)" }}
          header={<div style={{ fontSize: 18, fontWeight: 700, color: "var(--ws-ink)" }}>header · Phần đầu của mục</div>}
          footer={<div className="ws-mono" style={{ borderTop: "1px dashed #cbd5e1", paddingTop: 8, fontSize: 11, color: "var(--ws-ink-3)" }}>footer · Nguồn trích dẫn / Số trang / Tiến độ đọc</div>}
        >
          {slotBox("children", "Nội dung chính của mục", true)}
        </BookSectionShell>
      )}
    </div>
  );
}
