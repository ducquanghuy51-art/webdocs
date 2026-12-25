/**
 * Danh mục tên hiển thị dùng chung cho ba app (guide-008, mục 3).
 * `labelVi` là tên chính, `technicalName` là dòng phụ. App không tự viết tên, nhãn hay thứ tự.
 */
import { CANONICAL_TEMPLATE_PURPOSES, type TemplatePurposeGroup } from '../schemas/index.js';
import type { DomainSubject } from './domain-visual.js';
import type { InterfaceMedium } from './naming.js';
import type { PrimitiveGroupId } from './primitives.js';

export interface DisplayName<Id extends string = string> {
  readonly id: Id;
  readonly labelVi: string;
  readonly technicalName: string;
}

/** Thanh bên của app, đúng thứ tự từ trên xuống. */
export const STUDIO_NAV_ITEMS = [
  { id: 'studio-switcher', labelVi: 'Chuyển studio', technicalName: 'Studio Switcher' },
  { id: 'search', labelVi: 'Tìm nhanh', technicalName: 'Quick Search' },
  { id: 'overview', labelVi: 'Tổng quan', technicalName: 'Overview' },
  { id: 'examples', labelVi: 'Ví dụ', technicalName: 'Examples' },
  { id: 'templates', labelVi: 'Mẫu dựng sẵn', technicalName: 'Templates' },
  { id: 'domains', labelVi: 'Hình chuyên ngành', technicalName: 'Domains' },
  { id: 'primitives', labelVi: 'Khối cơ bản', technicalName: 'Primitives' },
  { id: 'layouts', labelVi: 'Bố cục', technicalName: 'Layouts' },
  { id: 'compute', labelVi: 'Tính toán', technicalName: 'Compute' },
  { id: 'lab', labelVi: 'Phòng thử nghiệm', technicalName: 'Studio Lab' },
  { id: 'dev-mode', labelVi: 'Chế độ phát triển', technicalName: 'Dev Mode' },
] as const satisfies readonly DisplayName[];
export type StudioNavId = (typeof STUDIO_NAV_ITEMS)[number]['id'];

/** Năm nhóm template, đúng thứ tự hiển thị. */
export const TEMPLATE_GROUPS = [
  { id: 'opening', labelVi: 'Mở đầu', technicalName: 'Opening' },
  { id: 'theory', labelVi: 'Lý thuyết', technicalName: 'Theory' },
  { id: 'analysis', labelVi: 'Phân tích', technicalName: 'Analysis' },
  { id: 'practice', labelVi: 'Luyện tập', technicalName: 'Practice' },
  { id: 'stem', labelVi: 'Chuyên ngành', technicalName: 'STEM' },
] as const satisfies readonly DisplayName<TemplatePurposeGroup>[];

/** Template của một nhóm, tên và thứ tự lấy từ `CANONICAL_TEMPLATE_PURPOSES`. */
export function listTemplatesInGroup(group: TemplatePurposeGroup): readonly DisplayName[] {
  return CANONICAL_TEMPLATE_PURPOSES.filter((item) => item.group === group).map((item) => ({
    id: item.id,
    labelVi: item.labelVi,
    technicalName: item.pascalName,
  }));
}

/** Năm môn của hình chuyên ngành, đúng thứ tự hiển thị. */
export const DOMAIN_SUBJECTS = [
  { id: 'math', labelVi: 'Toán học', technicalName: 'Math' },
  { id: 'charts', labelVi: 'Thống kê', technicalName: 'Statistics' },
  { id: 'physics', labelVi: 'Vật lý', technicalName: 'Physics' },
  { id: 'chemistry', labelVi: 'Hóa học', technicalName: 'Chemistry' },
  { id: 'code', labelVi: 'Lập trình', technicalName: 'Code' },
] as const satisfies readonly DisplayName<DomainSubject>[];

/** Bộ lọc primitives, đúng thứ tự hiển thị. */
export const PRIMITIVE_GROUPS = [
  { id: 'text', labelVi: 'Chữ và công thức', technicalName: 'Text' },
  { id: 'diagram', labelVi: 'Sơ đồ', technicalName: 'Diagrams' },
  { id: 'emphasis', labelVi: 'Nhấn mạnh', technicalName: 'Emphasis' },
  { id: 'container', labelVi: 'Vật chứa', technicalName: 'Containers' },
  { id: 'native', labelVi: 'Đặc thù', technicalName: 'Native' },
] as const satisfies readonly DisplayName<PrimitiveGroupId>[];

export const STUDIOS: Readonly<Record<InterfaceMedium, { readonly name: string; readonly outputVi: string }>> = {
  video: { name: 'Remotion Studio', outputVi: 'Video' },
  slide: { name: 'SlideKit Studio', outputVi: 'Slide' },
  book: { name: 'MDX-Book Studio', outputVi: 'Sách' },
};
