import { Suspense } from "react";
import { ScreenLoading, lazyScreen } from "../lib/lazy-screen";

const BookGeometryAuditView = lazyScreen(() => import("./BookGeometryAuditView").then((m) => m.BookGeometryAuditView));

/** Lối vào của ?audit=geometry. Phần dựng nằm ở BookGeometryAuditView, chỉ tải khi mở địa chỉ này. */
export function BookGeometryAuditHarness() {
  return (
    <Suspense fallback={<ScreenLoading />}>
      <BookGeometryAuditView />
    </Suspense>
  );
}
