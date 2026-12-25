import { CANONICAL_TEMPLATE_PURPOSES } from "@webdocs/domain-visuals/schemas";
import { CANONICAL_THEME_SWATCHES, type TemplateTreeGroup } from "@webdocs/studio-shell";
import { formatHumanLabel } from "../lib/format-label";

/** Tên và nhóm của 28 template, không kèm mã dựng, để thanh bên và ô tìm kiếm không phải tải template. */
export const TEMPLATE_CATALOG = CANONICAL_TEMPLATE_PURPOSES.map((spec) => ({
  purpose: spec.id,
  group: spec.group,
  label: spec.pascalName,
}));

export const TEMPLATE_TREE_GROUPS: TemplateTreeGroup[] = TEMPLATE_CATALOG.map((entry) => ({
  purpose: entry.purpose,
  label: formatHumanLabel(entry.label),
  badge: entry.group,
  styles: CANONICAL_THEME_SWATCHES.map((sw) => ({
    id: `${entry.purpose}:${sw.id}`,
    themeId: sw.id,
    label: sw.label,
    swatchHex: sw.swatchHex,
    tone: sw.tone,
  })),
}));
