import type { BookTemplateBaseProps, TemplateId, TemplateProfile } from "@webdocs/domain-visuals/contracts";
import type { TemplatePurposeGroup } from "@webdocs/domain-visuals/schemas";
import type { FC } from "react";

/** Phần chung của template chưa có hồ sơ: mọi trường còn tùy chọn vì chúng đang dùng dữ liệu mẫu. */
export type BookSectionTemplateBaseProps = Partial<BookTemplateBaseProps>;

export interface BookTemplateRegistryEntry {
  purpose: string;
  group: TemplatePurposeGroup;
  label: string;
  viLabel: string;
  componentName: string;
  component: FC<BookSectionTemplateBaseProps>;
  /** Hồ sơ 9 phần; template có hồ sơ chỉ dựng khi đủ dữ liệu. */
  profile?: { [Id in TemplateId]: TemplateProfile<"book", Id> }[TemplateId];
}
