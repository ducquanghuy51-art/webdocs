import { Component, Suspense, type ReactNode } from 'react';

interface LoadErrorBoundaryProps {
  readonly label: string;
  /** Đổi giá trị này (ví dụ khi chọn mục khác) thì thử hiển thị lại. */
  readonly resetKey?: string;
  readonly children: ReactNode;
}

interface LoadErrorBoundaryState {
  readonly error: Error | null;
}

class LoadErrorBoundary extends Component<LoadErrorBoundaryProps, LoadErrorBoundaryState> {
  declare readonly props: LoadErrorBoundaryProps;

  state: LoadErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): LoadErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: LoadErrorBoundaryProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="flex flex-col items-center justify-center gap-3 p-8 text-center text-sm">
        <p className="font-semibold">Không mở được {this.props.label}.</p>
        <p className="text-xs opacity-75">{this.state.error.message}</p>
        <button type="button" onClick={() => window.location.reload()} className="ws-btn ws-btn-outline">
          Tải lại trang
        </button>
      </div>
    );
  }
}

export interface LazyScreenProps {
  /** Tên phần đang tải, viết thường, ghép sau "Đang tải" và "Không mở được". */
  readonly label: string;
  readonly resetKey?: string;
  readonly children: ReactNode;
}

/** Vùng tải theo nhu cầu: hiện trạng thái chờ, và báo lỗi tại chỗ nếu tải hỏng. */
export function LazyScreen({ label, resetKey, children }: LazyScreenProps) {
  return (
    <LoadErrorBoundary label={label} resetKey={resetKey}>
      <Suspense
        fallback={
          <div role="status" className="flex w-full items-center justify-center p-8 text-sm opacity-75">
            Đang tải {label}…
          </div>
        }
      >
        {children}
      </Suspense>
    </LoadErrorBoundary>
  );
}
