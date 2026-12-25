import { Component, Suspense, type ReactNode } from 'react';
import { IconAlert, IconEmpty, IconSearch } from './StudioIcons.js';

export type StudioStateKind = 'loading' | 'empty' | 'error' | 'not-found';

export interface StudioStateViewProps {
  readonly kind: StudioStateKind;
  readonly title?: string;
  readonly detail?: ReactNode;
  readonly actions?: ReactNode;
  /** Dùng trong ô nhỏ như ảnh xem trước của thẻ. */
  readonly compact?: boolean;
}

const TITLES: Readonly<Record<StudioStateKind, string>> = {
  loading: 'Đang tải…',
  empty: 'Chưa có mục nào',
  error: 'Không mở được phần này',
  'not-found': 'Không tìm thấy mục này',
};

/** Bốn trạng thái ngoài bình thường của một vùng nội dung, giống nhau ở ba studio. */
export function StudioStateView({ kind, title = TITLES[kind], detail, actions, compact = false }: StudioStateViewProps) {
  return (
    <div
      className={`ws-state ws-state-${kind} ${compact ? 'ws-state-compact' : ''}`}
      data-studio-state={kind}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      {kind === 'loading' ? (
        <span className="ws-state-bar" aria-hidden="true" />
      ) : compact ? null : kind === 'error' ? (
        <IconAlert size={20} />
      ) : kind === 'not-found' ? (
        <IconSearch size={20} />
      ) : (
        <IconEmpty size={20} />
      )}
      <p className="ws-state-title">{title}</p>
      {detail ? <div className="ws-state-detail">{detail}</div> : null}
      {actions ? <div className="ws-state-actions">{actions}</div> : null}
    </div>
  );
}

export interface StudioErrorBoundaryProps {
  /** Tên phần được bọc, viết thường, ghép sau "Không mở được". */
  readonly label: string;
  /** Đổi giá trị này (ví dụ khi chọn mục khác) thì tự thử lại. */
  readonly resetKey?: string;
  readonly compact?: boolean;
  readonly children: ReactNode;
}

interface StudioErrorBoundaryState {
  readonly error: Error | null;
}

/** React.lazy nhớ lần tải hỏng, nên tệp mã tải lỗi chỉ thử lại được bằng cách tải lại trang. */
function isModuleLoadError(error: Error): boolean {
  return /dynamically imported module|importing a module script|loading (css )?chunk|preload css/i.test(error.message);
}

/** Một phần hỏng thì chỉ phần đó báo lý do, khung app vẫn dùng được. */
export class StudioErrorBoundary extends Component<StudioErrorBoundaryProps, StudioErrorBoundaryState> {
  state: StudioErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): StudioErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  componentDidUpdate(previous: StudioErrorBoundaryProps) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const { label, compact } = this.props;
    const reload = isModuleLoadError(error);
    return (
      <StudioStateView
        kind="error"
        compact={compact}
        title={`Không mở được ${label}`}
        detail={
          compact ? null : reload ? (
            'Tệp mã của phần này không tải được. Kiểm tra kết nối rồi tải lại trang.'
          ) : (
            <code className="ws-mono">{error.message}</code>
          )
        }
        actions={
          compact ? null : (
            <button
              type="button"
              className="ws-btn ws-btn-outline"
              onClick={() => (reload ? window.location.reload() : this.setState({ error: null }))}
            >
              {reload ? 'Tải lại trang' : 'Thử lại'}
            </button>
          )
        }
      />
    );
  }
}

/** Vùng tải theo nhu cầu: báo đang tải, và báo lỗi tại chỗ nếu hỏng. */
export function StudioLazyBoundary({ label, resetKey, children }: Omit<StudioErrorBoundaryProps, 'compact'>) {
  return (
    <StudioErrorBoundary label={label} resetKey={resetKey}>
      <Suspense fallback={<StudioStateView kind="loading" title={`Đang tải ${label}…`} />}>{children}</Suspense>
    </StudioErrorBoundary>
  );
}
