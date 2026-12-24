"use client";

import { formatVnd } from "@/lib/catalog/catalog-helpers";

interface VietQrConfirmModalProps {
  open: boolean;
  busy: boolean;
  amountVnd: number;
  orderCode: string;
  note: string;
  onChangeNote: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export function VietQrConfirmModal({
  open,
  busy,
  amountVnd,
  orderCode,
  note,
  onChangeNote,
  onClose,
  onConfirm,
}: VietQrConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Xác nhận đã chuyển khoản"
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => !busy && onClose()}
      />
      <div
        className="relative z-10 w-full max-w-md rounded-md border p-6"
        style={{
          backgroundColor: "var(--store-surface)",
          borderColor: "var(--store-border)",
          color: "var(--store-text)",
        }}
      >
        <h2 className="font-serif-display text-2xl font-bold">
          Xác nhận đã chuyển khoản?
        </h2>
        <p className="mt-2 text-sm" style={{ color: "var(--store-muted)" }}>
          Vui lòng chỉ xác nhận sau khi ứng dụng ngân hàng đã báo chuyển{" "}
          <strong style={{ color: "var(--store-text)" }}>
            {formatVnd(amountVnd)}
          </strong>{" "}
          với nội dung{" "}
          <strong className="font-mono-code" style={{ color: "var(--store-text)" }}>
            {orderCode}
          </strong>{" "}
          thành công.
        </p>

        <div className="mt-4">
          <label htmlFor="ck-note" className="mb-1 block text-xs font-medium">
            Ghi chú người chuyển (tùy chọn, vd: Nguyen Van A - 4321)
          </label>
          <input
            id="ck-note"
            type="text"
            maxLength={200}
            value={note}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="Tên chủ TK hoặc 4 số cuối STK"
            className="w-full rounded-md border px-3 py-2 text-sm outline-none"
            style={{
              backgroundColor: "var(--store-bg)",
              borderColor: "var(--store-border)",
              color: "var(--store-text)",
            }}
          />
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="min-h-[44px] rounded-md border px-4 text-xs font-semibold"
            style={{
              backgroundColor: "var(--store-surface-subtle)",
              borderColor: "var(--store-border)",
              color: "var(--store-text)",
            }}
          >
            Chưa, để tôi kiểm tra lại
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="min-h-[44px] rounded-md px-4 text-xs font-semibold disabled:opacity-60"
            style={{
              backgroundColor: "var(--store-accent)",
              color: "var(--store-on-accent)",
            }}
          >
            {busy ? "Đang gửi..." : "Đúng, tôi đã chuyển tiền"}
          </button>
        </div>
      </div>
    </div>
  );
}
