import {Component, type ReactNode} from 'react';

export function LoadingNotice({text = 'Đang tải…'}: {text?: string}) {
  return (
    <div
      role="status"
      aria-busy="true"
      className="w-full h-full min-h-24 flex items-center justify-center text-sm text-slate-500"
    >
      {text}
    </div>
  );
}

export function ErrorNotice({text}: {text: string}) {
  return (
    <div
      role="alert"
      className="w-full h-full min-h-24 flex items-center justify-center bg-white px-6 text-center text-sm text-slate-700"
    >
      {text}
    </div>
  );
}

interface ErrorBoundaryProps {
  text: string;
  /** Đổi giá trị này thì vùng lỗi được dựng lại, ví dụ khi người dùng mở mục khác. */
  resetKey: string;
  children: ReactNode;
}

/** Giữ lỗi của một màn hình hoặc một demo trong vùng của nó, không làm trắng cả ứng dụng. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, {hasError: boolean}> {
  state = {hasError: false};

  static getDerivedStateFromError() {
    return {hasError: true};
  }

  componentDidUpdate(previous: ErrorBoundaryProps) {
    if (this.state.hasError && previous.resetKey !== this.props.resetKey) {
      this.setState({hasError: false});
    }
  }

  render() {
    return this.state.hasError ? <ErrorNotice text={this.props.text} /> : this.props.children;
  }
}
