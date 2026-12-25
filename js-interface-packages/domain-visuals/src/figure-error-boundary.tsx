'use client';

import { Component, type ReactNode } from 'react';
import { FigureNotice, type FigureNoticeProps } from './figure-notice.js';

export interface FigureErrorBoundaryProps extends Omit<FigureNoticeProps, 'issues'> {
  readonly children: ReactNode;
}

interface FigureErrorBoundaryState {
  readonly message?: string;
}

/**
 * Lưới đỡ cuối: hình hỏng không kéo theo cả trang.
 * React không bắt lỗi kiểu này khi vẽ ở máy chủ, nên dữ liệu vẫn phải được kiểm trước khi vẽ.
 */
export class FigureErrorBoundary extends Component<FigureErrorBoundaryProps, FigureErrorBoundaryState> {
  override state: FigureErrorBoundaryState = {};

  static getDerivedStateFromError(error: unknown): FigureErrorBoundaryState {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  override componentDidUpdate(previous: FigureErrorBoundaryProps) {
    // Người soạn vừa sửa dữ liệu: thử vẽ lại.
    if (this.state.message !== undefined && previous.children !== this.props.children) {
      this.setState({ message: undefined });
    }
  }

  override render() {
    const { children, ...notice } = this.props;
    const { message } = this.state;
    if (message === undefined) return children;
    return <FigureNotice {...notice} issues={[{ path: '', message: `Lỗi khi vẽ: ${message}` }]} />;
  }
}
