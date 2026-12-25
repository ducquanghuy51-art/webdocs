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
          ratio="60-40"
          gap={16}
          align="stretch"
          left={slotBox("left (60%)", "Hình minh họa / Đồ thị / Công thức", true)}
          right={slotBox("right (40%)", "Đoạn văn giải thích trong sách")}
        />
      ) : wbItem.id === "GridBlockLayout" ? (
        <GridBlockLayout columns={3} gap={14}>
          {slotBox("Ô 1", "Khái niệm chính", true)}
          {slotBox("Ô 2", "Định lý / Hệ quả")}
          {slotBox("Ô 3", "Ứng dụng")}
          {slotBox("Ô 4", "Ví dụ mẫu")}
          {slotBox("Ô 5", "Lưu ý sai lầm")}
          {slotBox("Ô 6", "Tóm tắt")}
        </GridBlockLayout>
      ) : wbItem.id === "FocusBlockLayout" ? (
        <FocusBlockLayout
          ratio="70-30"
          gap={16}
          primary={slotBox("primary (70%)", "Khối nội dung / Định lý trọng tâm", true)}
          secondary={slotBox("secondary (30%)", "Ghi chú lề (Marginalia)")}
        />
      ) : wbItem.id === "ComparisonBlockLayout" ? (
        <ComparisonBlockLayout
          gap={16}
          columns={[
            { key: "a", title: "Trường hợp A", content: slotBox("Cột A", "Đặc điểm / Chứng minh A", true) },
            { key: "b", title: "Trường hợp B", content: slotBox("Cột B", "Đặc điểm / Chứng minh B") },
          ]}
        />
      ) : (
        <BookSectionShell
          gap={14}
          style={{ borderRadius: 12, border: "2px dashed #cbd5e1", padding: 20, background: "rgba(148, 163, 184, 0.04)" }}
          kicker={<span className="ws-mono" style={{ fontSize: 11, color: "#2563eb", textTransform: "uppercase" }}>kicker · Mục 01</span>}
          title={<div style={{ fontSize: 18, fontWeight: 700, color: "var(--ws-ink)" }}>title · Tiêu đề Section sách chuẩn</div>}
          subtitle={<div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>subtitle · Vỏ khung chuẩn cho 28 Book*Section Templates</div>}
          footer={<div className="ws-mono" style={{ borderTop: "1px dashed #cbd5e1", paddingTop: 8, fontSize: 11, color: "var(--ws-ink-3)" }}>footer · Nguồn trích dẫn / Số trang / Tiến độ đọc</div>}
        >
          {slotBox("children", "Nội dung chính của Section (Split / Grid / Focus / Domain)", true)}
        </BookSectionShell>
      )}
    </div>
  );
}
