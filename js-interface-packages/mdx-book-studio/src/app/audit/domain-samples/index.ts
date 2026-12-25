import { CHARTS_AUDIT_SAMPLES } from "./charts.ts";
import { CHEMISTRY_AUDIT_SAMPLES } from "./chemistry.ts";
import { CODE_AUDIT_SAMPLES } from "./code.ts";
import { MATH_AUDIT_SAMPLES } from "./math.ts";
import { PHYSICS_AUDIT_SAMPLES } from "./physics.ts";

/**
 * Mẫu dữ liệu chuẩn hóa cho đủ 40/40 component trong CORE_RENDERER_REGISTRY
 * phục vụ kiểm định hình học trình duyệt (BookGeometryAuditHarness).
 */
export const BOOK_DOMAIN_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  ...MATH_AUDIT_SAMPLES,
  ...CHARTS_AUDIT_SAMPLES,
  ...PHYSICS_AUDIT_SAMPLES,
  ...CHEMISTRY_AUDIT_SAMPLES,
  ...CODE_AUDIT_SAMPLES,
};
