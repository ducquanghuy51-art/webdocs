import type { FC, ReactNode } from 'react';
import { useDialog } from './use-dialog.js';

export interface AgentsDocModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title?: string;
  readonly children?: ReactNode;
}

/** Tóm tắt quy tắc mã nguồn, chỉ mở được ở chế độ phát triển. */
export const AgentsDocModal: FC<AgentsDocModalProps> = ({
  open,
  onClose,
  title = 'Quy tắc mã nguồn (AGENTS.md)',
  children,
}) => {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  if (!open) return null;

  return (
    <div
      className="ws-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div ref={ref} className="ws-modal-box" role="dialog" aria-modal="true" aria-label={title}>
        <div className="ws-modal-head">
          <h2 className="ws-modal-title">{title}</h2>
          <button type="button" onClick={onClose} className="ws-btn ws-btn-outline">
            Đóng
          </button>
        </div>
        <div className="ws-modal-body" tabIndex={0}>
          {children ?? (
            <ul>
              <li>
                Hình chuyên ngành chỉ vẽ ở <code className="ws-mono">@webdocs/domain-visuals</code>; ba studio bọc lại, không vẽ lại.
              </li>
              <li>
                Màu và phông chỉ khai báo ở <code className="ws-mono">@webdocs/scene-renderer/theme</code>; thành phần hỏi theo vai trò.
              </li>
              <li>Tên, nhóm và thứ tự hiển thị lấy từ danh mục chung; app chỉ truyền dữ liệu và số đếm.</li>
              <li>Thư viện không import từ app.</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
