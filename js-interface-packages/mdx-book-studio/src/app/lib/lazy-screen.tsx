import { lazy, type ComponentType } from "react";

export function ScreenLoading() {
  return (
    <div role="status" data-screen-loading="" style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
      Đang tải nội dung...
    </div>
  );
}

function ScreenLoadError() {
  return (
    <div role="alert" style={{ padding: 24, color: "var(--ws-ink-3)", fontSize: 13 }}>
      Không tải được phần này. Hãy kiểm tra kết nối rồi tải lại trang.
    </div>
  );
}

/** Màn hình tải theo nhu cầu. Tệp mã không tải được thì chỉ vùng nội dung báo lỗi, khung ứng dụng vẫn còn. */
export function lazyScreen<P extends object>(load: () => Promise<ComponentType<P>>) {
  return lazy(async (): Promise<{ default: ComponentType<P> }> => {
    try {
      return { default: await load() };
    } catch (err) {
      console.error(err);
      return { default: ScreenLoadError };
    }
  });
}
