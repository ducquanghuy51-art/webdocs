import type { FC, ReactNode } from 'react';

export interface AgentsDocModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title?: string;
  readonly children?: ReactNode;
}

export const AgentsDocModal: FC<AgentsDocModalProps> = ({
  open,
  onClose,
  title = 'AGENTS.md — Quy chuẩn Kiến trúc 5 Ngăn',
  children,
}) => {
  if (!open) return null;

  return (
    <div
      className="ws-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ws-modal-box">
        <div className="ws-modal-head">
          <span className="ws-mono" style={{ fontWeight: 700, fontSize: 13 }}>
            {title}
          </span>
          <button type="button" onClick={onClose} className="ws-btn ws-btn-outline">
            Đóng
          </button>
        </div>
        <div style={{ padding: 16, maxHeight: '65vh', overflowY: 'auto', fontSize: 13, lineHeight: 1.6, color: 'var(--ws-ink-2)' }}>
          {children ?? (
            <>
              <p style={{ marginTop: 0 }}>
                <strong>1. Kiến trúc 1 Nguồn Chân lý — 3 Hình thái:</strong> 48/48 component miền dùng chung lõi vẽ SVG tại{' '}
                <code className="ws-mono">@webdocs/domain-visuals/renderers</code>.
              </p>
              <p>
                <strong>2. Từ điển 5 Trụ cột thống nhất:</strong> <em>Tổng quan Studio</em> · <em>Examples</em> · <em>Templates (28)</em> ·{' '}
                <em>Components (5 ngăn)</em> · <em>Studio Lab</em>.
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>3. 4 Phong cách chuẩn (WCAG AA):</strong>{' '}
                <code className="ws-mono">editorial</code>, <code className="ws-mono">modern</code>,{' '}
                <code className="ws-mono">blueprint</code>, <code className="ws-mono">chalkboard</code>.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
