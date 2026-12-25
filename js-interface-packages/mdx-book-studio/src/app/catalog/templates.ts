import { CANONICAL_TEMPLATE_PURPOSES } from "@webdocs/domain-visuals/schemas";
import { CANONICAL_THEME_SWATCHES, templateEntry, type TemplateTreeGroup } from "@webdocs/studio-shell";

/** Mã và nhóm của 28 template, không kèm mã dựng, để thanh bên và ô tìm kiếm không phải tải template. */
export const TEMPLATE_CATALOG = CANONICAL_TEMPLATE_PURPOSES.map((spec) => ({
  purpose: spec.id,
  group: spec.group,
  label: spec.pascalName,
}));

/** Tên hiển thị lấy từ danh mục chung của khung. */
export const templateTitle = (purpose: string) => templateEntry(purpose)?.labelVi ?? purpose;

/** Thẻ JSX tối thiểu của một template. */
export const templateComponentName = (purpose: string) =>
  `Book${TEMPLATE_CATALOG.find((entry) => entry.purpose === purpose)?.label}Section`;

export const TEMPLATE_TREE_GROUPS: TemplateTreeGroup[] = TEMPLATE_CATALOG.map(({ purpose }) => ({
  purpose,
  styles: CANONICAL_THEME_SWATCHES.map(({ id }) => ({ id: `${purpose}:${id}`, themeId: id })),
}));
